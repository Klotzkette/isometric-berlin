import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import type { Plugin } from "vite";

/** Use signed millimetres only when every reconstructed double is bit-identical.
 * A future survey with different precision keeps its original lossless reader. */
export function packDrawnRoofCoordinates(source: {
  format: string; triangles: number; bytes: number; gzip: string;
}) {
  if (source.format !== "lossless-f64le-roof-triangles-v1" ||
      !Number.isSafeInteger(source.triangles) || source.triangles <= 0 || source.triangles > 1_000_000 ||
      source.bytes !== source.triangles * 9 * 8) return;
  const raw = gunzipSync(Buffer.from(source.gzip, "base64"));
  if (raw.byteLength !== source.bytes) throw new Error("Incomplete navigation roof source");
  // Within a block each distinct XYZ triple is written once. The corners
  // retain their original order as one-byte indices into that block's palette.
  const vertices = source.triangles * 3;
  const blocks: Buffer[] = [];
  for (let first = 0; first < vertices; first += 256) {
    const count = Math.min(256, vertices - first);
    const indices = Buffer.alloc(count);
    const lookup = new Map<string, number>();
    const palette: number[][] = [];
    for (let i = 0; i < count; i++) {
      const point: number[] = [];
      for (let axis = 0; axis < 3; axis++) {
        const value = raw.readDoubleLE(((first + i) * 3 + axis) * 8);
        const mm = Math.round(value * 1000);
        if (!Number.isInteger(mm) || mm < -0x800000 || mm > 0x7fffff ||
            !Object.is(mm / 1000, value) || Object.is(mm, -0)) return;
        point.push(mm);
      }
      const key = point.join(",");
      let index = lookup.get(key);
      if (index === undefined) {
        index = palette.length;
        lookup.set(key, index);
        palette.push(point);
      }
      indices[i] = index;
    }
    const size = palette.length;
    const block = Buffer.alloc(size * 9 + count + 1);
    for (let axis = 0; axis < 3; axis++) {
      let previous = 0;
      for (let i = 0; i < size; i++) {
        const mm = palette[i][axis];
        const delta = ((mm - previous) << 8) >> 8;
        const code = (delta << 1) ^ (delta >> 31);
        for (let byte = 0; byte < 3; byte++)
          block[(byte * 3 + axis) * size + i] = code >>> (byte * 8);
        previous = mm;
      }
    }
    indices.copy(block, size * 9);
    block[block.length - 1] = size - 1;
    blocks.push(block);
  }
  return gzipSync(Buffer.concat(blocks), { level: 9 }).toString("base64");
}

export function drawnRoofCoordinates(): Plugin {
  return {
    name: "isometric-berlin-drawn-roof-coordinates",
    apply: "build",
    enforce: "pre",
    transform(_, id) {
      if (!id.replaceAll("\\", "/").endsWith("/src/data/readDrawnRoofCoordinates.ts")) return;
      const path = join(dirname(id), "altMitteRoofStorageV198.json");
      this.addWatchFile(path);
      const source = JSON.parse(readFileSync(path, "utf8"));
      const packed = packDrawnRoofCoordinates(source);
      if (!packed) return;
      return {
        code: `import { decodeMillimetreRoofCoordinates } from "../losslessRoofCoordinates";
export function readDrawnRoofCoordinates() {
  return decodeMillimetreRoofCoordinates(${JSON.stringify(packed)}, ${source.triangles});
}`,
        map: null,
      };
    },
  };
}
