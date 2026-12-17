import { expect,test } from "bun:test";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { Group } from "three";
import { attachHorizonSurfaceV409 } from "../src/RegionalHorizonV409";
import { readRegionalFrameV409 } from "../src/regionalFrameV409";
import { cameraNeedsSurroundingGroundV379, regionalGroundV409 } from "../src/surroundingCityScope";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import { berlinPlaceViewsV378 } from "../src/berlinPlaceViewsV378";
import { exteriorSitesV378 } from "../src/berlinDetailSitesV378";
import { palacesViewsV409 } from "../src/palacesViewsV409";
import { potsdamBaseViewsV409 } from "../src/potsdamBaseViewsV409";
import { banks } from "../src/potsdamBaseBanksV409";
import rows from "../src/data/potsdamBaseTilesV409.json";
import terrain from "../src/data/horizonHostsV409.json";

test("regional links have resident terrain under the selected site, including both retained Sacrow parcels",()=>{
  const owners=new Set(exteriorSitesV378.map(t=>t.id));
  const links={...palacesViewsV409,...potsdamBaseViewsV409};
  expect(Object.keys(links).length).toBeGreaterThanOrEqual(33);
  for (const [name,{target:[x,,z]}] of Object.entries(links)) {
    expect(berlinPlaceViewsV378[name].target).toEqual(links[name].target);
    expect(regionalGroundV409(x,z)).toBe(3);
    expect(cameraNeedsSurroundingGroundV379(x,z,true)).toBe(true);
    const plan=openingSiteOwnerV379(name,x,z);
    if (name==="Heilandskirche Sacrow") {
      expect(plan.required).toEqual(["outer187--37_19","outer187--38_19"]);
    } else {
      expect(plan.required.some(id=>id.startsWith("pots409-"))).toBe(true);
      for(const id of plan.required) expect(owners.has(id)).toBe(true);
    }
    if (name in palacesViewsV409) expect(plan.waitForAll).toBeTrue();
  }
  expect(regionalGroundV409(400,200)).toBeNull();
  expect(regionalGroundV409(-38200,-21000)).toBeNull();
  expect(regionalGroundV409(-40000,0)).toBeNull();
});

test("distant surface fills use one independent draw and release all storage",()=>{
  for (const [x,z,length,bytes] of terrain) {
    const frame=readFileSync(new URL(`../src/data/horizonV409/h-${x}_${z}.bin`,import.meta.url));
    expect(frame.byteLength).toBe(length);
    const decoded=gunzipSync(frame);
    expect(decoded.byteLength).toBe(bytes);
    const e={root:new Group(),origin:[0,0,0] as [number,number,number],geometryBytes:0,bufferCount:0,
      nav:{groundY:3,ground:[],buildings:[],water:[]}};
    attachHorizonSurfaceV409(e,x,z,decoded);
    expect(e.root.children).toHaveLength(1);
    expect(e.root.children[0].children).toHaveLength(1);
    expect(e.geometryBytes).toBeLessThan(512*1024);
    expect(e.bufferCount).toBe(3);
    disposeSurroundingCityRoot(e.root);
    expect(e.root.children).toHaveLength(0);
  }
});

test("the same Potsdam tile decodes from a strict 206 or a stream of 200 fragments and rejects corruption",async()=>{
  const [,,,raw,length,bank,offset]=rows.find(r=>r[6]>1000)!;
  const url=banks[bank];
  const data=readFileSync(new URL(url.pathname,url));
  const end=offset+length;
  const expected=gunzipSync(data.subarray(offset,end));
  const original=globalThis.fetch;
  try {
    let calls=0;
    for(const mode of ["partial","full","wrong","damaged","aborted"]) {
      const abort=new AbortController();
      if(mode==="aborted") abort.abort();
      globalThis.fetch=(async(_url:URL,init:RequestInit)=>{
        calls++;
        expect(new Headers(init.headers).get("Range")).toBe("bytes="+offset+"-"+(end-1));
        if(mode==="full") return new Response(new ReadableStream({
          start(controller){
            for(const chunk of [data.subarray(0,offset+2),data.subarray(offset+2,end-2),data.subarray(end-2)]) controller.enqueue(chunk);
            controller.close();
          },
        }));
        const packet=new Uint8Array(data.subarray(offset,end));
        if(mode==="damaged") packet[length-8]^=1;
        return new Response(packet,{status:206,headers:{"Content-Range":
          "bytes "+(mode==="wrong"?offset+1:offset)+"-"+(end-1)+"/"+data.length}});
      }) as typeof fetch;
      const frame=readRegionalFrameV409(url,abort.signal,offset,length,raw,"Potsdam");
      if(mode==="partial"||mode==="full") expect(Buffer.from(await frame)).toEqual(expected);
      else await expect(frame).rejects.toThrow();
    }
    expect(calls).toBe(4);
  } finally {globalThis.fetch=original;}
});
