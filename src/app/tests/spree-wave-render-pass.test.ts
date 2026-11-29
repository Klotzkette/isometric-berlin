import { expect, test } from "bun:test";
import {
  ArrayCamera, BufferAttribute, BufferGeometry, Frustum, Matrix4, Mesh, MeshPhysicalMaterial, PerspectiveCamera,
  Scene, Texture, Vector3, WebGLRenderTarget, type WebGLRenderer,
} from "three";
import { createCulturalLandmarks } from "../src/CulturalLandmarks";
import { registerInkRenderObserver } from "../src/inkDrawVisibility";
import { SpreeWaveRenderPass } from "../src/spreeWaveRenderPass";

const openingEye = [639.4495228616693, 66.97795663473414, 368.1880980627021] as const;
const openingTarget = [417.898, 17.734, 300.453] as const;
function fixture(w = 530, h = 889) {
  const scene = new Scene(), city = createCulturalLandmarks([]);
  scene.add(city);
  scene.updateMatrixWorld();
  const ribbon = city.getObjectByName("Spree metrically aligned undulating water surface") as Mesh<BufferGeometry, MeshPhysicalMaterial>;
  const geometry = ribbon.geometry;
  const camera = new PerspectiveCamera(16, w / h, 0.25, 20000);
  camera.position.set(...openingEye);
  camera.lookAt(...openingTarget);
  camera.updateMatrixWorld();
  const pass = new SpreeWaveRenderPass(scene, camera);
  const item = () => ({object: ribbon, geometry: ribbon.geometry, material: ribbon.material, group: null});
  const list = {transmissive: [item()], finish() {}};
  const xr = {isPresenting: false};
  const renderer = {
    isWebGLRenderer: true, xr, renderLists: {get: () => list},
    clear() {}, setRenderTarget() {}, render() { list.finish(); },
  };
  const target = new WebGLRenderTarget(1, 1);
  const draw = (count = 1) => {
    list.transmissive = Array.from({length: count}, item);
    pass.render(renderer as unknown as WebGLRenderer, target, target, 0, false);
    return list.transmissive.length;
  };
  return {scene, ribbon, geometry, camera, pass, list, renderer, draw};
}

test("the two Gate views omit only the sole offscreen ribbon and keep the original draw over the river", () => {
  for (const [w, h] of [[530,889], [1100,760]]) {
    const {ribbon, geometry, camera, draw, list} = fixture(w, h);
    const material = ribbon.material, finish = list.finish;
    const observed = () => {};
    registerInkRenderObserver(ribbon.onAfterRender, observed);
    ribbon.onAfterRender = observed;
    expect(draw()).toBe(0);
    expect(draw(2)).toBe(2);
    expect(list.finish).toBe(finish);
    expect(ribbon.visible).toBe(true);
    const river = new Vector3().fromBufferAttribute(geometry.getAttribute("position"), 1237);
    camera.position.copy(river).add(new Vector3(42, 95, 61));
    camera.lookAt(river);
    camera.updateMatrixWorld();
    expect(draw()).toBe(1);
    expect(list.transmissive[0].geometry).toBe(geometry);
    expect(list.transmissive[0].material).toBe(material);
    camera.position.set(...openingEye);
    camera.lookAt(...openingTarget);
    camera.updateMatrixWorld();
    expect(draw()).toBe(0);
    ribbon.frustumCulled = false;
    expect(draw()).toBe(1);
  }
});

test("a pan from the Gate retains every frame with a visible source vertex", () => {
  const {camera, geometry, ribbon, draw} = fixture(1100, 760);
  const positions = geometry.getAttribute("position"), vertex = new Vector3();
  const river = new Vector3().fromBufferAttribute(positions, 1237);
  const finish = river.clone().add(new Vector3(42, 95, 61));
  const projection = new Matrix4(), frustum = new Frustum();
  let visibleFrames = 0, rejectedFrames = 0;
  for (let step = 0; step <= 24; step++) {
    const t = 1 - (1 - step / 24) ** 2;
    camera.position.set(...openingEye).lerp(finish, t);
    camera.lookAt(new Vector3(...openingTarget).lerp(river, t));
    camera.updateMatrixWorld();
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(ribbon.matrixWorld);
    frustum.setFromProjectionMatrix(projection, camera.coordinateSystem, camera.reversedDepth);
    const retained = draw();
    if (!retained) rejectedFrames++;
    for (let i = 0; i < positions.count; i++) {
      if (frustum.containsPoint(vertex.fromBufferAttribute(positions, i))) {
        expect(retained).toBe(1);
        visibleFrames++;
        break;
      }
    }
  }
  expect(visibleFrames).toBeGreaterThan(1);
  expect(rejectedFrames).toBeGreaterThan(0);
});

test("shape, shader, index and draw callback mutations defer to the ordinary render list", () => {
  const {ribbon, geometry, draw} = fixture();
  const position = geometry.getAttribute("position") as BufferAttribute, index = geometry.index!;
  const x = position.getX(0), i = index.getX(0);
  position.setX(0, x + 1);
  expect(draw()).toBe(1);
  position.setX(0, x);
  index.setX(0, i + 1);
  expect(draw()).toBe(1);
  index.setX(0, i);
  expect(draw()).toBe(0);
  const material = ribbon.material, compile = material.onBeforeCompile;
  material.onBeforeCompile = () => {};
  expect(draw()).toBe(1);
  material.onBeforeCompile = compile;
  material.displacementMap = new Texture();
  expect(draw()).toBe(1);
  material.displacementMap = null;
  material.wireframe = true;
  expect(draw()).toBe(1);
  material.wireframe = false;
  ribbon.material = material.clone();
  expect(draw()).toBe(1);
  ribbon.material = material;
  geometry.morphAttributes.position = [position];
  expect(draw()).toBe(1);
  delete geometry.morphAttributes.position;
  const after = ribbon.onAfterRender;
  ribbon.onAfterRender = () => {};
  expect(draw()).toBe(1);
  ribbon.onAfterRender = after;
  expect(draw()).toBe(0);
  position.needsUpdate = true;
  expect(draw()).toBe(1);
});

test("XR, multiple views, override passes and interrupted rendering keep their stock ownership", () => {
  const {scene, pass, renderer, camera, draw, list} = fixture();
  renderer.xr.isPresenting = true;
  expect(draw()).toBe(1);
  renderer.xr.isPresenting = false;
  pass.camera = new ArrayCamera([camera]);
  expect(draw()).toBe(1);
  pass.camera = camera;
  scene.overrideMaterial = new MeshPhysicalMaterial();
  expect(draw()).toBe(1);
  scene.overrideMaterial = null;
  const finish = list.finish;
  renderer.render = () => { list.finish(); throw new Error("GPU context lost"); };
  expect(() => draw()).toThrow("GPU context lost");
  expect(list.finish).toBe(finish);
  renderer.render = () => list.finish();
  expect(draw()).toBe(0);
  expect(list.finish).toBe(finish);
});
