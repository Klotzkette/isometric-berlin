import { expect, test } from "bun:test";
import { Box3, BoxGeometry, Frustum, InstancedMesh, Matrix4, MeshBasicMaterial, PerspectiveCamera, Scene, Vector3, type InterleavedBufferAttribute, type WebGLRenderer } from "three";
import { installGroundDrawCullingV383 } from "../src/groundDrawRangesV383";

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
