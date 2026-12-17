import { expect, test } from "bun:test";
import { Group, Mesh } from "three";
import { attachMonumentV406, monumentHostsV406 } from "../src/monumentIndexV406";
import { monumentViewsV406 } from "../src/monumentViewsV406";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import records from "../src/data/monumentBankV406.json";
import type { MonumentV406 } from "../src/MonumentsV406";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function empty():SurroundingChunkGeometry {
  return {root:new Group(),origin:[100,0,200],geometryBytes:0,bufferCount:0,
    nav:{groundY:3,ground:[],buildings:[],water:[]}};
}

test("all 55 mapped sites register both the display packet and the actual ground",()=>{
  expect(monumentHostsV406.length).toBe(45);
  expect(Object.keys(monumentViewsV406).length).toBe(55);
  const seen=new Set<string>();
  for (const [name,{target:[x,,z]}] of Object.entries(monumentViewsV406)) {
    const {required,waitForAll}=openingSiteOwnerV379(name,x,z);
    expect(waitForAll).toBe(true);
    expect(required.length).toBe(2);
    const entries=(records as unknown as Record<string,MonumentV406[]>)[required[0]];
    const selected=entries.find(([, ,sx,sz])=>sx===x && sz===z);
    expect(selected?.[6]).toBe(required[1]);
    seen.add(selected![0]);
  }
  expect(seen.size).toBe(55);
  for(const key of ["n956647501","n603037654","n12848922767","n4998450868"]) expect(seen.has(key)).toBe(false);
});

test("each host retains the correct datum and conservative footprint in both families", async()=>{
  const counts:number[]=[];
  for(const native of [false,true]) {
    let count=0;
    for(const {id,bounds:[x0,z0,x1,z1]} of monumentHostsV406) {
      const entry=empty();
      const sites=(records as unknown as Record<string,MonumentV406[]>)[id];
      await attachMonumentV406(entry,id,native,new AbortController().signal);
      expect(entry.nav.ground).toEqual([]);
      expect(entry.nav.buildings.length).toBe(sites.length);
      expect(entry.root.children).toHaveLength(1);
      const mesh=entry.root.children[0].children[0] as Mesh;
      const pos=mesh.geometry.getAttribute("position");
      count+=pos.count;
      expect(entry.bufferCount).toBe(3);
      expect(entry.geometryBytes).toBeLessThan(40000);
      for(let j=0;j<pos.count;j++) {
        expect(pos.getX(j)>=x0 && pos.getX(j)<=x1 && pos.getZ(j)>=z0 && pos.getZ(j)<=z1).toBe(true);
        expect(Number.isFinite(pos.getY(j))).toBe(true);
      }
      for(const [index,[osm,,x,z,yd,yn,,,h,w,d]] of sites.entries()) {
        const nav=entry.nav.buildings[index];
        expect(nav.sourceId).toBe("monument:node/"+osm.slice(1)+":v406");
        expect(nav.minHeight).toBeCloseTo((native ? yn : yd)-3,6);
        expect(nav.height-nav.minHeight).toBeCloseTo(h,6);
        expect(nav.ring[0]).toEqual([x-100-w/2,z-200-d/2]);
      }
      mesh.geometry.dispose();
      mesh.userData.dayMaterial.dispose();
      if(!native) mesh.userData.nightMaterial.dispose();
    }
    counts.push(count);
  }
  expect(counts[0]).toBeGreaterThan(counts[1]);
});

test("unknown and cancelled packets add no geometry or navigation", async()=>{
  const entry=empty(), abort=new AbortController();
  await attachMonumentV406(entry,"monument406-unknown",false,abort.signal);
  abort.abort();
  await expect(attachMonumentV406(entry,monumentHostsV406[0].id,true,abort.signal)).rejects.toThrow();
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children.length).toBe(0);
  expect(entry.nav.buildings.length).toBe(0);
});
