import { expect, test } from "bun:test";
import { Color, type InstancedMesh, Matrix4, Vector3 } from "three";
import { justicePalaceV183Boxes } from "../src/justicePalaceV183Batches";
import drawn from "../src/data/justicePalaceV183.json";
import native from "../src/data/justicePalaceV183Native.json";

function checkBounds(mesh: InstancedMesh) {
  const box = mesh.boundingBox!.clone(), sphere = mesh.boundingSphere!.clone();
  mesh.computeBoundingBox();
  mesh.computeBoundingSphere();
  expect(box).toEqual(mesh.boundingBox);
  expect(sphere).toEqual(mesh.boundingSphere);
}

for (const block of [false, true]) {
  test(`facade matrices and colours match Three.js byte for byte (${block ? "block" : "drawn"})`, () => {
    const extra = [
      [-0, 1, -3, -1.25, 0, 2.5, -0, 0xf1eddd],
      [3, 0, 1, -0, -2, -3.25, 0.1, 0xf1eddd],
      [13, -2, 0, 0, 2.9, -1, Math.PI / 3, 0x001122],
    ];
    const rows = block ? [...native.nativeRows, ...extra.map(r => [...r.slice(0, 6), r[7]])] : [...drawn.boxes, ...extra];
    const mesh = justicePalaceV183Boxes(rows, block);
    const matrices = new Float32Array(rows.length * 16), colors = new Float32Array(rows.length * 3);
    const matrix = new Matrix4(), scale = new Vector3(), color = new Color();
    for (const [i, row] of rows.entries()) {
      if (block) matrix.makeScale(row[3], row[4], row[5]);
      else matrix.makeRotationY(row[6]).scale(scale.set(row[3], row[4], row[5]));
      matrix.setPosition(row[0], row[1], row[2]).toArray(matrices, i * 16);
      color.setHex(row[block ? 6 : 7]).toArray(colors, i * 3);
    }
    expect(Buffer.compare(Buffer.from(mesh.instanceMatrix.array.buffer), Buffer.from(matrices.buffer))).toBe(0);
    expect(Buffer.compare(Buffer.from(mesh.instanceColor!.array.buffer), Buffer.from(colors.buffer))).toBe(0);
    checkBounds(mesh);
    const empty = justicePalaceV183Boxes([], block);
    expect(empty.count).toBe(0);
    checkBounds(empty);
    for (const row of rows.slice(-extra.length)) checkBounds(justicePalaceV183Boxes([row], block));
  });
}
