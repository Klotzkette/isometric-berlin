import { expect,test } from "bun:test";
import { Group, InstancedMesh } from "three";
import { attachBerlinDetailsV378 } from "../src/berlinDetailSitesV378";
import { berlinPlaceViewsV378 } from "../src/berlinPlaceViewsV378";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

for (const native of [false,true]) test("schoolyard, streets and mapped trees arrive in one packet, native="+native,async()=>{
  const entry: SurroundingChunkGeometry = {root:new Group(),origin:[0,0,0],geometryBytes:0,bufferCount:0,
    nav:{groundY:0,ground:[],buildings:[],water:[]}};
  const name="Humboldt-Gymnasium Berlin-Tegel";
  const [x,,z]=berlinPlaceViewsV378[name].target;
  const {required}=openingSiteOwnerV379(name,x,z);
  expect(required).toEqual(["civic406--7_-11"]);
  await attachBerlinDetailsV378(entry,required[0],native,new AbortController().signal);
  let trees=0;
  entry.root.traverse(o=>{ if (o instanceof InstancedMesh) trees+=o.count; });
  expect(trees).toBe(49);
  expect(entry.nav.roads!.length).toBeGreaterThan(0);
  expect(entry.nav.buildings.length).toBeGreaterThan(0);
  expect(entry.nav.ground.length).toBeGreaterThan(0);
  expect(entry.geometryBytes).toBeLessThan(1024*1024);
  disposeSurroundingCityRoot(entry.root);
});

test("opening Buddhist House faces the original slope and entrance from the west",()=>{
  const name="Das Buddhistische Haus";
  const {target,position}=berlinPlaceViewsV378[name];
  expect(target[1]).toBeGreaterThan(14.82);
  expect(position[0]).toBeLessThan(target[0]-40);
  expect(position[1]).toBeGreaterThan(22);
  expect(openingSiteOwnerV379(name,target[0],target[2]).required).toEqual(["buddhist347--9_-26"]);
});
