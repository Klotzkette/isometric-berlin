import { expect,test } from "bun:test";
import { Box3, Group, InstancedMesh, Mesh } from "three";
import { attachWeddingV411,weddingHostsV411 } from "../src/weddingIndexV411";
import { weddingViewsV411 } from "../src/weddingViewsV411";
import { regionalPlaceOwnersV380 } from "../src/openingSiteOwnerV379";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { loadBerlinPlaceViewsV378,startupFlightView } from "../src/startupView";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[18,1,-12],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],water:[],ground:[],groundY:3}};
}

test("the historical Brunnenplatz frontage survives place catalogue loading",async()=>{
  await loadBerlinPlaceViewsV378();
  expect(startupFlightView("Amtsgericht Wedding").pose.target).toEqual([364.98,23,-3541.95]);
  expect(startupFlightView("Amtsgericht Wedding · Zentrales Mahngericht").pose.target)
    .toEqual([289.04,13,-3457.52]);
  for(const name of ["Amtsgericht Wedding",...Object.keys(weddingViewsV411)]){
    const id=regionalPlaceOwnersV380.get(name)![0];
    const [west,north,east,south]=weddingHostsV411.find(host=>host.id===id)!.bounds;
    const [x,,z]=startupFlightView(name).pose.target;
    expect(west<x && x<east && north<z && z<south).toBeTrue();
  }
});

test("cancelled and unknown Wedding hosts publish nothing",async()=>{
  const entry=empty(),controller=new AbortController();
  const task=attachWeddingV411(entry,weddingHostsV411[0].id,false,controller.signal);
  controller.abort();
  await expect(task).rejects.toThrow();
  await attachWeddingV411(entry,"constructor",true,controller.signal);
  expect(entry.geometryBytes).toBe(0);
  expect(entry.nav.buildings.length+entry.root.children.length).toBe(0);
});

for (const native of [false,true]) test("Wedding and Domfriedhof have bounded local geometry, two lighting materials and exact accounting "+native,async()=>{
  for(const {id,bounds:[x0,z0,x1,z1]} of weddingHostsV411){
    const entry=empty();
    await attachWeddingV411(entry,id,native,new AbortController().signal);
    entry.root.position.set(...entry.origin);
    entry.root.updateMatrixWorld(true);
    const bounds=new Box3().setFromObject(entry.root);
    expect(bounds.min.x>=x0 && bounds.max.x<=x1 && bounds.min.z>=z0 && bounds.max.z<=z1).toBeTrue();
    const court=id.includes("brunnenplatz");
    expect(bounds.max.y).toBeGreaterThan(court?44:13.1);
    expect(bounds.max.y).toBeLessThan(court?49:13.7);
    if(court){
      expect(entry.nav.buildings).toHaveLength(0);
      expect(entry.root.getObjectByName("Wedding Brunnenplatz curtain arch, tracery and double portal v333")).toBeTruthy();
    }else{
      const cross=entry.nav.buildings.find(o=>o.sourceId==="osm/node/4770002459")!;
      for(const [x,z] of cross.ring)expect(Math.hypot(x+18-400.639,z-12+2118.641)).toBeCloseTo(Math.SQRT2*1.34,4);
    }
    const buffers=new Set<ArrayBufferView>();
    let meshes=0,disposed=0;
    entry.root.traverse(node=>{
      if(!(node instanceof Mesh))return;
      meshes++;
      expect(node.userData.textureFree).toBe(true);
      expect(node.userData.dayMaterial).toBeTruthy();
      expect(node.userData.nightMaterial).toBeTruthy();
      for(const a of Object.values(node.geometry.attributes))buffers.add((a as {array:ArrayBufferView}).array);
      if(node.geometry.index)buffers.add(node.geometry.index.array);
      node.geometry.addEventListener("dispose",()=>disposed++);
      if(!(node instanceof InstancedMesh)){
        expect(native).toBeFalse();
        expect(node.geometry.attributes.position.array.every(Number.isFinite)).toBeTrue();
        return;
      }
      buffers.add(node.instanceMatrix.array);
      buffers.add(node.instanceColor!.array);
      const data=node.instanceMatrix.array;
      expect(data.length).toBe(node.count*16);
      expect(data.every(Number.isFinite)).toBeTrue();
      if(native)for(const offset of [1,2,4,6,8,9])
        expect(data.every((x,i)=>i%16!==offset||x===0)).toBeTrue();
    });
    expect(entry.geometryBytes).toBe([...buffers].reduce((n,a)=>n+a.byteLength,0));
    expect(entry.geometryBytes).toBeLessThan(court?1600000:120000);
    expect(entry.bufferCount).toBe(buffers.size);
    expect(meshes).toBe(native?1:2);
    disposeSurroundingCityRoot(entry.root);
    expect(disposed).toBe(meshes);
  }
});
