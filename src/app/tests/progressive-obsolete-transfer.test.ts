import { expect, test } from "bun:test";
import { BoxGeometry, Group, Mesh, MeshBasicMaterial } from "three";
import type { ProgressiveWorldWorkerOutput } from "../src/progressiveWorld";
import { serializeObject3DForTransfer } from "../src/transferableObject3D";
import { createProgressiveUploadPacer } from "../src/progressiveUploadPacer";
import { progressiveCoverageHost } from "./helpers/progressiveCoverageHost";

type Batch = Extract<ProgressiveWorldWorkerOutput, { type: "batch" }>;
const viewerSource = await Bun.file(new URL("../src/ThreeViewer.tsx", import.meta.url)).text();

function fixture(deferBacking = false) {
  const world = new Group(), coverage = new Group();
  coverage.name = "Startup complete building coverage";
  const previews = [1, 2].map(index => {
    const preview = new Mesh(new BoxGeometry(10, 10, 10), new MeshBasicMaterial());
    preview.userData.progressiveBuildingPreviewId = `buildings-preview-${index}`;
    coverage.add(preview);
    return preview;
  });
  world.add(coverage);
  const host = progressiveCoverageHost(viewerSource, world, false, deferBacking);
  const disposals: string[] = [];
  const watch = (mesh: Mesh, id: string) => {
    mesh.geometry.addEventListener("dispose", () => disposals.push(`${id}:geometry`));
    (mesh.material as MeshBasicMaterial).addEventListener("dispose", () => disposals.push(`${id}:material`));
  };
  previews.forEach((preview, index) => watch(preview, `preview-${index + 1}`));
  return { world, previews, host, disposals, watch };
}

function packet(id: string, kind: Batch["kind"] = "buildings"): Batch {
  const source = new Mesh(new BoxGeometry(10, 10, 10), new MeshBasicMaterial());
  const transfer = serializeObject3DForTransfer(new Group().add(source));
  const object = structuredClone(transfer.object, { transfer: transfer.transfers });
  source.geometry.dispose();
  source.material.dispose();
  return { type: "batch", id, kind, build_ms: 0,
    replaces: kind === "buildings" ? id.replace("buildings-", "buildings-preview-") : undefined, object };
}

/** Reading this payload would enter the production decoder and fail the test. */
function unreadPacket(id: string, kind: Batch["kind"] = "buildings"): Batch {
  return { type: "batch", id, kind, build_ms: 0,
    replaces: id.replace("buildings-", "buildings-preview-"),
    get object(): Batch["object"] { throw new Error("Obsolete transfer payload was read"); } };
}

test("stale building packets ACK without decoding, disposing or changing their fallback", () => {
  const f = fixture();
  try {
    f.host.runtime.mobileBuildingWanted = ["buildings-2"];
    f.host.attach(unreadPacket("buildings-1"));
    expect(f.host.acknowledged).toEqual(["buildings-1"]);
    expect(f.host.warnings).toEqual([]);
    expect(f.host.runtime.progressiveWorldBatches).toEqual([]);
    expect(f.previews.every(preview => preview.visible)).toBeTrue();
    expect(f.world.children).toHaveLength(1);
    expect(f.host.runtime.renderInvalidated).toBeFalse();
    expect(f.disposals).toEqual([]);
  } finally { f.host.dispose(); }
  expect(f.disposals.sort()).toEqual([
    "preview-1:geometry", "preview-1:material", "preview-2:geometry", "preview-2:material",
  ]);
});

test("duplicate transfers preserve the attached exact object and its hidden fallback", () => {
  for (const kind of ["buildings", "surfaces"] as const) {
    const f = fixture(), id = kind === "buildings" ? "buildings-1" : "surface-fixture";
    try {
      f.host.attach(packet(id, kind));
      const exact = f.host.runtime.progressiveWorldBatches[0];
      f.watch(exact.children[0] as Mesh, "exact");
      f.host.attach(unreadPacket(id, kind));
      expect(f.host.acknowledged).toEqual([id, id]);
      expect(f.host.warnings).toEqual([]);
      expect(f.host.runtime.progressiveWorldBatches).toHaveLength(1);
      expect(f.host.runtime.progressiveWorldBatches[0]).toBe(exact);
      expect(exact.parent).toBe(f.world);
      expect(f.previews[0].visible).toBe(kind !== "buildings");
      expect(f.disposals).toEqual([]);
    } finally { f.host.dispose(); }
    expect(f.disposals.filter(id => id.startsWith("exact:"))).toEqual(["exact:geometry", "exact:material"]);
  }
});

test("failed stale ACK keeps successful exact geometry and unreplaced coverage", () => {
  const f = fixture();
  try {
    f.host.runtime.mobileBuildingWanted = ["buildings-2"];
    f.host.attach(packet("buildings-2"));
    const exact = f.host.runtime.progressiveWorldBatches[0];
    f.watch(exact.children[0] as Mesh, "exact");
    f.host.failAcknowledgement();
    f.host.attach(unreadPacket("buildings-1"));
    expect(f.host.acknowledged).toEqual(["buildings-2"]);
    expect(f.host.terminated).toBe(1);
    expect(f.host.warnings).toHaveLength(0);
    expect(f.host.runtime.progressiveWorldState).toBe("waiting");
    expect(f.host.runtime.progressiveWorldWorker).toBeUndefined();
    expect(exact.parent).toBe(f.world);
    expect(f.previews.map(preview => preview.visible)).toEqual([true, false]);
    expect(f.disposals).toEqual([]);
  } finally { f.host.dispose(); }
});

test("wanted building and new surface transfers still decode and wait for backing before ACK", () => {
  for (const kind of ["buildings", "surfaces"] as const) {
    const f = fixture(true), id = kind === "buildings" ? "buildings-1" : "surface-fixture";
    try {
      f.host.runtime.mobileBuildingWanted = ["buildings-1"];
      const message = packet(id, kind), object = message.object;
      let reads = 0;
      Object.defineProperty(message, "object", { get: () => { reads++; return object; } });
      f.world.addEventListener("childadded", ({ child }) => {
        if (child.userData.progressiveWorldBatchId === id) expect(f.previews[0].visible).toBeTrue();
      });
      f.host.attach(message);
      expect(reads).toBe(1);
      expect(f.host.runtime.progressiveWorldBatches).toHaveLength(1);
      expect(f.previews[0].visible).toBe(kind !== "buildings");
      expect(f.host.acknowledged).toEqual([]);
      f.host.finishBacking();
      expect(f.host.acknowledged).toEqual([id]);
      expect(f.host.warnings).toEqual([]);
      expect(f.disposals).toEqual([]);
    } finally { f.host.dispose(); }
  }
});


test("the attached touch mesh is visible immediately and only the current worker receives its GPU-paced ACK", () => {
  for (const replaceWorker of [false, true]) {
    const f = fixture(true);
    try {
      let completed = 3;
      const pacer = createProgressiveUploadPacer({
        get nextFrame() { return completed + 1; },
        frameComplete: frame => frame <= completed,
      }, () => 0);
      Object.assign(f.host.runtime, {
        firstCityFrameRendered: true, presentationReady: true, progressiveUploadPacer: pacer,
      });
      const message = packet("buildings-1");
      message.transferBytes = 2_000_000;
      f.host.attach(message);
      expect(f.host.runtime.progressiveWorldBatches[0].parent).toBe(f.world);
      expect(f.previews[0].visible).toBeFalse();
      f.host.finishBacking();
      expect(f.host.acknowledged).toEqual([]);
      if (replaceWorker) Object.assign(f.host.runtime, {progressiveWorldWorker: {}});
      completed = 4;
      pacer.advance();
      expect(f.host.acknowledged).toEqual(replaceWorker ? [] : ["buildings-1"]);
    } finally { f.host.dispose(); }
  }
});

test("a parked batch awaiting GPU credit releases its transferred packet", async () => {
  const f = fixture(true);
  try {
    const pacer = createProgressiveUploadPacer({nextFrame: 1, frameComplete: () => false}, () => 0);
    Object.assign(f.host.runtime, {coarsePointer: true, firstCityFrameRendered: true, presentationReady: true, progressiveUploadPacer: pacer});
    function transfer() {
      const message = packet("buildings-1");
      message.transferBytes = 2_000_000;
      const geometry = message.object.children[0].geometry!;
      geometry.userData.exactIndexPending = false;
      const packetRef = new WeakRef(message);
      const transferredPositions = new WeakRef(geometry.attributes.position.array);
      f.host.attach(message);
      const mesh = f.host.runtime.progressiveWorldBatches[0].children[0] as Mesh;
      expect(mesh.geometry.getAttribute("position").array === geometry.attributes.position.array).toBeFalse();
      return {packetRef, transferredPositions};
    }
    const {packetRef, transferredPositions} = transfer();
    // Both independent worker lanes may be awaiting GPU credit. Advance the
    // second one so JSC's conservative roots from the last interleave call
    // cannot be mistaken for a reference owned by the first receipt.
    const surface = packet("surface-fixture", "surfaces");
    surface.transferBytes = 2_000_000;
    surface.object.children[0].geometry!.userData.exactIndexPending = false;
    f.host.attach(surface);
    f.host.finishBacking();
    // WeakRef targets stay live through the current job. Give the JS engine
    // separate collection turns for the packet and its backing views.
    for (let turn = 0; turn < 3; turn++) {
      await new Promise(resolve => setTimeout(resolve, 0));
      Bun.gc(true);
    }
    expect(packetRef.deref()).toBeUndefined();
    expect(transferredPositions.deref()).toBeUndefined();
    const mesh = f.host.runtime.progressiveWorldBatches[0].children[0] as Mesh;
    expect(mesh.geometry.getAttribute("position").count).toBe(24);
    expect(f.host.acknowledged).toEqual([]);
    expect(f.host.runtime.progressiveWorldBatches[0].parent).toBe(f.world);
  } finally { f.host.dispose(); }
});

test("normal mobile startup retains the verified district input across a hidden-tab pause and resumes the exact source", () => {
  const world = new Group(), host = progressiveCoverageHost(viewerSource, world, true);
  try {
    host.pause();
    const input = host.runtime.progressiveWorldInput;
    if (!input || input.detailProfile !== "mobile") throw Error("missing mobile fixture");
    input.surfaceTerrain = {cell_m:1, grid:{min_x_idx:0,min_z_idx:0}, ground_height:{cols:1,rows:1,stride_cells:1,y_dm:new Int16Array([0])}} as any;
    host.restart();
    expect(host.builds[0]).toMatchObject({externalRoadFrames:true,surfacePreludeComplete:false});
    const receipt={prisms:{buildings:[]},packets:new Map(),defaultWanted:[]} as any;
    (host.worker as any).onmessage({data:{type:"buildings-settled",mobileSource:receipt,viewRevision:0}});
    expect(input.mobileSource).toBe(receipt);
    const before = (host.runtime as any).mobileRoadSnapshot;
    host.pause();
    expect(host.runtime.progressiveWorldState).toBe("idle");
    expect(host.runtime.progressiveWorldWorker).toBeUndefined();
    host.restart();
    expect(host.builds[1]).toMatchObject({externalRoadFrames:true,mobileSource:receipt});
    expect((host.runtime as any).mobileRoadSnapshot).toBe(before);
    expect(host.warnings).toEqual([]);
  } finally { host.pause(); host.dispose(); }
});
