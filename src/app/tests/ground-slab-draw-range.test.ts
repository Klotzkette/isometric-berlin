import { expect, test } from "bun:test";
import { Box3, BoxGeometry, Frustum, Group, InstancedMesh, Matrix4, MeshBasicMaterial, PerspectiveCamera, Scene, Vector3, type InterleavedBufferAttribute, type WebGLRenderer } from "three";
import { installGroundDrawCullingV383 } from "../src/groundDrawRangesV383";
import { createWestSquaresV163 } from "../src/WestSquaresV163";
import { isParkedStaticStorageV321, parkStaticAttribute } from "../src/losslessStaticStorage";

test("spatial slab bounds retain all intersecting original instances across cameras and mutations within the previous draw budget", () => {
  const count = 32_768, geometry = new BoxGeometry(), material = new MeshBasicMaterial();
  const slabs = new InstancedMesh(geometry, material, count), previous = new InstancedMesh(geometry, material, count);
  slabs.name = "Drawn ground slabs";
  previous.name = "Voxel ground runs"; // Existing source-order culling with 64 instances per batch.
  const matrix = new Matrix4(), local = new Box3(new Vector3(-.5,-.5,-.5), new Vector3(.5,.5,.5));
  for (let i = 0; i < count; i++) {
    const centre = i >= 4500 && i < 7600 && i % 31 === 0;
    matrix.makeTranslation(centre ? 0 : i % 2 ? -500 : 500, 0, -8 - i % 8);
    slabs.setMatrixAt(i, matrix); previous.setMatrixAt(i, matrix);
  }
  const calls: [number, number][] = [], scene = new Scene();
  const renderer = { renderBufferDirect(_camera, _scene, geo, _material, object) {
    const offset = (geo.getAttribute("instanceMatrix") as InterleavedBufferAttribute | undefined)?.offset ?? 0;
    calls.push([offset / 16, object.count]);
  } } as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  const camera = new PerspectiveCamera(35, 1, .25, 2200), box = new Box3(), frustum = new Frustum();
  for (const [index, x] of [0, 500, -500, 0, 0].entries()) {
    camera.position.set(x, index === 3 ? -2 : 0, 0); camera.lookAt(x, 0, -10); camera.updateMatrixWorld(true);
    if (index === 4) {
      matrix.makeTranslation(0, 0, -5); slabs.setMatrixAt(0, matrix); previous.setMatrixAt(0, matrix);
      slabs.instanceMatrix.needsUpdate = previous.instanceMatrix.needsUpdate = true;
    }
    const submit = (owner: InstancedMesh) => {
      calls.length = 0;
      renderer.renderBufferDirect(camera, scene, geometry, material, owner, geometry.groups[0]);
      return calls.slice();
    };
    const old = submit(previous), ranges = submit(slabs);
    expect(ranges.length).toBeLessThanOrEqual(old.length);
    if (index === 0) expect(ranges.reduce((n, r) => n + r[1], 0)).toBeLessThan(count / 4);
    expect(ranges.every(([start], i) => i === 0 || ranges[i - 1][0] + ranges[i - 1][1] <= start)).toBeTrue();
    frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    let missing = 0;
    for (let i = 0; i < count; i++) {
      slabs.getMatrixAt(i, matrix);
      if (frustum.intersectsBox(box.copy(local).applyMatrix4(matrix)) && !ranges.some(([start,n]) => start <= i && i < start + n)) missing++;
    }
    expect(missing).toBe(0);
    expect(slabs.count).toBe(count); expect(geometry.getAttribute("instanceMatrix")).toBeUndefined();
  }
});

test("a wide single draw keeps its original instance envelope and restores bindings on failure", () => {
  const count = 8192, geo = new BoxGeometry(), material = new MeshBasicMaterial();
  const mesh = new InstancedMesh(geo, material, count);
  mesh.name = "Voxel ground runs";
  const camera = new PerspectiveCamera(45, 1, .1, 200);
  const scene = new Scene(), transform = new Matrix4();
  const calls: [number, number][] = [];
  let interrupted = false;
  const renderer = {renderBufferDirect() {
    const attribute = geo.getAttribute("instanceMatrix") as InterleavedBufferAttribute | undefined;
    calls.push([(attribute?.offset ?? 0) / 16, mesh.count]);
    if (interrupted) throw Error("context lost");
  }} as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  for (const first of [512, 0]) {
    for (let i = 0; i < count; i++) {
      const visible = i >= first && i < count - 512 && (i < 3584 || i >= 4096);
      mesh.setMatrixAt(i, transform.makeTranslation(visible ? 0 : 800, 0, -20));
    }
    mesh.instanceMatrix.needsUpdate = true;
    const draw = () => renderer.renderBufferDirect(camera, scene, geo, material, mesh, geo.groups[0]);
    calls.length = 0;
    draw();
    expect(calls).toEqual([[first, count - 512 - first]]);
    interrupted = true;
    expect(draw).toThrow("context lost");
    expect(mesh.count).toBe(count);
    expect(geo.getAttribute("instanceMatrix")).toBeUndefined();
    interrupted = false;
  }
});

test("the Charlottenburger Tor camera trims distant West-square joinery without losing a visible instance or decoding parked matrices again", () => {
  const scene = new Scene().add(createWestSquaresV163());
  scene.updateMatrixWorld(true);
  const mesh = scene.getObjectByName("West-square source-clipped facade windows and mullions") as InstancedMesh;
  const camera = new PerspectiveCamera(46, 1.6, .25, 91000);
  camera.position.set(-2644.7986, 40.5032, 597.1776);
  camera.lookAt(-2739.0054, 18.1291, 553.9995);
  camera.updateMatrixWorld(true);
  const geometry = mesh.geometry, matrix = mesh.instanceMatrix, color = mesh.instanceColor!;
  const calls: [number, number][] = [];
  const renderer = { renderBufferDirect() {
    const m = geometry.getAttribute("instanceMatrix") as InterleavedBufferAttribute | undefined;
    const c = geometry.getAttribute("instanceColor") as InterleavedBufferAttribute | undefined;
    const start = (m?.offset ?? 0) / 16;
    expect((c?.offset ?? 0) / 3).toBe(start);
    calls.push([start, start + mesh.count]);
  } } as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  const draw = () => renderer.renderBufferDirect(camera, scene, geometry, mesh.material as MeshBasicMaterial, mesh, null);
  const count = mesh.count;
  draw();
  const retained = calls.reduce((sum, [start, end]) => sum + end - start, 0);
  expect(retained).toBeGreaterThan(0);
  expect(retained).toBeLessThan(count * .7);
  expect(calls.length).toBeLessThanOrEqual(2);
  const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const transform = new Matrix4(), box = new Box3(), local = new Box3().setFromBufferAttribute(geometry.getAttribute("position"));
  let missed = 0;
  for (let i = 0; i < count; i++) {
    mesh.getMatrixAt(i, transform);
    box.copy(local).applyMatrix4(transform.premultiply(mesh.matrixWorld)).expandByScalar(.05);
    if (frustum.intersectsBox(box) && !calls.some(([first, end]) => first <= i && i < end)) missed++;
  }
  expect(missed).toBe(0);
  for (const _ of parkStaticAttribute(matrix, true, true)) {}
  matrix.onUploadCallback();
  expect(isParkedStaticStorageV321(matrix)).toBeTrue();
  camera.position.x += 130;
  camera.updateMatrixWorld(true);
  draw();
  expect(isParkedStaticStorageV321(matrix)).toBeTrue();
  expect(mesh.count).toBe(count);
  expect(mesh.instanceMatrix).toBe(matrix);
  expect(mesh.instanceColor).toBe(color);
  expect(geometry.hasAttribute("instanceMatrix")).toBeFalse();
});

test("mapped scrub and station access runs retain the last partial group and reject foreign shader hooks", () => {
  for (const [owner, label] of [
    ["Additive open-data park and civic surface details", "OSM instanced granular tree fork branches [cell 1,2]"],
    ["smooth OSM water and parkland", "source-backed OSM scrub 2"],
    ["Bounded BVG U-Bahn accesses V326 drawn", "BVG source accesses geometric names V326"],
  ]) {
    const count = 145, material = new MeshBasicMaterial(), geometry = new BoxGeometry();
    const mesh = new InstancedMesh(geometry, material, count), root = new Group();
    mesh.name = label;
    root.name = owner;
    const scene = new Scene().add(root.add(mesh));
    const camera = new PerspectiveCamera(45, 1, .1, 100);
    const matrix = new Matrix4();
    for (let i = 0; i < count; i++) mesh.setMatrixAt(i, matrix.makeTranslation(i === count - 1 ? 0 : 500, 0, -10));
    const calls: number[] = [];
    const renderer = { renderBufferDirect() { calls.push(mesh.count); } } as unknown as WebGLRenderer;
    installGroundDrawCullingV383(renderer);
    const draw = () => renderer.renderBufferDirect(camera, scene, geometry, material, mesh, null);
    draw();
    material.onBeforeCompile = shader => { shader.vertexShader += "/* local instance ID */"; };
    draw();
    expect(calls).toEqual([1, count]);
    expect(mesh.count).toBe(count);
  }
});
