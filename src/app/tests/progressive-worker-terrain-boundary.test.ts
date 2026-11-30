import { expect, test } from "bun:test";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { losslessJsonData } from "../losslessJsonData";

test("the building worker omits the city terrain sources while retaining its complete district constructors", async () => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const result = await build({
    configFile: false, root, publicDir: false, logLevel: "silent",
    plugins: [losslessJsonData()],
    build: { write: false, minify: true, rolldownOptions: { input: root + "src/progressiveWorld.worker.ts" } },
  });
  if (Array.isArray(result) || !("output" in result)) throw Error("Expected one worker build");
  const chunks = result.output.filter(item => item.type === "chunk");
  const bytes = new Map<string, number>();
  for (const chunk of chunks) {
    for (const [id, module] of Object.entries(chunk.modules)) {
      const name = id.replaceAll("\\", "/").split("/").at(-1)!;
      bytes.set(name, (bytes.get(name) ?? 0) + module.renderedLength);
    }
  }
  expect(chunks.reduce((sum, chunk) => sum + Buffer.byteLength(chunk.code), 0)).toBeLessThan(10 * 1024 * 1024);
  expect(bytes.get("westKiezV302.json") ?? 0).toBeGreaterThan(10_000);
  for (const name of ["drawnWaterBoundary.json", "altMitteGroundSeamsV206.json", "hbfInteriorTerrainBoundaryV291.json"]) {
    // A small module wrapper may remain after the unused dataset is removed.
    expect(bytes.get(name) ?? 0).toBeLessThan(512);
  }
}, 180_000);

test("the late road worker excludes the building constructor graph", async () => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const result = await build({ root, configFile: false, publicDir: false, logLevel: "silent",
    plugins: [{ name: "test-road-location", enforce: "pre", load(id) {
      if (id.endsWith("/restoredRoadSurfaces.ndjson.txt?url")) return 'export default "./road.bin";';
    } }, losslessJsonData()],
    build: { write: false, minify: true, rolldownOptions: { input: root + "src/restoredRoads.worker.ts" } },
  });
  if (Array.isArray(result) || !("output" in result)) throw Error("Expected one late worker build");
  const chunks = result.output.filter(item => item.type === "chunk");
  expect(chunks.reduce((sum, chunk) => sum + Buffer.byteLength(chunk.code),0)).toBeLessThan(650 * 1024);
  const modules = chunks.flatMap(chunk => Object.keys(chunk.modules));
  expect(modules.some(id => id.endsWith("/progressiveRoadFrameWorker.ts"))).toBeTrue();
  expect(modules.some(id => id.endsWith("/IsometricCityWorld.ts") || id.endsWith("/data/westKiezV302.json"))).toBeFalse();
}, 60_000);
