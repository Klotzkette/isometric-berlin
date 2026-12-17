import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { Group, Mesh } from "three";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { syncHeritageV411 } from "../src/heritageArrivalV411";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import { attachMonumentV406, monumentHostsV406 } from "../src/monumentIndexV406";
import { attachPeopleV411, peopleHostsV411, peopleSourceKeysV411 } from "../src/peopleIndexV411";
import { peopleViewsV411 } from "../src/peopleViewsV411";
import type { SiteV411 } from "../src/PeopleV411";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";
import bank from "../src/data/peopleBankV411.json";

const sites=bank as unknown as Record<string, SiteV411[]>;
function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[47,1,71],geometryBytes:0,bufferCount:0,
    nav:{groundY:3,ground:[],buildings:[],water:[]}};
}

test("all exact source keys and place owners are distinct, including the two casts of Heine",()=>{
  const all=Object.values(sites).flat();
  expect(all.length).toBe(167);
  const keys=new Set(all.map(s=>"node/"+s[0].slice(1)));
  expect(keys.size).toBe(all.length);
  const street=JSON.parse(readFileSync(new URL("../public/mesh/regierungsviertel/street-details.json",import.meta.url),"utf8"));
  const retained=street.monuments.filter((s:{osm_key:string})=>keys.has(s.osm_key) && s.osm_key!=="node/278706862");
  expect(retained.map((s:{osm_key:string})=>s.osm_key).sort()).toEqual([...peopleSourceKeysV411].sort());
  expect(peopleSourceKeysV411).toHaveLength(80);
  expect(peopleSourceKeysV411).toContain("node/8725243863");
  for(const key of ["1884384977","988668382","278738513","884700390","603037654","956647501"])expect(keys.has("node/"+key)).toBeFalse();
  expect(Object.keys(peopleViewsV411).length).toBe(all.length);
  for(const [id,rows] of Object.entries(sites))for(const [,name,x,z,,,support] of rows){
    const lens=peopleViewsV411[name];
    expect([lens.target[0],lens.target[2]]).toEqual([x,z]);
    const current=openingSiteOwnerV379(name,x,z);
    expect(current.required).toEqual([id,...(support ? support.split(","):[])]);
    expect(current.waitForAll).toBeTrue();
  }
});

for(const native of [false,true])test("202 monument refinements without duplicate source owners, native="+native,async()=>{
  const signal=new AbortController().signal;
  const keys:string[]=[];
  for(const {id} of monumentHostsV406){
    const entry=empty();
    await attachMonumentV406(entry,id,native,signal);
    entry.root.traverse(o=>{if(o.userData.refinedPortraitsV411)keys.push(...o.userData.refinedPortraitsV411);});
    disposeSurroundingCityRoot(entry.root);
  }
  expect(keys.length).toBe(35);
  for(const {id,bounds:[left,top,right,bottom]} of peopleHostsV411){
    const entry=empty();
    await attachPeopleV411(entry,id,native,signal,()=>true);
    await attachPeopleV411(entry,id,native,signal,()=>true);
    expect(entry.root.children).toHaveLength(1);
    expect(entry.bufferCount).toBe(3);
    const mesh=entry.root.children[0].children[0] as Mesh;
    expect(mesh.userData.sourcesV411).toEqual(sites[id].map(s=>s[0]));
    expect(mesh.userData.blockNative).toBe(native);
    keys.push(...mesh.userData.sourcesV411);
    const positions=mesh.geometry.getAttribute("position");
    let valid=true;
    for(let i=0;i<positions.count;i++){
      const x=positions.getX(i),z=positions.getZ(i);
      if(!(x>=left&&x<=right&&z>=top&&z<=bottom&&Number.isFinite(positions.getY(i))))valid=false;
    }
    expect(valid).toBeTrue();
    expect(entry.geometryBytes).toBeLessThan(512*1024);
    expect(entry.nav.buildings.length).toBe(sites[id].filter(s=>s[7]!=="moltke").length);
    disposeSurroundingCityRoot(entry.root);
    expect(entry.root.children).toHaveLength(0);
  }
  expect(new Set(keys).size).toBe(202);
},30000);

for(const native of [false,true])test("cold Moltke body hands over, rolls back and never instantiates adjacent Bismarck, native="+native,async()=>{
  const entry=empty(),owner=native?"native":"drawn";
  await attachPeopleV411(entry,"people411--3_0",native,new AbortController().signal,()=>false);
  const early=entry.root.getObjectByProperty("name", native ? "Minecraft Bismarck and Moltke monuments":"Bismarck and Moltke source-bound monuments")!;
  expect(early.userData.arrivalV411).toBe(owner);
  expect(early.children.some(part=>part.userData.monumentKey==="moltke")).toBeTrue();
  expect(early.children.some(part=>part.userData.monumentKey==="bismarck")).toBeFalse();
  const scene=new Group(),isoWorld=new Group(),voxelWorld=new Group();
  const state={scene,isoWorld,voxelWorld,monuments:new Group(),centralDetails:new Group()};
  syncHeritageV411(state,entry.root);
  expect(early.visible).toBeTrue();
  scene.add(native?voxelWorld:isoWorld);
  syncHeritageV411(state,entry.root);
  expect(early.visible).toBeFalse();
  scene.clear();
  syncHeritageV411(state,entry.root);
  expect(early.visible).toBeTrue();
  disposeSurroundingCityRoot(entry.root);
});
