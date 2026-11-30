import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { gzipSync } from "node:zlib";
import type { Plugin } from "vite";

/** Compile disjoint, one-metre-deep roof spans into rows addressed by floor(z). */
export function packNativeRoofRows(spans: readonly (readonly number[])[]) {
  if (!spans.length || spans.some(row => !Array.isArray(row) || row.length !== 5 || row.some(value =>
    !Number.isInteger(value) || Object.is(value, -0) || value < -32768 || value > 32767
  ) || row[2] <= row[0] || row[3] !== row[1] + 1)) return;
  const sorted = spans.slice().sort((left, right) => left[1] - right[1] || left[0] - right[0]);
  const zMin = sorted[0][1], rowCount = sorted[sorted.length - 1][1] - zMin + 1;
  const count = sorted.length, offsetsSize = (rowCount + 1) * 4;
  const bytes = Buffer.alloc(offsetsSize + count * 6);
  let i = 0;
  for (let row = 0; row < rowCount; row++) {
    bytes.writeUInt32LE(i, row * 4);
    let previousEnd = -Infinity;
    while (i < count && sorted[i][1] === zMin + row) {
      const [x0, , x1, , height] = sorted[i];
      if (x0 < previousEnd) return;
      previousEnd = x1;
      bytes.writeInt16LE(x0, offsetsSize + i * 2);
      bytes.writeInt16LE(x1, offsetsSize + (count + i) * 2);
      bytes.writeInt16LE(height, offsetsSize + (count * 2 + i) * 2);
      i++;
    }
  }
  bytes.writeUInt32LE(count, rowCount * 4);
  return { zMin, rowCount, count, gzip: gzipSync(bytes, { level: 9 }).toString("base64") };
}

export function nativeRoofRows(): Plugin {
  return {
    name: "isometric-berlin-native-roof-rows",
    apply: "build",
    enforce: "pre",
    transform(_, id) {
      if (!id.replaceAll("\\", "/").endsWith("/src/data/liveAltMitteNativeNavigation.ts")) return;
      const folder = dirname(id);
      const original = join(folder, "altMitteV169NativeNavigationData.ts");
      this.addWatchFile(original);
      // Other consumers keep the original public source. If future navigation
      // data adds roof cells or changes the packet selection, use it verbatim.
      if (createHash("sha256").update(readFileSync(original)).digest("hex")
        !== "9f9337f2113de2e84b09056192f95c12482b89834537cd1c65d180ac041903aa") return;
      const spans = ["006", "007"].flatMap(packet => {
        const path = join(folder, "altMitteV169Navigation", "packet-" + packet + ".json");
        this.addWatchFile(path);
        return JSON.parse(readFileSync(path, "utf8")) as number[][];
      });
      const packed = packNativeRoofRows(spans);
      if (!packed) return;
      return {
        code: `import legacyPrisms from "./altMitteV169Navigation/packet-000.json";
import { readNativeRoofRows } from "../readNativeRoofRows";
export default { legacyPrisms, nativeRoofCells: [], nativeRoofSpans: [],
  nativeRoofAt: readNativeRoofRows(${JSON.stringify(packed)}) };`,
        map: null,
      };
    },
  };
}
