import { expect,test } from "bun:test";
import { Box3, Group, InstancedMesh } from "three";
import { attachWallsV411,wallsHostsV411 } from "../src/wallsIndexV411";
import { wallsViewsV411 } from "../src/wallsViewsV411";
import { regionalPlaceOwnersV380, placesRequiringAllOwners } from "../src/openingSiteOwnerV379";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";
import { syncHeritageV411 } from "../src/heritageArrivalV411";
import packets from "../src/data/wallsPacketsV411.json";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[18,1,-12],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],water:[],ground:[],groundY:3}};
}

test("all nine arrivals load the fragment, never a historic route",()=>{
  expect(wallsHostsV411).toHaveLength(7);
  expect(Object.keys(wallsViewsV411)).toHaveLength(9);
  for (const [name,{target:[x,,z]}] of Object.entries(wallsViewsV411)) {
    const ids=regionalPlaceOwnersV380.get(name)!;
    expect(placesRequiringAllOwners.has(name)).toBe(ids.length===2);
    const [west,north,east,south]=wallsHostsV411.find(h=>h.id===ids.at(-1))!.bounds;
    expect(west<x && x<east && north<z && z<south).toBeTrue();
  }
});

test("cancelled and unrelated requests leave the packet untouched",async()=>{
  const entry=empty(),ctrl=new AbortController();
  const task=attachWallsV411(entry,"walls411-stadt",false,ctrl.signal);
  ctrl.abort();
  await expect(task).rejects.toThrow();
  await attachWallsV411(entry,"constructor",false,ctrl.signal);
  expect(entry.geometryBytes).toBe(0);
  expect(entry.nav.buildings.length).toBe(0);
});

for (const native of [false,true]) test("wall supports and mesh lifetime, Native="+native,async()=>{
  let total=0,peak=0,instances=0;
  for(const {id,bounds:[x0,z0,x1,z1]} of wallsHostsV411) {
    const entry=empty();
    await attachWallsV411(entry,id,native,new AbortController().signal);
    entry.root.position.set(...entry.origin);
    entry.root.updateMatrixWorld(true);
    const bounds=new Box3().setFromObject(entry.root);
    expect(bounds.min.x>=x0 && bounds.max.x<=x1 && bounds.min.z>=z0 && bounds.max.z<=z1).toBeTrue();
    expect(entry.geometryBytes).toBeGreaterThan(0);
    peak=Math.max(peak,entry.geometryBytes);
    total+=entry.geometryBytes;
    const group=entry.root.getObjectByName(id)!;
    const support=group.children.filter(c=>c.userData.arrivalV411);
    const old=id==="walls411-stadt"||id==="walls411-gropius";
    expect(support).toHaveLength(old?1:0);
    expect(group.children.length-support.length).toBe(id==="walls411-stadt"&&!native?2:1);
    expect(new Set(entry.nav.buildings.map(b=>b.sourceId)).size).toBe(entry.nav.buildings.length);
    const courses=packets[id as keyof typeof packets];
    const expected=id==="walls411-gropius"?0:courses.reduce((n,w)=>n+w.line.length-1,0);
    expect(entry.nav.buildings).toHaveLength(expected);
    for(const obstacle of entry.nav.buildings) {
      expect(obstacle.ring).toHaveLength(5);
      expect(obstacle.ring[0]).toEqual(obstacle.ring[4]);
    }
    let disposed=0;
    for(const child of group.children) {
      if(!(child instanceof InstancedMesh))throw new Error("unbatched wall");
      instances+=child.count;
      expect(child.instanceMatrix.count).toBe(child.count);
      expect(child.instanceColor!.count).toBe(child.count);
      expect(child.geometry.attributes.uv).toBeUndefined();
      expect(child.userData.nightMaterial).toBeDefined();
      child.geometry.addEventListener("dispose",()=>disposed++);
      const m=child.instanceMatrix.array;
      for(let j=0;j<m.length;j+=16){
        if(!Number.isFinite(m[j+12]+m[j+13]+m[j+14])||m[j+5]<=0)throw new Error("invalid placement");
        if(native&&(m[j+2]||m[j+8]||m[j]<=0||m[j+10]<=0))throw new Error("rotated Native");
      }
    }
    if(old) {
      const scene=new Group(),isoWorld=new Group(),voxelWorld=new Group(),outerThinOutlines=new Group();
      const testScene={scene,isoWorld,voxelWorld,outerThinOutlines,monuments:new Group(),centralDetails:new Group()};
      scene.add(isoWorld,voxelWorld);
      syncHeritageV411(testScene,entry.root);
      expect(support[0].visible).toBe(id==="walls411-stadt");
      outerThinOutlines.userData.hasKlosterruineV288=(mode:string)=>mode===(native?"minecraft":"day");
      syncHeritageV411(testScene,entry.root);
      expect(support[0].visible).toBeFalse();
      const warm=empty();
      await attachWallsV411(warm,id,native,new AbortController().signal,()=>true);
      expect(warm.root.getObjectByName(id)!.children.some(c=>c.userData.arrivalV411)).toBeFalse();
      disposeSurroundingCityRoot(warm.root);
    }
    const count=group.children.length;
    disposeSurroundingCityRoot(entry.root);
    expect(disposed).toBe(count);
  }
  expect(peak).toBeLessThan(560*1024);
  console.log({native,total,peak,instances});
});
