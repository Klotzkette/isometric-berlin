import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
import { Frustum, Matrix4, Mesh, PerspectiveCamera, Raycaster, Vector3 } from "three";
import { createDistrictContext } from "../src/districtContext";
import owners from "../src/data/districtContext/owners.json";
import { createSurroundingViewPlanV379 } from "../src/surroundingViewPlanV379";
import { createSurroundingCameraProbe } from "../src/surroundingCityScope";
import type { SurroundingCityManifest } from "../src/SurroundingCity";

const manifest: SurroundingCityManifest = JSON.parse(readFileSync(new URL(
  "../public/mesh/surrounding-berlin-v159/manifest.json", import.meta.url), "utf8"));

test("a low western lens requests the real packets behind Rathaus Charlottenburg on a stationary mobile opening", () => {
  const camera = new PerspectiveCamera(40, 393 / 659, .25, 16000);
  const target = new Vector3(-3745, 12, 395);
  camera.position.set(-3250, 150, 720); camera.lookAt(target); camera.updateMatrixWorld();
  const probe = createSurroundingCameraProbe(true);
  expect(probe(0, false, camera, target, false)).toBeFalse();
  expect(probe(150, false, camera, target, false)).toBeTrue();
  const matrix = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const frustum = new Frustum().setFromProjectionMatrix(matrix);
  const select = createSurroundingViewPlanV379(manifest.chunks, () => 410, () => false, t => !t.detailCompanionOf);
  const first = select(camera, frustum, camera.position, target).slice(0, 4).map(t => t.id);
  for (const id of ["-9_0", "-9_-1"]) expect(first).toContain(id);
});

test("one overview yields each exact resident, restores it after eviction, and cancels superseded image deliveries", () => {
  const realWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const realImage = Object.getOwnPropertyDescriptor(globalThis, "Image");
  const events = new EventTarget();
  class ImageFixture {
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    src = "";
    naturalWidth = 1536;
    naturalHeight = 1184;
    removeAttribute() { this.src = ""; }
    constructor() { requests.push(this); }
  }
  const requests: ImageFixture[] = [];
  Object.defineProperty(globalThis, "window", { configurable: true, value: events });
  Object.defineProperty(globalThis, "Image", { configurable: true, value: ImageFixture });
  try {
    const controller = createDistrictContext(() => {});
    const mesh = controller.root.children[0] as Mesh;
    const index = mesh.geometry.index!;
    const slot = owners.findIndex(o => o[0] === "-9_0");
    const original = Array.from(index.array.slice(slot * 6, slot * 6 + 6));
    expect(new Set(original).size).toBe(4);
    controller.setMode("day");
    controller.setMode("night");
    expect(requests.length).toBe(1);
    const stale = requests[0].onload!;
    controller.setMode("minecraft");
    expect(requests.length).toBe(2);
    stale();
    expect(mesh.visible).toBeFalse();
    requests[1].onerror!();
    events.dispatchEvent(new Event("online"));
    expect(controller.textureBytes).toBe(0);
    requests[2].onload!();
    expect(controller.textureBytes).toBe(7_274_496);
    expect(mesh.visible).toBeTrue();
    const eye = new Vector3(-4512, 20, 204);
    expect(new Raycaster(eye, new Vector3(0,-1,0)).intersectObject(mesh)).toHaveLength(0);
    controller.setResident("-9_0", true);
    expect(new Set(index.array.slice(slot * 6, slot * 6 + 6)).size).toBe(1);
    controller.setResident("-9_0", false);
    expect(Array.from(index.array.slice(slot * 6, slot * 6 + 6))).toEqual(original);
    controller.setMode("day");
    const afterDispose = requests.at(-1)!.onload!;
    controller.dispose();
    afterDispose();
    expect(controller.textureBytes).toBe(0);
    events.dispatchEvent(new Event("online"));
    expect(requests.length).toBe(4);
    expect(mesh.visible).toBeFalse();
  } finally {
    if (realWindow) Object.defineProperty(globalThis, "window", realWindow); else Reflect.deleteProperty(globalThis, "window");
    if (realImage) Object.defineProperty(globalThis, "Image", realImage); else Reflect.deleteProperty(globalThis, "Image");
  }
});
