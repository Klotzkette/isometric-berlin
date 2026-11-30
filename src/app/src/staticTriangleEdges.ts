import {
  BufferAttribute, BufferGeometry, EdgesGeometry, Float32BufferAttribute, MathUtils, Triangle, Vector3,
} from "three";

// The traversal is synchronous. Every ID and referenced face normal is written
// before its first read, so later pieces can reuse these bounded work buffers.
let cornerIds = new Uint32Array(0);
let faceNormals = new Float64Array(0);
const triangle = new Triangle(), normal = new Vector3();

/** Match Three's four-decimal welding, face-angle test and directed edge order.
 * Number each distinct corner once. Subsequent edge lookups then need only one
 * numeric key instead of concatenating and looking up six coordinate strings. */
export function staticTriangleEdges(geometry: BufferGeometry, angle: number): EdgesGeometry {
  const position = geometry.getAttribute("position");
  const index = geometry.index;
  const count = index?.count ?? position?.count ?? 0;
  if (!(position instanceof BufferAttribute) || !(position.array instanceof Float32Array) ||
      position.itemSize !== 3 || position.normalized || count % 3 !== 0 ||
      position.count > 65_536 || count > 196_608 ||
      (index && (index.normalized || index.itemSize !== 1 ||
        !(index.array instanceof Uint16Array || index.array instanceof Uint32Array)))) {
    return new EdgesGeometry(geometry, angle);
  }

  const values = position.array;
  if (cornerIds.length < position.count) cornerIds = new Uint32Array(2 ** Math.ceil(Math.log2(position.count)));
  const ids = cornerIds;
  const unique = new Map<string, number>();
  for (let vertex = 0; vertex < position.count; vertex++) {
    const i = vertex * 3;
    const key = `${Math.round(values[i] * 10_000)},${Math.round(values[i + 1] * 10_000)},${Math.round(values[i + 2] * 10_000)}`;
    let id = unique.get(key);
    if (id === undefined) {
      id = unique.size;
      unique.set(key, id);
    }
    ids[vertex] = id;
  }

  const indices = index?.array;
  const vertexAt = (i: number) => indices ? indices[i] : i;
  const next = (i: number) => i % 3 === 2 ? i - 2 : i + 1;
  if (faceNormals.length < count) faceNormals = new Float64Array(Math.min(196_608, 2 ** Math.ceil(Math.log2(count))));
  const normals = faceNormals;
  const lines: number[] = [];
  function append(left: number, right: number) {
    const a = vertexAt(left) * 3, b = vertexAt(right) * 3;
    lines.push(values[a], values[a + 1], values[a + 2], values[b], values[b + 1], values[b + 2]);
  }

  // Insertion order also specifies the final order of open boundary lines.
  // Keep paired keys as tombstones for non-manifold and repeated triangles.
  const edges = new Map<number, number>();
  const threshold = Math.cos(MathUtils.DEG2RAD * angle);
  const radix = unique.size;
  for (let face = 0; face < count; face += 3) {
    const a = vertexAt(face), b = vertexAt(face + 1), c = vertexAt(face + 2);
    if (indices && Math.max(a, b, c) >= position.count) return new EdgesGeometry(geometry, angle);
    if (ids[a] === ids[b] || ids[b] === ids[c] || ids[c] === ids[a]) continue;
    triangle.a.fromArray(values, a * 3);
    triangle.b.fromArray(values, b * 3);
    triangle.c.fromArray(values, c * 3);
    triangle.getNormal(normal);
    normal.toArray(normals, face);
    for (let edge = face; edge < face + 3; edge++) {
      const end = next(edge);
      const left = ids[vertexAt(edge)], right = ids[vertexAt(end)];
      const reverse = right * radix + left;
      const previous = edges.get(reverse);
      if (previous !== undefined && previous >= 0) {
        const p = previous - previous % 3;
        if (normal.x * normals[p] + normal.y * normals[p + 1] + normal.z * normals[p + 2] <= threshold) {
          append(edge, end);
        }
        edges.set(reverse, -1);
      } else {
        const key = left * radix + right;
        if (!edges.has(key)) edges.set(key, edge);
      }
    }
  }
  for (const edge of edges.values()) if (edge >= 0) append(edge, next(edge));
  const result = new EdgesGeometry(null, angle);
  // Keep the ordinary EdgesGeometry copy/toJSON contract for consumers.
  Object.assign(result.parameters, { geometry });
  result.setAttribute("position", new Float32BufferAttribute(lines, 3));
  return result;
}
