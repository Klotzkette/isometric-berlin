import { describe, expect, test } from "bun:test";
import { Box3, InstancedMesh, Mesh } from "three";
import { createMitteDetailsV414 } from "../src/MitteDetailsV414";
import garden from "../src/data/mitteDetailsV414.json";

describe("Mitte v414 public detail", () => {
  for (const native of [false, true]) test(native ? "native" : "drawn", () => {
    const root = createMitteDetailsV414(native);
    const meshes: Mesh[] = [];
    let bytes = 0, triangles = 0;
    root.traverse(obj => {
      expect(obj.matrixAutoUpdate).toBeFalse();
      if (!(obj instanceof Mesh)) return;
      meshes.push(obj);
      const g = obj.geometry;
      let count = 1;
      if (obj instanceof InstancedMesh) {
        count = obj.count;
        expect(obj.instanceMatrix.array.every(Number.isFinite)).toBeTrue();
        bytes += obj.instanceMatrix.array.byteLength + obj.instanceColor!.array.byteLength;
      }
      for (const a of Object.values(g.attributes)) bytes += a.array.byteLength;
      bytes += g.index?.array.byteLength ?? 0;
      triangles += count * (g.index?.count ?? g.getAttribute("position").count) / 3;
      expect(obj.userData.dayMaterial.map).toBeNull();
      expect(obj.userData.nightMaterial.map).toBeNull();
    });
    expect(meshes).toHaveLength(4);
    expect(bytes).toBeLessThan(170_000);
    expect(triangles).toBeLessThan(26_500);
    const [square, pavilion, park, turf] = meshes;
    const squareBox = new Box3().setFromObject(square);
    expect(squareBox.min.z).toBeLessThan(513);
    expect(squareBox.max.z).toBeGreaterThan(736);
    expect(squareBox.max.y).toBeLessThan(40);
    const towerBox = new Box3().setFromObject(pavilion);
    expect(towerBox.min.y).toBeGreaterThan(5.5);
    expect(towerBox.max.y).toBeLessThan(24);
    expect(towerBox.max.y).toBeGreaterThan(23);
    expect(towerBox.min.z).toBeLessThan(-210);
    expect(towerBox.max.z).toBeGreaterThan(-68);
    expect(garden.lawns).toHaveLength(12);
    expect(garden.benches).toHaveLength(59);
    expect((park as InstancedMesh).count).toBe(garden.benches.length * 5 + garden.lawns.length * 3);
    const position = turf.geometry.getAttribute("position");
    expect(position.count).toBe(garden.lawns.length * 3);
    for (const [i, row] of garden.lawns.entries()) for (let j = 0; j < 3; j++) {
      expect(position.getX(i * 3 + j)).toBeCloseTo(row[1 + j * 2], 3);
      expect(position.getZ(i * 3 + j)).toBeCloseTo(row[2 + j * 2], 3);
    }
  });
});
