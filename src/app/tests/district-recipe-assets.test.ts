import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { gzipSync, gunzipSync } from "node:zlib";
import { districtRecipeAssets } from "../districtRecipeAssets";
import { readDistrictRecipes } from "../src/districtRecipeTransport";

const dir = fileURLToPath(new URL("../src/data/", import.meta.url));
const canonical = (name: string) => JSON.parse(readFileSync(dir + name + ".json", "utf8"));

test("each compressed district contains exactly its original owners and family", () => {
  const tiles = new Map<string, Record<string, { packets: Record<string, unknown>; keys: string[] }>>();
  const plugin = districtRecipeAssets();
  const context = {
    addWatchFile() {},
    emitFile(file: { fileName: string; source: Uint8Array }) {
      const match = /^assets\/district-(drawn|minecraft)-(.+)-[0-9a-f]{16}\.bin$/.exec(file.fileName)!;
      const key = match[1] + ":" + match[2];
      expect(tiles.has(key)).toBe(false);
      tiles.set(key, JSON.parse(gunzipSync(file.source).toString()));
      return "ref" + tiles.size;
    },
  };
  (plugin.configResolved as Function)({ command: "build" });
  (plugin.transform as Function).call(context, "", fileURLToPath(new URL("../src/districtRecipeSource.ts", import.meta.url)));
  const used = new Set<string>();
  function compare(name: string, kind: string) {
    const source = canonical(name);
    for (const key of source.keys) {
      const item = tiles.get(key)?.[kind];
      expect(item?.keys).toEqual([key]);
      expect(Object.keys(item!.packets)).toEqual([key]);
      expect(JSON.stringify(item!.packets[key]) === JSON.stringify(source.packets[key])).toBe(true);
      used.add(key + ":" + kind);
    }
  }
  for (let i = 0; i < 32; i++) compare("primaryColoursV273_" + String(i).padStart(2,"0"), "primaryColours");
  for (const site of ["northElevatedV238Replacement", "southElevatedV238Replacement", "venuesV238Replacement"]) compare(site,"namedSite");
  compare("roofHouseV233","roofHouse");
  compare("stralauSisyphosV299Packets","stralau");
  compare("clusterFacadesV320","clusterFacades");
  compare("moabitMitteV300", "moabit");
  compare("westKiezV302", "westKiez");
  compare("ostHousingV301", "eastHousing");
  compare("berlinSenateV321", "berlinSenate");
  expect(new Set([...tiles].flatMap(([key, owners]) => Object.keys(owners).map(owner => key + ":" + owner)))).toEqual(used);
  expect(tiles.size).toBe(2106);
}, 60_000);

test("canceling an active detail body permits a fresh visit in current and older WebKit", async () => {
  const key = "drawn:outer187--17_0";
  const recipe = { primaryColours: { schemaVersion: 1, keys: [key], packets: { [key]: canonical("primaryColoursV273_05").packets[key] } } };
  const json = JSON.stringify(recipe), bytes = gzipSync(json);
  const original = globalThis.fetch, decompress = globalThis.DecompressionStream;
  const location = ["https://viewer.example/assets/district.bin", Buffer.byteLength(json), bytes.length] as const;
  let canceled = false, called!: () => void;
  const began = new Promise<void>(resolve => { called = resolve; });
  try {
    globalThis.fetch = (async () => new Response(new ReadableStream({
      pull(controller) { controller.enqueue(bytes.subarray(0, 8)); called(); return new Promise<void>(() => {}); },
      cancel() { canceled = true; },
    }))) as typeof fetch;
    const task = new AbortController();
    const pending = readDistrictRecipes(location, key, task.signal);
    await began;
    task.abort();
    await expect(pending).rejects.toThrow();
    expect(canceled).toBe(true);
    globalThis.fetch = (async () => new Response(bytes)) as typeof fetch;
    expect(await readDistrictRecipes(location, key)).toEqual(recipe);
    Object.defineProperty(globalThis, "DecompressionStream", { configurable: true, writable: true, value: undefined });
    expect(await readDistrictRecipes(location, key)).toEqual(recipe);
    await expect(readDistrictRecipes(location, "drawn:unrelated")).rejects.toThrow("Incomplete district detail");
  } finally {
    globalThis.fetch = original;
    Object.defineProperty(globalThis, "DecompressionStream", { configurable: true, writable: true, value: decompress });
  }
});
