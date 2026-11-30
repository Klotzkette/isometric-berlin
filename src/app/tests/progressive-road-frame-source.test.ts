import { expect, test } from "bun:test";
import { packBinaryRoads } from "../losslessRestoredRoadSurfacesV346";
import { decodeRoadFrame } from "../src/binaryRoadBatchesV376";
import { ProgressiveRoadFrameSource } from "../src/progressiveRoadFrameSource";

const coords = Buffer.from(Float32Array.from([4, 5, 6, 7, 6, 9]).buffer).toString("base64");
const indices = Buffer.from(Uint32Array.from([1, 2, 0]).buffer).toString("base64");
const ids = ["a", "b", "c", "d"];
const header = { format: "bounded-source-road-surfaces", version: 1, batch_count: ids.length, encoding: "ndjson-base64-float32" };
const { bytes } = await packBinaryRoads([header, ...ids.map(id => ({ id, kind: "paving", xz: coords, indices }))]
  .map(row => JSON.stringify(row)).join("\n"));

test("a replacement worker can retry the pending frame after transfer without rereading the stream", async () => {
  let calls = 0;
  const cursor = new ProgressiveRoadFrameSource("/roads", async () => {
    calls++;
    return new Response(bytes);
  });
  const done = new Set(["b"]);
  const first = (await cursor.next(done))!;
  structuredClone(first.bytes, { transfer: [first.bytes.buffer] });
  const retry = (await cursor.next(done))!;
  expect(retry.entry[0]).toBe("a");
  expect(Buffer.from((await decodeRoadFrame(retry.entry, retry.bytes)).xz).toString("base64")).toBe(coords);
  cursor.commit("stale");
  expect((await cursor.next(done))!.entry).toEqual(first.entry);
  cursor.commit("a");
  // A foreground range owns c before the background descriptor can attach.
  const raced = (await cursor.next(done))!;
  expect(raced.entry[0]).toBe("c");
  done.add("c");
  const last = (await cursor.next(done))!;
  expect(last.entry[0]).toBe("d");
  cursor.commit("d");
  expect(await cursor.next(done)).toBeUndefined();
  expect(calls).toBe(1);
});

test("a pause hands the same pending read to the next worker and disposal cancels blocked input", async () => {
  const bodyStart = 4 + bytes.readUInt32LE(0);
  let feed!: ReadableStreamDefaultController<Uint8Array>, requests = 0, cancels = 0;
  const open = () => new ReadableStream<Uint8Array>({
    start(controller) { feed = controller; controller.enqueue(bytes.subarray(0, bodyStart)); },
    cancel() { cancels++; },
  });
  const cursor = new ProgressiveRoadFrameSource("/roads", async () => { requests++; return new Response(open()); });
  const original = cursor.next(new Set()), resumed = cursor.next(new Set());
  feed.enqueue(bytes.subarray(bodyStart));
  const [a, b] = await Promise.all([original, resumed]);
  expect(a!.entry).toEqual(b!.entry);
  expect(a!.bytes.buffer).not.toBe(b!.bytes.buffer);
  cursor.close();
  const paused = new ProgressiveRoadFrameSource("/roads", async () => { requests++; return new Response(open()); });
  const pending = paused.next(new Set());
  await new Promise(resolve => setTimeout(resolve, 0));
  paused.close();
  expect(await pending).toBeUndefined();
  expect(await paused.next(new Set())).toBeUndefined();
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(requests).toBe(2);
  expect(cancels).toBe(2);
});

test("an admitted corpus retains exact future streets and resumes in source order without reopening the response", async () => {
  let requests = 0;
  const cursor = new ProgressiveRoadFrameSource("roads", async () => { requests++; return new Response(bytes); }, () => true);
  const owned = new Set<string>();
  const first = await cursor.next(owned, new Set(["c"]));
  expect(first?.entry[0]).toBe("c");
  cursor.commit("c");
  expect(await cursor.next(owned, new Set())).toBeUndefined();
  expect(cursor.hasDeferred).toBeTrue();
  owned.add("b");
  for (const id of ["a", "d"]) {
    const frame = (await cursor.next(owned, new Set(["d", "a"])))!;
    expect(frame.entry[0]).toBe(id);
    expect(Buffer.from((await decodeRoadFrame(frame.entry, frame.bytes)).xz).toString("base64")).toBe(coords);
    cursor.commit(id);
  }
  expect(await cursor.next(owned)).toBeUndefined();
  expect(cursor.hasDeferred).toBeFalse();
  expect(requests).toBe(1);
});

test("unrecognised sources ignore every visibility filter and a changed view can reclaim an earlier frame during a pending read", async () => {
  const unknown = new ProgressiveRoadFrameSource("roads", async () => new Response(bytes));
  expect((await unknown.next(new Set(), new Set()))?.entry[0]).toBe("a");
  unknown.close();

  const start = 4 + bytes.readUInt32LE(0);
  const directory = JSON.parse(bytes.subarray(4,start).toString());
  const boundary = start + directory.entries[0][4];
  let feed!: ReadableStreamDefaultController<Uint8Array>;
  const body = new ReadableStream<Uint8Array>({ start(controller) { feed = controller; feed.enqueue(bytes.subarray(0,boundary)); } });
  const cursor = new ProgressiveRoadFrameSource("roads", async () => new Response(body), () => true);
  const pending = cursor.next(new Set(), new Set(["d"]));
  await new Promise(resolve => setTimeout(resolve, 0));
  cursor.setWanted(new Set(["a", "b"]));
  feed.enqueue(bytes.subarray(boundary));
  feed.close();
  expect((await pending)?.entry[0]).toBe("a");
  cursor.commit("a");
  expect((await cursor.next(new Set(), new Set(["b"])))?.entry[0]).toBe("b");
  cursor.close();
});

test("both worker roles build the exact road and wait for attachment before requesting another frame", async () => {
  const { ProgressiveRoadFrameWorker } = await import("../src/progressiveRoadFrameWorker");
  const { createRestoredRoadBatch, roadTerrainAt } = await import("../src/restoredRoadSurfaces");
  const { packSurfaceTerrain } = await import("../src/surfaceTerrain");
  const { serializeObject3DForTransfer } = await import("../src/transferableObject3D");
  const terrain = packSurfaceTerrain(await Bun.file(new URL("../public/mesh/regierungsviertel/ground-context.json", import.meta.url)).json())!;
  const cursor = new ProgressiveRoadFrameSource("roads", async () => new Response(bytes));
  const first = (await cursor.next(new Set()))!;
  const expected = createRestoredRoadBatch(await decodeRoadFrame(first.entry, first.bytes), roadTerrainAt(terrain), true);
  const geometry = (root: typeof expected) =>
    serializeObject3DForTransfer(root).transfers.map(buffer => Buffer.from(buffer).toString("base64"));
  const worker = new ProgressiveRoadFrameWorker();
  const firstBuilt = Promise.withResolvers<void>(), attached = Promise.withResolvers<void>();
  let requests = 0;
  const finished = worker.run(terrain, true, () => {
    requests++;
    worker.accept(requests === 1 ? { type: "road-frame", ...first } : { type: "road-end" });
  }, async (root, id) => {
    expect(id).toBe("a");
    expect(geometry(root)).toEqual(geometry(expected));
    firstBuilt.resolve();
    await attached.promise;
  });
  await firstBuilt.promise;
  expect(requests).toBe(1);
  attached.resolve();
  await finished;
  expect(requests).toBe(2);
  cursor.close();
});
