import { expect, test } from "bun:test";
import { packBinaryRoads } from "../losslessRestoredRoadSurfacesV346";
import { binaryRoadBatches, decodeRoadFrame, visitBinaryRoadFrames } from "../src/binaryRoadBatchesV376";

const bits = Uint32Array.from([0x80000000, 0x7fc04321, 0xffffffff, 0, 0xff800000, 0x00000001]);
const xz = Buffer.from(bits.buffer).toString("base64");
const indices = Buffer.from(Uint32Array.from([1, 0, 2]).buffer).toString("base64");
const records = ["Straße-1", "Straße-2"].map(id => ({ id, kind: "paving", xz, indices }));
const header = { format: "bounded-source-road-surfaces", version: 1, batch_count: 2, encoding: "ndjson-base64-float32" };
const { bytes } = await packBinaryRoads([header, ...records].map(row => JSON.stringify(row)).join("\n"));

function stream(data: Uint8Array, chunkSize = data.length) {
  let offset = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset >= data.length) controller.close();
      else { controller.enqueue(data.subarray(offset, offset + chunkSize)); offset += chunkSize; }
    },
  }, { highWaterMark: 0 });
}

async function collect(body: ReadableStream<Uint8Array>, completed = new Set<string>()) {
  const result = [];
  for await (const row of binaryRoadBatches(body, completed)) result.push(row);
  return result;
}

test("whole and fragmented road responses restore every original coordinate and index bit", async () => {
  for (const chunk of [1, 3, 32, bytes.length]) {
    const body = stream(bytes, chunk);
    const rows = await collect(body);
    expect(rows.map(row => row.id)).toEqual(records.map(row => row.id));
    for (const row of rows) {
      expect(Buffer.from(row.xz).toString("base64")).toBe(xz);
      expect(Buffer.from(row.indices!).toString("base64")).toBe(indices);
    }
    expect(body.locked).toBeFalse();
  }
});

test("completed road batches can be skipped without inflating their payload, and cancellation unlocks the stream", async () => {
  const damaged = Buffer.from(bytes);
  const first = 4 + damaged.readUInt32LE();
  damaged.fill(0, first, first + 18);
  await expect(collect(stream(damaged))).rejects.toThrow();
  const body = stream(damaged, 3);
  const iterator = binaryRoadBatches(body, new Set([records[0].id]));
  expect((await iterator.next()).value!.id).toBe(records[1].id);
  await iterator.return(undefined);
  expect(body.locked).toBeFalse();
});

test("rejects incomplete, oversized, duplicate, dimensionally invalid and trailing road data", async () => {
  const length = bytes.readUInt32LE();
  const directory = JSON.parse(bytes.subarray(4, length + 4).toString());
  const withEntries = (entries: unknown[]) => {
    const table = Buffer.from(JSON.stringify({ ...directory, entries }));
    const size = Buffer.alloc(4); size.writeUInt32LE(table.length);
    return Buffer.concat([size, table, bytes.subarray(length + 4)]);
  };
  const [first, second] = directory.entries;
  const oversized = Buffer.alloc(4, 255);
  for (const bad of [bytes.subarray(0, 3), oversized, bytes.subarray(0, bytes.length - 1),
    withEntries([first, first]), withEntries([[...first.slice(0, 2), 1, first[3], first[4]], second]),
    withEntries([first]), Buffer.concat([bytes, Buffer.alloc(1)])]) {
    const body = stream(bad);
    await expect(collect(body)).rejects.toThrow();
    expect(body.locked).toBeFalse();
  }
});

test("both inflaters enforce gzip integrity and return identical road words", async () => {
  const native = globalThis.DecompressionStream;
  const damaged = Buffer.from(bytes);
  damaged[damaged.length - 8] ^= 1;
  try {
    for (const engine of [native, undefined]) {
      Object.defineProperty(globalThis, "DecompressionStream", { configurable: true, writable: true, value: engine });
      const rows = await collect(stream(bytes));
      expect(Buffer.from(rows[1].xz).toString("base64")).toBe(xz);
      await expect(collect(stream(damaged))).rejects.toThrow();
    }
  } finally {
    Object.defineProperty(globalThis, "DecompressionStream", { configurable: true, writable: true, value: native });
  }
});

test("camera-near streets at either side of a district boundary use the exact binary frame", async () => {
  const { arrivalRoadIdsV376, fetchArrivalRoadsV376 } = await import("../src/arrivalRoadRangesV376");
  const keys = arrivalRoadIdsV376(-2646, 1554);
  expect(keys.slice(0, 2)).toEqual(["restored-asphalt--6-3", "restored-paving--6-3"]);
  expect(arrivalRoadIdsV376(0, 0).slice(0, 2)).toEqual(["restored-asphalt-0-0", "restored-paving-0-0"]);
  expect(arrivalRoadIdsV376(-220, -780)).toContain("restored-paving--1--2");
  expect(keys).toContain("restored-asphalt--6-2");
  expect(arrivalRoadIdsV376(-3306, 726)).toContain("restored-asphalt--7-1");
  expect(arrivalRoadIdsV376(Infinity, 20)).toEqual([]);
  for (const point of [[250, -2051], [0, 0], [-512, -512]]) {
    expect(arrivalRoadIdsV376(point[0], point[1]).length).toBeLessThanOrEqual(8);
  }
  const rows = records.map((row, i) => ({ ...row, kind: i ? "paving" : "asphalt", id: keys[i] }));
  const packed = (await packBinaryRoads([header, ...rows].map(row => JSON.stringify(row)).join("\n"))).bytes;
  for (const ranges of [true, false]) {
    const requests: string[] = [];
    let active = 0, peak = 0;
    const fetcher: typeof fetch = async (_url, init) => {
      const range = new Headers(init?.headers).get("Range");
      requests.push(range ?? "full");
      peak = Math.max(peak, ++active);
      await Promise.resolve();
      active--;
      if (!range || !ranges) return new Response(packed);
      const [, a, b] = /^bytes=(\d+)-(\d+)$/.exec(range)!;
      const start = Number(a), end = Math.min(packed.length - 1, Number(b));
      return new Response(packed.subarray(start, end + 1), {
        status: 206, headers: { "Content-Range": `bytes ${start}-${end}/${packed.length}` },
      });
    };
    const received = [];
    const url = `https://example.com/${ranges}.bin`;
    const signal = new AbortController().signal;
    for await (const row of fetchArrivalRoadsV376(url, keys, new Set([keys[1]]), signal, fetcher)) received.push(row);
    expect(received.map(row => row.id)).toEqual([keys[0]]);
    expect(Buffer.from(received[0].xz).toString("base64")).toBe(xz);
    expect(requests).toHaveLength(ranges ? 2 : 1);
    expect(requests[0]).toBe("bytes=0-32767");
    for await (const _ of fetchArrivalRoadsV376(url, keys, new Set(keys), signal, fetcher)) throw Error("Duplicate road");
    expect(requests).toHaveLength(ranges ? 2 : 1);
    const centre = [];
    for await (const row of fetchArrivalRoadsV376(url, keys, new Set(), signal, fetcher)) centre.push([row.id, row.kind]);
    expect(centre).toEqual([[keys[0], "asphalt"], [keys[1], "paving"]]);
    expect(peak).toBe(ranges ? 2 : 1);
  }
});

test("a full range response can retry a corrupt directory and retire an unfinished body after the requested frame", async () => {
  const { fetchArrivalRoadsV376 } = await import("../src/arrivalRoadRangesV376");
  const url = "https://example.com/retry-whole-road.bin";
  const signal = new AbortController().signal;
  const ids = [records[0].id];
  const directoryEnd = 4 + bytes.readUInt32LE();
  const first = JSON.parse(bytes.subarray(4, directoryEnd).toString()).entries[0];
  const firstFrameEnd = directoryEnd + first[4];
  let requested = 0, cancelled = 0;
  const fetcher: typeof fetch = async (_url, init) => {
    expect(new Headers(init?.headers).get("Range")).toBe("bytes=0-32767");
    const data = ++requested === 1 ? Uint8Array.of(255, 255, 255, 255) : bytes.subarray(0, firstFrameEnd);
    return new Response(new ReadableStream<Uint8Array>({
      start(controller) { controller.enqueue(data); },
      cancel() { cancelled++; },
    }));
  };
  const read = () => fetchArrivalRoadsV376(url, ids, new Set(), signal, fetcher);
  await expect(read().next()).rejects.toThrow("directory");
  const received = [];
  for await (const row of read()) received.push(row);
  expect(received.map(row => row.id)).toEqual(ids);
  expect(Buffer.from(received[0].indices!).toString("base64")).toBe(indices);
  expect(requested).toBe(2);
  expect(cancelled).toBe(2);
});

test("a misdirected partial HTTP response is rejected before its bytes reach the road scene", async () => {
  const { fetchArrivalRoadsV376 } = await import("../src/arrivalRoadRangesV376");
  const fetcher: typeof fetch = async () => new Response(bytes, { status: 206, headers: { "Content-Range": "bytes 8-11/20" } });
  const iterator = fetchArrivalRoadsV376("https://example.com/bad.bin", ["restored-asphalt-0-0"], new Set(), new AbortController().signal, fetcher);
  await expect(iterator.next()).rejects.toThrow("Content-Range");
});

test("range-ignoring hosts serve only the near arrival and do not reread the full city for optional roads", async () => {
  const { fetchArrivalRoadsV376 } = await import("../src/arrivalRoadRangesV376");
  const ids = records.map(row => row.id);
  let requests = 0;
  const fetcher: typeof fetch = async () => { requests++; return new Response(bytes); };
  const url = "https://example.com/optional-roads-no-range.bin";
  const load = async (completed: string[]) => {
    const result: string[] = [];
    for await (const row of fetchArrivalRoadsV376(url, ids, new Set(completed), new AbortController().signal, fetcher, [ids[0]])) result.push(row.id);
    return result;
  };
  expect(await load([])).toEqual([ids[0]]);
  expect(await load([ids[0]])).toEqual([]);
  expect(requests).toBe(1);
});

test("wide-view priority and retries bound optional geometry, and the complete stream retains every road", async () => {
  const { fetchArrivalRoadsV376 } = await import("../src/arrivalRoadRangesV376");
  const rows = Array.from({ length: 9 }, (_, i) => ({
    id: `restored-kerbs-${i}-0`, kind: "kerbs",
    xz: Buffer.alloc(65536 + (i === 1 ? 16 : 0), i).toString("base64"),
  }));
  const { bytes: packed } = await packBinaryRoads([{ ...header, batch_count: rows.length }, ...rows].map(r => JSON.stringify(r)).join("\n"));
  const ids = rows.map(r => r.id);
  const fetcher: typeof fetch = async (_url, init) => {
    const [, start, last] = /^bytes=(\d+)-(\d+)$/.exec(new Headers(init?.headers).get("Range")!)!;
    const first = Number(start), end = Math.min(Number(last), packed.length - 1);
    return new Response(packed.subarray(first, end + 1), { status: 206,
      headers: { "Content-Range": `bytes ${first}-${end}/${packed.length}` } });
  };
  const priority = async (resident: string[]) => {
    const loaded: string[] = [];
    for await (const batch of fetchArrivalRoadsV376("https://example.com/capped-kerbs.bin", ids, new Set(resident),
      new AbortController().signal, fetcher, [ids[0]])) {
      expect(Buffer.from(batch.xz).toString("base64")).toBe(rows.find(r => r.id === batch.id)!.xz);
      loaded.push(batch.id);
    }
    return loaded;
  };
  const first = await priority([]);
  expect(first).toEqual([ids[0], ...ids.slice(2, 7)]);
  expect(await priority(first.slice(0, 3))).toEqual(first.slice(3));
  const remaining = await collect(stream(packed), new Set(first));
  expect([...first, ...remaining.map(row => row.id)].sort()).toEqual(ids.slice().sort());
});

test("a ready road frame arrives independently, with retry and cancellation scoped to its peer", async () => {
  const { fetchArrivalRoadsV376 } = await import("../src/arrivalRoadRangesV376");
  const first = 4 + bytes.readUInt32LE();
  const ids = records.map(row => row.id);
  for (const action of ["retry", "cancel"] as const) {
    const controller = new AbortController();
    const starts: number[] = [];
    let aborts = 0;
    let failSlow: (() => void) | undefined;
    const fetcher: typeof fetch = async (_url, init) => {
      const range = new Headers(init?.headers).get("Range")!;
      const [, a, b] = /^bytes=(\d+)-(\d+)$/.exec(range)!;
      const start = Number(a), end = Math.min(bytes.length - 1, Number(b));
      if (start === first && !starts.includes(first)) {
        starts.push(start);
        return new Promise<Response>((resolve, reject) => {
          const signal = init!.signal!;
          const abort = () => { aborts++; reject(signal.reason); };
          signal.addEventListener("abort", abort, { once: true });
          failSlow = () => {
            signal.removeEventListener("abort", abort);
            resolve(new Response("Temporary error", { status: 503 }));
          };
        });
      }
      starts.push(start);
      return new Response(bytes.subarray(start, end + 1), {
        status: 206, headers: { "Content-Range": `bytes ${start}-${end}/${bytes.length}` },
      });
    };
    const url = `https://example.com/peer-${action}.bin`;
    const request = fetchArrivalRoadsV376(url, ids, new Set(), controller.signal, fetcher);
    const guard = setTimeout(() => controller.abort(), 500);
    try {
      const { done, value } = await request.next();
      expect(done).toBe(false);
      expect(value!.id).toBe(ids[1]);
      expect(Buffer.from(value!.xz).toString("base64")).toBe(xz);
      expect(Buffer.from(value!.indices!).toString("base64")).toBe(indices);
      expect(aborts).toBe(0);
      expect(starts.length).toBe(3);
      clearTimeout(guard);
      if (action === "cancel") {
        await request.return(undefined);
        expect(aborts).toBe(1);
      } else {
        failSlow!();
        await expect(request.next()).rejects.toThrow("HTTP 503");
        const retried = fetchArrivalRoadsV376(url, ids, new Set([ids[1]]), controller.signal, fetcher);
        expect((await retried.next()).value!.id).toBe(ids[0]);
        expect((await retried.next()).done).toBe(true);
        expect(starts.slice(3)).toEqual([first]);
      }
    } finally {
      clearTimeout(guard);
      controller.abort();
      await request.return(undefined);
    }
  }
});

async function visitAll(body: ReadableStream<Uint8Array>, completed = new Set<string>()) {
  const result: Awaited<ReturnType<typeof decodeRoadFrame>>[] = [];
  await visitBinaryRoadFrames(body, completed, async (entry, frame) => {
    result.push(await decodeRoadFrame(entry, frame));
  });
  return result;
}

test("desktop visitor restores the same road bits, including fragmented and resumed payloads", async () => {
  for (const chunk of [1, 3, 32, bytes.length]) {
    const body = stream(bytes, chunk);
    const rows = await visitAll(body);
    expect(rows.map(row => row.id)).toEqual(records.map(row => row.id));
    for (const row of rows) {
      expect(row.kind).toBe("paving");
      expect(Buffer.from(row.xz).toString("base64")).toBe(xz);
      expect(Buffer.from(row.indices!).toString("base64")).toBe(indices);
    }
    expect(body.locked).toBeFalse();
  }
  const damaged = Buffer.from(bytes);
  const start = 4 + damaged.readUInt32LE();
  damaged.fill(0, start, start + 18);
  const body = stream(damaged, 3);
  const rows = await visitAll(body, new Set([records[0].id]));
  expect(rows.map(row => row.id)).toEqual([records[1].id]);
  expect(body.locked).toBeFalse();
  for (const bad of [damaged, bytes.subarray(0, 3), bytes.subarray(0, bytes.length - 1),
    Buffer.concat([bytes, Buffer.alloc(1)]), Buffer.alloc(4, 255)]) {
    const invalid = stream(bad, 3);
    await expect(visitAll(invalid)).rejects.toThrow();
    expect(invalid.locked).toBeFalse();
  }
});

test("desktop reader pauses for the current visitor, checks the live completion set and cancels on rejection", async () => {
  const start = 4 + bytes.readUInt32LE();
  const firstLength = JSON.parse(bytes.subarray(4, start).toString()).entries[0][4] as number;
  for (const fail of [false, true]) {
    let calls = 0, cancels = 0;
    const visited: string[] = [];
    const completed = new Set<string>();
    const body = new ReadableStream<Uint8Array>({
      pull(controller) {
        calls++;
        if (calls === 1) controller.enqueue(bytes.subarray(0, start + firstLength));
        else if (calls === 2) controller.enqueue(bytes.subarray(start + firstLength));
        else controller.close();
      },
      cancel() { cancels++; },
    }, { highWaterMark: 0 });
    let unblock!: () => void, started!: () => void;
    const wait = new Promise<void>(resolve => { unblock = resolve; });
    const ready = new Promise<void>(resolve => { started = resolve; });
    const done = visitBinaryRoadFrames(body, completed, async ([id]) => {
      visited.push(id);
      started();
      await wait;
      if (fail) throw new Error("Cannot attach");
      completed.add(records[1].id);
    });
    await ready;
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(visited).toEqual([records[0].id]);
    expect(calls).toBe(1);
    expect(body.locked).toBeTrue();
    unblock();
    if (fail) await expect(done).rejects.toThrow("Cannot attach");
    else await done;
    expect(visited).toEqual([records[0].id]);
    expect(calls).toBe(fail ? 1 : 3);
    expect(cancels).toBe(fail ? 1 : 0);
    expect(body.locked).toBeFalse();
  }
});
