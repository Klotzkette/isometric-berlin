import { expect, test } from "bun:test";
import { Group, Mesh } from "three";
import { readFileSync } from "node:fs";
import { attachPotsdamBaseV409, potsdamBaseHostsV409 } from "../src/potsdamBaseIndexV409";
import { potsdamBaseViewsV409 } from "../src/potsdamBaseViewsV409";
import { regionalPlaceOwnersV380 } from "../src/openingSiteOwnerV379";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function entry():SurroundingChunkGeometry {
  return {root:new Group(),origin:[0,0,0],geometryBytes:0,bufferCount:0,nav:{ground:[],buildings:[],water:[],groundY:3}};
}

test("all municipal starts open real geometry, with identical owners in both families",async()=>{
  const original=globalThis.fetch;
  try {
    globalThis.fetch=(async (url:URL)=>new Response(readFileSync(url))) as typeof fetch;
    expect(Object.keys(potsdamBaseViewsV409)).toHaveLength(14);
    for(const [name,camera] of Object.entries(potsdamBaseViewsV409)) {
      const [x,,z]=camera.target;
      const matches=potsdamBaseHostsV409.filter(({bounds:[a,b,c,d]})=>x>=a&&x<c&&z>=b&&z<d);
      expect(matches).toHaveLength(1);
      const id=matches[0].id;
      expect(regionalPlaceOwnersV380.get(name)).toContain(id);
      let owners:string[]=[];
      for(const native of [false,true]) {
        const e=entry();
        await attachPotsdamBaseV409(e,id,native,new AbortController().signal);
        expect(e.geometryBytes).toBeGreaterThan(10000);
        expect(e.geometryBytes).toBeLessThan(3*1024*1024);
        expect(e.nav.ground.length).toBeGreaterThan(0);
        if(name==="Heiliger See") expect(e.nav.water.length).toBeGreaterThan(0);
        const ids=e.nav.buildings.map(b=>b.sourceId);
        expect(ids.length).toBeGreaterThan(10);
        if(name==="Kleinmachnow") expect(ids.length).toBe(353);
        if(native) {
          expect(ids).toEqual(owners);
          const cardinal=e.nav.buildings.every(({ring})=>ring.every(([x,z],i)=>{
            const [u,v]=ring[(i+1)%ring.length];
            return Math.abs(x-u)<1e-6||Math.abs(z-v)<1e-6;
          }));
          expect(cardinal).toBe(true);
        } else owners=ids;
        let draws=0;
        e.root.traverse(object=>{
          if(!(object instanceof Mesh))return;
          draws++;
          expect(Number.isFinite(object.geometry.boundingSphere?.radius)).toBe(true);
          expect(object.userData.keepInMinecraft).toBe(true);
        });
        expect(draws).toBeGreaterThan(0);
        expect(draws).toBeLessThanOrEqual(3);
        disposeSurroundingCityRoot(e.root);
        expect(e.root.children).toHaveLength(0);
      }
    }
  } finally {globalThis.fetch=original;}
},20000);

test("unrelated starts and aborted or truncated banks cannot publish a partial tile",async()=>{
  const original=globalThis.fetch,e=entry(),abort=new AbortController();
  const id=potsdamBaseHostsV409[0].id;
  let calls=0;
  try {
    globalThis.fetch=(async()=>{calls++;return new Response(new Uint8Array(8));}) as typeof fetch;
    await attachPotsdamBaseV409(e,"berlin",false,abort.signal);
    abort.abort();
    await expect(attachPotsdamBaseV409(e,id,true,abort.signal)).rejects.toThrow();
    expect(calls).toBe(0);
    await expect(attachPotsdamBaseV409(e,id,false,new AbortController().signal)).rejects.toThrow("Incomplete Potsdam");
    expect(calls).toBe(1);
    expect(e.root.children).toHaveLength(0);
    expect(e.geometryBytes).toBe(0);
  } finally {globalThis.fetch=original;}
});

test("Alter Markt's sandstone base stays below the dedicated obelisk, free of windows",async()=>{
  const original=globalThis.fetch;
  try {
    globalThis.fetch=(async (url:URL)=>new Response(readFileSync(url))) as typeof fetch;
    for(const native of [false,true]) {
      const e=entry();
      await attachPotsdamBaseV409(e,"pots409--21504_12800_512",native,new AbortController().signal);
      const stone=e.nav.buildings.find(b=>b.sourceId==="osm:w1424341581");
      expect(stone?.height).toBe(.3);
      let found=0;
      e.root.traverse(object=>{
        if(!(object instanceof Mesh))return;
        const pos=object.geometry.getAttribute("position"),pane=object.geometry.getAttribute("havel");
        if(!pane)return;
        for(let i=0;i<pos.count;i++) {
          if(!stone!.ring.some(([x,z])=>Math.abs(pos.getX(i)-x)<.003&&Math.abs(pos.getZ(i)-z)<.003)) continue;
          expect(pos.getY(i)).toBeLessThan(3.44);
          expect(pane.getZ(i)).toBe(0);
          found++;
        }
      });
      expect(found).toBeGreaterThan(10);
      disposeSurroundingCityRoot(e.root);
    }
  } finally {globalThis.fetch=original;}
});
