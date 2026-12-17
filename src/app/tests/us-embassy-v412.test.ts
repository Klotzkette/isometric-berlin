import { expect, test } from "bun:test";
import { Color, InstancedMesh, Matrix4, Raycaster, Vector3 } from "three";
import { createUsEmbassyV412 } from "../src/UsEmbassyV412";
import { MINECRAFT_PALETTE } from "../src/visual-modes/minecraft/palette";

const meshData = new URL("../public/mesh/regierungsviertel/", import.meta.url);

function sample(mesh: InstancedMesh, origin: Vector3, direction: Vector3) {
  const [hit] = new Raycaster(origin, direction).intersectObject(mesh);
  if (hit?.instanceId === undefined) throw new Error("Missing embassy facade");
  const color = new Color();
  mesh.getColorAt(hit.instanceId, color);
  return { point: hit.point, color: color.getHex() };
}

test("drawn south and west casements have recessed lights, raised piers and projecting shades on retained LoD2 edges", async () => {
  const { buildings } = await Bun.file(new URL("lod2-prisms.json", meshData)).json();
  const mesh = createUsEmbassyV412();
  function street(id: string, startX: number, startZ: number, endX: number, endZ: number,
                  bays: number, y: number) {
    const { ring } = buildings.find((p: { id: string }) => p.id === id);
    expect(ring).toContainEqual([startX, startZ]);
    expect(ring).toContainEqual([endX, endZ]);
    const axis = new Vector3(endX - startX, 0, endZ - startZ).multiplyScalar(.1);
    const outward = new Vector3(-axis.z, 0, axis.x).normalize();
    const read = (u: number, dy = 0) => {
      const wall = new Vector3(startX / 10, y + dy, startZ / 10).addScaledVector(axis, u / bays);
      const hit = sample(mesh, wall.clone().addScaledVector(outward, 55), outward.clone().negate());
      return { relief: hit.point.sub(wall).dot(outward), color: hit.color };
    };
    for (let i = 0; i < bays; i++) {
      const glass = read(i + .5);
      expect(glass.relief).toBeCloseTo(glass.color === 0x718990 ? .1225 : .09, 3);
      expect([0x465f6a, 0x718990]).toContain(glass.color);
      expect(read(i + .04).relief).toBeGreaterThan(glass.relief + .25);
      expect(read(i + .5, 1.34).relief).toBeGreaterThan(1);
    }
  }
  street("Hq6phC2X", 4344, 4557, 4509, 4542, 4, 22.55);
  street("PNUhJerP", 4509, 4542, 4824, 4515, 8, 20.85);
  street("4aJGkr11", 4317, 4200, 4288, 4473, 6, 20);
  const front = sample(mesh, new Vector3(430, 10, 530), new Vector3(0, 0, -1));
  expect(front.point.z).toBeCloseTo(462.6, 0);
  expect(front.color).toBe(0x465f6a);
});

test("native frontage follows the individual occupied block steps looking from the memorial", async () => {
  const { grid, building_rows } = await Bun.file(new URL("minecraft-voxels.json", meshData)).json();
  const mesh = createUsEmbassyV412(true);
  for (const [x, z, y] of [[429, 464, 9], [438, 456, 24.7], [454, 452, 20.125], [470, 452, 20.125], [482, 452, 20.125]]) {
    const occupied = (south: number) => building_rows[south / 4 - grid.min_z_idx].some(
      ([offset, count, base, top]: number[]) => {
        const start = (offset + grid.min_x_idx) * 4;
        return start <= x && x < start + count * 4 && base < y * 10 && y * 10 < top;
      });
    expect(occupied(z - 4)).toBe(true);
    expect(occupied(z)).toBe(false);
    const hit = sample(mesh, new Vector3(x, y, 530), new Vector3(0, 0, -1));
    expect(hit.point.z).toBeGreaterThan(z);
    expect(hit.point.z).toBeLessThan(z + .4);
  }
});

test("one bounded texture-free static batch per family, including day and night materials", () => {
  for (const native of [false, true]) {
    const mesh = createUsEmbassyV412(native);
    expect(mesh.children.length).toBe(0);
    expect(mesh.matrixAutoUpdate).toBe(false);
    expect(mesh.userData.fullStaticDetailOnTouch).toBe(true);
    expect(mesh.userData.keepInMinecraft).toBe(native);
    expect(mesh.userData.nightMaterial.isMeshStandardMaterial).toBe(true);
    expect(mesh.material).toBe(mesh.userData.dayMaterial);
    expect(mesh.geometry.getAttribute("uv")).toBeUndefined();
    const bytes = mesh.instanceMatrix.array.byteLength + mesh.instanceColor!.array.byteLength +
      Object.values(mesh.geometry.attributes).reduce((sum, a) => sum + a.array.byteLength, 0) +
      mesh.geometry.index!.array.byteLength;
    expect(bytes).toBeLessThan(128 * 1024);
    expect(mesh.boundingBox!.min.y).toBeCloseTo(4.5);
    expect(mesh.boundingBox!.max.y).toBeCloseTo(native ? 36.9 : 35.3);
    const color = new Color(), m = new Matrix4(), keys = new Set<string>();
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, m);
      mesh.getColorAt(i, color);
      expect(m.determinant()).toBeGreaterThan(0);
      keys.add(m.elements.join(","));
      if (native) {
        expect(MINECRAFT_PALETTE).toContain(color.getHex());
        for (const j of [1, 2, 4, 6, 8, 9]) expect(m.elements[j]).toBe(0);
      }
    }
    expect(keys.size).toBe(mesh.count);
  }
});
