import { expect, test } from "bun:test";
import {
  Box3, BoxGeometry, Frustum, Group, InstancedMesh, Matrix4, MeshBasicMaterial,
  PerspectiveCamera, Scene, Vector3, type Camera, type InterleavedBufferAttribute, type WebGLRenderer,
} from "three";
import { createParkSitesV190 } from "../src/ParkSitesV190";
import { createNorthV185 } from "../src/NorthV185";
import { createMitteHeritageV166 } from "../src/MitteHeritageV166";
import { createEuropacityRailV313 } from "../src/EuropacityRailV313";
import { installGroundDrawCullingV383 } from "../src/groundDrawRangesV383";
import type { VoxelPayload } from "../src/terrainPayload";
import ground from "../public/mesh/regierungsviertel/ground-context.json";

function observer() {
  const ranges: [number, number][] = [];
  const stub = { renderBufferDirect(_camera, _scene, geometry, _material, object) {
    const matrix = geometry.getAttribute("instanceMatrix") as InterleavedBufferAttribute | undefined;
    const colour = geometry.getAttribute("instanceColor") as InterleavedBufferAttribute | undefined;
    const start = (matrix?.offset ?? 0) / 16;
    if ((object as InstancedMesh).instanceColor) expect((colour?.offset ?? 0) / 3).toBe(start);
    ranges.push([start, start + (object as InstancedMesh).count]);
  } } satisfies Pick<WebGLRenderer, "renderBufferDirect">;
  const renderer = stub as unknown as WebGLRenderer;
  installGroundDrawCullingV383(renderer);
  return (scene: Scene, camera: Camera, mesh: InstancedMesh) => {
    const count = mesh.count;
    ranges.length = 0;
    // Three passes null for an ungrouped material even though its types require a group.
    renderer.renderBufferDirect(camera, scene, mesh.geometry, mesh.material as MeshBasicMaterial, mesh, null!);
    expect(mesh.count).toBe(count);
    expect(mesh.geometry.hasAttribute("instanceMatrix") || mesh.geometry.hasAttribute("instanceColor")).toBe(false);
    expect(ranges.length).toBeLessThanOrEqual(2);
    if (ranges.length > 1) expect(ranges[0][1]).toBeLessThanOrEqual(ranges[1][0]);
    return ranges.slice();
  };
}

test("actual park, railway and facade rows preserve every potentially visible box and its colour through a camera sweep", () => {
  const scene = new Scene();
  scene.add(createParkSitesV190(), createMitteHeritageV166(), createNorthV185(), createEuropacityRailV313(ground as unknown as VoxelPayload));
  scene.updateMatrixWorld(true);
  const draw = observer(), camera = new PerspectiveCamera(47, 1.6, .1, 50_000);
  const frame = new Frustum(), matrix = new Matrix4(), bounds = new Box3();
  const meshes: InstancedMesh[] = [];
  scene.traverseVisible(mesh => {
    if (mesh instanceof InstancedMesh && mesh.geometry instanceof BoxGeometry &&
        (mesh.name.endsWith(" mapped benches, stone basin edges and rails") ||
        /North v185 (hagenauer|kulturbrauerei):/.test(mesh.name) ||
        mesh.name === "Europacity rails, girders and bridge fittings v313" ||
        mesh.parent?.name === "Mitte parks cemeteries and measured historical buildings")) meshes.push(mesh);
  });
  expect(meshes.length).toBeGreaterThanOrEqual(7);
  for (const [a,b,c,x,y,z] of [[2200,28.5,-1500,2188,21.3,-1515],[5457.9,324.3,-2052.6,5250,3,-2250],
      [6240,1533,-1310,5250,3,-2250],[1150,1770,1200,0,2,0]]) {
    let offered = 0, submitted = 0;
    for (const delta of [0, .025, 0, -.025, 0]) {
      const cos = Math.cos(delta), sin = Math.sin(delta);
      camera.position.set(x+(a-x)*cos-(c-z)*sin,b,z+(a-x)*sin+(c-z)*cos);
      camera.lookAt(x,y,z);
      camera.updateMatrixWorld();
      frame.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      for (const mesh of meshes) {
        if (mesh.frustumCulled && !frame.intersectsObject(mesh)) continue;
        const ranges = draw(scene, camera, mesh);
        mesh.geometry.computeBoundingBox();
        offered += mesh.count;
        for (const [start,end] of ranges) submitted += end - start;
        for (let i=0; i<mesh.count; i++) {
          if (ranges.some(([start,end]) => i >= start && i < end)) continue;
          mesh.getMatrixAt(i, matrix);
          bounds.copy(mesh.geometry.boundingBox!).applyMatrix4(matrix.premultiply(mesh.matrixWorld)).expandByScalar(.04);
          if (frame.intersectsBox(bounds)) throw new Error(`Omitted ${mesh.name} instance ${i} in view ${a} at ${delta}`);
        }
      }
    }
    expect(offered).toBeGreaterThan(0);
    expect(submitted).toBeLessThan(offered * .97);
  }
});

test("unknown shaders and updated matrices cannot inherit an old omission", () => {
  const scene = new Scene(), owner = new Group();
  owner.name = "Source-mapped Humboldthain and Friedrichshain park details v190";
  const mesh = new InstancedMesh(new BoxGeometry(), new MeshBasicMaterial(), 512);
  mesh.name = "Volkspark Friedrichshain mapped benches, stone basin edges and rails";
  const matrix = new Matrix4().makeTranslation(100, 0, -5);
  for (let i=0; i<mesh.count; i++) mesh.setMatrixAt(i, matrix);
  scene.add(owner); owner.add(mesh); scene.updateMatrixWorld(true);
  const camera = new PerspectiveCamera(45, 1, .1, 100), draw = observer();
  expect(draw(scene, camera, mesh)).toEqual([]);
  mesh.setMatrixAt(172, matrix.setPosition(new Vector3(0,0,-5)));
  mesh.instanceMatrix.needsUpdate = true;
  expect(draw(scene, camera, mesh)).toEqual([[160,176]]);
  mesh.material.onBeforeCompile = () => {};
  expect(draw(scene, camera, mesh)).toEqual([[0,512]]);
});
