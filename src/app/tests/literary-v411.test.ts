import { test, expect } from "bun:test";
import { Group, InstancedMesh, Mesh, Box3, Vector3 } from "three";
import { attachLegendsV411, legendsHostsV411 } from "../src/legendsIndexV411";
import { legendsViewsV411 } from "../src/legendsViewsV411";
import { syncHeritageV411 } from "../src/heritageArrivalV411";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function entry(): SurroundingChunkGeometry {
  const root = new Group();
  root.position.set(81,2,-33);
  return {root,origin:[81,2,-33],geometryBytes:0,bufferCount:0,
    nav:{groundY:3,ground:[],buildings:[],water:[]}};
}

for (const native of [false,true]) test("the cold portrait hands off once, keeping the relief, native="+native,async()=>{
  for (const {id,bounds:[x0,z0,x1,z1]} of legendsHostsV411) {
    const scene = new Group(), monuments = new Group(), centralDetails = new Group();
    const context = {scene, monuments, centralDetails, isoWorld:new Group(), voxelWorld:new Group(),
      surroundingCity:{root:new Group()}};
    const cold=entry(),hot=entry();
    const signal=new AbortController().signal;
    await attachLegendsV411(cold,id,native,signal);
    await attachLegendsV411(hot,id,native,signal,()=>true);
    await attachLegendsV411(cold,id,native,signal);
    context.surroundingCity.root.add(cold.root);
    expect(cold.root.children).toHaveLength(1);
    expect(cold.geometryBytes).toBeLessThan(600000);
    expect(hot.geometryBytes).toBeLessThan(128000);
    expect(hot.geometryBytes).toBeLessThan(cold.geometryBytes);
    const target=Object.values(legendsViewsV411).find(({target:[x,,z]})=>x>=x0&&x<=x1&&z>=z0&&z<=z1)!.target;
    const box=new Box3().setFromObject(cold.root);
    expect(box.containsPoint(new Vector3(...target))).toBeTrue();
    const visible=(root:Group)=>{
      let meshes=0,instances=0;
      root.traverseVisible(obj=>{
        if (obj instanceof Mesh) {
          meshes++;
          if (obj instanceof InstancedMesh) instances+=obj.count;
        }
      });
      return {meshes,instances};
    };
    syncHeritageV411(context,cold.root);
    const initial=visible(cold.root);
    expect(initial.meshes).toBeGreaterThan(1);
    expect(initial.instances>0).toBe(native);
    scene.add(context.isoWorld);
    syncHeritageV411(context);
    expect(visible(cold.root)).toEqual(initial);
    const owner=id.endsWith("brecht") ? centralDetails : monuments;
    const flag=id.endsWith("brecht") ? "ensembleV411" : "literatureV411";
    if (native) scene.add(context.voxelWorld);
    else owner.userData[flag]=true;
    syncHeritageV411(context);
    expect(visible(cold.root)).toEqual({meshes:1,instances:0});
    expect(visible(cold.root)).toEqual(visible(hot.root));
    context.voxelWorld.removeFromParent();
    owner.userData[flag]=false;
    syncHeritageV411(context);
    expect(visible(cold.root)).toEqual(initial);
    disposeSurroundingCityRoot(cold.root);
    disposeSurroundingCityRoot(hot.root);
  }
});

test("Pergamon reveal survives a late attachment, core commit and rollback",()=>{
  const shell=new Group(), exterior=new Group(), root=new Group();
  root.userData.heritageV411=true;
  shell.userData.arrivalV411="drawn";
  exterior.userData.pergamonExterior=true;
  root.add(shell); shell.add(exterior);
  const scene=new Group(),isoWorld=new Group();
  const context={scene,isoWorld,voxelWorld:null,centralDetails:new Group(),monuments:new Group(),
    pergamonReveal:{revealed:true},surroundingCity:{root:new Group()}};
  syncHeritageV411(context,root);
  expect(exterior.visible).toBeFalse();
  context.surroundingCity.root.add(root);
  scene.add(isoWorld);
  syncHeritageV411(context);
  expect(shell.visible).toBeFalse();
  isoWorld.removeFromParent();
  syncHeritageV411(context);
  expect(shell.visible).toBeTrue();
  expect(exterior.visible).toBeFalse();
});
