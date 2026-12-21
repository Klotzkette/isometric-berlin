import {expect, test} from "bun:test";
import {Box3, Group, InstancedMesh, Mesh, Raycaster, Vector3} from "three";
import {createEuropaWestV414} from "../src/EuropaWestV414";
import {attachWittenbergQuartierV383} from "../src/WittenbergQuartierV383";
import type {SurroundingChunkGeometry} from "../src/SurroundingCityGeometry";

for(const native of [false,true]) test("Europa-Center west office, arcade and atrium "+(native?"block":"drawn"),async()=>{
  const entry:SurroundingChunkGeometry={root:new Group(),origin:[-2304,0,1792],geometryBytes:0,bufferCount:0,
    nav:{ground:[],water:[],buildings:[],groundY:5.2}};
  entry.root.position.set(...entry.origin);
  const signal=new AbortController().signal;
  const attach=()=>attachWittenbergQuartierV383(entry,"wit383--5_3",native,signal);
  await Promise.all([attach(),attach()]);
  const name="Europa-Center · Westflügel und Lichthof";
  const roots=entry.root.getObjectsByProperty("name",name);
  expect(roots.length).toBe(1);
  entry.root.updateMatrixWorld(true);
  const model=roots[0];
  const box=new Box3().setFromObject(model);
  expect(box.min.x).toBeGreaterThan(-2386);
  expect(box.max.x).toBeLessThan(-2310);
  expect(box.min.z).toBeGreaterThan(1501);
  expect(box.max.z).toBeLessThan(1581);
  expect(box.max.y).toBeCloseTo(29.25,0);
  const roof=(x:number,z:number)=>new Raycaster(new Vector3(x,45,z),new Vector3(0,-1,0))
    .intersectObject(model)[0]?.point.y;
  expect(roof(-2364.67,1536.89)).toBeCloseTo(29.25,0);
  expect(roof(-2335.16,1557.59)).toBeCloseTo(22.61,0);
  expect(roof(-2308.34,1585.35)).toBeUndefined(); // V161 tower
  expect(roof(-2307.34,1518.33)).toBeUndefined(); // V161 north office
  const fresh=createEuropaWestV414(native);
  expect(model.children.length).toBe(native?1:2);
  let storage=0;
  for(const [i,child] of model.children.entries()) {
    if(!(child instanceof Mesh)) throw new Error("Missing batched geometry");
    expect(child.matrixAutoUpdate).toBe(false);
    expect(child.userData.textureFree).toBe(true);
    for(const a of Object.values(child.geometry.attributes) as {array:Float32Array}[])
      storage+=a.array.byteLength;
    storage+=child.geometry.index?.array.byteLength ?? 0;
    if(child instanceof InstancedMesh) {
      if(native) {
        const m=child.instanceMatrix.array;
        let cardinal=true;
        for(let i=0;i<child.count;i++) for(const j of [1,2,4,6,8,9]) if(m[i*16+j]!==0) cardinal=false;
        expect(cardinal).toBe(true);
      }
      const match=fresh.children[i] as InstancedMesh;
      expect(child.instanceMatrix.array).toEqual(match.instanceMatrix.array);
      expect(child.instanceColor?.array).toEqual(match.instanceColor?.array);
      storage+=child.instanceMatrix.array.byteLength+child.instanceColor!.array.byteLength;
    } else expect(native).toBe(false);
  }
  expect(storage).toBeLessThan(52000);
  expect(entry.geometryBytes).toBeGreaterThan(storage);
});
