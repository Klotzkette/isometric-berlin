import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import * as current from "../../../src/app/src/binaryRoadBatchesV376";
import type { RoadWordBatch } from "../../../src/app/src/roadWordPlanesV362";
import reference from "../../roads-data-v413.json";

const root = resolve(import.meta.dir, "../../..");
const args = process.argv.slice(2);
const quick = args.includes("--quick");
const dist = resolve(args.find(arg => arg !== "--quick") ?? join(root, "src/app/dist"));
const sha = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");
const baseline = "c56d0d407ecc4c182c3aba302e0773cbdc536bf9";
const reader = "binaryRoadBatchesV376.ts";
const worker = "progressiveWorld.worker.ts";
const files = JSON.parse(readFileSync(join(root, "src/app/tests/fixtures/source-history-v413.json"), "utf8"));
export type BaselineReader = Pick<typeof current, "encodedRoadFrames" | "binaryRoadBatches">;

async function originalReader(): Promise<BaselineReader> {
  const temp = mkdtempSync(join(tmpdir(), "berlin-roads-"));
  try {
    // Check both sides of the production change. The worker's messaging and
    // renderer are deliberately outside the two isolated timers.
    for (const file of [reader, worker]) {
      const path = "src/app/src/" + file;
      const bytes = execFileSync("git", ["show", baseline + ":" + path], { cwd: root });
      const hashes = { before: sha(bytes), after: sha(readFileSync(join(root, path))) };
      assert.deepEqual(hashes, files.changes[path]);
      if (file === reader) {
        assert.deepEqual(hashes, reference.sourceSha256);
        writeFileSync(join(temp, reader), bytes);
      }
    }
    for (const dependency of ["losslessWordStreamV309.ts", "releaseScratchBuffer.ts", "roadWordPlanesV362.ts"]) {
      symlinkSync(join(root, "src/app/src", dependency), join(temp, dependency));
    }
    return await import(join(temp, reader));
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

const raw = readFileSync(join(dist, "assets", reference.input.name));
const terrain = readFileSync(join(dist, "mesh/regierungsviertel/ground-context.json"));
assert.equal(sha(raw), reference.input.sha256);
assert.equal(sha(terrain), reference.input.terrainSha256);
assert.equal(typeof DecompressionStream, "function");
const old = await originalReader();
const copy = new Uint8Array(raw);
const completed = new Set<string>();
const frames = reference.verification.geometry.num;
assert.equal(frames, 425);

function input() {
  let offset = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset >= copy.byteLength) return controller.close();
      controller.enqueue(copy.subarray(offset, offset += 65536));
    },
  }, { highWaterMark: 0 });
}
let count = 0, total = 0;
async function encoded(_entry: current.RoadEntry, bytes: Uint8Array) {
  count++;
  total += bytes.byteLength;
}
async function decoded(batch: RoadWordBatch) {
  count++;
  total += batch.xz.byteLength + (batch.indices?.byteLength ?? 0);
}
async function visitDecoded(entry: current.RoadEntry, frame: Uint8Array) {
  await decoded(await current.decodeRoadFrame(entry, frame));
}
// The old worker had a third generator around binaryRoadBatches. Keep its
// handoff here and verify the corresponding geometry separately.
async function* stream(body: ReadableStream<Uint8Array>) {
  for await (const batch of old.binaryRoadBatches(body, completed)) yield batch;
}
async function readBefore() {
  for await (const { entry, bytes } of old.encodedRoadFrames(input(), completed)) await encoded(entry, bytes);
}
async function decodeBefore() {
  for await (const batch of stream(input())) await decoded(batch);
}

type Run = () => Promise<void>;
function median(values: number[]) {
  const y = [...values].sort((a, b) => a - b);
  return (y[y.length / 2 - 1] + y[y.length / 2]) / 2;
}
async function compare(variant: string, a: Run, b: Run, n: number, expectedBytes: number) {
  async function measure(run: Run) {
    count = total = 0;
    const start = performance.now();
    for (let i = 0; i < n; i++) await run();
    const ms = (performance.now() - start) / n;
    assert.equal(count, n * frames);
    assert.equal(total, n * expectedBytes);
    return +ms.toFixed(5);
  }
  const pairs: number[][] = [];
  const warm = quick ? 0 : reference.timings.warmPairs;
  for (let i = -warm; i < (quick ? 2 : reference.timings.measuredPairs); i++) {
    const pair = i % 2 ? [await measure(b), await measure(a)].reverse() : [await measure(a), await measure(b)];
    if (i >= 0) pairs.push(pair);
  }
  const A = median(pairs.map(p => p[0])), B = median(pairs.map(p => p[1]));
  return {
    variant, n, A, B, medianDeltaPct: 100 * (1 - B / A),
    pairedMedianPct: median(pairs.map(([x, y]) => 100 * (1 - y / x))),
    faster: pairs.filter(([x, y]) => x > y).length, pairs,
  };
}

const read = await compare("reader", readBefore,
  () => current.visitBinaryRoadFrames(input(), completed, encoded),
  quick ? 1 : reference.timings.reader.n, reference.input.gzipFrameBytes);
const decode = await compare("decode", decodeBefore,
  () => current.visitBinaryRoadFrames(input(), completed, visitDecoded),
  reference.timings.decode.n, reference.verification.geometry.decodedBytes);
assert.equal(sha(copy), reference.input.sha256);
const { verify } = await import("./verify");
const checks = await verify(old, raw, JSON.parse(terrain.toString()));
assert.equal(sha(raw), reference.input.sha256);
console.log(JSON.stringify({ bun: Bun.version, quick, baseline, frames, read, decode, checks }, null, 2));
