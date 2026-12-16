import { expect, test } from "bun:test";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { losslessJsonData } from "../losslessJsonData";

const constructorOnly = new Set([
  "roofHouseV233.json", "houseCurbsV233.json", "houseDoorsV233.json",
  "citywestStreetsV235.json", "cityStreetsV249.json", "mainStreetEdgesV254.json",
  "westShopfrontsV254.json", "boulevardArchitectureV235.json", "tierparkV255.json",
]);

// Compile this entry just once for the v255 inventory and the terrain boundary.
test("the building worker retains its constructors and owners without embedding district or terrain packets", async () => {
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
  // Since v1.0.280 the worker retains the core owners, while the district
  // packets are fetched individually. district-recipe-assets checks every
  // decoded packet against its original drawn and native source.
  expect(bytes.get("WestKiezV302CoreOwnership.ts") ?? 0).toBeGreaterThan(0);
  expect(bytes.get("westKiezV302CoreOwners.json") ?? 0).toBeGreaterThan(10_000);
  expect(chunks.reduce((sum, chunk) => sum + chunk.code.length, 0)).toBeLessThan(16 * 1024 * 1024);
  const retained = chunks.flatMap(chunk => Object.entries(chunk.modules))
    .filter(([, module]) => module.renderedLength > 0).map(([id]) => id.replaceAll("\\", "/"));
  expect(retained.some(id => id.endsWith("/IsometricCityWorld.ts"))).toBe(true);
  for (const name of ["westKiezV302", "moabitMitteV300", "ostHousingV301", "berlinSenateV321"]) {
    expect(retained.some(id => id.endsWith("/data/" + name + ".json"))).toBe(false);
  }
  expect(retained.some(id => id.endsWith("/data/drawnWaterBoundary.json"))).toBe(false);
  expect(retained.filter(id =>
    /\/data\/altMitteV169(?:Drawn|Native)\/packet-\d+\.json$/.test(id) ||
    constructorOnly.has(id.split("/").at(-1)!),
  )).toEqual([]);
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
