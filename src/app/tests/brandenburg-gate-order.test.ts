import { expect, test } from "bun:test";
import { Group, InstancedMesh, Mesh, MeshStandardMaterial, Raycaster, Vector3 } from "three";
import { addBrandenburgGateOrder, gateOrderEchinus, gateOrderShaft } from "../src/BrandenburgGateOrder";
import { atticProcession } from "../src/BrandenburgGateAttic";
import { BRANDENBURG_GATE_PHOTO_DETAIL_PROFILE as gate } from "../src/ArchitecturalLandmarks";

const halfCentre = (gate.centralPassageWidthM + gate.columnBaseDiameterM) / 2;
const spacing = gate.sidePassageWidthM + gate.columnBaseDiameterM;
const axes = [-halfCentre - 2*spacing, -halfCentre - spacing, -halfCentre,
  halfCentre, halfCentre + spacing, halfCentre + 2*spacing];
const root = new Group(), details = new Group();
root.add(details);
addBrandenburgGateOrder(root, details, axes, 11, gate.mainBodyWidthM, new MeshStandardMaterial());
root.updateMatrixWorld(true);
const walls = root.getObjectByName("Brandenburg Gate sandstone passage walls and Doric cornice") as Mesh;
const tondos = root.getObjectByName("Brandenburg Gate passage round relief medallions") as InstancedMesh;

function hits(x: number, y: number, z: number, dx: number, dz: number, mesh: Mesh) {
  return new Raycaster(new Vector3(x, y, z), new Vector3(dx, 0, dz), 0, 25).intersectObject(mesh, false);
}

test("all ten passage faces recess the rectangular field and carry a separate round carving above it", () => {
  expect(tondos.count).toBe(10);
  for (let i = 0; i < axes.length - 1; i++) {
    const centre = (axes[i] + axes[i + 1]) / 2;
    for (const side of [-1, 1]) {
      const wall = hits(3.35, 7.72, centre, 0, side, walls)[0];
      const carvingBed = hits(0, 7.72, centre, 0, side, walls)[0];
      expect(carvingBed.distance - wall.distance).toBeCloseTo(0.13, 4);
      const tondo = hits(0, 10.96, centre, 0, side, tondos)[0];
      expect(tondo.distance).toBeLessThan(wall.distance);
      // The central fields and tondi are independently smaller than their neighbours.
      const panelEdge = hits(2.68, 7.72, centre, 0, side, walls)[0];
      expect(panelEdge.distance).toBeCloseTo(i === 2 ? wall.distance : carvingBed.distance, 4);
      const rim = hits(1.09, 10.96, centre, 0, side, tondos).find(hit => hit.distance < wall.distance);
      expect(Boolean(rim)).toBe(i !== 2);
    }
    for (const y of [0.8, 1.7, 7.5, 12.5]) {
      const ray = new Raycaster(new Vector3(-7, y, centre), new Vector3(1, 0, 0), 0, 14);
      expect(ray.intersectObject(root, true)).toHaveLength(0);
    }
  }
});

test("the principal cornice projects from both facades and the mutules have real undersides", () => {
  for (const side of [-1, 1]) {
    const cornice = hits(side * 9, 17.4, 4, -side, 0, walls)[0];
    expect(Math.abs(cornice.point.x)).toBeCloseTo(5.715, 4);
    const under = new Raycaster(new Vector3(side * 5.2, 15, 0), new Vector3(side * 0.21, 1, 0).normalize());
    const hit = under.intersectObject(walls)[0];
    expect(hit.face!.normal.y).toBeLessThan(-0.65);
    expect(hit.point.y).toBeLessThan(17.2);
  }
});

test("the fluted drums and convex capital keep their scale and readable highlight in unlit day paint", () => {
  const shaft = gateOrderShaft(0.865, 0.72, 13.5);
  const shaftTones = shaft.getAttribute("color");
  expect(shaftTones.getY(3) - shaftTones.getY(1)).toBeGreaterThan(0.12);
  expect(shaftTones.getX(160)).toBeGreaterThan(shaftTones.getZ(160));
  const echinus = gateOrderEchinus();
  echinus.computeBoundingBox();
  expect(echinus.boundingBox!.max.x).toBeCloseTo(1.14, 4);
  expect(echinus.boundingBox!.min.y).toBeCloseTo(-0.34, 4);
  expect(echinus.boundingBox!.max.y).toBeCloseTo(0.34, 4);
  expect(echinus.getAttribute("color").getY(5) - echinus.getAttribute("color").getY(0)).toBeGreaterThan(0.24);
});

test("the wheel on the east attic projects in front of its stone field at both rim and hub", () => {
  const panel = atticProcession(11, new MeshStandardMaterial());
  for (const z of [0.11, 0.11 - 0.195]) {
    const [hit] = hits(7, 19.52 - 0.46, z, -1, 0, panel);
    expect(hit).toBeDefined();
    expect(hit.point.x).toBeGreaterThan(5.50);
  }
  expect(panel.geometry.getAttribute("color").normalized).toBeTrue();
});
