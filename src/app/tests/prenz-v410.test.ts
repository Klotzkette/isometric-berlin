import { expect,test } from "bun:test";
import { Box3, Group, InstancedMesh, Mesh } from "three";
import { attachPrenzV410, prenzHostsV410 } from "../src/prenzIndexV410";
import { prenzViewsV410 } from "../src/prenzViewsV410";
import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "../src/openingSiteOwnerV379";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[18,1,-12],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],water:[],ground:[],groundY:3}};
}

test("all three north links wait for buildings and matching local detail",()=>{
  expect(Object.keys(prenzViewsV410)).toHaveLength(3);
  for (const [name,{target:[x,,z]}] of Object.entries(prenzViewsV410)) {
    const ids=regionalPlaceOwnersV380.get(name)!;
    expect(placesRequiringAllOwners.has(name)).toBeTrue();
    expect(ids[0]).toBe(Math.floor(x/512)+"_"+Math.floor(z/512));
    const [west,north,east,south]=prenzHostsV410.find(h=>h.id===ids[1])!.bounds;
    expect(west<x && x<east && north<z && z<south).toBeTrue();
  }
});

test("cancelled north requests allocate no geometry",async()=>{
  const entry=empty(), ctrl=new AbortController();
  const task=attachPrenzV410(entry,prenzHostsV410[0].id,false,ctrl.signal);
  ctrl.abort();
  await expect(task).rejects.toThrow();
  await attachPrenzV410(entry,"constructor",false,ctrl.signal);
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children).toHaveLength(0);
});

for (const native of [false,true]) test("Prenzlauer Berg sites stay bounded and single-owned "+(native?"native":"drawn"),async()=>{
  let total=0;
  for (const {id,bounds:[x0,z0,x1,z1]} of prenzHostsV410) {
    const entry=empty();
    await Promise.all([attachPrenzV410(entry,id,native),attachPrenzV410(entry,id,native)]);
    expect(entry.root.children).toHaveLength(1);
    entry.root.position.set(...entry.origin);
    entry.root.updateMatrixWorld(true);
    const bounds=new Box3().setFromObject(entry.root);
    console.log(id,native,bounds.min.toArray(),bounds.max.toArray(),entry.geometryBytes);
    expect(bounds.min.x>=x0 && bounds.max.x<=x1 && bounds.min.z>=z0 && bounds.max.z<=z1).toBeTrue();
    expect(entry.geometryBytes).toBeGreaterThan(0);
    total+=entry.geometryBytes;
    const group=entry.root.getObjectByName(id)!;
    let disposed=0;
    for(const child of group.children) {
      expect(child instanceof Mesh).toBeTrue();
      const mesh=child as Mesh;
      mesh.geometry.addEventListener("dispose",()=>disposed++);
      if (mesh instanceof InstancedMesh) {
        expect(mesh.instanceMatrix.array.every(Number.isFinite)).toBeTrue();
        if(native) expect(mesh.instanceMatrix.array.every((n,i)=>i%16!==2 && i%16!==8 || n===0)).toBeTrue();
      }
      if (mesh.name.includes("Maschinenhaus")) {
        mesh.geometry.computeBoundingBox();
        expect(mesh.geometry.boundingBox!.max.y).toBeCloseTo(39.87);
      }
    }
    const parts=group.children.length;
    disposeSurroundingCityRoot(entry.root);
    expect(disposed).toBe(parts);
  }
  expect(total).toBeLessThan(1.5*1024*1024);
});
