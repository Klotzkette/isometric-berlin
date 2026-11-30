import { registerMittePathPreviewsV375 } from "../src/mittePathArrivalV375";
import { expect, test } from "bun:test";
import { BoxGeometry, Group, InstancedMesh, Mesh, MeshBasicMaterial } from "three";
import { arrivalRoadIdsV376 } from "../src/arrivalRoadRangesV376";
import { createArrivalRoadViewV376, type ArrivalRoadV376 } from "../src/arrivalRoadViewV376";
import { progressiveCoverageHost } from "./helpers/progressiveCoverageHost";
import type { ProgressiveWorldWorkerOutput } from "../src/progressiveWorld";

const source = await Bun.file(new URL("../src/ThreeViewer.tsx", import.meta.url)).text();

function fixture() {
  const world = new Group();
  const sourceAbort = new AbortController();
  let visible = true;
  let releaseFirst: (() => void) | undefined;
  let fetches = 0, live = 0, maximum = 0;
  const signals: AbortSignal[] = [];
  const gate = new Promise<void>(resolve => { releaseFirst = resolve; });
  const removed = new Set<Group>();
  const adopted: string[] = [];
  const view = createArrivalRoadViewV376({
    signal: sourceAbort.signal, active: () => visible,
    attached: () => new Set(world.children.map(child => child.name)),
    async *load(x, z, completed, signal) {
      fetches++;
      signals.push(signal);
      maximum = Math.max(maximum, ++live);
      try {
        if (fetches === 1) await gate;
        for (const id of arrivalRoadIdsV376(x, z)) {
          if (!completed.has(id)) yield { id, root: new Group() };
        }
      } finally { live--; }
    },
    async attach({ id, root }) { root.name = id; world.add(root); },
    adopt(id) { adopted.push(id); },
    remove(root) { expect(removed.has(root)).toBe(false); removed.add(root); root.removeFromParent(); },
  });
  return { world, sourceAbort, view, removed, adopted, release: () => releaseFirst!(),
    visible(value: boolean) { visible = value; }, signals, get fetches() { return fetches; }, get peak() { return maximum; } };
}

test("an opening arrival is ready before publication and the worker's adopted IDs survive subsequent jumps", async () => {
  const f = fixture();
  try {
    f.view.update(-3306, 726, 100);
    f.release();
    await f.view.opening();
    expect(f.world.children).toHaveLength(0);
    f.view.activate();
    const initial = f.world.children.slice(0, 2).map(child => child.name);
    expect(initial).toEqual(["restored-asphalt--7-1", "restored-paving--7-1"]);
    for (const id of initial) { f.view.adopt(id); f.view.adopt(id); }
    expect(f.adopted).toEqual(initial);
    for (const [i, x] of [512, 1024, 1536].entries()) {
      f.view.update(x, 0, 400 + 300 * i);
      await f.view.opening();
      const ids = arrivalRoadIdsV376(x, 0);
      expect(ids).toHaveLength(8);
      expect(f.world.children.map(item => item.name).sort()).toEqual([...initial, ...ids].sort());
    }
    expect(f.peak).toBe(1);
  } finally { f.view.stop(); }
});

test("rapid jumps discard stale delivered geometry and darkness or hidden-tab interruption retries the same destination", async () => {
  const f = fixture();
  try {
    f.view.update(-3306, 726, 100);
    f.view.activate();
    f.view.update(-2646, 1554, 400);
    f.visible(false);
    f.release();
    await f.view.opening();
    expect(f.world.children).toHaveLength(0);
    expect(f.removed.size).toBeGreaterThan(0);
    f.visible(true);
    f.view.update(-2646, 1554, performance.now() + 10_000);
    await f.view.opening();
    expect(f.world.children.map(item => item.name).sort()).toEqual(arrivalRoadIdsV376(-2646, 1554).sort());
    expect(f.peak).toBe(1);
  } finally { f.view.stop(); }
});

test("changing the priority of the same four cells keeps exact roads already in flight", async () => {
  const previous = arrivalRoadIdsV376(440, 480);
  const next = arrivalRoadIdsV376(480, 440);
  expect(previous).not.toEqual(next);
  expect(previous.slice().sort()).toEqual(next.slice().sort());
  const f = fixture();
  try {
    f.view.activate();
    f.view.update(440, 480, 100);
    f.view.update(480, 440, 400);
    expect(f.signals[0].aborted).toBe(false);
    f.release();
    await f.view.opening();
    expect(f.fetches).toBe(1);
    expect(f.world.children.map(item => item.name).sort()).toEqual(next.sort());
  } finally { f.view.stop(); }
});

test("suspension aborts an arrival immediately and resumes the same camera after that query drains", async () => {
  const f = fixture();
  try {
    const x = -2646, z = 1554, now = performance.now() + 100;
    f.view.activate();
    f.view.update(x, z, now);
    f.visible(false);
    f.view.suspend();
    expect(f.signals[0].aborted).toBe(true);
    f.visible(true);
    f.view.update(x, z, now + 150);
    expect(f.fetches).toBe(1);
    f.release();
    await f.view.opening();
    expect(f.world.children).toHaveLength(0);
    f.view.update(x, z, now + 300);
    await f.view.opening();
    expect(f.fetches).toBe(2);
    expect(f.world.children.map(item => item.name).sort()).toEqual(arrivalRoadIdsV376(x, z).sort());
    expect(f.peak).toBe(1);
  } finally { f.view.stop(); }
});

test("unmount cancels the outstanding arrival and releases its unowned geometry", async () => {
  const f = fixture();
  f.view.update(0, 0, 100);
  f.sourceAbort.abort();
  f.release();
  await f.view.opening();
  f.view.activate();
  expect(f.world.children).toHaveLength(0);
  expect(f.removed.size).toBe(8);
});

test("expanded post-presentation reads keep an in-flight opening and retire obsolete roads on an orbit around the same target", async () => {
  const near = arrivalRoadIdsV376(0, 0), ahead = "restored-kerbs-0-1", behind = "restored-kerbs-0--1";
  let selection: readonly string[] = [...near, ahead], open!: () => void;
  const opening = new Promise<void>(resolve => { open = resolve; });
  const resident = new Map<string, Group>(), signals: AbortSignal[] = [];
  const view = createArrivalRoadViewV376({
    signal: new AbortController().signal, active: () => true,
    attached: () => new Set(resident.keys()), visibleIds: () => selection,
    async *load(_x, _z, completed, signal, ids) {
      signals.push(signal);
      if (signals.length === 1) await opening;
      for (const id of ids) if (!completed.has(id)) yield { id, root: new Group() };
    },
    async attach({ id, root }) { root.name = id; resident.set(id, root); },
    remove(root) { if (resident.get(root.name) === root) resident.delete(root.name); },
    adopt() {},
  });
  try {
    view.update(0, 0, 100);
    view.activate();
    view.update(0, 0, 300);
    expect(signals[0].aborted).toBeFalse();
    open();
    await view.opening(); await view.opening();
    expect([...resident.keys()]).toEqual([...near, ahead]);
    selection = [...near, behind];
    view.update(0, 0, 500);
    await view.opening();
    expect([...resident.keys()]).toEqual([...near, behind]);
    expect(signals.length).toBe(3);
    selection = selection.toReversed();
    view.update(0, 0, 700);
    expect(signals.length).toBe(3);
  } finally { view.stop(); }
});

test("jumps immediately free unadopted roads even when the new view yields no geometry", async () => {
  for (const destination of ["outside", "already attached", "empty source"] as const) {
    const world = new Group(), disposed = new Set<Group>();
    const first = arrivalRoadIdsV376(0, 0);
    const nextX = destination === "outside" ? 12_000 : 4_000;
    const next = arrivalRoadIdsV376(nextX, 0);
    const view = createArrivalRoadViewV376({
      signal: new AbortController().signal, active: () => true,
      attached: () => new Set(world.children.map(o => o.name)),
      async *load(x) { if (x === 0) for (const id of first) yield {id, root: new Group()}; },
      async attach({id, root}) { root.name = id; world.add(root); },
      remove(root) { expect(disposed.has(root)).toBeFalse(); disposed.add(root); root.removeFromParent(); },
      adopt() {},
    });
    try {
      view.activate();
      view.update(0, 0, 100);
      await view.opening();
      const adopted = world.children[0] as Group;
      view.adopt(adopted.name);
      if (destination === "already attached") for (const id of next) {
        const resident = new Group(); resident.name = id; world.add(resident);
      }
      view.update(nextX, 0, 300);
      expect(disposed.size).toBe(first.length - 1);
      expect(adopted.parent).toBe(world);
      expect(world.children.length).toBe(1 + (destination === "already attached" ? next.length : 0));
      await view.opening();
      expect(disposed.size).toBe(first.length - 1);
    } finally { view.stop(); }
  }
});

test("ordinary worker ACK, material switching and resume reuse a camera-attached road exactly once", async () => {
  const world = new Group();
  const host = progressiveCoverageHost(source, world, false);
  const id = "restored-asphalt--6-3", root = new Group();
  const mesh = new Mesh(new BoxGeometry(2, 1, 2), new MeshBasicMaterial());
  mesh.userData.dayMaterial = mesh.material;
  mesh.userData.nightMaterial = new MeshBasicMaterial({ color: 0x232323 });
  root.add(mesh);
  const road: ArrivalRoadV376 = { id, root };
  host.runtime.lightingMode = "night";
  try {
    await host.arrival(road);
    expect(mesh.material).toBe(mesh.userData.nightMaterial);
    expect(mesh.geometry.userData.losslessStaticBacking).toBe(true);
    expect(host.runtime.progressiveWorldBatches).toEqual([root]);
    expect(host.acknowledged).toHaveLength(0);
    const duplicate = { type: "batch", kind: "surfaces", id, get object() {
      throw new Error("Already visible road decoded a second time"); } } as Extract<ProgressiveWorldWorkerOutput, { type: "batch" }>;
    await host.attach(duplicate);
    expect(host.acknowledged).toEqual([id]);
    expect(world.children).toEqual([root]);
    host.pause();
    host.restart();
    expect(host.builds.at(-1)?.completedBatchIds).toContain(id);
  } finally { host.dispose(); }
});

test("temporary paving restores its exact Mitte fragment on eviction and retires it once on worker adoption", async () => {
  const world = new Group();
  const slabs = new InstancedMesh(new BoxGeometry(), new MeshBasicMaterial(), 1);
  slabs.name = "Drawn ground slabs";
  world.add(slabs);
  const id = "restored-paving--1--2", preview = new Mesh(new BoxGeometry(), new MeshBasicMaterial());
  slabs.add(preview);
  registerMittePathPreviewsV375(slabs, new Map([[id, preview]]));
  let disposals = 0;
  preview.geometry.addEventListener("dispose", () => disposals++);
  const host = progressiveCoverageHost(source, world);
  const view = createArrivalRoadViewV376({
    ...host.arrivalHooks(),
    async *load(x, z, completed) {
      for (const selected of arrivalRoadIdsV376(x, z)) {
        if (!completed.has(selected)) yield { id: selected, root: new Group() };
      }
    },
  });
  host.runtime.arrivalRoadViewV376 = view;
  try {
    view.activate();
    view.update(-256, -768, 100);
    await view.opening();
    expect(preview.parent).toBe(slabs);
    expect(preview.visible).toBe(false);
    view.update(-3306, 726, 400);
    await view.opening();
    expect(preview.visible).toBe(true);
    expect(disposals).toBe(0);
    view.update(-256, -768, 700);
    await view.opening();
    expect(preview.visible).toBe(false);
    expect(host.runtime.progressiveWorldBatches.filter(root => root.userData.progressiveWorldBatchId === id)).toHaveLength(1);
    const duplicate = { type: "batch", kind: "surfaces", id, get object() {
      throw new Error("Camera paving already attached"); } } as Extract<ProgressiveWorldWorkerOutput, { type: "batch" }>;
    await host.attach(duplicate);
    expect(disposals).toBe(1);
    expect(preview.parent).toBeNull();
    expect(host.acknowledged).toEqual([id]);
    view.update(-3306, 726, 1000);
    await view.opening();
    expect(host.runtime.progressiveWorldBatches.some(root => root.userData.progressiveWorldBatchId === id)).toBe(true);
  } finally { view.stop(); host.dispose(); }
  expect(disposals).toBe(1);
});
