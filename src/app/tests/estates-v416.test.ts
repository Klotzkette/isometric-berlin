import { expect, test } from "bun:test";
import { Group, Mesh } from "three";
import { gunzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
import { attachMarzahnHousingV405 } from "../src/MarzahnHousingV405";
import { attachEstateFrontsV416 } from "../src/MarzahnFacadesV405";
import index from "../src/data/estatesV416Index.json";
import fronts from "../src/data/estateFrontsV416.json";
import frontIds from "../src/data/estateFrontsIndexV416.json";
import { estateViewsV416 } from "../src/estateViewsV416";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import { outlineNavigationEnvelopeBounds } from "../src/outlineNavigationEnvelope";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

const empty = (): SurroundingChunkGeometry => ({
  root: new Group(), origin:[0,0,0], nav:{groundY:0, ground:[],water:[],buildings:[]}, geometryBytes:0,bufferCount:0,
});

test("residential sectors retain identical source ownership in both modes and fit the declared bounds", async () => {
  const sources = new Set<string>();
  const linked = new Set<string>();
  const maxHeight = new Map<string, number>();
  for (const native of [false,true]) {
    const current = new Set<string>();
    const heights = new Map<string, number>();
    for (const [id,[x0,z0,x1,z1]] of Object.entries(index)) {
      const entry = empty();
      await attachMarzahnHousingV405(entry,id,native,new AbortController().signal);
      const mesh = entry.root.children[0].children[0] as Mesh;
      const geo = mesh.geometry;
      expect(entry.root.children[0].children).toHaveLength(1);
      expect(entry.bufferCount).toBe(5);
      expect(entry.geometryBytes).toBe(Object.values(geo.attributes).reduce((sum,a) => sum+a.array.byteLength,geo.index!.array.byteLength));
      geo.computeBoundingBox();
      const bounds = geo.boundingBox!;
      expect(bounds.min.x>=x0 && bounds.max.x<=x1 && bounds.min.z>=z0 && bounds.max.z<=z1).toBeTrue();
      expect(bounds.min.y).toBeCloseTo(2.84);
      expect(entry.nav.buildings.length).toBeGreaterThan(0);
      for (const b of entry.nav.buildings) {
        current.add(b.sourceId);
        heights.set(b.sourceId,Math.max(b.height,heights.get(b.sourceId) ?? 0));
        if (!native) sources.add(b.sourceId);
        if (native) expect(b.ring.every(([x,z]) => x%.5===0 && z%.5===0)).toBeTrue();
      }
      geo.dispose();
      mesh.userData.dayMaterial.dispose();
      mesh.userData.nightMaterial.dispose();
      linked.add(id);
    }
    expect(current).toEqual(sources);
    if (native) expect(heights).toEqual(maxHeight);
    else for (const [k,v] of heights) maxHeight.set(k,v);
  }
  expect(sources.size).toBe(2190);
  expect(linked.size).toBe(159);
  for (const walls of Object.values(fronts))
    for (const owner of Object.keys(walls)) expect(sources.has(owner)).toBeFalse();
},120000);

test("residential links point to the owning tile, and a cancelled sector publishes nothing",async () => {
  const bounds = outlineNavigationEnvelopeBounds();
  for (const [name,{target:[x,,z]}] of Object.entries(estateViewsV416)) {
    const {required} = openingSiteOwnerV379(name,x,z);
    expect(required).toHaveLength(1);
    expect(x>=bounds.minX && x<=bounds.maxX && z>=bounds.minZ && z<=bounds.maxZ).toBeTrue();
    if (required[0].startsWith("estates416-")) {
      const [x0,z0,x1,z1] = index[required[0] as keyof typeof index];
      expect(x>=x0 && x<=x1 && z>=z0 && z<=z1).toBeTrue();
    }
  }
  const entry = empty();
  const controller = new AbortController();
  const work = attachMarzahnHousingV405(entry,Object.keys(index)[0],false,controller.signal);
  controller.abort();
  await expect(work).rejects.toThrow();
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children).toEqual([]);
  expect(entry.nav.buildings).toEqual([]);
});

test("older east Berlin additions require the actual retained district owners", () => {
  const drawn = new Set<string>(), native = new Set<string>();
  for (const [key, owners] of Object.entries(fronts)) {
    const [mode,id] = key.split(":");
    expect(frontIds).toContain(id);
    const entry = empty();
    const blockMode = mode === "minecraft";
    attachEstateFrontsV416(entry,id,blockMode,fronts);
    expect(entry.root.children).toHaveLength(0);
    const packet=JSON.parse(gunzipSync(readFileSync(new URL("../public/mesh/surrounding-berlin-v159/"+id+"."+mode+".json.gz",import.meta.url))).toString());
    entry.nav = packet.nav;
    entry.origin = packet.origin;
    const retained = new Set(entry.nav.buildings.map(b=>b.sourceId));
    for (const owner of Object.keys(owners)) {
      expect(retained.has(owner)).toBeTrue();
      (blockMode ? native : drawn).add(owner);
    }
    attachEstateFrontsV416(entry,id,blockMode,fronts);
    expect(entry.root.children).toHaveLength(1);
    expect(entry.geometryBytes).toBeGreaterThan(0);
    expect(entry.nav).toBe(packet.nav);
  }
  expect(drawn.size).toBeGreaterThan(350);
  expect(native.size).toBeGreaterThan(180);
},120000);
