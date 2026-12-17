import { expect,test } from "bun:test";
import { Box3, Group, InstancedMesh } from "three";
import { attachBoroughsV409,boroughsHostsV409 } from "../src/boroughsIndexV409";
import { boroughsViewsV409 } from "../src/boroughsViewsV409";
import { regionalPlaceOwnersV380 } from "../src/openingSiteOwnerV379";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[18,1,-12],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],water:[],ground:[],groundY:3}};
}

test("V409 Berlin street views resolve to the right owner",()=>{
  const keys=new Set(boroughsHostsV409.map(h=>h.id));
  expect(keys.size).toBe(boroughsHostsV409.length);
  for (const [name,{target:[x,,z]}] of Object.entries(boroughsViewsV409)) {
    const ids=regionalPlaceOwnersV380.get(name);
    expect(ids).toHaveLength(1);
    const [west,north,east,south]=boroughsHostsV409.find(h=>h.id===ids![0])!.bounds;
    expect(west<x && x<east && north<z && z<south).toBeTrue();
  }
});

test("cancelled and unrelated requests leave the world intact",async()=>{
  const entry=empty(), ctrl=new AbortController();
  const task=attachBoroughsV409(entry,boroughsHostsV409[0].id,false,ctrl.signal);
  ctrl.abort();
  await expect(task).rejects.toThrow();
  await attachBoroughsV409(entry,"constructor",false,ctrl.signal);
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children).toHaveLength(0);
  expect(entry.nav.buildings).toHaveLength(0);
});

for (const native of [false,true]) test("all V409 Berlin street tiles are bounded, finite and disposable "+(native?"native":"drawn"),async()=>{
  let peak=0,total=0;
  const counts=Array(8).fill(0);
  const ctrl=new AbortController();
  for (const {id,bounds:[x0,z0,x1,z1]} of boroughsHostsV409) {
    const entry=empty();
    await attachBoroughsV409(entry,id,native,ctrl.signal);
    entry.root.position.set(...entry.origin);
    entry.root.updateMatrixWorld(true);
    const bounds=new Box3().setFromObject(entry.root);
    expect(bounds.min.x>=x0 && bounds.max.x<=x1 && bounds.min.z>=z0 && bounds.max.z<=z1).toBeTrue();
    expect(entry.geometryBytes).toBeGreaterThan(0);
    peak=Math.max(peak,entry.geometryBytes);
    total+=entry.geometryBytes;
    const group=entry.root.getObjectByName(id)!;
    expect(group.children.length).toBeLessThanOrEqual(native ? 1 : 3);
    group.userData.counts.forEach((value:number,i:number)=>counts[i]+=value);
    expect(new Set(entry.nav.buildings.map(b=>b.sourceId)).size).toBe(entry.nav.buildings.length);
    expect(entry.nav.ground).toHaveLength(0);
    let disposed=0;
    for(const child of group.children) {
      expect(child instanceof InstancedMesh).toBeTrue();
      const mesh=child as InstancedMesh;
      mesh.geometry.addEventListener("dispose",()=>disposed++);
      const matrices=mesh.instanceMatrix.array;
      expect(matrices.every(Number.isFinite)).toBeTrue();
      if(native) expect(matrices.every((n,i)=>i%16!==2 && i%16!==8 || n===0)).toBeTrue();
    }
    const parts=group.children.length;
    disposeSurroundingCityRoot(entry.root);
    expect(disposed).toBe(parts);
  }
  expect(counts.every(v=>v>0)).toBeTrue();
  expect(peak).toBeLessThan(1.5*1024*1024);
  console.log({native,counts,peak,total});
},60000);
