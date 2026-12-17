import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { Group, InstancedMesh, Mesh } from "three";
import { orbitalBanksV409 } from "../src/orbitalBanksV409";
import { orbitalHostsV409, attachOrbitalV409 } from "../src/orbitalIndexV409";
import { regionalPlaceOwnersV380 } from "../src/openingSiteOwnerV379";
import { orbitalViewsV409 } from "../src/orbitalViewsV409";
import { buildOrbitalV409 } from "../src/OrbitalV409";
import { inflateBoundedGzip } from "../src/inflateBoundedGzip";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";
import rows from "../src/data/orbitalTilesV409.json";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[0,0,0],nav:{ground:[],buildings:[],water:[],groundY:3},geometryBytes:0,bufferCount:0};
}
function bytes(url:URL) {
  return readFileSync(decodeURIComponent(url.pathname));
}

test("all A10 and uncovered Berlin surfaces are compact and release both geometry families",async()=>{
  const signal=new AbortController().signal;
  let previous=-1, packetBytes=new Uint8Array();
  let peak=0, trees=0, water=0, fields=0, triangles=0;
  expect(new Set(orbitalHostsV409.map(h=>h.id)).size).toBe(rows.length);
  for (const row of rows) {
    const [,,,length,raw,bank,offset]=row;
    if (previous!==bank) {
      packetBytes=bytes(orbitalBanksV409[bank]);
      previous=bank;
      expect(packetBytes.byteLength).toBeLessThan(2*1024*1024);
    }
    const decoded=inflateBoundedGzip(packetBytes.subarray(offset,offset+length),raw);
    for(const native of [false,true]) {
      const entry=empty();
      await buildOrbitalV409(entry,row,native,decoded,signal);
      peak=Math.max(peak,entry.geometryBytes);
      expect(entry.root.children.length).toBeLessThanOrEqual(2);
      const surface=entry.root.children[0].children[0] as Mesh;
      const geom=surface.geometry;
      const positions=geom.getAttribute("position");
      const faces=geom.index!.array;
      expect(faces.length%3).toBe(0);
      if(!native) {
        expect(faces.every(n=>n<positions.count)).toBeTrue();
        expect(positions.array.every((n,i)=>i%3===1 ? n>=2928&&n<=3072 : n<=row[2]*20+2048)).toBeTrue();
        water+=entry.nav.water.length;
        triangles+=faces.length/3;
        fields+=+geom.getAttribute("furrow").array.some(n=>n>0);
      }
      if(entry.root.children.length>1) {
        const canopy=entry.root.children[1].children[0] as InstancedMesh;
        expect(canopy.userData.blockNative).toBe(native);
        expect(canopy.count).toBeLessThanOrEqual(4096);
        if(native) trees+=canopy.count;
      }
      let disposed=false;
      geom.addEventListener("dispose",()=>disposed=true);
      disposeSurroundingCityRoot(entry.root);
      expect(disposed).toBeTrue();
      expect(entry.root.children.length).toBe(0);
    }
  }
  expect(peak).toBeLessThan(2*1024*1024);
  expect(trees).toBeGreaterThan(10000);
  expect(fields).toBeGreaterThan(100);
  expect(water).toBeGreaterThan(1000);
  console.log({peak,trees,fields,water,triangles});
},120000);

test("direct links resolve to the right local packet with range or full-bank delivery",async()=>{
  const original=globalThis.fetch;
  try {
    expect(Object.keys(orbitalViewsV409)).toHaveLength(6);
    for(const [name,view] of Object.entries(orbitalViewsV409)) {
      const [x,,z]=view.target;
      const host=orbitalHostsV409.find(({bounds:[a,b,c,d]})=>x>=a&&x<c&&z>=b&&z<d)!;
      expect(regionalPlaceOwnersV380.get(name)).toEqual([host.id]);
      const sizes=[];
      for (const partial of [true,false]) {
        globalThis.fetch=(async (url:URL,init:RequestInit)=>{
          const bank=bytes(url);
          if(!partial) return new Response(bank);
          const range=new Headers(init.headers).get("Range")!;
          const [a,b]=range.slice(6).split("-").map(Number);
          return new Response(bank.subarray(a,b+1),{status:206,headers:{"Content-Range":"bytes "+a+"-"+b+"/"+bank.length}});
        }) as typeof fetch;
        const entry=empty();
        await attachOrbitalV409(entry,host.id,false,new AbortController().signal);
        expect(entry.geometryBytes).toBeGreaterThan(0);
        sizes.push(entry.geometryBytes);
        disposeSurroundingCityRoot(entry.root);
      }
      expect(sizes[0]).toBe(sizes[1]);
    }
  } finally { globalThis.fetch=original; }
});
test("no work after cancellation and no publication of truncated data",async()=>{
  const ctrl=new AbortController(), entry=empty();
  ctrl.abort();
  await expect(attachOrbitalV409(entry,orbitalHostsV409[0].id,false,ctrl.signal)).rejects.toThrow();
  await expect(buildOrbitalV409(entry,rows[0],false,new Uint8Array(10),new AbortController().signal)).rejects.toThrow();
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children.length).toBe(0);
});
