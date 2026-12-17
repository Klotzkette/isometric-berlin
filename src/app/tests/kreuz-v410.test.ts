import { expect,test } from "bun:test";
import { Box3, Group, InstancedMesh, Mesh } from "three";
import { attachKreuzV410, kreuzHostsV410 } from "../src/kreuzIndexV410";
import { kreuzViewsV410 } from "../src/kreuzViewsV410";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function empty():SurroundingChunkGeometry {
  const root=new Group();
  root.position.set(4096,-10,2560);
  return {root,origin:[4096,-10,2560],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],water:[],ground:[],groundY:3}};
}

test("V410 Kreuzberg views wait for their own base parcel and detail layer",()=>{
  expect(Object.keys(kreuzViewsV410)).toHaveLength(6);
  for(const [name,{target:[x,,z]}] of Object.entries(kreuzViewsV410)) {
    const {waitForAll,required} = openingSiteOwnerV379(name,x,z);
    expect(waitForAll).toBeTrue();
    expect(required[0]).toBe(Math.floor(x/512)+"_"+Math.floor(z/512));
    const [west,north,east,south]=kreuzHostsV410.find(h=>h.id===required[1])!.bounds;
    expect(west<x && x<east && north<z && z<south).toBeTrue();
  }
});

test("cancelled Kreuzberg imports cannot attach a stale scene",async()=>{
  const entry=empty();
  const ac=new AbortController();
  const loading=attachKreuzV410(entry,kreuzHostsV410[0].id,false,ac.signal);
  ac.abort();
  await expect(loading).rejects.toThrow();
  await attachKreuzV410(entry,"8_4",false,ac.signal);
  expect(entry.root.children).toHaveLength(0);
  expect(entry.geometryBytes).toBe(0);
});

for (const native of [false,true]) test("Kreuzberg stream bounds, budget and disposal "+native,async()=>{
  let trees=0,fronts=0,sports=0;
  for(const {id,bounds:[west,north,east,south]} of kreuzHostsV410) {
    const entry=empty();
    await attachKreuzV410(entry,id,native,new AbortController().signal);
    const group=entry.root.children[0].children[0];
    expect(group.userData.kreuzV410).toBe(id);
    trees+=group.userData.trees;
    fronts+=group.userData.fronts;
    sports+=group.userData.pitches;
    expect(group.children.length).toBeLessThanOrEqual(native?2:4);
    expect(entry.geometryBytes).toBeGreaterThan(0);
    expect(entry.geometryBytes).toBeLessThan(2600000);
    let disposed=0;
    for(const obj of group.children) {
      if(!(obj instanceof Mesh))throw new Error(id);
      expect(obj.userData.blockNative).toBe(native);
      expect(obj.userData.dayMaterial.vertexColors).toBeTrue();
      expect(obj.userData.nightMaterial.vertexColors).toBeTrue();
      expect(obj.geometry.getAttribute("uv")).toBeUndefined();
      obj.geometry.addEventListener("dispose",()=>disposed++);
      if(obj instanceof InstancedMesh) {
        const a=obj.instanceMatrix.array;
        expect(a.every(Number.isFinite)).toBeTrue();
        expect(obj.instanceColor?.array.every(Number.isFinite)).toBeTrue();
        if(native)expect(a.every((v,i)=>![2,8].includes(i%16)||v===0)).toBeTrue();
      }
    }
    const {min,max}=new Box3().setFromObject(entry.root);
    expect(min.x).toBeGreaterThanOrEqual(west);
    expect(min.z).toBeGreaterThanOrEqual(north);
    expect(max.x).toBeLessThanOrEqual(east);
    expect(max.z).toBeLessThanOrEqual(south);
    const meshCount=group.children.length;
    disposeSurroundingCityRoot(entry.root);
    expect(disposed).toBe(meshCount);
    expect(entry.root.children).toHaveLength(0);
  }
  expect(trees).toBe(native?1781:1791);
  expect(fronts).toBe(native?292:87);
  expect(sports).toBe(8);
});
