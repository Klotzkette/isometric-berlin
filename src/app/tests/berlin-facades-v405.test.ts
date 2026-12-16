import { expect, test } from "bun:test";
import { Group, Mesh } from "three";
import { gunzipSync } from "node:zlib";
import { attachMarzahnHousingV405 } from "../src/MarzahnHousingV405";
import { marzahnHousingHostsV405 } from "../src/marzahnHousingIndexV405";
import { attachMarzahnFacadesV405 } from "../src/MarzahnFacadesV405";
import { gradeMitteSurfaceV405 } from "../src/mitteSurfaceV405";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";
import measured from "../src/data/marzahnFacadesV405.json";
import schedule from "../src/data/mitteSurfaceV405.json";
import { readFileSync } from "node:fs";

const empty = (): SurroundingChunkGeometry => ({
  root: new Group(), origin:[0,0,0], nav:{groundY:0, ground:[],water:[],buildings:[]}, geometryBytes:0,bufferCount:0,
});
function finish<T>(task: Generator<void,T>) {
  let next = task.next();
  while (!next.done) next = task.next();
  return next.value;
}

test("complete Marzahn–Hellersdorf owners, roofs, bounds, matching native occupancy and byte receipts",async()=>{
  const owners = new Set<string>();
  for (const native of [false,true]) {
    const seen = new Set<string>();
    for (const {id,bounds:[x0,z0,x1,z1]} of marzahnHousingHostsV405) {
      const entry = empty();
      await attachMarzahnHousingV405(entry,id,native,new AbortController().signal);
      const mesh = entry.root.children[0].children[0] as Mesh;
      const geo = mesh.geometry;
      expect(entry.geometryBytes).toBe(Object.values(geo.attributes).reduce((s,a)=>s+a.array.byteLength,geo.index!.array.byteLength));
      expect(entry.bufferCount).toBe(5);
      expect(entry.nav.ground.length).toBeGreaterThan(0);
      expect(entry.nav.buildings.length).toBeGreaterThan(0);
      expect(geo.attributes.panel.count).toBe(geo.attributes.position.count);
      geo.computeBoundingBox();
      const bounds=geo.boundingBox!;
      expect(bounds.min.x>=x0 && bounds.max.x<=x1 && bounds.min.z>=z0 && bounds.max.z<=z1).toBe(true);
      for (const b of entry.nav.buildings) {
        seen.add(b.sourceId);
        if (!native) owners.add(b.sourceId);
        else expect(b.ring.every(([x,z])=>x%2===0 && z%2===0)).toBe(true);
      }
      const normals = geo.attributes.normal;
      let top=0, down=0;
      for(let i=0;i<normals.count;i++){
        const y=normals.getY(i);
        if (y>.9) top++; else if (y<-.9) down++;
      }
      expect(top).toBeGreaterThan(0);
      expect(down).toBe(0);
      geo.dispose();
      mesh.material.dispose();
    }
    expect(seen).toEqual(owners);
  }
  expect(owners.size).toBe(1643);
  expect(marzahnHousingHostsV405.some(({bounds:b})=>b[2]>17400 && b[1]<-1820)).toBe(true);
},30000);

test("cancellation precedes any publication", async()=>{
  const entry=empty(), controller=new AbortController();
  controller.abort();
  await expect(attachMarzahnHousingV405(entry,marzahnHousingHostsV405[0].id,false,controller.signal)).rejects.toThrow();
  expect(entry.root.children).toEqual([]);
  expect(entry.nav.buildings).toEqual([]);
});

test("older clusters bind only to resident building owners in both modes",()=>{
  for (const key of Object.keys(measured)) {
    const [mode,id]=key.split(":");
    const entry=empty();
    attachMarzahnFacadesV405(entry,id,mode==="minecraft");
    expect(entry.root.children).toHaveLength(0);
    const packet=JSON.parse(gunzipSync(readFileSync(new URL("../public/mesh/surrounding-berlin-v159/"+id+"."+mode+".json.gz",import.meta.url))).toString());
    entry.nav=packet.nav;
    entry.origin=packet.origin;
    attachMarzahnFacadesV405(entry,id,mode==="minecraft");
    expect(entry.root.children).toHaveLength(1);
    expect(entry.geometryBytes).toBeGreaterThan(0);
  }
});

test("Mitte roof and wall colours bind to exact streams without moving a single vertex",()=>{
  for (const key of Object.keys(schedule)) {
    const [mode,id]=key.split(":"), native=mode==="minecraft";
    const load=(path:string)=>JSON.parse(readFileSync(new URL("../src/data/"+path,import.meta.url),"utf8"));
    const row=load("altMitte"+(native ? "Native" : "Drawn")+"V169Source.json").chunkFiles.find((p:{id:string})=>"alt-mitte-v169-"+p.id===id);
    const packet=load(row.file), mesh=packet.meshes[0];
    const pos=new Uint16Array(Uint8Array.from(Buffer.from(mesh.positions,"base64")).buffer);
    const count=pos.length/3, colors=Buffer.from(mesh.colors,"base64");
    const packed=new Uint16Array(count*6);
    for(let i=0;i<pos.length;i++){
      const cursor=Math.floor(i/3)*6+i%3;
      packed[cursor]=pos[i];packed[cursor+3]=colors[i]*257;
    }
    const before=packed.slice();
    expect(finish(gradeMitteSurfaceV405(id,native,{...mesh,colors:""},packed,count,packet.origin[1]))).toBeUndefined();
    expect(packed.every((v,i)=>v===before[i])).toBe(true);
    const updated=finish(gradeMitteSurfaceV405(id,native,mesh,packed,count,packet.origin[1]));
    expect(updated?.changed).toBeGreaterThan(0);
    expect(!!updated?.courses).toBe(!native);
    expect(packed.every((v,i)=>i%6>=3 || v===before[i])).toBe(true);
  }
},30000);
