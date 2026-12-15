import { Box3, type Frustum, type Vector3 } from "three";

const CELL = 128;
const BAND = 4096;
const MAX_TILES = 4096;
const MARGIN = 0.05;

/** Each spatial tile encloses every complete slab it owns. Keep just the first
 * and last original instance indices, so extra slabs between them remain in
 * their original draw order, with their original colours and attributes. */
export function buildGroundSlabEnvelope(values: ArrayLike<number>, count: number, centre: Vector3, half: Vector3, batchSize: number) {
  if (count < 16_384) return;
  const bins = new Uint16Array(128 * 128);
  const records = new Float64Array(MAX_TILES * 8);
  const batches = new Float64Array(Math.ceil(count / batchSize) * 6);
  let length = 0, batch = -6;
  for (let i = 0; i < count; i++) {
    if (i % BAND === 0) bins.fill(0);
    if (i % batchSize === 0) {
      batch += 6;
      batches.fill(Infinity, batch, batch + 3);
      batches.fill(-Infinity, batch + 3, batch + 6);
    }
    const o = i * 16;
    // Non-axis-aligned and projective replacements retain the existing generic layout.
    if (values[o + 1] !== 0 || values[o + 2] !== 0 || values[o + 3] !== 0 || values[o + 4] !== 0 || values[o + 6] !== 0 ||
        values[o + 7] !== 0 || values[o + 8] !== 0 || values[o + 9] !== 0 || values[o + 11] !== 0 || values[o + 15] !== 1) return;
    const x = values[o + 12] + values[o] * centre.x;
    const y = values[o + 13] + values[o + 5] * centre.y;
    const z = values[o + 14] + values[o + 10] * centre.z;
    const hx = Math.abs(values[o]) * half.x + MARGIN;
    const hy = Math.abs(values[o + 5]) * half.y + MARGIN;
    const hz = Math.abs(values[o + 10]) * half.z + MARGIN;
    // This finite layout is only a fast path. A larger replacement terrain uses the generic layout.
    const col = Math.floor(x / CELL) + 64, row = Math.floor(z / CELL) + 64;
    if (col < 0 || col >= 128 || row < 0 || row >= 128 || !Number.isFinite(x + y + z + hx + hy + hz)) return;
    const key = row * 128 + col;
    let slot = bins[key] - 1;
    batches[batch] = Math.min(batches[batch], x - hx);
    batches[batch + 3] = Math.max(batches[batch + 3], x + hx);
    batches[batch + 1] = Math.min(batches[batch + 1], y - hy);
    batches[batch + 4] = Math.max(batches[batch + 4], y + hy);
    batches[batch + 2] = Math.min(batches[batch + 2], z - hz);
    batches[batch + 5] = Math.max(batches[batch + 5], z + hz);
    if (slot < 0) {
      if (length >= records.length) return;
      slot = length;
      length += 8;
      bins[key] = slot + 1;
      records[slot] = x - hx; records[slot + 1] = y - hy; records[slot + 2] = z - hz;
      records[slot + 3] = x + hx; records[slot + 4] = y + hy; records[slot + 5] = z + hz;
      records[slot + 6] = i; records[slot + 7] = i + 1;
    } else {
      records[slot] = Math.min(records[slot], x - hx);
      records[slot + 1] = Math.min(records[slot + 1], y - hy);
      records[slot + 2] = Math.min(records[slot + 2], z - hz);
      records[slot + 3] = Math.max(records[slot + 3], x + hx);
      records[slot + 4] = Math.max(records[slot + 4], y + hy);
      records[slot + 5] = Math.max(records[slot + 5], z + hz);
      records[slot + 7] = i + 1;
    }
  }
  return {batches, records: records.slice(0, length)};
}

const tileBox = new Box3();
type Range = { start: number; end: number };

/** Intersect the previously certified source-order runs with a conservative
 * global interval. The existing bindings, original order and per-pass camera stay authoritative. */
export function restrictGroundSlabRanges(ranges: Range[], records: Float64Array, frustum: Frustum): Range[] {
  if (!ranges.length) return ranges;
  const first = ranges[0].start, last = ranges[ranges.length - 1].end;
  if (last - first < 2048) return ranges;
  let low = last, high = first;
  for (let slot = 0; slot < records.length; slot += 8) {
    const start = records[slot + 6], end = records[slot + 7];
    if (end <= first || start >= last || start >= low && end <= high) continue;
    tileBox.min.set(records[slot], records[slot + 1], records[slot + 2]);
    tileBox.max.set(records[slot + 3], records[slot + 4], records[slot + 5]);
    if (!frustum.intersectsBox(tileBox)) continue;
    low = Math.min(low, start);
    high = Math.max(high, end);
    if (low <= first && high >= last) return ranges;
  }
  if (low >= high) return [];
  return ranges.flatMap(range => {
    const start = Math.max(range.start, low), end = Math.min(range.end, high);
    return start < end ? [{ start, end }] : [];
  });
}
