import { expect,test } from "bun:test";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { Group,Mesh } from "three";
import { buildScienceV409 } from "../src/ScienceV409";
import { attachScienceV409, scienceExistingV409, scienceHostsV409 } from "../src/scienceIndexV409";
import { scienceViewsV409 } from "../src/scienceViewsV409";
import { regionalPlaceOwnersV380 } from "../src/openingSiteOwnerV379";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

const empty=():SurroundingChunkGeometry=>({
  root:new Group(),origin:[0,0,0],geometryBytes:0,bufferCount:0,
  nav:{buildings:[],water:[],ground:[],groundY:3}
});
function raw(file:string) {
  return JSON.parse(gunzipSync(readFileSync(new URL("../src/data/scienceV409/"+file+".json.gz",import.meta.url))).toString());
}

test("Science arrivals refer to retained Adlershof hosts or indexed station cells",()=>{
  expect(scienceExistingV409.size).toBe(27);
  expect(scienceHostsV409).toHaveLength(220);
  expect(Object.keys(scienceViewsV409)).toHaveLength(6);
  for (const [name,{target:[x,,z]}] of Object.entries(scienceViewsV409)) {
    const owner=regionalPlaceOwnersV380.get(name)![0];
    if (name.startsWith("Adlershof")) {
      expect(scienceExistingV409.has(owner)).toBe(true);
      continue;
    }
    const [a,b,c,d]=scienceHostsV409.find(h=>h.id===owner)!.bounds;
    expect(x>=a&&x<=c&&z>=b&&z<=d).toBe(true);
  }
});

test("Science cells remain bounded and fully disposable in both render families",async()=>{
  for(const [bank,id] of [["16_15","32_31"],["14_12","29_24"],["12_18","24_37"],["14_17","29_35"]]) {
    const tile=raw(bank)["science409-"+id];
    for(const native of [false,true]) {
      const entry=empty(),signal=new AbortController().signal;
      await buildScienceV409(entry,tile,native,signal);
      expect(entry.geometryBytes).toBeGreaterThan(0);
      expect(entry.geometryBytes).toBeLessThan(2*1024*1024);
      expect(entry.bufferCount).toBeGreaterThanOrEqual(4);
      expect(entry.nav.buildings.length).toBeGreaterThan(0);
      expect(entry.nav.buildings.every(b=>native?!!b.nativeRoofCaps?.length:!!b.roofTriangles?.length)).toBe(true);
      const mesh=entry.root.children[0].children[0] as Mesh;
      const pos=mesh.geometry.attributes.position;
      expect(pos.array.every(Number.isFinite)).toBe(true);
      expect(mesh.geometry.index!.array.every(i=>i<pos.count)).toBe(true);
      expect(mesh.userData.keepInMinecraft).toBe(true);
      const before=entry.geometryBytes;
      await buildScienceV409(entry,tile,native,signal);
      expect(entry.geometryBytes).toBe(before);
      const released:string[]=[];
      mesh.geometry.addEventListener("dispose",()=>released.push("mesh"));
      for(const m of new Set([mesh.userData.dayMaterial,mesh.userData.nightMaterial]))m.addEventListener("dispose",()=>released.push("material"));
      disposeSurroundingCityRoot(entry.root);
      expect(released.length).toBe(native?2:3);
      expect(entry.root.children).toHaveLength(0);
    }
  }
});

test("Surveyed fittings stay on their exact host, preserve the base and honour cancellation",async()=>{
  const owners=raw("adlershof")["east200-20_19"];
  for(const id of ["DEBE09YYO0000JKS","DEBE09YYO00007rF","DEBE09YYO00003li","DEBE09YYO0000Gid","DEBE09YYO0000HEx"])expect(owners.facades[id]).toBeUndefined();
  const entry=empty(),controller=new AbortController();
  const wall={ring:[[20,10],[40,10],[40,28],[20,28]],holes:[],height:14,minHeight:0,sourceId:"unknown"};
  entry.nav.buildings.push(wall);
  await buildScienceV409(entry,owners,false,controller.signal);
  expect(entry.geometryBytes).toBe(0);
  const own=empty();
  const guard={...wall,sourceId:Object.keys(owners.facades)[0]};
  own.nav.buildings.push(guard);
  await buildScienceV409(own,owners,false,controller.signal);
  expect(own.geometryBytes).toBeGreaterThan(0);
  expect(own.nav.buildings[0]).toBe(guard);
  disposeSurroundingCityRoot(own.root);
  controller.abort();
  const cancelled=empty();
  await expect(attachScienceV409(cancelled,"science409-29_24",true,controller.signal)).rejects.toThrow();
  expect(cancelled.root.children.length).toBe(0);
  expect(cancelled.nav.buildings.length).toBe(0);
});
