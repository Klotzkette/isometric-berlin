import {expect, test} from "bun:test";
import {Box3, Group, InstancedMesh, Mesh, PerspectiveCamera, Raycaster, Vector2} from "three";
import {attachMuseumsV411, museumsHostsV411} from "../src/museumsIndexV411";
import {museumsViewsV411} from "../src/museumsViewsV411";
import {openingSiteOwnerV379} from "../src/openingSiteOwnerV379";
import {syncHeritageV411} from "../src/heritageArrivalV411";
import {disposeSurroundingCityRoot} from "../src/disposeSurroundingCityRootV323";
import type {SurroundingChunkGeometry} from "../src/SurroundingCityGeometry";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[18,1,-12],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],water:[],ground:[],groundY:3}};
}

test("V411 museum owners ignore unrelated packets and cancellation",async()=>{
  const entry=empty(),ctrl=new AbortController();
  const task=attachMuseumsV411(entry,"museums411-neues",false,ctrl.signal);
  ctrl.abort();
  await expect(task).rejects.toThrow();
  await attachMuseumsV411(entry,"constructor",false,ctrl.signal);
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children).toHaveLength(0);
});

for (const native of [false,true]) test("V411 museum supports and permanent relief "+(native?"native":"drawn"),async()=>{
  const keys=new Set(museumsHostsV411.map(h=>h.id));
  expect(keys.size).toBe(5);
  const ctrl=new AbortController();
  const publication={
    scene:new Group(),surroundingCity:{root:new Group()},isoWorld:new Group(),voxelWorld:new Group(),
    monuments:new Group(),centralDetails:new Group(),pergamonReveal:{revealed:false},
  };
  const expected=native?"native":"drawn";
  const world=native?publication.voxelWorld:publication.isoWorld;
  let cold=0,hot=0;
  for (const [name,view] of Object.entries(museumsViewsV411)){
    const [x,,z]=view.target;
    const owner=openingSiteOwnerV379(name,x,z);
    expect(owner.required).toHaveLength(1);
    const id=owner.required[0];
    expect(keys.delete(id)).toBeTrue();
    const [west,north,east,south]=museumsHostsV411.find(h=>h.id===id)!.bounds;
    expect(west<x && east>x && north<z && south>z).toBeTrue();
    const entry=empty(),warm=empty();
    await attachMuseumsV411(entry,id,native,ctrl.signal);
    await attachMuseumsV411(warm,id,native,ctrl.signal,base=>base===expected);
    const group=entry.root.getObjectByName(id)!;
    const relief=warm.root.getObjectByName(id)!;
    const arrival=group.children.find(c=>c.userData.arrivalV411===expected)!;
    expect(arrival.visible).toBeTrue();
    expect(relief.children.some(c=>c.userData.arrivalV411)).toBeFalse();
    expect(relief.children).toHaveLength(native?1:2);
    expect(warm.geometryBytes).toBeLessThan(entry.geometryBytes);
    expect(entry.geometryBytes).toBeLessThan((native?625:310)*1024);
    cold+=entry.geometryBytes;
    hot+=warm.geometryBytes;
    entry.root.position.set(...entry.origin);
    entry.root.updateMatrixWorld(true);
    const bb=new Box3().setFromObject(entry.root);
    expect(bb.min.x>=west && bb.max.x<=east && bb.min.z>=north && bb.max.z<=south).toBeTrue();
    expect(entry.nav.buildings).toHaveLength(0);
    expect(entry.nav.ground).toHaveLength(0);
    expect(!!group.userData.pergamonExterior).toBe(id==="museums411-pergamon");

    // A ray in the central area must hit a new detail even on a narrow phone.
    for(const aspect of [393/852,1280/800]){
      const cam=new PerspectiveCamera(view.fov,aspect,.1,500);
      cam.position.set(...view.position);cam.lookAt(...view.target);cam.updateMatrixWorld(true);
      const ray=new Raycaster();
      const rays=[0,.18,-.18,.34,-.34,.59,-.59];
      const seen=rays.some(y=>rays.some(x=>{
        ray.setFromCamera(new Vector2(x,y),cam);
        return ray.intersectObject(entry.root)[0]?.object.parent===group;
      }));
      expect(seen,id).toBeTrue();
    }

    publication.surroundingCity.root.add(entry.root);
    publication.scene.add(world);
    syncHeritageV411(publication);
    expect(arrival.visible).toBeFalse();
    expect(group.visible).toBeTrue();
    publication.pergamonReveal.revealed=true;
    syncHeritageV411(publication,entry.root);
    expect(group.visible).toBe(id!=="museums411-pergamon");
    publication.pergamonReveal.revealed=false;
    world.removeFromParent();
    syncHeritageV411(publication);
    expect(arrival.visible).toBeTrue();
    entry.root.removeFromParent();

    const arrays=new Set<ArrayBufferView>();
    let disposals=0,parts=0;
    entry.root.traverse(o=>{
      if(!(o instanceof Mesh))return;
      parts++;
      expect(o.userData.textureFree).toBeTrue();
      expect(o.userData.dayMaterial.map).toBeNull();
      expect(o.userData.nightMaterial.map).toBeNull();
      o.geometry.addEventListener("dispose",()=>disposals++);
      for(const attr of Object.values(o.geometry.attributes))arrays.add(attr.array);
      if(o.geometry.index)arrays.add(o.geometry.index.array);
      if(o instanceof InstancedMesh){
        arrays.add(o.instanceMatrix.array);arrays.add(o.instanceColor!.array);
        const m=o.instanceMatrix.array;
        expect(m.every(Number.isFinite)).toBeTrue();
        expect(m.length).toBe(o.count*16);
        if(native)expect(m.every((v,i)=>[0,5,10,15].includes(i%16)?v>0:i%16>=12||v===0)).toBeTrue();
        if(o.parent===group){
          const same=relief.getObjectByName(o.name) as InstancedMesh;
          expect(m.every((v,i)=>v===same.instanceMatrix.array[i])).toBeTrue();
        }
      } else {
        expect(native).toBeFalse();
        expect(o.geometry.attributes.position.array.every(Number.isFinite)).toBeTrue();
      }
    });
    expect(entry.geometryBytes).toBe([...arrays].reduce((n,a)=>n+a.byteLength,0));
    expect(entry.bufferCount).toBe(arrays.size);
    await attachMuseumsV411(entry,id,native,ctrl.signal);
    expect(entry.root.children).toHaveLength(1);
    disposeSurroundingCityRoot(entry.root);
    disposeSurroundingCityRoot(warm.root);
    expect(disposals).toBe(parts);
  }
  expect(keys.size).toBe(0);
  console.log({native,cold,hot});
},60000);
