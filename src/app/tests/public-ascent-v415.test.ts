import { expect, test } from "bun:test";
import { mobileLikeInputProfile } from "../src/viewerResidency";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { Frustum, PerspectiveCamera, Vector3 } from "three";
import { createSurroundingViewPlanV379 } from "../src/surroundingViewPlanV379";
import type { SurroundingCityManifest } from "../src/SurroundingCity";

const manifest: SurroundingCityManifest = JSON.parse(readFileSync(
  new URL("../public/mesh/surrounding-berlin-v159/manifest.json", import.meta.url), "utf8"));

function trajectory(aspect: number, aerial: boolean) {
  const plan = createSurroundingViewPlanV379(manifest.chunks,
    tile => tile.id.startsWith("horizon409-") ? 3 : tile.id.startsWith("orbit409-") ? 40 : 410,
    () => false, tile => !tile.detailCompanionOf, aerial);
  const target = new Vector3(5250, 3, -2250);
  const orders: string[][] = [];
  for (const [x, y, z] of [[5275, 28, -2243], [5457.9, 324.3, -2052.6], [6240, 1533, -1310],
    [3650, 1250, -390], [6240, 1533, -1310], [5275, 28, -2243]]) {
    const camera = new PerspectiveCamera(47, aspect, 0.25, 30000);
    camera.position.set(x, y, z);
    camera.lookAt(target);
    camera.updateMatrixWorld(true);
    const clip = camera.projectionMatrix.clone();
    clip.elements[0] /= 1.18;
    clip.elements[5] /= 1.18;
    const frustum = new Frustum().setFromProjectionMatrix(clip.multiply(camera.matrixWorldInverse));
    for (const details of [false, true]) {
      orders.push(plan(camera, frustum, camera.position, target, details).map(tile => tile.id));
    }
  }
  return orders;
}

const digest = (orders: string[][]) => createHash("sha256").update(JSON.stringify(orders)).digest("hex");


test("aerial scheduling is separate from the full model inventory on touch and desktop", () => {
  const viewer = readFileSync(new URL("../src/ThreeViewer.tsx", import.meta.url), "utf8");
  const city = readFileSync(new URL("../src/SurroundingCity.ts", import.meta.url), "utf8");
  expect(viewer).toContain("berlinDetailsV378: true");
  expect(viewer).toContain("aerialCoverageV415: !runtime.coarsePointer");
  expect(city).toContain("baseViewTile, options.aerialCoverageV415 === true");
  expect(mobileLikeInputProfile(false, false, 5)).toBeTrue();
  expect(mobileLikeInputProfile(false, true, 0)).toBeTrue();
  expect(mobileLikeInputProfile(true, false, 0)).toBeTrue();
  expect(mobileLikeInputProfile(false, false, 0)).toBeFalse();
});

test("touch replays 2dcd36b4 and desktop replays 32db2c3d through ascent, reversal and return", () => {
  // Recorded independently with the original planners at both commits. Hash all
  // twelve ordered ID lists, including the first pass at every camera height.
  const touch = trajectory(393 / 852, !mobileLikeInputProfile(true, true, 5));
  const desktop = trajectory(1.6, !mobileLikeInputProfile(false, false, 0));
  expect(digest(touch)).toBe("22b4a6d664a4b3462d92b1ad39a1effcf620c58166457a1ca399467a89b4bb49");
  expect(digest(desktop)).toBe("10232ae89a949c6fb4e30be98f90521dcc73902b46e1b9114bb5311843baec52");
  for (const [actual, alternative] of [[touch, trajectory(393 / 852, true)], [desktop, trajectory(1.6, false)]]) {
    expect(digest(actual)).not.toBe(digest(alternative));
    actual.forEach((ids, i) => {
      expect(ids.toSorted()).toEqual(alternative[i].toSorted());
      if (i % 2 === 0) expect(ids).toEqual(alternative[i]);
    });
  }
}, 120_000);
