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
      !Number.isSafeInteger(source.triangles) || source.triangles <= 0 ||
      source.bytes !== source.triangles * 9 * 8) return;
  const raw = gunzipSync(Buffer.from(source.gzip, "base64"));
  if (raw.byteLength !== source.bytes) throw new Error("Incomplete navigation roof source");
  const compact = Buffer.alloc((raw.byteLength / 8) * 3);
  for (let i = 0; i < raw.byteLength / 8; i++) {
    const value = raw.readDoubleLE(i * 8);
    const mm = Math.round(value * 1000);
    if (!Number.isInteger(mm) || mm < -0x800000 || mm > 0x7fffff ||
        Object.is(mm, -0) || !Object.is(mm / 1000, value)) return;
    compact.writeIntLE(mm, i * 3, 3);
  }
  return gzipSync(compact, { level: 9 }).toString("base64");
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
