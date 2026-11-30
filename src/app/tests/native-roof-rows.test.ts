import { expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { packNativeRoofRows } from "../nativeRoofRows";
import { readNativeRoofRows } from "../src/readNativeRoofRows";

test("matches every real Alt-Mitte coordinate, gaps, outer edges and roof heights", () => {
  const spans: number[][] = ["006", "007"].flatMap(packet =>
    JSON.parse(readFileSync(new URL("../src/data/altMitteV169Navigation/packet-" + packet + ".json", import.meta.url), "utf8")));
  const source = packNativeRoofRows(spans)!;
  const lookup = readNativeRoofRows(source);
  expect(source.count).toBe(158368);
  const xMin = -277, xMax = 2856, width = xMax - xMin + 1;
  const cells = new Int16Array(width * source.rowCount);
  cells.fill(-1);
  for (const [x0, z0, x1, , y] of spans) {
    const offset = (z0 - source.zMin) * width - xMin;
    cells.fill(y, offset + x0, offset + x1);
  }
  for (let z = source.zMin; z < source.zMin + source.rowCount; z++) {
    for (let x = xMin; x <= xMax; x++) {
      const y = cells[(z - source.zMin) * width + x - xMin];
      const expected = y === -1 ? null : y;
      if (lookup(x, z) !== expected || lookup(x + .875, z + .875) !== expected)
        throw new Error("Changed native roof height at " + x + "," + z);
    }
  }
  for (const [x,z] of [[546,-2217],[548,1402],[NaN,0],[0,Infinity]]) expect(lookup(x,z)).toBeNull();
});

test("only exact non-overlapping integral row spans qualify for the compiled lookup", () => {
  const span = [0, -1, 2, 0, 6];
  for (const rows of [[], [span, span], [[0,-1,2,1,6]], [[0,-1,2,0,6.25]],
    [[0,-1,0,0,6]], [[0,-1,99999,0,6]], [[-0,-1,2,0,6]], [[0,0,1,1,Infinity]]]) {
    expect(packNativeRoofRows(rows)).toBeUndefined();
  }
  const lookup = readNativeRoofRows(packNativeRoofRows([span,[4,-1,6,0,-2]])!);
  expect([lookup(-.1,-.2), lookup(0,-.2), lookup(2,-.2), lookup(4,-.2), lookup(6,-.2), lookup(0,0)])
    .toEqual([null,6,null,-2,null,null]);
});

test("the production navigation module opens the packed lookup and keeps its legacy prisms", async () => {
  const { build } = await import("vite");
  const { nativeRoofRows } = await import("../nativeRoofRows");
  const input = new URL("../src/data/liveAltMitteNativeNavigation.ts", import.meta.url).pathname;
  const output = await build({ configFile: false, logLevel: "silent", plugins: [nativeRoofRows()],
    build: { write: false, minify: false, rollupOptions: { input, preserveEntrySignatures: "strict" } } });
  const first = Array.isArray(output) ? output[0] : output;
  if (!("output" in first)) throw new Error("Missing built navigation module");
  const entry = first.output.find(chunk => chunk.type === "chunk" && chunk.isEntry);
  if (!entry || entry.type !== "chunk") throw new Error("Missing native navigation entry");
  const modules = Object.keys(entry.modules);
  expect(modules.some(id => id.endsWith("packet-000.json"))).toBe(true);
  expect(modules.some(id => /packet-00[67]\.json$/.test(id))).toBe(false);
  const folder = mkdtempSync(join(tmpdir(), "native-roof-test-"));
  try {
    const path = join(folder, "entry.mjs");
    writeFileSync(path, entry.code);
    const source = (await import(path)).default;
    expect(source.legacyPrisms.length).toBeGreaterThan(0);
    expect(source.nativeRoofAt(546, -2216)).toBe(15);
    expect(source.nativeRoofAt(548, -2216)).toBe(17);
    expect(source.nativeRoofAt(546, -2217)).toBeNull();
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
