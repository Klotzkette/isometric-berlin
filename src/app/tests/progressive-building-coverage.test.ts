import { describe, expect, test } from "bun:test";
import {
  Frustum, Group, InstancedMesh, Matrix4, Mesh,
  OrthographicCamera, Raycaster, Vector3,
  type Object3D,
} from "three";
import {
  createIsometricCity, isFriedrichstrasseStationFootprintSuppressed,
  isHauptbahnhofFootprintSuppressed, isInterimOfficeFootprintSuppressed,
  PRISM_GLASSED_IDS, PRISM_SUPPRESSED_IDS, setIsoNightPresentation,
  type PrismBuilding, type PrismPayload,
} from "../src/IsometricCityWorld";
import { buildingDetailProfile, buildingDetailDistricts, selectBuildingDetailDistricts } from "../src/buildingDetailStreaming";
import { createProgressiveBuildingCoverage, createProgressiveBuildingCoverageSteps } from "../src/progressiveBuildingCoverage";
import {
  DESKTOP_INITIAL_BUILDING_COUNT,
  MOBILE_INITIAL_BUILDING_COUNT,
  progressiveWorldTransition,
  splitProgressiveBuildings, type ProgressiveWorldWorkerOutput,
} from "../src/progressiveWorld";
import { serializeObject3DForTransfer } from "../src/transferableObject3D";
import { progressiveCoverageHost } from "./helpers/progressiveCoverageHost";
import type { VisualMode } from "../src/visualMode";
import { replacesStelePrism } from "../src/stelenfeldSiteV385";
import { isMehringplatzPrismV383 } from "../src/mehringplatzOwnersV383";
import weltkugelReceipt from "../src/data/weltkugelV281Ownership.json";
import fritzArenaReceipt from "../src/data/fritzArenaOwnersV390.json";

const payload = await Bun.file(new URL("../public/mesh/regierungsviertel/lod2-prisms.json", import.meta.url)).json() as PrismPayload;
const viewerSource = await Bun.file(new URL("../src/ThreeViewer.tsx", import.meta.url)).text();

test("required south hall and its separate edge owner reach every fallback partition without affecting north or changed evidence", () => {
  const south = payload.buildings.find(building => building.id === "K0000BRX")!;
  const strip = payload.buildings.find(building => building.id === "64904393")!;
  const north = payload.buildings.find(building => building.id === "K0002SCt")!;
  expect(south).toBeDefined(); expect(strip).toBeDefined(); expect(north).toBeDefined();
  const changed = { ...south, h_dm: south.h_dm + 1 };
  const changedStrip = { ...strip, h_dm: strip.h_dm + 1 };
  const sources = [south, strip, north, changed, changedStrip];
  const partition = { initial: [], remaining: [sources], omitted: sources };
  const retained = createProgressiveBuildingCoverage(payload, partition);
  const replaced = createProgressiveBuildingCoverage(payload, partition, { potsdamerStationPhoto: true });
  for (const child of retained.children) expect(child.userData.visibleBuildingCount).toBe(5);
  for (const child of replaced.children) {
    expect(child.userData.sourceBuildingCount).toBe(5);
    expect(child.userData.visibleBuildingCount).toBe(3);
  }
  for (const root of [retained, replaced]) root.traverse(object => {
    if (!(object instanceof Mesh)) return;
    object.geometry.dispose();
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) material.dispose();
  });
});

// Suppressed source prisms already have authored hero geometry. They must not
// reappear as closed boxes (especially the two walk-through train stations).
function representable(building: PrismBuilding): boolean {
  // The precisely receipted false nine-metre fountain prism now has its
  // complete required fountain model. No neighbouring envelope is suppressed.
  const obsoleteFountain = weltkugelReceipt.previousPrisms.some(prior =>
    prior.id === building.id && JSON.stringify(prior) === JSON.stringify(building));
  const obsoleteArena = fritzArenaReceipt.owners.some(prior =>
    prior.id === building.id && JSON.stringify(prior) === JSON.stringify(building));
  return !obsoleteFountain && !obsoleteArena && !replacesStelePrism(building) && !isMehringplatzPrismV383(building) && building.ring.length >= 3 && !PRISM_SUPPRESSED_IDS.has(building.id) &&
    !isInterimOfficeFootprintSuppressed(building) &&
    !isFriedrichstrasseStationFootprintSuppressed(building) &&
    (PRISM_GLASSED_IDS.has(building.id) || !isHauptbahnhofFootprintSuppressed(building));
}

function meshes(root: Object3D): Mesh[] {
  const result: Mesh[] = [];
  root.traverseVisible((object) => { if (object instanceof Mesh) result.push(object); });
  return result;
}

function retainedBytes(root: Object3D): number {
  const buffers = new Set<ArrayBufferLike>();
  root.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    for (const attribute of Object.values(object.geometry.attributes)) buffers.add(attribute.array.buffer);
    if (object.geometry.index) buffers.add(object.geometry.index.array.buffer);
    if (object instanceof InstancedMesh) {
      buffers.add(object.instanceMatrix.array.buffer);
      if (object.instanceColor) buffers.add(object.instanceColor.array.buffer);
    }
  });
  return [...buffers].reduce((total, buffer) => total + buffer.byteLength, 0);
}

function packet(buildings: PrismBuilding[], index: number): Extract<ProgressiveWorldWorkerOutput, { type: "batch" }> {
  const exact = createIsometricCity(payload, null, null, null, {
    buildings, includeContext: false, smoothSurfaces: null,
  });
  const transfer = serializeObject3DForTransfer(exact);
  return {
    type: "batch", id: `buildings-${index + 1}`, kind: "buildings", build_ms: 0,
    replaces: `buildings-preview-${index + 1}`,
    object: structuredClone(transfer.object, { transfer: transfer.transfers }),
  };
}

function fixture(mobile = true) {
  // Small actual source footprints keep lifecycle tests fast while exercising
  // real LoD2 generation and transferred building materials.
  // Fixed source identities, not catalogue offsets that can later point at
  // deliberately replaced hero bodies. These four convex, hole-free source
  // roofs remain visible in both preview and exact generic construction.
  const sourceIds = ["1gG00048", "2ic0010I", "3kx0000q", "3jN0000r"];
  const buildings = sourceIds.map(id => payload.buildings.find(b => b.id === id)!);
  expect(buildings.map(b => b.id)).toEqual(sourceIds);
  expect(buildings.every(representable)).toBeTrue();
  const partition = { initial: [], remaining: [[buildings[0]], [buildings[1]]], omitted: buildings.slice(2) };
  const world = new Group();
  const coverage = createProgressiveBuildingCoverage(payload, partition);
  world.add(coverage);
  const previews = coverage.children.slice(1);
  const host = progressiveCoverageHost(viewerSource, world, mobile);
  function assertCoverage() {
    world.updateMatrixWorld(true);
    for (const [index, batch] of partition.remaining.entries()) {
      const exact = world.children.filter((child) => child.userData.progressiveWorldBatchId === `buildings-${index + 1}` && child.visible);
      expect(Number(previews[index].visible) + exact.length).toBe(1);
      // A downward ray must still encounter a real represented roof at the
      // mapped building location after every observable lifecycle transition.
      const building = batch[0];
      const x = building.ring.reduce((sum, point) => sum + point[0], 0) / building.ring.length / 10;
      const z = building.ring.reduce((sum, point) => sum + point[1], 0) / building.ring.length / 10;
      const ray = new Raycaster(new Vector3(x, 500, z), new Vector3(0, -1, 0));
      expect(ray.intersectObjects(meshes(world), false).length).toBeGreaterThan(0);
    }
    expect(coverage.children[0].visible).toBeTrue();
  }
  return { host, world, coverage, previews, partition, assertCoverage };
}

describe("complete buildings before worker refinement", () => {
  for (const mobile of [true, false]) {
    test(`${mobile ? "mobile" : "desktop"}: all source buildings have permanent colored envelopes within the memory budget`, () => {
      const partition = splitProgressiveBuildings(
        payload.buildings,
        mobile ? MOBILE_INITIAL_BUILDING_COUNT : DESKTOP_INITIAL_BUILDING_COUNT,
        buildingDetailProfile(mobile ? "mobile" : "full").batchSize,
        Number.POSITIVE_INFINITY,
      );
      const all = [...partition.initial, ...partition.omitted, ...partition.remaining.flat()];
      expect(all.length).toBe(payload.buildings.length);
      expect(new Set(all).size).toBe(payload.buildings.length);
      const coverage = createProgressiveBuildingCoverage(payload, partition);
      const host = progressiveCoverageHost(viewerSource, new Group().add(coverage), mobile);
      try {
        expect(coverage.children.length).toBe(1 + partition.remaining.length);
        const authored = new Set([
          "City West · fotografierte Fassaden",
          "The Ritz-Carlton · freitragendes Vordach (DEBE01YYK0003V2X)",
        ]);
        expect(meshes(coverage).filter(mesh => !authored.has(mesh.name)).length).toBeLessThanOrEqual(coverage.children.length);
        let represented = partition.initial.filter(representable).length;
        for (const [index, buildings] of [partition.omitted, ...partition.remaining].entries()) {
          const group = coverage.children[index];
          const visible = buildings.filter(representable);
          expect(group.userData.sourceBuildingCount).toBe(buildings.length);
          expect(group.userData.visibleBuildingCount).toBe(visible.length);
          represented += visible.length;
          if (visible.length === 0) { expect(group.children).toHaveLength(0); continue; }
          const shell = group.getObjectByName("LoD2 distant building shells") as Mesh;
          expect(shell).toBeInstanceOf(Mesh);
          expect(shell.geometry.index).not.toBeNull();
          expect(shell.geometry.getAttribute("color").count).toBe(shell.geometry.getAttribute("position").count);
          shell.updateWorldMatrix(true, false);
          // Accurate bounds keep the permanent envelopes drawable after a fast
          // jump to either end of every spatial source district.
          for (const building of [visible[0], visible[Math.floor(visible.length / 2)], visible.at(-1)!]) {
            const target = new Vector3(building.ring[0][0] / 10, building.y0_dm / 10, building.ring[0][1] / 10);
            const camera = new OrthographicCamera(-160, 160, 160, -160, 0.1, 10000);
            camera.position.copy(target).add(new Vector3(300, 300, 300));
            camera.lookAt(target); camera.updateMatrixWorld(true);
            const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
            expect(frustum.intersectsObject(shell)).toBeTrue();
          }
        }
        expect(represented).toBe(payload.buildings.filter(representable).length);
        expect(retainedBytes(coverage)).toBeLessThan(32 * 1024 * 1024);
        expect(partition.omitted).toHaveLength(0);
        expect(partition.remaining.every((batch) => batch.length <= buildingDetailProfile(mobile ? "mobile" : "full").batchSize)).toBeTrue();
        expect(host.acknowledged).toHaveLength(0);
      } finally { host.dispose(); }
    });
  }
});

describe("production preview replacement lifecycle", () => {
  test("complete geometry appears before CPU acknowledgement and a retired worker gets no late ACK", () => {
    for (const retire of [false,true]) {
      const world = new Group();
      const host = progressiveCoverageHost(viewerSource, world, true, true);
      const source = payload.buildings.find(b => b.id === "1gG00048")!;
      try {
        host.attach(packet([source],0));
        expect(world.children.some(n=>n.userData.progressiveWorldBatchId === "buildings-1")).toBe(true);
        expect(host.acknowledged).toHaveLength(0);
        if (retire) host.pause();
        host.finishBacking();
        expect(host.acknowledged).toEqual(retire ? [] : ["buildings-1"]);
      } finally { host.dispose(); }
    }
  });

  test("a settled district set ignores priority-only reordering while unfinished detail still reprioritizes", () => {
    const buildings: PrismBuilding[] = Array.from({ length: 3 }, (_, index) => ({
      id: `ordering-fixture-${index}`, class: 0, h_dm: 100, y0_dm: 0,
      ring: [[index * 4000, 80000], [index * 4000 + 100, 80000],
        [index * 4000 + 100, 80100], [index * 4000, 80100]],
    }));
    const partition = { initial: [], omitted: [], remaining: buildings.map((building) => [building]) };
    const coverage = createProgressiveBuildingCoverage(payload, partition);
    const world = new Group().add(coverage);
    const host = progressiveCoverageHost(viewerSource, world);
    try {
      const districts = buildingDetailDistricts(partition.remaining);
      host.runtime.mobileBuildingDistricts = districts;
      host.view(0, 8000, 1000);
      for (const [index, batch] of partition.remaining.entries()) host.attach(packet(batch, index));
      const wanted = host.runtime.mobileBuildingWanted!;
      const revision = host.runtime.mobileBuildingViewRevision!;
      host.attach({ type: "settled", viewRevision: revision });
      const resident = [...host.runtime.progressiveWorldBatches];
      let disposals = 0;
      for (const batch of resident) {
        for (const mesh of meshes(batch)) mesh.geometry.addEventListener("dispose", () => { disposals += 1; });
      }
      host.runtime.renderInvalidated = false;
      const reordered = selectBuildingDetailDistricts(districts, [800, 8000], [1280, 8000]);
      expect(reordered).not.toEqual(wanted);
      expect([...reordered].sort()).toEqual([...wanted].sort());
      host.view(800, 8000, 2000);
      expect(host.views).toHaveLength(1);
      expect(host.runtime.mobileBuildingViewRevision).toBe(revision);
      expect(host.runtime.mobileBuildingWanted).toBe(wanted);
      expect(host.runtime.progressiveWorldState).toBe("complete");
      expect(host.runtime.renderInvalidated).toBeFalse();
      expect(host.runtime.progressiveWorldBatches).toEqual(resident);
      expect(disposals).toBe(0);

      // With unfinished work, changing priority must still reach the worker;
      // equal membership is not enough to freeze its construction order.
      host.runtime.progressiveWorldState = "loading";
      host.view(800, 8000, 2300);
      expect(host.views).toHaveLength(2);
      expect(host.runtime.mobileBuildingViewRevision).toBe(revision + 1);
      expect(host.runtime.mobileBuildingWanted).toEqual(
        selectBuildingDetailDistricts(districts, [800, 8000]),
      );
      expect(host.runtime.progressiveWorldBatches).toEqual(resident);
      expect(disposals).toBe(0);
    } finally { host.dispose(); }
  });

  for (const mobile of [true, false]) test(`${mobile ? "mobile" : "desktop"}: fast travel restores source roofs before evicting distant detail and accepts its return`, () => {
    const buildings: PrismBuilding[] = Array.from({ length: 32 }, (_, index) => ({
      id: `stream-fixture-${index}`, class: 0, h_dm: 100, y0_dm: 0,
      ring: [[index * 4000, 80000], [index * 4000 + 100, 80000],
        [index * 4000 + 100, 80100], [index * 4000, 80100]],
    }));
    const partition = { initial: [], omitted: [], remaining: buildings.map((b) => [b]) };
    const coverage = createProgressiveBuildingCoverage(payload, partition);
    const world = new Group().add(coverage);
    const host = progressiveCoverageHost(viewerSource, world, mobile);
    try {
      host.runtime.mobileBuildingDistricts = buildingDetailDistricts(partition.remaining);
      host.view(0, 8000, 1000);
      expect(host.runtime.mobileBuildingWanted).toContain("buildings-1");
      expect(host.runtime.mobileBuildingWanted).not.toContain("buildings-32");
      for (let index = 0; index < 7; index += 1) host.attach(packet(partition.remaining[index], index));
      const original = host.runtime.progressiveWorldBatches[0];
      let disposed = false;
      meshes(original)[0].geometry.addEventListener("dispose", () => {
        disposed = true;
        expect(coverage.children[1].visible).toBeTrue();
      });
      host.view(12000, 8000, 2000);
      expect(disposed).toBeTrue();
      expect(host.runtime.mobileBuildingWanted).toContain("buildings-32");
      expect(host.runtime.progressiveWorldBatches).toHaveLength(mobile ? 5 : 0);
      host.attach(packet(partition.remaining[31], 31));
      expect(coverage.children[32].visible).toBeFalse();
      expect(coverage.children[1].visible).toBeTrue();
      const revision = host.runtime.mobileBuildingViewRevision!;
      host.attach({ type: "settled", viewRevision: revision - 1 });
      expect(host.runtime.progressiveWorldState).toBe("loading");
      expect(host.runtime.progressiveWorldInput?.surfacesComplete).not.toBeTrue();
      host.attach({ type: "settled", viewRevision: revision });
      expect(host.runtime.progressiveWorldState).toBe("complete");
      expect(host.terminated).toBe(0);
      expect(host.runtime.progressiveWorldInput).toBeDefined();
      expect(host.runtime.progressiveWorldInput?.surfacesComplete).toBeTrue();
      host.view(0, 8000, 3000);
      host.attach(packet(partition.remaining[0], 0));
      expect(coverage.children[1].visible).toBeFalse();
      expect(coverage.children[32].visible).toBe(!mobile); // mobile retains its bounded return-trip cache
      expect(host.runtime.progressiveWorldBatches).toHaveLength(mobile ? 7 : 1);
    } finally { host.dispose(); }
  });

  test("a quick reversal reuses cached exact geometry without reupload or disposal", () => {
    const buildings: PrismBuilding[] = Array.from({length: 40}, (_, index) => ({
      id: `cache-${index}`, class: 0, h_dm: 100, y0_dm: 0,
      ring: [[index * 4000, 80000], [index * 4000 + 100, 80000],
        [index * 4000 + 100, 80100], [index * 4000, 80100]],
    }));
    const partition = { initial: [], omitted: [], remaining: buildings.map(b => [b]) };
    const coverage = createProgressiveBuildingCoverage(payload, partition);
    const host = progressiveCoverageHost(viewerSource, new Group().add(coverage));
    try {
      host.runtime.mobileBuildingDistricts = buildingDetailDistricts(partition.remaining);
      host.view(0, 8000, 1000);
      host.attach(packet(partition.remaining[0], 0));
      const original = host.runtime.progressiveWorldBatches[0];
      let disposals = 0;
      meshes(original)[0].geometry.addEventListener("dispose", () => disposals++);
      host.view(12000, 8000, 2000);
      expect(host.runtime.mobileBuildingWanted).not.toContain("buildings-1");
      expect(host.runtime.progressiveWorldBatches).toContain(original);
      expect(coverage.children[1].visible).toBeFalse();
      host.view(0, 8000, 3000);
      expect(host.runtime.mobileBuildingWanted).toContain("buildings-1");
      expect((host.views.at(-1) as {retainedBatchIds: string[]}).retainedBatchIds).toContain("buildings-1");
      expect(host.runtime.progressiveWorldBatches).toEqual([original]);
      expect(disposals).toBe(0);
      expect(host.acknowledged).toEqual(["buildings-1"]);
    } finally {host.dispose();}
  });

  test("a district finishing after the camera left is acknowledged without hiding the envelope", () => {
    const f = fixture();
    try {
      f.host.runtime.mobileBuildingWanted = ["buildings-2"];
      f.host.attach(packet(f.partition.remaining[0], 0));
      expect(f.host.acknowledged).toEqual(["buildings-1"]);
      expect(f.host.runtime.progressiveWorldBatches).toHaveLength(0);
      f.assertCoverage();
      f.host.attach(packet(f.partition.remaining[1], 1));
      f.assertCoverage();
    } finally { f.host.dispose(); }
  });

  for (const mode of ["day", "night", "snowstorm", "schwellenraum"] as VisualMode[]) {
    test(`${mode}: relights and attaches exact geometry before hiding its fallback`, () => {
      const f = fixture();
      try {
        f.host.runtime.lightingMode = mode;
        setIsoNightPresentation(f.world, mode === "night", true, mode);
        f.assertCoverage();
        let additions = 0;
        f.world.addEventListener("childadded", ({ child }) => {
          if (!child.userData.progressiveWorldBatch) return;
          additions += 1;
          const index = Number(child.userData.progressiveWorldBatchId.split("-").at(-1)) - 1;
          expect(f.previews[index].visible).toBeTrue();
          expect(child.parent).toBe(f.world);
          const bodies = child.getObjectByName("LoD2 prism buildings") as Mesh;
          expect(bodies).toBeInstanceOf(Mesh);
          expect(bodies.material).toBe(mode === "night" ? bodies.userData.nightMaterial : mode === "schwellenraum" ? bodies.userData.schwellenraumMaterial : bodies.userData.dayMaterial);
        });
        for (const [index, buildings] of f.partition.remaining.entries()) {
          f.host.attach(packet(buildings, index));
          f.assertCoverage();
        }
        expect(additions).toBe(2);
        expect(f.host.acknowledged).toEqual(["buildings-1", "buildings-2"]);
        f.host.attach({ type: "complete", batches: 2, build_ms: 0, pretriangulated: false });
        expect(f.host.runtime.progressiveWorldState).toBe("complete");
        f.assertCoverage();
        expect(progressiveWorldTransition("minecraft", "complete")).toBe("none");
      } finally { f.host.dispose(); }
    });
  }

  for (const mobile of [true, false]) test(`${mobile ? "mobile" : "desktop"}: background/Minecraft pause retains exact roofs and restart requests only missing batches`, () => {
    const f = fixture(mobile);
    let disposals = 0;
    try {
      f.host.attach(packet(f.partition.remaining[0], 0));
      const batch = f.host.runtime.progressiveWorldBatches[0];
      const geometry = meshes(batch)[0].geometry;
      geometry.addEventListener("dispose", () => {
        disposals += 1;
      });
      expect(progressiveWorldTransition("minecraft", "loading")).toBe("pause");
      f.host.pause();
      expect(disposals).toBe(0);
      expect(batch.parent).toBe(f.world);
      expect(meshes(batch)[0].geometry).toBe(geometry);
      expect(f.previews[0].visible).toBeFalse();
      expect(f.host.runtime.progressiveWorldBatches).toEqual([batch]);
      expect(f.host.runtime.progressiveWorldState).toBe("idle");
      f.assertCoverage();
      f.host.restart();
      expect(f.host.builds[0].completedBatchIds).toEqual(["buildings-1"]);
      expect(f.host.builds[0].detailProfile).toBe(mobile ? "mobile" : "full");
      f.host.attach(packet(f.partition.remaining[1], 1));
      f.assertCoverage();
      expect(f.host.runtime.progressiveWorldBatches).toHaveLength(2);
      f.host.pause();
      expect(disposals).toBe(0);
      f.assertCoverage();
      f.host.restart();
      expect(f.host.builds[1].completedBatchIds).toEqual(["buildings-1", "buildings-2"]);
      f.host.attach({ type: "complete", batches: 0, build_ms: 0, pretriangulated: false });
      expect(f.host.runtime.progressiveWorldState).toBe("complete");
      expect(f.host.runtime.progressiveWorldBatches[0]).toBe(batch);
      f.assertCoverage();
    } finally { f.host.dispose(); }
    expect(disposals).toBe(1);
  });

  test("worker startup failure waits between attempts and a later lifecycle signal restores the same city", () => {
    const f = fixture();
    try {
      f.host.unavailable();
      for (const delay of [1_000, 4_000, 16_000]) {
        expect(f.host.runtime.progressiveWorldState).toBe("waiting");
        f.host.recover(); f.host.recover();
        expect(f.host.timers.size).toBe(1);
        expect(f.host.nextTimeout()).toBe(delay);
        expect(f.host.runtime.progressiveWorldState).toBe("loading");
        f.host.fail();
      }
      expect(f.host.timers.size).toBe(0);
      expect(f.host.runtime.progressiveWorldState).toBe("failed");
      expect(f.host.deferredStarts).toBe(1);
      expect(f.host.warnings).toHaveLength(1);
      f.host.recover();
      expect(f.host.nextTimeout()).toBe(1_000);
      expect(f.host.builds).toHaveLength(4);
      expect(f.host.runtime.isoWorld).toBe(f.world);
      f.assertCoverage();
    } finally { f.host.dispose(); }
  });

  for (const mobile of [false, true]) {
    test(`${mobile ? "mobile" : "desktop"}: an unreadable Worker transfer waits and resumes only missing detail`, () => {
      const f = fixture(mobile);
      try {
        f.host.attach(packet(f.partition.remaining[0], 0));
        f.host.pause();
        const input = f.host.runtime.progressiveWorldInput;
        if (input.detailProfile === "mobile") {
          input.mobileSource = {
            prisms: { ...payload, buildings: [] }, defaultWanted: ["buildings-1"], packets: new Map(),
            chancelleryCanopySourceV289: false, moabitMitteV300: false, westKiezV302: false,
            historicDomV288: false, potsdamerCorridorV288: false, stationPhotoAdmitted: false, northPavilionAdmitted: false,
          };
        }
        f.host.restart();
        const physical = f.host.worker;
        const lateError = physical.onmessageerror!;
        lateError(new MessageEvent("messageerror"));
        expect(physical.onmessageerror).toBeNull();
        expect(f.host.runtime.progressiveWorldState).toBe("waiting");
        expect(f.host.nextTimeout()).toBe(1_000);
        lateError(new MessageEvent("messageerror"));
        expect(f.host.timers.size).toBe(0);
        expect(f.host.runtime.progressiveWorldState).toBe("loading");
        expect(f.host.runtime.progressiveWorldInput).toBe(input);
        expect(f.host.builds[1].completedBatchIds).toEqual(["buildings-1"]);
        f.assertCoverage();
      } finally { f.host.dispose(); }
    });
  }

  test("background, replaced input and disposal prevent a delayed worker restart", () => {
    const f = fixture();
    try {
      f.host.fail();
      f.host.document.hidden = true;
      f.host.nextTimeout();
      expect(f.host.builds).toHaveLength(0);
      f.host.document.hidden = false;
      f.host.recover();
      f.host.runtime.progressiveWorldInput = { ...f.host.runtime.progressiveWorldInput };
      f.host.nextTimeout();
      expect(f.host.builds).toHaveLength(0);
      f.host.recover();
      const stale = [...f.host.timers.values()][0].run;
      f.host.dispose();
      stale();
      expect(f.host.timers.size).toBe(0);
      expect(f.host.builds).toHaveLength(0);
    } finally { if (!f.host.runtime.disposed) f.host.dispose(); }
  });

  for (const failure of ["decode", "acknowledgement", "worker"]) {
    test(`${failure} failure retains successful roofs and unreplaced distant coverage`, () => {
      const f = fixture();
      try {
        f.host.attach(packet(f.partition.remaining[0], 0));
        if (failure === "decode") {
          const message = packet(f.partition.remaining[1], 1);
          message.object = null as unknown as typeof message.object;
          f.host.attach(message);
        } else if (failure === "acknowledgement") {
          f.host.failAcknowledgement();
          f.host.attach(packet(f.partition.remaining[1], 1));
        } else f.host.fail();
        expect(f.host.runtime.progressiveWorldState).toBe("waiting");
        expect(f.host.runtime.progressiveWorldWorker).toBeUndefined();
        expect(f.host.warnings).toHaveLength(0);
        const published = [...f.host.runtime.progressiveWorldBatches];
        const input = f.host.runtime.progressiveWorldInput;
        expect(f.host.nextTimeout()).toBe(1_000);
        expect(f.host.runtime.progressiveWorldInput).toBe(input);
        expect(f.host.builds[0].completedBatchIds).toEqual(failure === "acknowledgement"
          ? ["buildings-1", "buildings-2"] : ["buildings-1"]);
        expect(f.host.runtime.progressiveWorldBatches).toEqual(published);
        f.assertCoverage();
      } finally { f.host.dispose(); }
    });
  }
});


test("startup owns each completed district between cancellable construction steps", () => {
  const source: PrismPayload = payload;
  const districts = source.buildings.slice(0, 3).map(building => [building]);
  const owner = new Group();
  const partial = createProgressiveBuildingCoverageSteps(source,
    { initial: [], remaining: districts, omitted: [] }, {}, coverage => owner.add(coverage));
  expect(owner.children).toHaveLength(0);
  const first = partial.next();
  expect(first.done).toBe(false);
  const coverage = owner.children[0];
  expect(coverage.children.map(child => child.name)).toEqual([
    "Permanent distant building coverage", "Building refinement fallback 1",
  ]);
  partial.return(coverage as Group);
  expect(partial.next().done).toBe(true);
  expect(coverage.children).toHaveLength(2);
});

function mobileRouteFixture() {
  const buildings = Array.from({ length: 35 }, (_, i) => ({
    id: `parked-preview-${i}`, class: 0, y0_dm: 0, h_dm: 100,
    ring: [[i * 4000, 80000], [i * 4000 + 80, 80000], [i * 4000, 80080]],
  }));
  const partition = { initial: [], omitted: [], remaining: buildings.map(b => [b]) };
  const world = new Group().add(createProgressiveBuildingCoverage(payload, partition));
  const host = progressiveCoverageHost(viewerSource, world);
  host.runtime.mobileBuildingDistricts = buildingDetailDistricts(partition.remaining);
  return { host, partition };
}

test("moving during a worker outage requests the latest view when the retry becomes due", () => {
  const { host, partition } = mobileRouteFixture();
  try {
    host.view(0, 8000, 1000);
    const initial = host.runtime.mobileBuildingWanted!;
    const index = Number(initial[0].slice("buildings-".length)) - 1;
    host.attach(packet(partition.remaining[index], index));
    host.fail();
    host.view(12800, 8000, 2000);
    expect(host.runtime.mobileBuildingWanted).not.toEqual(initial);
    expect(host.builds).toHaveLength(0);
    expect(host.scheduled).toBe(0);
    expect(host.timers.size).toBe(1);
    expect(host.nextTimeout()).toBe(1_000);
    expect(host.builds[0]).toMatchObject({
      requestedBatchIds: host.runtime.mobileBuildingWanted,
      viewRevision: host.runtime.mobileBuildingViewRevision,
      completedBatchIds: host.runtime.progressiveWorldBatches.map(batch => batch.userData.progressiveWorldBatchId),
    });
  } finally { host.dispose(); }
});

test("a settled mobile worker releases its realm and reopens only for missing selected geometry", () => {
  const { host, partition } = mobileRouteFixture();
  try {
    host.view(0, 8000, 1000);
    const wanted = host.runtime.mobileBuildingWanted!;
    for (const id of wanted) {
      const i = Number(id.replace("buildings-", "")) - 1;
      host.attach(packet(partition.remaining[i], i));
    }
    const source = {
      prisms: { ...payload, buildings: [] }, defaultWanted: [...wanted], packets: new Map<string, string>(),
      chancelleryCanopySourceV289: false, moabitMitteV300: false, westKiezV302: false, historicDomV288: false,
      potsdamerCorridorV288: false, stationPhotoAdmitted: false, northPavilionAdmitted: false,
    };
    host.attach({ type: "settled", viewRevision: host.runtime.mobileBuildingViewRevision!, mobileSource: source });
    expect(host.terminated).toBe(1);
    expect(host.runtime.progressiveWorldWorker).toBeUndefined();
    expect(host.runtime.progressiveWorldState).toBe("complete");
    expect(host.runtime.progressiveWorldBatches.length).toBe(wanted.length);
    host.view(0, 8000, 2000);
    expect(host.scheduled).toBe(0);
    host.view(12800, 8000, 3000);
    expect(host.scheduled).toBe(1);
    expect(host.runtime.progressiveWorldState).toBe("idle");
    host.restart();
    expect(host.builds).toHaveLength(1);
    expect(host.builds[0]).toMatchObject({ mobileSource: source, surfacesComplete: true,
      requestedBatchIds: host.runtime.mobileBuildingWanted });
  } finally { host.dispose(); }
});
