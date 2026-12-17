import { expect,test } from "bun:test";
import { Box3, Group, InstancedMesh, Mesh } from "three";
import { attachWestV410,westHostsV410 } from "../src/westIndexV410";
import { westViewsV410 } from "../src/westViewsV410";
import { regionalPlaceOwnersV380, placesRequiringAllOwners } from "../src/openingSiteOwnerV379";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[18,1,-12],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],water:[],ground:[],groundY:3}};
}

test("V410 Berlin street views resolve to the right owner",()=>{
  const keys=new Set(westHostsV410.map(h=>h.id));
  expect(keys.size).toBe(westHostsV410.length);
  expect(Object.keys(westViewsV410)).toHaveLength(8);
  for (const [name,{target:[x,,z]}] of Object.entries(westViewsV410)) {
    const ids=regionalPlaceOwnersV380.get(name);
    const district=x < -2500;
    expect(ids).toHaveLength(district ? 2 : 1);
    expect(placesRequiringAllOwners.has(name)).toBe(district);
    if(district) expect(ids![0]).toBe("ring182-"+ids![1].slice(8));
    const [west,north,east,south]=westHostsV410.find(h=>h.id===ids!.at(-1))!.bounds;
    expect(west<x && x<east && north<z && z<south).toBeTrue();
  }
});

test("cancelled and unrelated requests leave the world intact",async()=>{
  const entry=empty(), ctrl=new AbortController();
  const task=attachWestV410(entry,westHostsV410[0].id,false,ctrl.signal);
  ctrl.abort();
  await expect(task).rejects.toThrow();
  await attachWestV410(entry,"constructor",false,ctrl.signal);
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children).toHaveLength(0);
  expect(entry.nav.buildings).toHaveLength(0);
});

for (const native of [false,true]) test("all V410 Berlin street tiles are bounded, finite and disposable "+(native?"native":"drawn"),async()=>{
  let peak=0,total=0;
  const counts=Array(12).fill(0);
  const ctrl=new AbortController();
  for (const {id,bounds:[x0,z0,x1,z1]} of westHostsV410) {
    const entry=empty();
    await attachWestV410(entry,id,native,ctrl.signal);
    entry.root.position.set(...entry.origin);
    entry.root.updateMatrixWorld(true);
    const bounds=new Box3().setFromObject(entry.root);
    expect(bounds.min.x>=x0 && bounds.max.x<=x1 && bounds.min.z>=z0 && bounds.max.z<=z1).toBeTrue();
    expect(entry.geometryBytes).toBeGreaterThan(0);
    peak=Math.max(peak,entry.geometryBytes);
    total+=entry.geometryBytes;
    const group=entry.root.getObjectByName(id)!;
    const school=id==="west410--7_13";
    const arrival=group.children.filter(c=>c.userData.westSchoolV410);
    expect(arrival).toHaveLength(school ? (native ? 1 : 2) : 0);
    expect(group.children.length-arrival.length).toBeLessThanOrEqual(native ? 1 : 2);
    group.userData.counts.forEach((value:number,i:number)=>counts[i]+=value);
    expect(new Set(entry.nav.buildings.map(b=>b.sourceId)).size).toBe(entry.nav.buildings.length);
    expect(entry.nav.ground).toHaveLength(0);
    expect(entry.nav.buildings.length).toBe(group.userData.counts.slice(0,6).reduce((a:number,b:number)=>a+b,0));
    let disposed=0;
    for(const child of group.children) {
      if(child.userData.westSchoolV410){
        expect(child.userData.dayMaterial.polygonOffsetUnits).toBeGreaterThan(0);
        expect(child.userData.nightMaterial.polygonOffsetUnits).toBeGreaterThan(0);
        if(!(child instanceof InstancedMesh)){
          expect(native).toBeFalse();
          const geometry=(child as Mesh).geometry;
          expect(geometry.attributes.position.count).toBe(546*3);
          expect(geometry.attributes.position.array.every(Number.isFinite)).toBeTrue();
          geometry.addEventListener("dispose",()=>disposed++);
          continue;
        }
      }
      expect(child instanceof InstancedMesh).toBeTrue();
      const mesh=child as InstancedMesh;
      mesh.geometry.addEventListener("dispose",()=>disposed++);
      const matrices=mesh.instanceMatrix.array;
      expect(matrices.every(Number.isFinite)).toBeTrue();
      expect(matrices.every((n,i)=>![0,5,10].includes(i%16) || (native ? n>0 : n!==0))).toBeTrue();
      if(native) expect(matrices.every((n,i)=>i%16!==2 && i%16!==8 || n===0)).toBeTrue();
    }
    const parts=group.children.length;
    disposeSurroundingCityRoot(entry.root);
    expect(disposed).toBe(parts);
  }
  expect(counts).toEqual([149,525,172,20,28,36,301,native?83:21,224,native?853:246,native?26:4,native?28:10]);
  expect(peak).toBeLessThan(680*1024);
  console.log({native,counts,peak,total});
},60000);
