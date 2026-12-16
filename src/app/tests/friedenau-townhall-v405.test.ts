import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { gunzipSync } from "node:zlib";
import { createStreamedSurroundingCityChunkV255 } from "../src/SurroundingCity";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { loadHistoricArchitectureV378 } from "../src/historicArchitectureV378";
import type { SurroundingCityChunk } from "../src/SurroundingCityGeometry";

const owner = "DEBE07YY900006te", main = "city183--5_9", sliver = "city183--6_9";

function input(tile:string, native:boolean): SurroundingCityChunk {
  const name = tile + (native ? ".minecraft" : ".drawn") + ".json.gz";
  return JSON.parse(gunzipSync(readFileSync(resolve(import.meta.dir, "../public/mesh/surrounding-berlin-v159", name))).toString());
}

for (const [tile, native] of [[main,false], [sliver,false], [main,true]] as const) {
  test(`Rathaus Friedenau replaces the authenticated tower-height prism on ${tile} (native ${native})`, async () => {
    const source = input(tile,native);
    const original = source.nav.buildings.find(b=>b.sourceId===owner)!;
    expect(original.height).toBeGreaterThan(68);
    const entry = await createStreamedSurroundingCityChunkV255(source,tile,native,{yield:async()=>{}});
    try {
      expect(entry.root.userData.surveyedShellOwnersV377).toEqual([owner]);
      const hall = entry.nav.buildings.find(b=>b.sourceId===owner)!;
      expect(hall.ring).toEqual(original.ring);
      expect(hall.holes).toEqual(original.holes);
      expect(original.roofTriangles).toBeUndefined();
      const heights = hall.roofTriangles!.flat().map(p=>p[1]);
      expect(Math.min(...heights)).toBeLessThan(30);
      if (tile === main) {
        expect(Math.max(...heights)).toBeGreaterThan(60);
        expect(Math.max(...heights)).toBeCloseTo(native ? 66 : 67.44);
        expect(entry.root.children.some(child=>child.userData.facadeOwnersV377?.[0]?.id===owner)).toBeTrue();
      } else {
        expect(heights.length).toBe(6);
        expect(loadHistoricArchitectureV378(sliver,true)).toBeUndefined();
      }
    } finally { disposeSurroundingCityRoot(entry.root); }
  },15000);
}

test("unrecognised city packet keeps both predecessor shell and facade",async()=>{
  const source = input(main,false);
  const mesh = source.meshes[0];
  mesh.colors = (mesh.colors[0] === "A" ? "B" : "A") + mesh.colors.slice(1);
  const entry = await createStreamedSurroundingCityChunkV255(source,main,false,{yield:async()=>{}});
  try {
    expect(entry.root.userData.surveyedShellOwnersV377).toBeUndefined();
    expect(entry.nav.buildings.find(b=>b.sourceId===owner)!.roofTriangles).toBeUndefined();
    expect(entry.root.children.some(child=>child.userData.facadeOwnersV377?.[0]?.id===owner)).toBeFalse();
  } finally { disposeSurroundingCityRoot(entry.root); }
},15000);
