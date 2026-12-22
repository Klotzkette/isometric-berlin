import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
import { Frustum, PerspectiveCamera, Vector3 } from "three";
import { createSurroundingViewPlanV379 } from "../src/surroundingViewPlanV379";
import { createUpperMarginV410 } from "../src/upperMarginV410";
import { exteriorSitesV378 } from "../src/berlinDetailSitesV378";
import { allotmentExteriorTilesV360 } from "../src/AllotmentDetailsV360";
import { WORLD_ORBIT_BASE_DISTANCE_M, worldCameraFarM } from "../src/worldCameraDepth";
import type { SurroundingChunkDescriptor as Tile, SurroundingCityManifest } from "../src/SurroundingCity";
import owners from "../src/data/districtContext/owners.json";
import coverage from "../src/data/districtContext/coverage.json";
import horizons from "../src/data/horizonHostsV409.json";
import horizonMask from "../src/data/horizonMaskV412.json";
import waterways from "../src/data/waterwayBankHostsV370.json";
import bridges from "../src/data/steelRailExteriorV369.json";

const manifest: SurroundingCityManifest = JSON.parse(readFileSync(
  new URL("../public/mesh/surrounding-berlin-v159/manifest.json", import.meta.url), "utf8"));
const asset = { url: "", bytes: 0 };
const layer = (items: readonly {id: string; bounds: readonly number[]}[]) =>
  new Set(items.map(item => ({ ...item, drawn: asset, minecraft: asset }) as Tile));
const sites = layer(exteriorSitesV378);
const banks = layer(Object.entries(waterways.bounds).map(([id,bounds]) => ({id, bounds})));
const steel = layer(bridges);
const gardens = layer(allotmentExteriorTilesV360);
const all = [...manifest.chunks, ...gardens, ...steel, ...banks, ...sites];
const ceiling = (t: Tile) => t.id.startsWith("horizon409-") ? 3 : t.id.startsWith("orbit409-") ? 40
  : banks.has(t) ? 24 : gardens.has(t) ? 7 : 410;
const local = (t: Tile) => sites.has(t);
const base = (t: Tile) => /^(?:horizon|orbit|pots)409-/.test(t.id)
  || !local(t) && !banks.has(t) && !steel.has(t) && !gardens.has(t) && !t.detailCompanionOf;

const districts = owners as [string,number,number][];
const grid = new Map<string, number[]>();
districts.forEach(([,x,z],i) => {
  const key = x + "," + z;
  const list = grid.get(key);
  if (list) list.push(i); else grid.set(key, [i]);
});
const regions = new Map(horizons.map(([x,z],i) => [x + "," + z,i]));
const rows = atob(coverage), mask = atob(horizonMask);

// Independently unproject a dense screen lattice, without sharing the planner's
// sparse probes, matrix shortcut or ranking. One point may have several owners.
function coverageRanks(camera: PerspectiveCamera, pivot: Vector3, ids: string[], next: string[]) {
  const p = new Vector3(), q = new Vector3();
  const ranks = [ids,next].map(order => new Map(order.map((id,i) => [id, i+1])));
  const samples: number[][] = [[],[]];
  for (let i=0; i<80; i++) for (let j=0; j<128; j++) {
    const x = (j+.5)/64-1, y = (i+.5)/40-1;
    p.set(x,y,-1).unproject(camera);
    q.set(x,y,1).unproject(camera);
    const depth = (3-p.y)/(q.y-p.y);
    if (depth < 0 || depth > 1) continue;
    p.lerp(q, depth);
    if (p.distanceToSquared(pivot) < 1_000_000) continue;
    const west = Math.floor(p.x/512)*512, north = Math.floor(p.z/512)*512;
    const bit = 1 << Math.floor((p.x-west)/64), row = Math.floor((p.z-north)/64);
    const candidates: string[] = [];
    for (const k of grid.get(west+","+north) ?? []) {
      if (rows.charCodeAt(k*8+row) & bit) candidates.push(districts[k][0]);
    }
    if (!candidates.length) {
      const w = Math.floor(p.x/4096)*4096, n = Math.floor(p.z/4096)*4096;
      const col = Math.floor((p.x-w)/256), r = Math.floor((p.z-n)/256);
      const h = regions.get(w+","+n);
      if (h !== undefined && mask.charCodeAt(h*32+r*2+(col>>3)) & (1<<(col%8))) {
        candidates.push("horizon409-"+w+"_"+n);
      }
    }
    for (let s=0; s<2; s++) {
      let first = Infinity;
      for (const id of candidates) first = Math.min(first, ranks[s].get(id) ?? Infinity);
      if (first < Infinity) samples[s].push(first);
    }
  }
  expect(samples[0].length).toBe(samples[1].length);
  return samples.map(points => {
    points.sort((a,b) => a-b);
    return [.75,.9].map(ratio => points[Math.ceil(points.length*ratio)-1] ?? 0);
  });
}

// Retain the immutable historical sample and run every camera again with
// the new housing. Count additional work separately from the original ranks.
const supplemental = (id: string) => id.startsWith("estates416-") || id === "schlange416";
const original = all.filter(t => !supplemental(t.id));
for (const inventory of [original,all]) test("aerial interleaving preserves admission, foreground, initial passes and the near view " +
    (inventory === original ? "v414" : "with v416 estates"), () => {
  const old = createSurroundingViewPlanV379(inventory, ceiling, local, base);
  const updated = createSurroundingViewPlanV379(inventory, ceiling, local, base, true);
  const guard = createUpperMarginV410();
  const targets = [[2140,-230],[-21559,12879],[5810,2050],[14900,5300],[-8400,-7900],[8200,8200]];
  for (const k of [.15,.50,1]) {
    const totals = [0,0,0,0];
    for (const [x,z] of targets) for (const [dx,y,dz] of [[-1600,1250,1860],[-1500,650,-1150]]) {
      const focus = new Vector3(x,3,z);
      const camera = new PerspectiveCamera(48,1.6,.25,worldCameraFarM(WORLD_ORBIT_BASE_DISTANCE_M));
      camera.position.set(x+dx*k,3+(y-3)*k,z+dz*k);
      camera.lookAt(focus);
      camera.updateMatrixWorld(true);
      const clip = camera.projectionMatrix.clone();
      clip.elements[0] /= 1.18;
      clip.elements[5] /= 1.18;
      const frustum = new Frustum().setFromProjectionMatrix(clip.multiply(camera.matrixWorldInverse));
      const select = (plan: typeof old, details: boolean) => {
        const tiles = plan(camera,frustum,camera.position,focus,details);
        const skip = guard(camera,camera.position,focus,tiles.length);
        return tiles.filter(t => !skip?.(t.bounds)).map(t => t.id);
      };
      expect(select(updated,false)).toEqual(select(old,false));
      const before = select(old,true), after = select(updated,true);
      expect(after.slice(0,21)).toEqual(before.slice(0,21));
      expect(after.toSorted()).toEqual(before.toSorted());
      expect(select(updated,true)).toEqual(after);
      if (k === .15) expect(after).toEqual(before);
      const [a,b] = coverageRanks(camera,focus,before,after);
      expect(b[0]).toBeLessThanOrEqual(a[0]);
      [a[0], b[0], a[1], b[1]].forEach((value,i) => totals[i]+=value);
    }
    if (inventory===all) {
      expect(totals).toEqual(k === .15 ? [502,502,1175,1175] :
        k === .50 ? [877,680,2151,2018] : [1188,874,2209,1861]);
      continue;
    }
    expect(totals).toEqual(k === .15 ? [502,502,1175,1175] :
      k === .50 ? [870,680,2144,2011] : [1180,874,2155,1825]);
  }
}, 180_000);
