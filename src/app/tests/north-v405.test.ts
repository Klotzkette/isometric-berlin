import {expect, test} from "bun:test";
import {Group, InstancedMesh, Mesh, Raycaster, Vector3} from "three";
import {attachScharfenbergV405} from "../src/ScharfenbergV405";
import {attachBerlinDetailsV378, exteriorSitesV378} from "../src/berlinDetailSitesV378";
import {surroundingBuildingSolidAt, type SurroundingChunkGeometry} from "../src/SurroundingCityGeometry";
import campus from "../src/data/scharfenbergV405.json";
import {disposeSurroundingCityRoot} from "../src/disposeSurroundingCityRootV323";
import {tegelHostsV378} from "../src/tegelLandscapeIndexV378";
import {attachTegelLandscapeV378} from "../src/tegelLandscapeV378";
import {decodeBase64Bytes} from "../src/decodeBase64Bytes";
import fliess from "../src/data/tegelLandscapeV378-fliess.json";

const id="schulfarm-scharfenberg-v405";
function entry():SurroundingChunkGeometry {
  const root=new Group();
  root.position.set(-8399,0,-6100);
  return {root,origin:[-8399,0,-6100],geometryBytes:0,bufferCount:0,nav:{ground:[],buildings:[],water:[],groundY:0}};
}

test("Scharfenberg is a single cancellable detail host",async()=>{
  expect(exteriorSitesV378.filter(site=>site.id===id)).toHaveLength(1);
  const abort=new AbortController(), e=entry();
  abort.abort();
  await expect(attachBerlinDetailsV378(e,id,false,abort.signal)).rejects.toThrow();
  expect(e.root.children).toHaveLength(0);
  expect(e.nav.buildings).toHaveLength(0);
});

for (const native of [false,true]) test("school roofs, solids, bounds, and local offsets "+native,()=>{
  const e=entry();
  attachScharfenbergV405(e,native);
  expect(e.nav.buildings).toHaveLength(39);
  expect(new Set(e.nav.buildings.map(b=>b.sourceId)).size).toBe(13);
  expect(campus.osmWays.length).toBeGreaterThan(25);
  expect(campus.crowns.length).toBeGreaterThan(300);
  expect(e.nav.ground).toHaveLength(1);
  expect(e.nav.groundY).toEqual(3.01);
  expect(e.geometryBytes).toBeLessThan(800000);
  e.root.updateMatrixWorld(true);
  let draws=0;
  e.root.traverse(o=>{
    if (!(o instanceof Mesh)) return;
    draws++;
    expect(o.frustumCulled).toBeTrue();
    if (o instanceof InstancedMesh) {
      let valid=true;
      for(let i=0;i<o.count;i++){
        const a=o.instanceMatrix.array;
        if(native && [1,2,4,6,8,9].some(k=>a[16*i+k]!==0))valid=false;
        if(a[16*i+5]<=0)valid=false;
      }
      expect(valid).toBeTrue();
    } else {
      expect(o.geometry.index.array.every((i:number)=>i<o.geometry.attributes.position.count)).toBeTrue();
    }
  });
  expect(draws).toBeLessThanOrEqual(4);
  const x=-8388.5,z=-6226.5;
  const ray=new Raycaster(new Vector3(x,80,z),new Vector3(0,-1,0));
  const top=ray.intersectObject(e.root,true)[0].point.y;
  expect(top).toBeCloseTo(native?13.01:12.916,2);
  expect(surroundingBuildingSolidAt(e.nav,x-e.origin[0],top-.01,z-e.origin[2])).toBeTrue();
  expect(surroundingBuildingSolidAt(e.nav,x-e.origin[0],top+.01,z-e.origin[2])).toBeFalse();
  disposeSurroundingCityRoot(e.root);
});

test("wetland retains every original face index before the new reed spikes",async()=>{
  for (const native of [false,true]) {
    let extra=0;
    for (const tile of tegelHostsV378.filter(t=>t.bank==="fliess")) {
      const e=entry();
      await attachTegelLandscapeV378(e,tile.id,native,new AbortController().signal);
      const old = new Uint16Array(decodeBase64Bytes(fliess[tile.id as keyof typeof fliess].triangles).buffer);
      const mesh=e.root.getObjectByName("Vermessene Landschaft v378 · fliess") as Mesh;
      const index=mesh.geometry.index!;
      expect(old.every((value,i)=>value===index.array[i])).toBeTrue();
      expect(index.array.every(i=>i<mesh.geometry.attributes.position.count)).toBeTrue();
      extra+=index.count-old.length;
      disposeSurroundingCityRoot(e.root);
    }
    expect(extra).toEqual(74*24);
  }
});
