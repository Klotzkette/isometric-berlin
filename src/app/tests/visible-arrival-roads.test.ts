import { expect, test } from "bun:test";
import { Box3, Frustum, Matrix4, PerspectiveCamera } from "three";
import { arrivalRoadIdsV376 } from "../src/arrivalRoadRangesV376";
import { createVisibleArrivalRoads } from "../src/visibleArrivalRoads";

test("the actual gate camera prioritizes every intersecting surveyed road packet, including complete kerb segments", async () => {
  const camera = new PerspectiveCamera(16, 530 / 889, .25, 90_000);
  camera.position.set(639.4495228616693, 66.97795663473414, 368.1880980627021);
  camera.lookAt(417.898, 17.734, 300.453);
  const select = createVisibleArrivalRoads();
  const selected = select(camera, 417.898, 300.453);
  expect(select(camera, 417.898, 300.453)).toBe(selected);
  const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const text = await Bun.file(new URL("../src/data/restoredRoadSurfaces.ndjson.txt", import.meta.url)).text();
  const actual: string[] = [];
  let records = 0, largestSpill = 0;
  for (const line of text.trim().split("\n").slice(1)) {
    const row = JSON.parse(line);
    const match = /^restored-(?:asphalt|paving|kerbs)-(-?\d+)-(-?\d+)$/.exec(row.id)!;
    const ix = Number(match[1]), iz = Number(match[2]);
    const bytes = Buffer.from(row.xz, "base64");
    const words = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4);
    const bounds = new Box3();
    bounds.min.y = -10; bounds.max.y = 80;
    for (let i = 0; i < words.length; i += 2) {
      bounds.min.x = Math.min(bounds.min.x, words[i]); bounds.max.x = Math.max(bounds.max.x, words[i]);
      bounds.min.z = Math.min(bounds.min.z, words[i + 1]); bounds.max.z = Math.max(bounds.max.z, words[i + 1]);
    }
    const spill = Math.max(ix * 512 - bounds.min.x, bounds.max.x - (ix + 1) * 512,
      iz * 512 - bounds.min.z, bounds.max.z - (iz + 1) * 512);
    largestSpill = Math.max(largestSpill, spill);
    expect(spill).toBeLessThanOrEqual(row.kind === "kerbs" ? 112 : .001);
    if (frustum.intersectsBox(bounds)) actual.push(row.id);
    records++;
  }
  expect(records).toBe(425);
  expect(largestSpill).toBeGreaterThan(108);
  expect(actual).toHaveLength(13);
  expect(actual.filter(id => !selected.includes(id))).toEqual([]);
  expect(selected.length).toBeLessThanOrEqual(24);
  camera.fov = 55; camera.aspect = 2; camera.updateProjectionMatrix();
  expect(select(camera, 417.898, 300.453).length).toBeLessThanOrEqual(24);
  camera.position.set(-8641, 103, 322); camera.lookAt(-8707, 34, 267);
  expect(select(camera, -8707, 267)).toEqual(arrivalRoadIdsV376(-8707, 267));
});
