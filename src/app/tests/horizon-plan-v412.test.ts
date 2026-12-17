import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { Frustum, OrthographicCamera, PerspectiveCamera, Vector3 } from "three";
import { createSurroundingViewPlanV379 } from "../src/surroundingViewPlanV379";
import { createUpperMarginV410 } from "../src/upperMarginV410";
import { exteriorSitesV378 } from "../src/berlinDetailSitesV378";
import { WORLD_ORBIT_BASE_DISTANCE_M, worldCameraFarM } from "../src/worldCameraDepth";
import type { SurroundingChunkDescriptor, SurroundingCityManifest } from "../src/SurroundingCity";
import { horizonMaskV412 } from "./helpers/horizonMaskV412";
import mask from "../src/data/horizonMaskV412.json";
import terrain from "../src/data/horizonHostsV409.json";

test("the 256 m priority samples reproduce the actual horizon underlay, holes included", () => {
  expect(mask).toEqual(horizonMaskV412());
  expect(atob(mask).length).toBe(terrain.length * 32);
});

const manifest: SurroundingCityManifest = JSON.parse(readFileSync(
  new URL("../public/mesh/surrounding-berlin-v159/manifest.json",import.meta.url),"utf8"));
const asset = {url:"",bytes:0};
const sites = new Set<SurroundingChunkDescriptor>(exteriorSitesV378.map(t=>({...t,drawn:asset,minecraft:asset})));
const tiles = [...manifest.chunks,...sites];
const ceiling = (t: SurroundingChunkDescriptor) =>
  t.id.startsWith("horizon409-") ? 3 : t.id.startsWith("orbit409-") ? 40 : 410;
const base = (t: SurroundingChunkDescriptor) =>
  /^(?:horizon|orbit|pots)409-/.test(t.id) || !sites.has(t) && !t.detailCompanionOf;
const plan = createSurroundingViewPlanV379(tiles,ceiling,t=>sites.has(t),base);
const guard = createUpperMarginV410();
const far = worldCameraFarM(WORLD_ORBIT_BASE_DISTANCE_M);

function queues(camera: PerspectiveCamera | OrthographicCamera, focus: Vector3) {
  camera.updateMatrixWorld(true);
  const clip = camera.projectionMatrix.clone();
  clip.elements[0]/=1.18;
  clip.elements[5]/=1.18;
  const frustum = new Frustum().setFromProjectionMatrix(clip.multiply(camera.matrixWorldInverse));
  const select = (detail:boolean) => {
    const ordered = plan(camera,frustum,camera.position,focus,detail);
    const skip = guard(camera,camera.position,focus,ordered.length);
    return ordered.filter(t=>!skip?.(t.bounds)).map(t=>t.id);
  };
  return [select(false),select(true)];
}

test("a wide Berlin view requests real district ground and the distant landscape within the first 21 candidates", () => {
  const focus = new Vector3(2140,3,-230);
  const camera = new PerspectiveCamera(48,1.6,.25,far);
  camera.position.set(540,1250,1630);
  camera.lookAt(focus);
  const [before,after] = queues(camera,focus);
  expect(before.indexOf("horizon409-4096_-8192")).toBeGreaterThan(300);
  expect(before.indexOf("5_1")).toBeGreaterThan(60);
  for (const id of ["horizon409-4096_-8192","5_1"]) expect(after.slice(10,21)).toContain(id);
  expect(after.slice(0,10)).toEqual(before.slice(0,10));
  expect(after.length).toBe(before.length);
  expect(new Set(after)).toEqual(new Set(before));
});

test("the Weinbergspark orbit keeps the adjacent playground and north facade in their original slots", () => {
  const focus = new Vector3(2188,21.3,-1515);
  for (const aspect of [1280/800,530/1150]) {
    const camera = new PerspectiveCamera(47,aspect,.25,far);
    for (let frame=0; frame<16; frame++) {
      const a = .045*Math.sin(frame*Math.PI/8);
      camera.position.set(focus.x+12*Math.cos(a)-15*Math.sin(a),28.5,
        focus.z+15*Math.cos(a)+12*Math.sin(a));
      camera.lookAt(focus);
      const [before,after] = queues(camera,focus);
      for (const id of ["northfront239-4_-4","play255-25-4_-4"]) {
        expect(before).toContain(id);
        expect(after.indexOf(id)).toBe(before.indexOf(id));
      }
      expect(after).toEqual(before);
    }
  }
});

test("raised and rolled mobile, desktop and orthographic cameras retain the same admitted packets and a fair near queue", () => {
  for (const camera of [new PerspectiveCamera(42,393/852,.25,far),new PerspectiveCamera(55,1.7,.25,far),
    new OrthographicCamera(-2300,2300,1750,-1750,.25,far)]) {
    for (const [x,z] of [[2140,-230],[-21559,12879],[5810,2050],[14900,5300],[-8400,-7900],[8200,8200]]) {
      const focus = new Vector3(x,3,z);
      camera.position.set(x-1600,1250,z+1860);
      camera.lookAt(focus);
      camera.rotateZ(.19);
      const [before,after] = queues(camera,focus);
      expect(after.slice(0,10)).toEqual(before.slice(0,10));
      expect(after.length).toBe(before.length);
      expect(new Set(after)).toEqual(new Set(before));
      // Drop the six priority slots and verify that the rest are a stable
      // subsequence, so even a full queue postpones no packet by >6 places.
      const indices = new Map(before.map((id,i)=>[id,i]));
      let previous = -1;
      for (let i=0; i<after.length; i++) {
        const at = indices.get(after[i])!;
        if (i-at>6) throw Error("starved packet "+after[i]);
        if (i>=10 && i<=20 && i%2===0) continue;
        if (at<=previous) throw Error("unstable packet "+after[i]);
        previous = at;
      }
    }
  }
});
