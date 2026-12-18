import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import * as current from "../../../src/app/src/binaryRoadBatchesV376";
import { compactStaticGeometry } from "../../../src/app/src/compactStaticGeometry";
import { createRestoredRoadBatch, roadTerrainAt } from "../../../src/app/src/restoredRoadSurfaces";
import type { RoadWordBatch } from "../../../src/app/src/roadWordPlanesV362";
import { admitsSimsonGroundV375 } from "../../../src/app/src/simsonGroundGuardV375";
import { applySimsonCutsV375 } from "../../../src/app/src/simsonSurfaceCutsV375";
import type { SurfaceTerrain } from "../../../src/app/src/surfaceTerrain";
import { serializeObject3DForTransfer } from "../../../src/app/src/transferableObject3D";
import reference from "../../roads-data-v413.json";
import type { BaselineReader } from "./replay";

const hash = (text: string) => createHash("sha256").update(text).digest("hex");
const proof = reference.verification;
const empty = new Set<string>();
const split = [1, 2, 0, 9, 47, 1057, 398, 5486, 14119, 7702, 8192, 1271, 32769, 8795, 55003];

function body(bytes: Buffer, chunks: number[]) {
  let offset = 0, k = 0;
  const state = { reads: 0, cancelled: 0 };
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      state.reads++;
      if (offset >= bytes.byteLength) return controller.close();
      controller.enqueue(bytes.subarray(offset, offset += chunks[k++ % chunks.length]));
    },
    cancel() { state.cancelled++; },
  }, { highWaterMark: 0 });
  return { stream, state };
}

export async function verify(old: BaselineReader, raw: Buffer, ground: SurfaceTerrain) {
  const start = 4 + raw.readUInt32LE(0);
  const entries: current.RoadEntry[] = JSON.parse(raw.subarray(4, start).toString()).entries;
  assert.equal(entries.length, 425);
  assert.ok(admitsSimsonGroundV375(ground));

  async function check(mode: "before" | "compat" | "visitor", chunks: number[],
    done: ReadonlySet<string>, bytes = raw, failAt = -1) {
    const ids: string[] = [];
    const { stream, state } = body(bytes, chunks);
    let offset = start, j = 0, pending = false;
    async function visit(entry: current.RoadEntry, frame: Uint8Array) {
      assert.equal(pending, false);
      pending = true;
      const reads = state.reads;
      while (j < entries.length && done.has(entries[j][0])) offset += entries[j++][4];
      assert.deepEqual(entry, entries[j++]);
      assert.equal(Buffer.compare(raw.subarray(offset, offset + entry[4]), frame), 0);
      offset += entry[4];
      ids.push(entry[0]);
      if (ids.length === failAt) throw new Error("ACK failure");
      if (ids.length % 75 === 1) await Bun.sleep(1);
      else await Promise.resolve();
      assert.equal(state.reads, reads, "Read crossed the outstanding acknowledgement");
      pending = false;
    }
    let error = "ok";
    try {
      if (mode === "visitor") await current.visitBinaryRoadFrames(stream, done, visit);
      else {
        const reader = mode === "before" ? old : current;
        for await (const { entry, bytes } of reader.encodedRoadFrames(stream, done)) await visit(entry, bytes);
      }
    } catch (e) {
      if (!(e instanceof Error) || e.name === "AssertionError") throw e;
      error = e.message;
    }
    assert.equal(stream.locked, false);
    return { ids, error, cancelled: state.cancelled };
  }

  const partial = new Set(entries.filter((_, i) => i % 3 === 0).map(e => e[0]));
  const all = new Set(entries.map(e => e[0]));
  let configurations = 0;
  for (const done of [empty, partial, all]) {
    for (const chunks of [[raw.byteLength], [65536], split]) {
      const expected = entries.filter(d => !done.has(d[0])).map(d => d[0]);
      const before = await check("before", chunks, done);
      assert.equal(before.error, "ok");
      assert.deepEqual(before.ids, expected);
      assert.deepEqual(await check("compat", chunks, done), before);
      assert.deepEqual(await check("visitor", chunks, done), before);
      configurations++;
    }
  }
  assert.equal(configurations, proof.streamConfigurations);
  const badLength = Buffer.alloc(5);
  badLength.writeUInt32LE(10485760);
  const controls = [];
  for (const [data, at] of [
    [raw, -1], [raw, 3], [raw.subarray(0, 2), -1], [badLength, -1],
    [raw.subarray(0, 309), -1], [raw.subarray(0, -19), -1], [Buffer.concat([raw, Buffer.from([1])]), -1],
  ] as const) {
    const before = await check("before", split, empty, data, at);
    assert.deepEqual(await check("visitor", split, empty, data, at), before);
    controls.push([before.ids.length, before.error, before.cancelled]);
  }
  assert.deepEqual(controls, proof.controls);

  async function render(visitor: boolean, seeded: boolean) {
    const decoded = createHash("sha256"), geometry = createHash("sha256");
    const records: string[][] = [];
    const terrainAt = roadTerrainAt(ground);
    let num = 0, bytes = 0, decodedBytes = 0, geos = 0, transfers = 0;
    const aliases = new Map<string, number>();
    function uuid(s: string) {
      assert.match(s, /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i);
      if (!aliases.has(s)) aliases.set(s, aliases.size);
      return seeded ? s : aliases.get(s);
    }
    const { stream, state } = body(raw, visitor ? split : [65536]);
    async function emit(batch: RoadWordBatch) {
      const [id, kind, coords, indices] = entries[num++];
      assert.equal(batch.id, id);
      assert.equal(batch.kind, kind);
      assert.equal(batch.xz.byteLength, coords);
      assert.equal(batch.indices?.byteLength ?? 0, indices);
      const a = createHash("sha256"), b = createHash("sha256");
      for (const payload of [batch.xz, batch.indices]) {
        if (!payload) continue;
        const data = new Uint8Array(payload);
        decoded.update(data);
        a.update(data);
        decodedBytes += data.byteLength;
      }
      const root = createRestoredRoadBatch(batch, terrainAt, true);
      applySimsonCutsV375(root, batch.id);
      for (const child of root.children) assert.notEqual(child.type, "Group");
      root.traverse(compactStaticGeometry);
      const transfer = serializeObject3DForTransfer(root);
      geos += root.children.length;
      const meta = JSON.stringify(transfer.object, (key, value) => key === "uuid" ? uuid(value) :
        ArrayBuffer.isView(value) ? [value.constructor.name, value.byteOffset, value.byteLength] : value);
      for (const buffer of transfer.transfers) {
        const data = new Uint8Array(buffer);
        b.update(data);
        geometry.update(data);
        bytes += data.byteLength;
        transfers++;
      }
      records.push([id, a.digest("hex"), b.digest("hex"), hash(meta)]);
      const reads = state.reads;
      root.clear();
      await Bun.sleep(0);
      assert.equal(reads, state.reads);
    }
    // Reproduce both original controls. Only Three.js UUID generation uses
    // this deterministic seed. No numeric positions or colours are rounded.
    const original = Math.random;
    let seed = 12345678;
    if (seeded) Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    try {
      if (visitor) {
        await current.visitBinaryRoadFrames(stream, empty, async (entry, frame) => {
          await emit(await current.decodeRoadFrame(entry, frame));
        });
      } else {
        for await (const batch of old.binaryRoadBatches(stream, empty)) await emit(batch);
      }
    } finally { Math.random = original; }
    assert.equal(stream.locked, false);
    const summary = {
      uuids: aliases.size, num, geos, transfers, bytes, decodedBytes,
      decoded: decoded.digest("hex"), geometry: geometry.digest("hex"), digest: hash(JSON.stringify(records)),
    };
    assert.deepEqual(summary, seeded ? { ...proof.geometry, digest: proof.sameSeedSummaryDigest } : proof.geometry);
    if (!seeded) assert.deepEqual(records, proof.matchingFrameRecords);
    return { records, summary };
  }

  const before = await render(false, false);
  assert.deepEqual(await render(true, false), before);
  const seeded = await render(false, true);
  assert.deepEqual(await render(true, true), seeded);
  return { configurations, controls, geometry: before.summary, sameSeedSummaryDigest: seeded.summary.digest };
}
