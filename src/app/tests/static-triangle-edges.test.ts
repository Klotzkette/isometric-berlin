import { expect, test } from "bun:test";
import { BoxGeometry, BufferAttribute, BufferGeometry, CylinderGeometry, EdgesGeometry, Float32BufferAttribute } from "three";
import { staticTriangleEdges } from "../src/staticTriangleEdges";

function compare(input: BufferGeometry, threshold: number) {
  const expected = new EdgesGeometry(input, threshold), actual = staticTriangleEdges(input, threshold);
  expect(Buffer.from(actual.getAttribute("position").array.buffer)).toEqual(Buffer.from(expected.getAttribute("position").array.buffer));
  expect(actual).toBeInstanceOf(EdgesGeometry);
  expect(actual.parameters.geometry).toBe(input);
  expect(actual.parameters.thresholdAngle).toBe(threshold);
}

test("keeps the ordered line bytes for indexed, open, degenerate and repeated faces", () => {
  for (const threshold of [0, 1, 24, 90, 179]) {
    for (const source of [new BoxGeometry(5, 25, 13), new CylinderGeometry(2, 7, 14, 17, 3, true)]) {
      source.rotateZ(.19).translate(6160.25, 2, -3012.45);
      compare(source, threshold);
      compare(source.toNonIndexed(), threshold);
    }
    const input = new BufferGeometry();
    input.setAttribute("position", new Float32BufferAttribute([0,0,0, 1,0,0, 0,1,0, 0,.00002,0, 0,0,1, 0,-1,0], 3));
    input.setIndex([0,1,2, 3,1,2, 1,3,4, 0,0,2, 1,0,5, 3,1,2]);
    compare(input, threshold);
    compare(input.toNonIndexed(), threshold);
    input.setIndex(new BufferAttribute(new Uint32Array(input.index!.array), 1));
    compare(input, threshold);
  }
});

test("reused weld tables retain the Three.js result across size changes and outlying coordinates", () => {
  for (const scale of [12, 1, 150_000, 2, 0.00001]) {
    const shape = new CylinderGeometry(scale, scale * 2, 8, 24, 4);
    compare(shape, 33);
    compare(shape.toNonIndexed(), 33);
  }
  const empty = new BufferGeometry();
  empty.setAttribute("position", new Float32BufferAttribute([],3));
  compare(empty, 33);
});
