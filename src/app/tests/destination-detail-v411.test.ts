import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { Frustum, Group, Matrix4, Mesh, PerspectiveCamera } from "three";
import { startupFlightView, startupViewSelection, loadBerlinPlaceViewsV378 } from "../src/startupView";
import { sightSlug } from "../src/viewNavigation";
import catalogue from "../src/data/regierungsviertel-landmarks.json";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import { attachBerlinDetailsV378, exteriorSitesV378 } from "../src/berlinDetailSitesV378";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { legendsViewsV411 } from "../src/legendsViewsV411";
import { museumsViewsV411 } from "../src/museumsViewsV411";
import { wallsViewsV411 } from "../src/wallsViewsV411";
import { weddingViewsV411 } from "../src/weddingViewsV411";
import { schoolViewsV411 } from "../src/schoolViewsV411";
import { peopleViewsV411 } from "../src/peopleViewsV411";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";
import type { SurroundingCityManifest } from "../src/SurroundingCity";

const manifest: SurroundingCityManifest = JSON.parse(readFileSync(
  new URL("../public/mesh/surrounding-berlin-v159/manifest.json", import.meta.url), "utf8"));
const hosts = new Set([...manifest.chunks, ...exteriorSitesV378].map(t=>t.id));
const names = [legendsViewsV411, museumsViewsV411, wallsViewsV411, weddingViewsV411, schoolViewsV411, peopleViewsV411]
  .flatMap(map => Object.keys(map))
  .concat("Kastanienbaum-Grundschule · Gipsstraße 23a", "Kastanienbaum-Grundschule · Hof");
const added = /^(legends|museums|walls|wedding|school|people)411-/;

test("new shared links reach the measured cameras and registered geometry in both families", async () => {
  await loadBerlinPlaceViewsV378();
  expect(catalogue.landmarks.length).toBe(93);
  expect(new Set(names.map(sightSlug)).size).toBe(names.length);
  for (const name of names) {
    const link = startupViewSelection(catalogue.landmarks, "#landmark=" + sightSlug(name));
    expect(link).toEqual({name,automatic:false});
    for (const native of [false,true]) {
      const {pose,fov,landmarkName} = startupFlightView(name,native);
      expect(landmarkName).toBe(name);
      const local = [legendsViewsV411, museumsViewsV411, wallsViewsV411, weddingViewsV411, schoolViewsV411, peopleViewsV411]
        .map(layer => layer[name]).find(Boolean);
      if (local) {
        expect(pose.target).toEqual(local.target);
        expect(pose.position).toEqual(local.position);
        expect(fov).toEqual(local.fov);
      }
      expect([...pose.target, ...pose.position, fov].every(Number.isFinite)).toBeTrue();
      const [x,,z] = pose.target;
      const {required} = openingSiteOwnerV379(name,x,z);
      expect(required.length).toBeGreaterThan(0);
      for (const id of required) if (!hosts.has(id)) throw Error(name+" missing owner "+id);
    }
  }
});

for (const native of [false,true]) test("the added details actually intersect the opening lenses, native="+native,async()=>{
  await loadBerlinPlaceViewsV378();
  const arrivals = names.map(name => ({ name, ...startupFlightView(name,native) }));
  const ids = exteriorSitesV378.filter(site=>added.test(site.id)).map(site=>site.id);
  expect(new Set(ids).size).toBe(ids.length);
  const cancellation = new AbortController();
  cancellation.abort();
  for (const id of ids) {
    const entry: SurroundingChunkGeometry = {root:new Group(),origin:[0,0,0],geometryBytes:0,bufferCount:0,
      nav:{groundY:3,ground:[],buildings:[],water:[]}};
    await expect(attachBerlinDetailsV378(entry,id,native,cancellation.signal)).rejects.toThrow();
    expect(entry.root.children).toHaveLength(0);
    await attachBerlinDetailsV378(entry,id,native,new AbortController().signal);
    entry.root.updateWorldMatrix(true,true);
    if (!entry.geometryBytes || !entry.bufferCount) throw Error("No measured geometry for "+id);
    for (const {name,pose,fov} of arrivals) {
      const [x,,z]=pose.target;
      const owner=openingSiteOwnerV379(name,x,z);
      if(!owner.required.includes(id)) continue;
      for (const aspect of [393/852,1280/800]) {
        const lens=new PerspectiveCamera(fov,aspect,.25,90000);
        lens.position.set(...pose.position);
        lens.lookAt(...pose.target);
        lens.updateMatrixWorld(true);
        const frame=new Frustum().setFromProjectionMatrix(
          new Matrix4().multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse));
        let rendered=false;
        entry.root.traverseVisible(o=>{
          if(o instanceof Mesh && o.geometry.getAttribute("position")?.count && o.geometry.drawRange.count>0 &&
            frame.intersectsObject(o)) rendered=true;
        });
        if(!rendered) throw Error("Off-camera detail for "+name+" / "+id+" aspect "+aspect);
      }
    }
    disposeSurroundingCityRoot(entry.root);
    expect(entry.root.children).toHaveLength(0);
  }
}, 90000);
