import { expect,test } from "bun:test";
import { Box3, Group, InstancedMesh, Mesh } from "three";
import { attachMobilityV406,mobilityHostsV406 } from "../src/mobilityV406";
import { mobilityViewsV406 } from "../src/mobilityViewsV406";
import { regionalPlaceOwnersV380 } from "../src/openingSiteOwnerV379";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";
import audit from "../../../geo_data/regierungsviertel/mobility-v406.json";
import east from "../src/data/mobilityV406East.json";
import west from "../src/data/mobilityV406West.json";

function blank(): SurroundingChunkGeometry {
  return {
    root:new Group(),origin:[100,0,-170],geometryBytes:0,bufferCount:0,
    nav:{buildings:[],water:[],ground:[],groundY:0},
  };
}

test("V406 covers unresolved Berlin fuel IDs once and preserves the earlier owners",()=>{
  const stations=Object.values({...east,...west}).flat();
  const ids = new Set(stations.map(s=>s[0]));
  const auditRows = Object.entries(audit.stations);
  expect(auditRows.length).toBe(292);
  expect(stations.length).toBe(215);
  expect(ids.size).toBe(215);
  for (const [k,[status]] of auditRows) expect(ids.has(k)).toBe(["open","locator","fascia"].includes(status));
  const roofs = auditRows.filter(([,r])=>r.length===4).map(([,r])=>r[2]);
  expect(roofs.length).toBe(142);
  expect(new Set(roofs).size).toBe(142);
});

test("V406 direct views lead to regional owner and stay in bounds",()=>{
  expect(Object.keys(mobilityViewsV406).length).toBe(20);
  for (const [name,{target:[x,,z]}] of Object.entries(mobilityViewsV406)) {
    const ids=regionalPlaceOwnersV380.get(name);
    expect(ids?.length).toBe(1);
    const [x0,z0,x1,z1]=mobilityHostsV406.find(h=>h.id===ids![0])!.bounds;
    expect(x0<x && x<x1 && z0<z && z<z1).toBeTrue();
  }
});

test("V406 cancellation and unrelated requests do not allocate scene resources",async()=>{
  const entry=blank(), ctrl=new AbortController();
  ctrl.abort();
  await expect(attachMobilityV406(entry,mobilityHostsV406[0].id,false,ctrl.signal)).rejects.toThrow();
  await attachMobilityV406(entry,"toString",false,ctrl.signal);
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children).toHaveLength(0);
});

for (const native of [false,true]) test("V406 all hosts, usable clearance, rendering and retirement "+(native?"native":"drawn"),async()=>{
  const ctrl=new AbortController();
  let buses=0,trams=0,covers=0,sites=0,peak=0,total=0;
  for (const {id,bounds:[x0,z0,x1,z1]} of mobilityHostsV406) {
    const entry=blank();
    await attachMobilityV406(entry,id,native,ctrl.signal);
    entry.root.position.set(...entry.origin);
    entry.root.updateMatrixWorld(true);
    const bounds=new Box3().setFromObject(entry.root);
    expect(bounds.min.x>=x0 && bounds.max.x<=x1 && bounds.min.z>=z0 && bounds.max.z<=z1).toBeTrue();
    expect(entry.geometryBytes).toBeGreaterThan(0);
    peak=Math.max(peak,entry.geometryBytes);
    total+=entry.geometryBytes;
    const group=entry.root.getObjectByName(id)!;
    expect(group.children.length).toBeLessThanOrEqual(native ? 1 : 2);
    buses+=group.userData.buses??0;
    trams+=group.userData.trams??0;
    sites+=group.userData.sites.length;
    expect(new Set(entry.nav.buildings.map(b=>b.sourceId)).size).toBe(entry.nav.buildings.length);
    covers+=entry.nav.buildings.filter(b=>b.minHeight>=4).length;
    let disposed=0;
    group.children.forEach(child=>{
      const mesh=child as Mesh;
      mesh.geometry.addEventListener("dispose",()=>disposed++);
      if (mesh instanceof InstancedMesh) {
        const matrices=mesh.instanceMatrix.array;
        expect(matrices.every(Number.isFinite)).toBeTrue();
        if (native) expect(matrices.every((n,i)=>i%16!==2 && i%16!==8 || n===0)).toBeTrue();
      }
    });
    const parts=group.children.length;
    disposeSurroundingCityRoot(entry.root);
    expect(disposed).toBe(parts);
  }
  expect(buses).toBe(78);
  expect(trams).toBe(28);
  expect(sites).toBe(227);
  expect(covers).toBe(80);
  expect(peak).toBeLessThan(3*1024*1024);
  console.log({native,peak,total});
});
