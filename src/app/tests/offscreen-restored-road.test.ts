import { expect, test } from "bun:test";
import { Group, Material, Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, Vector3 } from "three";
import { createRestoredRoadBatch, type RestoredRoadBatch } from "../src/restoredRoadSurfaces";
import { deserializeTransferredObject3D, serializeObject3DForTransfer } from "../src/transferableObject3D";
import { outsideRestoredAsphalt } from "../src/offscreenRestoredRoad";
import { createProgressiveUploadPacer } from "../src/progressiveUploadPacer";
import { progressiveCoverageHost } from "./helpers/progressiveCoverageHost";

const id = "restored-asphalt--2--8";
const records = await Bun.file(new URL("../src/data/restoredRoadSurfaces.ndjson.txt", import.meta.url)).text();
const road = JSON.parse(records.split("\n").find(line => line.startsWith('{"id":"' + id + '"'))!) as RestoredRoadBatch;
const viewer = await Bun.file(new URL("../src/ThreeViewer.tsx", import.meta.url)).text();

function transferred() {
  const root = createRestoredRoadBatch(road, () => 0);
  const {object, transfers} = serializeObject3DForTransfer(root);
  return structuredClone(object, {transfer: transfers});
}
function gateCamera() {
  const camera = new PerspectiveCamera(16, 393 / 653, 0.25, 24000);
  camera.position.set(639.4495, 66.978, 368.188);
  camera.lookAt(417.898,17.734,300.453);
  return camera;
}
function visitRoad(camera: PerspectiveCamera) {
  camera.position.set(-939.28, 30, -3544.14);
  camera.lookAt(-939.28, 0, -3584.14);
}

test("actual exact asphalt is outside the gate camera, visible from the road, and responds to parent transforms", () => {
  const roadRoot = deserializeTransferredObject3D(transferred()) as Group;
  const camera = gateCamera(), scene = new Scene(), world = new Group();
  scene.add(world); world.add(roadRoot);
  expect(outsideRestoredAsphalt(roadRoot, id, camera)).toBeTrue();
  world.position.copy(new Vector3(417.898,17.734,300.453).sub(new Vector3(-939.28,0,-3584.14)));
  expect(outsideRestoredAsphalt(roadRoot, id, camera)).toBeFalse();
  world.position.set(0,0,0);
  visitRoad(camera);
  expect(outsideRestoredAsphalt(roadRoot, id, camera)).toBeFalse();
  const previouslyAtRoad = camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse);
  const nowAtGate = gateCamera();
  expect(outsideRestoredAsphalt(roadRoot, id, nowAtGate, previouslyAtRoad)).toBeFalse();
  nowAtGate.updateWorldMatrix(true, false);
  const earlierGate = nowAtGate.projectionMatrix.clone().multiply(nowAtGate.matrixWorldInverse);
  expect(outsideRestoredAsphalt(roadRoot, id, nowAtGate, earlierGate)).toBeTrue();
});

test("uncertified geometry, hooks, shadows, cameras and non-asphalt packets keep their normal frame", () => {
  const mutations: Array<(root: Group, mesh: Mesh, camera: PerspectiveCamera) => void> = [
    r => { r.userData.exactSourceRoad = false; }, r => { r.add(new Group()); },
    (_,m) => { m.castShadow = true; }, (_,m) => { m.receiveShadow = true; },
    (_,m) => { m.frustumCulled = false; }, (_,m) => { m.geometry.boundingSphere = null; },
    (_,m) => { m.material = [new MeshBasicMaterial()]; },
    (_,m) => { (m.material as Material).onBeforeCompile = () => {}; },
    (_,m) => { m.onAfterRender = () => {}; },
    (_,__,c) => { new Group().add(c); }, (_,__,c) => { c.projectionMatrix.elements[0] = NaN; },
  ];
  for (const mutate of mutations) {
    const root = deserializeTransferredObject3D(transferred()) as Group, camera = gateCamera();
    mutate(root, root.children[0] as Mesh, camera);
    expect(outsideRestoredAsphalt(root, id, camera)).toBeFalse();
  }
  const root = deserializeTransferredObject3D(transferred()) as Group;
  expect(outsideRestoredAsphalt(root, id.replace("asphalt", "paving"), gateCamera())).toBeFalse();
});

test("real attachment retains the whole culled mesh and never clears an earlier request; camera entry restores GPU pacing", () => {
  for (const enterDuringParking of [false,true]) {
    const world = new Group(), host = progressiveCoverageHost(viewer,world,true,true);
    const camera=gateCamera();
    let completed=0;
    const pacer=createProgressiveUploadPacer({get nextFrame(){return completed+1;},frameComplete:n=>n<=completed},()=>0);
    Object.assign(host.runtime,{firstCityFrameRendered:true, presentationReady:true, progressiveUploadPacer:pacer,
      outsideCurrentRoadView:(root:Group,id:string)=>outsideRestoredAsphalt(root,id,camera),
      renderInvalidated:enterDuringParking, shadowInvalidated:false});
    const message={type:"batch" as const,id,kind:"surfaces" as const,build_ms:0,transferBytes:2_000_000,object:transferred()};
    try {
      host.attach(message);
      expect(host.runtime.progressiveWorldBatches).toHaveLength(1);
      expect(host.runtime.progressiveWorldBatches[0].parent).toBe(world);
      expect(host.runtime.renderInvalidated).toBe(enterDuringParking);
      expect(host.runtime.shadowInvalidated).toBeFalse();
      expect(host.acknowledged).toEqual([]);
      host.finishBacking();
      expect(host.acknowledged).toEqual([]);
      if (enterDuringParking) visitRoad(camera);
      pacer.advance();
      if (enterDuringParking) {
        expect(host.runtime.renderInvalidated).toBeTrue();
        expect(host.acknowledged).toEqual([]);
        completed=1;
        pacer.advance();
      }
      expect(host.acknowledged).toEqual([id]);
      // Navigating after an offscreen ACK still has the exact retained mesh.
      visitRoad(camera);
      expect(outsideRestoredAsphalt(host.runtime.progressiveWorldBatches[0],id,camera)).toBeFalse();
    } finally { host.dispose(); }
  }
});
