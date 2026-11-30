import { binaryRoadBatches, decodeRoadFrame, MAX_DIRECTORY_BYTES, readRoadDirectory, type RoadEntry } from "./binaryRoadBatchesV376";
import type { RoadWordBatch } from "./roadWordPlanesV362";

const CELL_METRES = 512;
const REACH_METRES = 180;

/** District batches are physically clipped to the 512 m grid used by the road
 * generator. Include the neighbouring cell as the camera approaches its edge. */
export function arrivalRoadIdsV376(x: number, z: number): string[] {
  if (!Number.isFinite(x) || !Number.isFinite(z) || Math.abs(x) > 10_000 || Math.abs(z) > 10_000) return [];
  const centreX = Math.floor(x / CELL_METRES), centreZ = Math.floor(z / CELL_METRES);
  const nearby: { ix: number; iz: number; distance: number }[] = [];
  for (let ix = Math.floor((x - REACH_METRES) / CELL_METRES); ix <= Math.floor((x + REACH_METRES) / CELL_METRES); ix++) {
    for (let iz = Math.floor((z - REACH_METRES) / CELL_METRES); iz <= Math.floor((z + REACH_METRES) / CELL_METRES); iz++) {
      const dx = Math.max(ix * CELL_METRES - x, x - (ix + 1) * CELL_METRES, 0);
      const dz = Math.max(iz * CELL_METRES - z, z - (iz + 1) * CELL_METRES, 0);
      const distance = dx * dx + dz * dz;
      if (distance <= REACH_METRES * REACH_METRES) {
        nearby.push({ ix, iz, distance: ix === centreX && iz === centreZ ? -1 : distance });
      }
    }
  }
  return nearby.sort((a, b) => a.distance - b.distance).flatMap(({ ix, iz }) => [
    `restored-asphalt-${ix}-${iz}`, `restored-paving-${ix}-${iz}`,
  ]);
}

type Frame = { entry: RoadEntry; offset: number };
type Directory = { frames: ReadonlyMap<string, Frame>; supportsRanges: boolean };
let cached: { url: string; directory: Directory } | undefined;

function requestRange(url: string, start: number, size: number, signal: AbortSignal, fetcher: typeof fetch) {
  return fetcher(url, { signal, headers: { Range: `bytes=${start}-${start + size - 1}` } });
}

async function readRange(response: Response, start: number, size: number, allowShort = false) {
  const end = start + size - 1;
  const partial = response.status === 206;
  if ((!partial && response.status !== 200) || !response.body) {
    void response.body?.cancel().catch(() => undefined);
    throw new Error(`Road range HTTP ${response.status}`);
  }
  const reader = response.body.getReader();
  const bytes = new Uint8Array(size);
  let length = 0;
  try {
    if (partial) {
      const match = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(response.headers.get("Content-Range") ?? "");
      if (!match || Number(match[1]) !== start || Number(match[2]) !== Math.min(end, Number(match[3]) - 1)) {
        throw new Error("Invalid road Content-Range");
      }
    }
    let skip = partial ? 0 : start;
    while (length < size) {
      const { done, value } = await reader.read();
      if (done) break;
      const offset = Math.min(value.length, skip);
      skip -= offset;
      const count = Math.min(value.length - offset, size - length);
      bytes.set(value.subarray(offset, offset + count), length);
      length += count;
    }
    if (!allowShort && length !== size) throw new Error("Truncated road range");
    return bytes.subarray(0, length);
  } finally {
    await reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
}

function cacheDirectory(url: string, entries: readonly RoadEntry[], offset: number, supportsRanges: boolean) {
  const frames = new Map<string, Frame>();
  for (const entry of entries) {
    frames.set(entry[0], { entry, offset });
    offset += entry[4];
  }
  const directory = { frames, supportsRanges };
  cached = { url, directory };
  return directory;
}

async function directoryFor(url: string, signal: AbortSignal, fetcher: typeof fetch): Promise<Directory | { body: ReadableStream<Uint8Array> }> {
  if (cached?.url === url) return cached.directory;
  const size = 32 * 1024;
  const response = await requestRange(url, 0, size, signal, fetcher);
  // A plain static server already sent the exact file we need. Let the
  // streaming decoder consume its directory and selected frames in one pass.
  if (response.status === 200 && response.body) return { body: response.body };
  const first = await readRange(response, 0, size, true);
  if (first.length < 4) throw new Error("Missing road directory");
  const length = new DataView(first.buffer).getUint32(0, true);
  if (!length || length > MAX_DIRECTORY_BYTES) throw new Error("Invalid road directory length");
  const table = length + 4 <= first.length
    ? first.subarray(4, 4 + length) : await readRange(await requestRange(url, 4, length, signal, fetcher), 4, length);
  return cacheDirectory(url, readRoadDirectory(table), 4 + length, true);
}

/** On Pages and in the offline packages each request reads just one gzip frame.
 * A plain HTTP server may return 200: use one stream for the selected interval. */
export async function* fetchArrivalRoadsV376(url: string, ids: readonly string[], completed: ReadonlySet<string>, signal: AbortSignal, fetcher: typeof fetch = fetch, nearIds: readonly string[] = ids): AsyncGenerator<RoadWordBatch> {
  const pending = ids.filter(id => !completed.has(id));
  if (!pending.length) return;
  const dir = await directoryFor(url, signal, fetcher);
  if ("body" in dir || !dir.supportsRanges) {
    // A server returning the full file has one ordinary background stream.
    // Its arrival reader may still fetch the original near paving, but never
    // start another full-body transfer for speculative camera-frustum roads.
    const near = nearIds.filter(id => !completed.has(id));
    if (!near.length) {
      if ("body" in dir) await dir.body.cancel();
      return;
    }
    let body: ReadableStream<Uint8Array>;
    if ("body" in dir) body = dir.body;
    else {
      if (!near.some(id => dir.frames.has(id) && !completed.has(id))) return;
      const response = await fetcher(url, { signal });
      if (!response.ok || !response.body) {
        void response.body?.cancel().catch(() => undefined);
        throw new Error(`Road file HTTP ${response.status}`);
      }
      body = response.body;
    }
    const select = (entries: readonly RoadEntry[], offset: number) => {
      signal.throwIfAborted();
      const { frames } = cacheDirectory(url, entries, offset, false);
      return new Set(near.filter(id => frames.has(id) && !completed.has(id)));
    };
    for await (const batch of binaryRoadBatches(body, completed, select)) {
      signal.throwIfAborted();
      if (!completed.has(batch.id)) yield batch;
    }
    return;
  }
  // Overlap two network reads and decode in arrival order, one at a time.
  // The exact pavement can be shown while its neighbouring frame retries.
  let optionalBytes = 2 * 1024 * 1024;
  const frames = ids.flatMap(id => {
    const frame = dir.frames.get(id);
    if (!frame) return [];
    if (!nearIds.includes(id)) {
      const [, kind, coordinates, indices] = frame.entry;
      const bytes = kind === "kerbs" ? 6 * coordinates : 1.5 * coordinates + indices;
      if (bytes > optionalBytes || bytes > 384 * 1024) return [];
      optionalBytes -= bytes;
    }
    // Account for completed optional frames before admission too, so retrying
    // exactly the same view cannot widen the byte budget.
    return completed.has(id) ? [] : [frame];
  });
  for (let i = 0; i < frames.length; i += 2) {
    signal.throwIfAborted();
    const pair = frames.slice(i, i + 2).filter(({ entry }) => !completed.has(entry[0]));
    if (!pair.length) continue;
    const controller = new AbortController();
    const cancel = () => controller.abort(signal.reason);
    signal.addEventListener("abort", cancel, { once: true });
    const reads = new Map(pair.map(frame => [frame, requestRange(url, frame.offset, frame.entry[4], controller.signal, fetcher)
      .then(response => readRange(response, frame.offset, frame.entry[4])).then(
      value => ({ frame, value }),
      (error: unknown) => ({ frame, error }),
    )]));
    try {
      let failure: { error: unknown } | undefined;
      while (reads.size) {
        const read = await Promise.race(reads.values());
        reads.delete(read.frame);
        signal.throwIfAborted();
        const { entry } = read.frame;
        if (completed.has(entry[0])) continue;
        if ("error" in read) {
          failure ??= read;
          continue;
        }
        let batch: RoadWordBatch;
        try { batch = await decodeRoadFrame(entry, read.value); }
        catch (error: unknown) {
          failure ??= { error };
          continue;
        }
        signal.throwIfAborted();
        yield batch;
      }
      if (failure) throw failure.error;
    } finally {
      signal.removeEventListener("abort", cancel);
      if (reads.size) controller.abort();
    }
  }
}
