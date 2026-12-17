import { expect, test } from "bun:test";
import {
  BoxGeometry, BufferAttribute, BufferGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
} from "three";
import { collectUbahnGroundSupportV326Steps } from "../src/UbahnGroundSupportV326";

type Query = { point: [number, number]; ring?: [number, number][] };
function collect(root: Group, hosts: Mesh[], points: Query[]) {
  const steps = collectUbahnGroundSupportV326Steps(root, hosts, points);
  let result = steps.next();
  while (!result.done) result = steps.next();
  return result.value!;
}

test("entrance interval search preserves every overlapping face in source order", () => {
  const root = new Group();
  const values: number[] = [];
  for (let x = -24; x <= 24; x++) for (let z = -11; z < 12; z++) {
    values.push(x, 2, z, x + 1, 2, z, x, 2, z + 1);
  }
  const pos = new BufferAttribute(new Float32Array(values), 3);
  const surface = new Mesh(new BufferGeometry().setAttribute("position", pos));
  surface.position.set(1, 0, -1);
  root.add(surface);
  const points: Query[] = Array.from({ length: 191 }, (_, i) => ({
    point: [i * 13 % 44 - 22, i * 7 % 17 - 8],
  }));
  // A wide, early interval extends past a long sequence of narrow ones.
  points.splice(3, 0, { point: [0, 10], ring: [[-25, 10], [25, 10], [0, 11]] });
  for (const n of [1, 8, 9, 192]) {
    const queries = points.slice(0, n);
    const expected: number[] = [];
    for (let k = 0; k < pos.count; k += 3) {
      const x = pos.getX(k) + 1, z = pos.getZ(k) - 1;
      if (queries.some(p => {
        const ring = p.ring ?? [p.point];
        const xs = ring.map(q => q[0]), zs = ring.map(q => q[1]);
        return x <= Math.max(...xs) + 1 && x + 1 >= Math.min(...xs) - 1 &&
          z <= Math.max(...zs) + 1 && z + 1 >= Math.min(...zs) - 1;
      })) expected.push(k);
    }
    const proof = collect(root, [surface], queries);
    expect(proof.carriers.map(c => c.indices[0])).toEqual(expected);
    expect(proof.complete()).toBe(true);
    for (const c of proof.carriers) expect(c.read()).toEqual(c.points);
    const i = expected[0], y = pos.getY(i);
    pos.setY(i, y + 1);
    expect(proof.complete()).toBe(false);
    pos.setY(i, y);
    expect(proof.complete()).toBe(true);
  }
});

test("instance scratch matrices never replace live carrier transforms or outlive a yield", () => {
  const root = new Group();
  const mesh = new InstancedMesh(new BoxGeometry(2, 1, 2), new MeshBasicMaterial(), 384);
  for (let i = 0; i < mesh.count; i++) mesh.setMatrixAt(i, new Matrix4().makeTranslation(i * 5, 0, 0));
  root.add(mesh);
  const points: Query[] = Array.from({ length: 10 }, (_, i) => ({ point: [5 * 40 * i + 2, 0] }));
  const proof = collect(root, [mesh], points);
  expect([...new Set(proof.carriers.map(c => c.instance))]).toEqual(points.map((_, i) => 40 * i));
  for (const c of proof.carriers) {
    expect(c.matrix.elements[12]).toBe(c.instance! * 5);
    expect(c.read()).toEqual(c.points);
  }
  expect(proof.complete()).toBe(true);
  mesh.setMatrixAt(40, new Matrix4().makeTranslation(201, 0, 0));
  expect(proof.complete()).toBe(false);
  mesh.setMatrixAt(40, new Matrix4().makeTranslation(200, 0, 0));
  expect(proof.complete()).toBe(true);
  const steps = collectUbahnGroundSupportV326Steps(root, [mesh], points);
  expect(steps.next().done).toBe(false);
  mesh.instanceMatrix.needsUpdate = true;
  let result = steps.next();
  while (!result.done) result = steps.next();
  expect(result.value).toBeNull();
});
