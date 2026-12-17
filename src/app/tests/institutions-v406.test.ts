import { expect,test } from "bun:test";
import { Group, Mesh } from "three";
import { attachCivicV406,civicHostsV406 } from "../src/institutionsV406";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import { loadBerlinPlaceViewsV378, isSurveyedOpeningV378 } from "../src/startupView";
import { institutionViewsV406,staticInstitutionViewsV406 } from "../src/institutionViewsV406";
import { berlinPlaceViewsV378 } from "../src/berlinPlaceViewsV378";
import table from "../src/data/institutionViewsV406.json";
import { readFileSync } from "node:fs";

const make = ():SurroundingChunkGeometry => ({root:new Group(),origin:[0,0,0],geometryBytes:0,bufferCount:0,
  nav:{groundY:0,ground:[],buildings:[],water:[]}});
const report = JSON.parse(readFileSync(new URL("../../../geo_data/regierungsviertel/institutions-geometry-v406.json",import.meta.url),"utf8"));

test("school and institution links request the physical owner, including shared campuses", async () => {
  await loadBerlinPlaceViewsV378();
  expect(Object.keys(institutionViewsV406)).toHaveLength(report.views);
  expect(report.views).toBeGreaterThan(2100);
  expect(report.sites.prison.matchedSites).toBe(14);
  expect(report.sites.court.matchedSites).toBe(32);
  expect(report.sites.synagogue.matchedSites).toBe(7);
  const known = new Set(civicHostsV406.map(a=>a.id));
  for (const [label,x,z,,,owner] of table) {
    const name=String(label);
    if (berlinPlaceViewsV378[name]!==institutionViewsV406[name]) continue;
    if (!owner) {
      expect(isSurveyedOpeningV378(name)).toBeFalse();
      expect(staticInstitutionViewsV406[name]).toBeDefined();
    } else {
      expect(isSurveyedOpeningV378(name)).toBeTrue();
      expect(openingSiteOwnerV379(name,+x,+z).required).toEqual([String(owner)]);
      if (String(owner).startsWith("civic406-")) expect(known.has(String(owner))).toBeTrue();
    }
  }
});

test("cancelled admission has no partial root or stale navigation",async()=>{
  const entry=make(), cancel=new AbortController();
  const promise=attachCivicV406(entry,civicHostsV406[0].id,false,cancel.signal);
  cancel.abort();
  await expect(promise).rejects.toThrow();
  expect(entry.root.children).toHaveLength(0);
  expect(entry.geometryBytes).toBe(0);
  expect(entry.nav.buildings.length).toBe(0);
});

for (const native of [false,true]) test("all streamed civic bodies have bounded geometry and closed navigation, native="+native,async()=>{
  const signal=new AbortController().signal;
  let max=0,total=0,holes=0,parts=0,measured=0;
  const ids=new Set<string>();
  expect(civicHostsV406).toHaveLength(report.hosts);
  for (const host of civicHostsV406) {
    const entry=make();
    await attachCivicV406(entry,host.id,native,signal);
    const root=entry.root, body=root.children[0].children[0] as Mesh;
    expect(root.children.length).toBe(1);
    expect(entry.bufferCount).toBe(4);
    expect(entry.geometryBytes).toBeGreaterThan(0);
    max=Math.max(max,entry.geometryBytes);
    total+=entry.geometryBytes;
    const geometry=body.geometry;
    const pos=geometry.getAttribute("position");
    expect(geometry.getAttribute("civicPanel").count).toBe(pos.count);
    expect(geometry.getAttribute("civicPanel").array.every(Number.isFinite)).toBeTrue();
    expect(pos.array.every(Number.isFinite)).toBeTrue();
    expect(geometry.index!.array.every(v=>v<pos.count)).toBeTrue();
    for (const building of entry.nav.buildings) {
      ids.add(building.sourceId); holes+=building.holes.length;
      expect(building.ring[0]).toEqual(building.ring.at(-1)!);
      expect(building.height).toBeGreaterThan(0);
      if (building.roofTriangles?.length) measured++;
      if (native) {
        expect(Number.isInteger(building.height)).toBeTrue();
        for (const ring of [building.ring,...building.holes])
          expect(ring.every(([x,z],i)=> !i || x===ring[i-1][0] || z===ring[i-1][1])).toBeTrue();
      }
    }
    parts+=entry.nav.ground.length;
    disposeSurroundingCityRoot(entry.root);
  }
  console.info({native,bodies:ids.size,max,total,holes,measured,parts});
  expect(ids.size).toBe(report.newBodies);
  expect(parts).toBe(report.newGroundParts);
  expect(holes).toBeGreaterThan(10);
  expect(measured).toBeGreaterThanOrEqual(native ? 0 : report.officialBodies);
  expect(max).toBeLessThan(4*1024*1024);
},90000);
