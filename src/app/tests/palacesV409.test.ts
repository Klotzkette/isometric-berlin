import { expect,test } from "bun:test";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { Box3, Group, InstancedMesh, Mesh } from "three";
import { decodeBase64Bytes } from "../src/decodeBase64Bytes";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { attachPalacesV409,palacesHostsV409,prepareSacrowTransferV409 } from "../src/palacesIndexV409";
import { palacesViewsV409 } from "../src/palacesViewsV409";
import plans from "../src/data/palacesPlansV409.json";
import type { SurroundingChunkGeometry, SurroundingCityChunk } from "../src/SurroundingCityGeometry";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[0,0,0],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],ground:[],water:[],groundY:3}};
}

test("Potsdam has measured plans, distinct observatories and six split terraces",()=>{
  expect(Object.keys(palacesViewsV409)).toHaveLength(19);
  expect(new Set(palacesHostsV409.map(h=>h.id)).size).toBe(18);
  expect(plans["palace409-terraces"].niches).toHaveLength(168);
  expect(plans["palace409-terraces"].plans.slice(2)).toHaveLength(12);
  expect(plans["palace409-nikolai"].plans[2].id).toBe(-19516976);
  expect(plans["palace409-nikolai"].plans[2].rings).toHaveLength(2);
  expect(plans["palace409-cecilienhof"].plans[0].rings).toHaveLength(6);
  expect(plans["palace409-einstein"].plans[1].id).toBe(642814194);
  expect(plans["palace409-urania"].plans[0].id).toBe(780224700);
  expect(plans["palace409-sacrow"].plans[2].id).toBe(620666140);
  expect(plans["palace409-tor"].plans).toHaveLength(4);
  expect(plans["palace409-sanssouci"].plans[0].rings[0].every(p=>p[1]>0)).toBe(true);
});

test("cancelled opening retains no new meshes, geometry or collisions",async()=>{
  const entry=empty(), cancel=new AbortController();
  cancel.abort();
  await expect(attachPalacesV409(entry,"palace409-sanssouci",false,cancel.signal)).rejects.toThrow();
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children).toHaveLength(0);
  expect(entry.nav.buildings).toHaveLength(0);
});

for(const native of [true,false]){
  test("Complete paired geometry, bounds and memory accounting, native "+native,async()=>{
    let total=0;
    const signal=new AbortController().signal;
    for(const {id,bounds:[x,z,X,Z]} of palacesHostsV409){
      const entry=empty();
      await attachPalacesV409(entry,id,native,signal);
      const bounds=new Box3().setFromObject(entry.root,true);
      expect(bounds.min.x).toBeGreaterThanOrEqual(x);
      expect(bounds.min.z).toBeGreaterThanOrEqual(z);
      expect(bounds.max.x).toBeLessThanOrEqual(X);
      expect(bounds.max.z).toBeLessThanOrEqual(Z);
      expect(entry.geometryBytes).toBeLessThan(2*1024*1024);
      expect(entry.geometryBytes).toBeGreaterThan(5000);
      if(id==="palace409-nikolai")expect(bounds.max.y).toBeCloseTo(81,2);
      if(id!=="palace409-terraces")expect(entry.nav.buildings.length).toBeGreaterThan(0);
      let calls=0;
      entry.root.traverse(m=>{
        if(!(m instanceof Mesh))return;
        calls++;
        expect(m.userData.blockNative).toBe(native);
        expect(m.userData.nightMaterial).toBeTruthy();
        expect(m.userData.dayMaterial).toBeTruthy();
        if(native){
          expect(m).toBeInstanceOf(InstancedMesh);
          const data=(m as InstancedMesh).instanceMatrix.array;
          let valid=true;
          for(let offset=0;offset<data.length;offset+=16){
            for(const i of [1,2,4,6,8,9])if(data[offset+i]!==0)valid=false;
            for(const i of [0,5,10])if(!(data[offset+i]>0))valid=false;
          }
          expect(valid).toBe(true);
        }
      });
      expect(calls).toBeLessThanOrEqual(2);
      total+=entry.geometryBytes;
      disposeSurroundingCityRoot(entry.root);
      expect(entry.root.children).toHaveLength(0);
    }
    expect(total).toBeLessThan(8*1024*1024);
  },30000);

  for(const id of ["outer187--37_19","outer187--38_19"])test("Sacrow exact transfer "+id+" native "+native,async()=>{
    const file=new URL("../public/mesh/surrounding-berlin-v159/"+id+"."+(native?"minecraft":"drawn")+".json.gz",import.meta.url);
    const original:SurroundingCityChunk=JSON.parse(gunzipSync(readFileSync(file)).toString());
    const source=JSON.stringify(original);
    const replaced=await prepareSacrowTransferV409(original,id,native);
    expect(replaced).toBeTruthy();
    const {chunk,attach}=replaced!;
    expect(JSON.stringify(original)).toBe(source);
    expect(chunk.nav.buildings).toEqual(original.nav.buildings.filter(row=>row.sourceId!=="OSM-way-19606386"));
    expect(chunk.nav.water).toEqual(original.nav.water);
    expect(chunk.nav.roads).toEqual(original.nav.roads);
    const mesh=original.meshes[0];
    const pos=new Uint16Array(decodeBase64Bytes(mesh.positions).buffer);
    const idx=new Uint32Array(decodeBase64Bytes(mesh.indices).buffer);
    const next=new Uint32Array(decodeBase64Bytes(chunk.meshes[0].indices).buffer);
    expect(mesh.positions).toBe(chunk.meshes[0].positions);
    expect(mesh.colors).toBe(chunk.meshes[0].colors);
    // Only the church reaches 14m in these two packets. Every wall and roof
    // touching its top changes, including every ink edge 2 cm above it.
    let triangles=0, lines=0, bad=0;
    for(let i=0;i<idx.length;i+=3){
      const old=idx.subarray(i,i+3);
      if(old.some(index=>pos[index*3+1]===2700)) {
        triangles++;
        if(!next.subarray(i,i+3).every(index=>index===old[0])) bad++;
      } else if(old.some((index,j)=>index!==next[i+j]))bad++;
    }
    if(original.lines) {
      const before=new Uint16Array(decodeBase64Bytes(original.lines.positions).buffer);
      const after=new Uint16Array(decodeBase64Bytes(chunk.lines!.positions).buffer);
      for(let i=0;i<before.length;i+=6) {
        const roof=before[i+1]===2702 && before[i+4]===2702;
        if(roof)lines++;
        for(let j=0;j<6;j++)if(before[i+(roof?j%3:j)]!==after[i+j])bad++;
      }
    }
    expect(bad).toBe(0);
    const entry=empty();
    entry.nav=chunk.nav;
    entry.origin=chunk.origin;
    attach(entry);
    expect(entry.root.userData.sacrowV409).toEqual({sourceId:"OSM-way-19606386",lines,triangles});
    expect(entry.nav.buildings.some(row=>row.sourceId.endsWith(id.includes("-37_")?"19606386":"620666140"))).toBe(true);
    disposeSurroundingCityRoot(entry.root);
    const damaged=JSON.parse(source);
    damaged.meshes[0].colors="ABCD"+mesh.colors.slice(4);
    expect(await prepareSacrowTransferV409(damaged,id,native)).toBeUndefined();
    expect(await prepareSacrowTransferV409(original,id,!native)).toBeUndefined();
  });
}
