import { expect, test } from "bun:test";
import { BufferGeometry, InterleavedBuffer, InterleavedBufferAttribute, Mesh } from "three";
import { hasParkedStaticStorageBackingV323, parkStaticAttribute, parkStaticGeometrySteps } from "../src/losslessStaticStorage";

function district(vertices: number) {
  const values = new Uint16Array(vertices * 6);
  for (let i = 0; i < vertices; i++) {
    // All possible low/high bytes including column wrap in both directions.
    values[6 * i] = i * 347;
    values[6 * i + 1] = 65535 - i;
    values[6 * i + 2] = i * 517;
    values[6 * i + 3] = 65278;
    values[6 * i + 4] = Math.floor(i / 11);
    values[6 * i + 5] = i % 23 ? 32767 : 65535;
  }
  const geometry = new BufferGeometry();
  const data = new InterleavedBuffer(values, 6);
  const position = new InterleavedBufferAttribute(data, 3, 0);
  const color = new InterleavedBufferAttribute(data, 3, 3, true);
  geometry.setAttribute("position", position);
  geometry.setAttribute("color", color);
  geometry.userData.losslessStaticBacking = true;
  return { mesh: new Mesh(geometry), data, values, position, color };
}

// A 256 KiB block ends after four bytes of a vertex, the next after eight.
// Exercise a short plain tail, a full transformed tail and an exact boundary.
for (const count of [65537, 72000, 104000, 131072]) {
  test(`district position and colour survive repeated uploads at ${count} vertices`, () => {
    const { mesh, data, values, color, position } = district(count);
    const expected = values.slice();
    const steps = parkStaticGeometrySteps(mesh, true);
    let next = steps.next(), blocks = 0;
    while (!next.done) {
      expect(data.array).toBe(values);
      blocks++;
      next = steps.next();
    }
    expect(blocks).toBe(Math.ceil(expected.byteLength / (256 * 1024)));
    expect(next.value).toBeGreaterThan(expected.byteLength * 0.8);
    expect(hasParkedStaticStorageBackingV323(data)).toBe(true);
    expect(values.byteLength).toBe(0);
    for (let i = 0; i < 3; i++) {
      const restored = data.array;
      expect(position.array).toBe(restored);
      expect(color.array).toBe(restored);
      expect(Buffer.compare(new Uint8Array(restored.buffer), new Uint8Array(expected.buffer))).toBe(0);
      data.onUploadCallback();
      expect(restored.byteLength).toBe(0);
    }
    position.setX(12, 12345);
    data.needsUpdate = true;
    data.onUploadCallback();
    expect(position.getX(12)).toBe(12345);
    expect(hasParkedStaticStorageBackingV323(data)).toBe(false);
  });
}

test("aborted and superseded district writes leave every live source intact", () => {
  const { values, data } = district(68000);
  const steps = parkStaticAttribute(data, true);
  expect(steps.next().done).toBe(false);
  expect(steps.return(0).done).toBe(true);
  expect(data.array).toBe(values);
  const retry = parkStaticAttribute(data, true);
  expect(retry.next().done).toBe(false);
  values[100] = 8080;
  data.needsUpdate = true;
  let next = retry.next();
  while (!next.done) next = retry.next();
  expect(next.value).toBe(0);
  expect(data.array).toBe(values);
  expect(values[100]).toBe(8080);
});
