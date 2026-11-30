import { expect, spyOn, test } from "bun:test";
import { readFileSync } from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import { InterleavedBufferAttribute, Line, Mesh } from "three";
import index from "../src/data/networkFidelityV326Index.json";
import { readNetworkPacket } from "../src/networkPacketSource";
import { createSourceQuarterRecipeLoaderV309 } from "../src/SourceQuarterCatalogueV309";
import { buildSurroundingCityChunk } from "../src/SurroundingCityGeometry";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SourceQuarterSourceV303 } from "../src/SourceQuarterPacketV303";

const id = "-12_-3", kind = "network-fidelity-v326";
const sourceDir = new URL("../src/data/", import.meta.url);
const meshDir = new URL("../public/mesh/surrounding-berlin-v159/", import.meta.url);

function packet(key: string) {
  const source = index.sources.find(entry => entry.keys.includes(key))!;
  const bank: SourceQuarterSourceV303 = JSON.parse(readFileSync(new URL(source.file, sourceDir), "utf8"));
  const selected = { schemaVersion: 1, keys: [key], packets: { [key]: bank.packets[key] } };
  const raw = Buffer.from(JSON.stringify(selected)), gzip = gzipSync(raw);
  const url = "https://example.test/assets/selected.bin";
  const directory = { urls: { [key]: [url, raw.length, gzip.length] as [string, number, number] } };
  return { bank, selected, gzip, directory };
}

for (const native of [false, true]) {
  test("network packet reproduces actual " + (native ? "Minecraft" : "Day") + " geometry", async () => {
    const family = native ? "minecraft" : "drawn", key = family + ":" + id;
    const { bank, selected, gzip, directory } = packet(key);
    const mock = spyOn(globalThis, "fetch").mockResolvedValue(new Response(gzip));
    try {
      const loaded = await readNetworkPacket(directory, key);
      expect(loaded).toEqual(selected);
      expect(mock).toHaveBeenCalledTimes(1);
      const input = JSON.parse(gunzipSync(readFileSync(new URL(id + "." + family + ".json.gz", meshDir))).toString());
      const build = (source: SourceQuarterSourceV303) => {
        const steps = buildSurroundingCityChunk(input, id, native, false, { sourceQuartersV303:true, sourceQuarterSourcesV303:[{source, kind}] });
        for (;;) { const next = steps.next(); if (next.done) return next.value; }
      };
      const before = build(bank), after = build(loaded);
      try {
        expect(after.root.userData.sourceKinds).toContain(kind);
        expect(after.nav).toEqual(before.nav);
        const words = (root: typeof before.root) => root.children.filter((o): o is Mesh | Line => o instanceof Mesh || o instanceof Line).map(o => {
          const g = o.geometry;
          return [o.name, g.index?.array, ...Object.values(g.attributes).map(a => a instanceof InterleavedBufferAttribute ? a.data.array : a.array), g.drawRange];
        });
        expect(words(after.root)).toEqual(words(before.root));
      } finally { disposeSurroundingCityRoot(before.root); disposeSurroundingCityRoot(after.root); }
    } finally { mock.mockRestore(); }
  });
}

test("abort, corrupt gzip, retry and revisit retain the exact selected key", async () => {
  const key = "drawn:" + id, { selected, gzip, directory } = packet(key);
  const corrupt = Uint8Array.from(gzip);
  corrupt[corrupt.length - 8] ^= 128;
  const mock = spyOn(globalThis, "fetch").mockImplementation(async () => new Response(gzip));
  const codec = Object.getOwnPropertyDescriptor(globalThis, "DecompressionStream")!;
  const load = createSourceQuarterRecipeLoaderV309([{ kind, keys: [key], transient: true,
    load: async signal => ({ default: await readNetworkPacket(directory, key, signal) }),
  }]);
  try {
    const controller = new AbortController();
    controller.abort();
    await expect(load(id, false, controller.signal)).rejects.toThrow();
    expect(mock).not.toHaveBeenCalled();
    for (const fallback of [false, true]) {
      if (fallback) Object.defineProperty(globalThis, "DecompressionStream", { value: undefined, configurable: true });
      mock.mockImplementationOnce(async () => new Response(corrupt));
      await expect(load(id)).rejects.toThrow();
      const a = await load(id), b = await load(id);
      expect(a[0].source).toEqual(selected);
      expect(b[0].source).toEqual(selected);
      expect(a[0].source).not.toBe(b[0].source);
    }
    expect(mock).toHaveBeenCalledTimes(6);
  } finally { Object.defineProperty(globalThis, "DecompressionStream", codec); mock.mockRestore(); }
});

test("only JSON-parsed deeply frozen plans can bypass the mutable descriptor snapshot", async () => {
  const { parseNetworkSource, isParsedNetworkPlan } = await import("../src/networkPlanSnapshot");
  const key = "drawn:" + id, { selected } = packet(key);
  const frozen = parseNetworkSource(JSON.stringify(selected), key).packets[key];
  expect(isParsedNetworkPlan(frozen)).toBeTrue();
  expect(isParsedNetworkPlan(Object.freeze(structuredClone(frozen)))).toBeFalse();
  expect(isParsedNetworkPlan(selected.packets[key])).toBeFalse();
  expect(() => { frozen.records[0].fingerprint ^= 1; }).toThrow();
  expect(() => { frozen.append!.positions = "AAAA"; }).toThrow();
  expect(() => parseNetworkSource(JSON.stringify(selected), "minecraft:" + id)).toThrow();
  expect(() => parseNetworkSource(JSON.stringify({ ...selected, packets: { [key]: null } }), key)).toThrow();
});
