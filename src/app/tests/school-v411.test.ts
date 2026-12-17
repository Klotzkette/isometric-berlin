import { expect,test } from "bun:test";
import { Box3, Group, InstancedMesh, Mesh, Raycaster, Vector3 } from "three";
import { berlinPlaceViewsV378 } from "../src/berlinPlaceViewsV378";
import source from "../src/data/weinbergPlaygroundV174Source.json";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import { appendSchoolCourtV411, schoolWingV411 } from "../src/SchoolCourtV411";
import { attachSchoolV411, schoolHostsV411 } from "../src/schoolIndexV411";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

const {id,bounds}=schoolHostsV411[0];
function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[2170,3,-1520],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],water:[],ground:[],groundY:3}};
}

test("school courtyard camera remains outside the retained 06XB return",()=>{
  const {position,target}=berlinPlaceViewsV378["Kastanienbaum-Grundschule · Hof"];
  expect(Math.min(position[0],target[0])).toBeGreaterThan(2089.72);
  for(const native of [false,true]) {
    const rows:number[][]=[];
    appendSchoolCourtV411(rows,native);
    const lights=rows.filter(r=>r[0]>=2086 && r[2]< -851 && r[4]===2.65);
    const levels=new Set(lights.map(r=>Math.round(r[1]*10)));
    expect([...levels].sort((a,b)=>a-b)).toEqual([58,106,154,202]);
    for (const y of levels) expect(lights.filter(r=>Math.round(r[1]*10)===y).length).toBeGreaterThanOrEqual(10);
    expect(rows.every(r=>r.length===(native?7:8) && r.slice(3,6).every(n=>n>0))).toBeTrue();
  }
  const cap=schoolWingV411();
  expect(cap.geometry.boundingBox!.min.y).toBeCloseTo(14.2,4);
  expect(cap.geometry.boundingBox!.max.y).toBeCloseTo(19.7,4);
});

test("mapped blue playground arrival waits for both owners, cancellation is clean",async()=>{
  const name="Blauer Spielplatz im Weinbergspark";
  expect(berlinPlaceViewsV378[name]).toBeDefined();
  expect(openingSiteOwnerV379(name,2188,-1515)).toEqual({required:["4_-3",id],waitForAll:true});
  const entry=empty(), c=new AbortController();
  const task=attachSchoolV411(entry,id,false,c.signal);
  c.abort();
  await expect(task).rejects.toThrow();
  await attachSchoolV411(entry,"other",false,c.signal);
  expect(entry.geometryBytes).toBe(0);
});

for (const native of [false,true]) test("blue waves, live ground and fittings "+(native?"native":"drawn"),async()=>{
  const entry=empty(), {signal}=new AbortController();
  await attachSchoolV411(entry,id,native,signal);
  const bytes=entry.geometryBytes;
  await attachSchoolV411(entry,id,native,signal);
  expect(entry.geometryBytes).toBe(bytes);
  expect(bytes).toBeLessThan(700_000);
  entry.root.position.set(...entry.origin);
  entry.root.updateMatrixWorld(true);
  const box=new Box3().setFromObject(entry.root);
  expect(box.min.x>=bounds[0] && box.min.z>=bounds[1] && box.max.x<=bounds[2] && box.max.z<=bounds[3]).toBeTrue();
  const wave=entry.root.getObjectByName("Weinbergspark · Wellenlandschaft") as Mesh;
  const floor=entry.root.userData.schoolFloorV411;
  expect(entry.root.getObjectByName("Weinbergspark · equipment at mapped anchors")).toBeDefined();
  for(const [x,z] of [[2187.8,-1517.3],[2185.41,-1514.36],[2191.44,-1519.89],[2193.22,-1511.37]]) {
    const ray=new Raycaster(new Vector3(x,27,z),new Vector3(0,-1,0));
    const hits=ray.intersectObject(wave);
    expect(floor(x,z)).toBeCloseTo(hits[0].point.y,3);
  }
  expect(floor(2187.8,-1517.3)).toBeGreaterThan(floor(2185.41,-1514.36)+.45);
  for(const [x,z] of [[2161,-1508],[2196.1,-1523.55],[2212,-1514],[2180.7,-1509.9]])
    expect(floor(x,z)).toBeNull();
  if (!native) {
    const p=wave.geometry.attributes.position,index=wave.geometry.index!;
    let area=0;
    for(let i=0;i<wave.userData.capCount;i+=3) {
      const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2);
      area+=Math.abs((p.getX(b)-p.getX(a))*(p.getZ(c)-p.getZ(a))-(p.getZ(b)-p.getZ(a))*(p.getX(c)-p.getX(a)))*.5;
    }
    expect(area).toBeCloseTo(source.surfaceArea,2);
  } else {
    let count=0;
    for (const [x,,z,w] of source.nativeRows) for(let j=x-w/2+.125;j<x+w/2;j+=.25) {
      if(Number.isFinite(floor(j,z))) count++;
    }
    expect(count).toBe(source.nativeRows.reduce((n,r)=>n+Math.round(r[3]*4),0));
  }
  let meshes=0,disposed=0;
  entry.root.traverse(m=>{
    if (!(m instanceof Mesh)) return;
    if(native) {
      expect(m instanceof InstancedMesh).toBeTrue();
      expect((m as InstancedMesh).instanceMatrix.array.every((v,i)=>![1,2,4,6,8,9].includes(i%16)||v===0)).toBeTrue();
    }
    expect(m.userData.dayMaterial && m.userData.nightMaterial).toBeDefined();
    meshes++;
    m.geometry.addEventListener("dispose",()=>disposed++);
  });
  disposeSurroundingCityRoot(entry.root);
  expect(disposed).toBe(meshes);
  console.log({native,bytes,meshes});
});
