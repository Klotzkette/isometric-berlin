import {createHash} from "node:crypto";
import {expect, test} from "bun:test";
import {Box3, Frustum, Group, Matrix4, PerspectiveCamera, Vector3} from "three";
import {createMobileRoadDemand} from "../src/mobileRoadDemand";
import {NORTHERN_CORE_BATCH_IDS_V319} from "../src/northernCoreReadinessV319";
import type {SurfaceTerrain} from "../src/surfaceTerrain";

const terrain: SurfaceTerrain = {cell_m: 4, grid: {cols: 2, rows: 2, min_x_idx: 0, min_z_idx: 0},
  ground_height: {cols: 1, rows: 1, stride_cells: 4, y_dm: [45]}};

test("every surveyed vertex fits its scheduling envelope and wide cameras can demand more than 24 packets", async () => {
  const source = await Bun.file(new URL("../src/data/restoredRoadSurfaces.ndjson.txt", import.meta.url)).text();
  expect(createHash("sha256").update(source).digest("hex")).toBe("75427309f0b7b80485be7ec2df5dcdc097911c44096634e7c776054de559fd8a");
  const boxes = new Map<string, Box3>();
  for (const line of source.trimEnd().split("\n").slice(1)) {
    const road = JSON.parse(line);
    const match = /^restored-(asphalt|paving|kerbs)-(-?\d+)-(-?\d+)$/.exec(road.id)!;
    const ix = Number(match[2]), iz = Number(match[3]);
    expect(ix >= -8 && ix <= 4 && iz >= -8 && iz <= 5 && match[1] === road.kind).toBe(true);
    const words = Buffer.from(road.xz, "base64");
    const box = new Box3();
    for (let i = 0; i < words.length; i += 8) {
      const x = words.readFloatLE(i), z = words.readFloatLE(i+4);
      box.min.x = Math.min(box.min.x, x); box.max.x = Math.max(box.max.x, x);
      box.min.z = Math.min(box.min.z, z); box.max.z = Math.max(box.max.z, z);
    }
    box.min.y = -10; box.max.y = 80;
    const spill = Math.max(ix*512-box.min.x, box.max.x-(ix+1)*512, iz*512-box.min.z, box.max.z-(iz+1)*512);
    expect(spill).toBeLessThanOrEqual(road.kind === "kerbs" ? 112 : 0.001);
    boxes.set(road.id, box);
  }
  expect(boxes.size).toBe(425);
  const select = createMobileRoadDemand(terrain);
  const poses = [
    {x: 417.898, z: 300.453, eye: new Vector3(639.4495,66.978,368.188), fov: 16, aspect: 530/889},
    {x: 300, z: 0, eye: new Vector3(2300,1400,1200), fov: 65, aspect: 1.8},
    {x: 1000, z: -3250, eye: new Vector3(1100,125,-3100), fov: 40, aspect: 1},
    {x: -8707, z: 267, eye: new Vector3(-8641,103,322), fov: 16, aspect: 530/889},
  ];
  const counts: number[] = [];
  for (const {x,z,eye,fov,aspect} of poses) {
    const camera = new PerspectiveCamera(fov,aspect,.25,90_000);
    camera.position.copy(eye); camera.lookAt(x,17.734,z);
    const wanted = select(camera,x,z)!;
    const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    const visible = [...boxes].filter(([,box]) => frustum.intersectsBox(box));
    for (const [id] of visible) expect(wanted.has(id)).toBe(true);
    counts.push(visible.length);
    if (x === 1000) for (const id of NORTHERN_CORE_BATCH_IDS_V319.filter(id=>id.startsWith("restored-"))) expect(wanted.has(id)).toBe(true);
    expect(select(camera,x,z)).toBe(wanted);
  }
  expect(counts[0]).toBe(13);
  expect(counts[1]).toBeGreaterThan(24);
  expect(counts[3]).toBe(0);
});

test("missing heights and unsupported cameras keep the original stream", () => {
  const camera = new PerspectiveCamera();
  expect(createMobileRoadDemand()(camera,0,0)).toBeUndefined();
  expect(createMobileRoadDemand({...terrain,ground_height:{...terrain.ground_height,y_dm:[NaN]}})(camera,0,0)).toBeUndefined();
  new Group().add(camera);
  expect(createMobileRoadDemand(terrain)(camera,0,0)).toBeUndefined();
});
