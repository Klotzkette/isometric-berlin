import { createDistrictFrameV410 } from "../src/districtFrameV410";
import { riverViewsV410 } from "../src/riverViewsV410";
import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { Box3, Frustum, Matrix4, OrthographicCamera, PerspectiveCamera, Vector3 } from "three";
import { createUpperMarginV410 } from "../src/upperMarginV410";
import { createSurroundingViewPlanV379 } from "../src/surroundingViewPlanV379";
import { potsdamBaseViewsV409 } from "../src/potsdamBaseViewsV409";
import { WORLD_ORBIT_BASE_DISTANCE_M, worldCameraFarM } from "../src/worldCameraDepth";
import type { SurroundingCityManifest } from "../src/SurroundingCity";

const manifest: SurroundingCityManifest = JSON.parse(readFileSync(
  new URL("../public/mesh/surrounding-berlin-v159/manifest.json", import.meta.url), "utf8"));
const far = worldCameraFarM(WORLD_ORBIT_BASE_DISTANCE_M);

test("only invisible upper padding is deferred in large queues at Heiliger See", () => {
  const view = potsdamBaseViewsV409["Heiliger See"];
  const camera = new PerspectiveCamera(view.fov, 1.6, .25, far);
  const target = new Vector3(...view.target);
  camera.position.set(...view.position);
  camera.lookAt(target);
  camera.updateMatrixWorld(true);
  const proj = camera.projectionMatrix.clone();
  proj.elements[0] /= 1.18;
  proj.elements[5] /= 1.18;
  const padded = new Frustum().setFromProjectionMatrix(proj.multiply(camera.matrixWorldInverse));
  const select = createSurroundingViewPlanV379(manifest.chunks, () => 410, () => false, () => true);
  const planned = select(camera, padded, camera.position, target);
  const skip = createUpperMarginV410()(camera, camera.position, target, planned.length)!;
  const lens = new Frustum().setFromProjectionMatrix(
    new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const box = new Box3();
  const deferred = planned.filter(tile => skip(tile.bounds));
  expect(deferred.length).toBeGreaterThan(100);
  for (const {bounds:[w,n,e,s]} of deferred) {
    box.min.set(w-512,-64,n-512);
    box.max.set(e+512,512,s+512);
    expect(lens.intersectsBox(box)).toBeFalse();
  }
  if (process.env.BERLIN_410_DIAGNOSTICS) console.log({
    candidates:planned.length, deferred:deferred.length,
    deferredBytes:deferred.reduce((n,t) => n + t.drawn.bytes,0),
    plannedBytes:planned.reduce((n,t) => n + t.drawn.bytes,0),
  });
});

test("mobile, desktop, zoom and rolled views protect the visible envelope and both local areas", () => {
  const guard = createUpperMarginV410();
  const target = new Vector3(1500,3,-800);
  const camera = new PerspectiveCamera(50,1.6,.25,far);
  const box = new Box3();
  expect(guard(new OrthographicCamera(),camera.position,target,999)).toBeUndefined();
  expect(guard(camera,camera.position,target,100)).toBeUndefined();
  let examined = 0;
  for (let i=0; i<90; i++) {
    camera.aspect = [393/852,1.6,2][i%3];
    camera.fov = [16,48,54,76,37][i%5];
    camera.zoom = 1+.08*(i%4);
    camera.updateProjectionMatrix();
    camera.position.set(1500 + Math.sin(i)*360, 12+(i*79)%510, -800+Math.cos(i)*630);
    camera.lookAt(target);
    camera.rotateZ((i%5-2)*.13);
    camera.updateMatrixWorld(true);
    const skip = guard(camera,camera.position,target,2048)!;
    const lens = new Frustum().setFromProjectionMatrix(
      new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    const retained = (x:number,z:number) => !skip([x-15,z-15,x+15,z+15]);
    expect(retained(target.x,target.z) && retained(camera.position.x,camera.position.z)).toBeTrue();
    for (const {bounds} of manifest.chunks) {
      if (!skip(bounds)) continue;
      const [x,z,e,s] = bounds;
      box.min.set(x,-12,z); box.max.set(e,410,s);
      if (lens.intersectsBox(box)) throw new Error("Visible packet lost at camera "+i);
      examined++;
    }
  }
  expect(examined).toBeGreaterThan(1000);
});

test("a stopped renderer receives bounded background work, required destinations stay live", () => {
  let draw: number | undefined;
  const gate = createDistrictFrameV410(() => draw);
  for (let i=0; i<128; i++) gate.add(1_000_000);
  expect(gate.delay(false)).toBe(0);
  draw = 42;
  for (let i=0; i<32; i++) {
    expect(gate.delay(false)).toBe(0);
    gate.add(42);
  }
  expect(gate.delay(false)).toBe(16);
  expect(gate.delay(true)).toBe(0);
  expect(gate.delay(false)).toBe(80);
  draw++;
  expect(gate.delay(false)).toBe(0);
  gate.add(6 * 1024 * 1024);
  expect(gate.delay(false)).toBe(16);
  draw++;
  expect(gate.delay(false)).toBe(0);
  draw=undefined;
  expect(gate.delay(false)).toBe(0);
});

test("the field side of the Potsdam gate does not put Berlin on the horizon", () => {
  const view = riverViewsV410["Luisenplatz Potsdam"];
  const target = new Vector3(...view.target);
  const lens = new PerspectiveCamera(view.fov, 1.6, .25, far);
  function visible(position: Vector3) {
    lens.position.copy(position);
    lens.lookAt(target);
    lens.updateMatrixWorld(true);
    const proj = lens.projectionMatrix.clone();
    proj.elements[0] /= 1.18;
    proj.elements[5] /= 1.18;
    const padded = new Frustum().setFromProjectionMatrix(proj.multiply(lens.matrixWorldInverse));
    const select = createSurroundingViewPlanV379(manifest.chunks, () => 410, () => false, () => true);
    const plan = select(lens,padded,position,target);
    const skip = createUpperMarginV410()(lens,position,target,plan.length);
    return plan.filter(tile=>!skip?.(tile.bounds)).length;
  }
  const earlier = visible(new Vector3(-22378,19,12758));
  const now = visible(new Vector3(...view.position));
  if (process.env.BERLIN_410_DIAGNOSTICS) console.log({earlier,now});
  expect(earlier).toBeGreaterThan(1000);
  expect(now).toBeLessThan(80);
});
