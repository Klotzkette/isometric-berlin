import { expect,test } from "bun:test";
import { Box3, Group, InstancedMesh, Mesh, Raycaster, Vector3 } from "three";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { attachRiverV410,riverHostsV410 } from "../src/riverIndexV410";
import { riverViewsV410 } from "../src/riverViewsV410";
import { placesRequiringAllOwners,regionalPlaceOwnersV380 } from "../src/openingSiteOwnerV379";
import { attachPalacesV409 } from "../src/palacesIndexV409";
import plans from "../src/data/palacesPlansV409.json";
import river from "../src/data/riverV410.json";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[0,0,0],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],ground:[],water:[],groundY:3}};
}

test("Potsdam views load the corresponding regional blocks and landmark models",()=>{
  expect(Object.keys(riverViewsV410)).toHaveLength(4);
  for(const name of Object.keys(riverViewsV410)){
    const owners=regionalPlaceOwnersV380.get(name)??[];
    expect(owners[0].startsWith("pots409-")).toBe(true);
    expect(owners.some(id=>id.startsWith("palace409-"))).toBe(true);
    expect(placesRequiringAllOwners.has(name)).toBe(true);
  }
  expect(regionalPlaceOwnersV380.get("Alte Fahrt Potsdam")).toContain("havel410-ufer");
  expect(regionalPlaceOwnersV380.get("Luisenplatz Potsdam")).toContain("havel410-luisen");
});

test("Alte Fahrt and the river terrace meet along the same surveyed edge",()=>{
  const ways=river.ways;
  expect(ways[52510566].slice(24,28)).toEqual(ways[429320688].slice(0,4));
  expect(ways[52510566][19]).toEqual(ways[733581579].at(-1));
  expect(ways[52510566][17]).toEqual(ways[1206169075][0]);
  expect(ways[116034268]).toHaveLength(19);
  expect(ways[409440502][1]).toEqual(ways[49447839][0]);
  expect(ways[998591536].at(-1)).toEqual(ways[455145892][0]);
  const ids=[...river.ufer.bench,...river.ufer.lamp,...river.luisen.bench,...river.luisen.lamp];
  expect(new Set(ids.map(v=>v[0])).size).toBe(149);
});

test("an aborted trip to Potsdam attaches no river detail",async()=>{
  const entry=empty(), cancel=new AbortController();
  cancel.abort();
  await expect(attachRiverV410(entry,"havel410-ufer",false,cancel.signal)).rejects.toThrow();
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children).toHaveLength(0);
});

for(const native of [true,false]){
  test("Havel and Luisenplatz stay in bounds and preserve map navigation, native "+native,async()=>{
    for(const {id,bounds:[x,z,X,Z]} of riverHostsV410){
      const entry=empty();
      await attachRiverV410(entry,id,native,new AbortController().signal);
      const bounds=new Box3().setFromObject(entry.root,true);
      expect(bounds.min.x).toBeGreaterThanOrEqual(x);
      expect(bounds.min.z).toBeGreaterThanOrEqual(z);
      expect(bounds.max.x).toBeLessThanOrEqual(X);
      expect(bounds.max.z).toBeLessThanOrEqual(Z);
      expect(entry.geometryBytes).toBeLessThan((native?768:128)*1024);
      expect(entry.geometryBytes).toBeGreaterThan(5000);
      expect(entry.nav.buildings.length+entry.nav.water.length+entry.nav.ground.length).toBe(0);
      let calls=0;
      entry.root.traverse(m=>{
        if(!(m instanceof Mesh))return;
        calls++;
        expect(m.userData.blockNative).toBe(native);
        expect(m.userData.textureFree).toBe(true);
        if(native)expect(m).toBeInstanceOf(InstancedMesh);
      });
      expect(calls).toBe(native?1:2);
      disposeSurroundingCityRoot(entry.root);
    }
  });
  test("all three passages beneath the gate have paving, clearance and a vault, native "+native,async()=>{
    const entry=empty();
    const signal=new AbortController().signal;
    await attachPalacesV409(entry,"palace409-tor",native,signal);
    await attachRiverV410(entry,"havel410-luisen",native,signal);
    entry.root.updateMatrixWorld(true);
    expect(entry.nav.buildings).toHaveLength(4);
    const {origin:[x,z],yaw}=plans["palace409-tor"];
    const c=Math.cos(yaw),s=Math.sin(yaw);
    for(const dx of [-5.85,0,5.85]){
      const at=new Vector3(x+c*dx,5,z+s*dx);
      const distance=(dir:Vector3)=>new Raycaster(at,dir,0,10)
        .intersectObject(entry.root,true)[0]?.distance??Infinity;
      expect(distance(new Vector3(0,-1,0))).toBeCloseTo(1.577,1);
      expect(distance(new Vector3(0,1,0))).toBeCloseTo(dx===0?6.31:2.01,0);
      for(const d of [-1,1])expect(distance(new Vector3(-s*d,0,c*d))).toBe(Infinity);
    }
    disposeSurroundingCityRoot(entry.root);
  });
}
