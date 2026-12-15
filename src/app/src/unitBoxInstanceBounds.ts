import { Box3, Sphere, type InstancedMesh } from "three";

/** For a freshly built unit cube scaled and rotated about Y. Read the actual
 * Float32 matrix words used by the GPU. Each extremum uses the same signed
 * corner terms as Box3.applyMatrix4, in the same order, without transforming
 * eight corners or reading back a second matrix for the sphere. */
export function setUnitBoxInstanceBounds(mesh: InstancedMesh): void {
  const geometry = mesh.geometry;
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  if (!geometry.boundingSphere) geometry.computeBoundingSphere();
  const radius = geometry.boundingSphere!.radius;
  const box = new Box3(), sphere = new Sphere(), member = new Sphere();
  const m = mesh.instanceMatrix.array;
  for (let i = 0; i < mesh.count * 16; i += 16) {
    const xx = m[i], xz = m[i + 2], yy = m[i + 5], zx = m[i + 8], zz = m[i + 10];
    const x = m[i + 12], y = m[i + 13], z = m[i + 14];
    const dx = (Math.abs(xx) + Math.abs(zx)) * .5;
    const dy = Math.abs(yy) * .5;
    const dz = (Math.abs(xz) + Math.abs(zz)) * .5;
    box.min.x = Math.min(box.min.x, x - dx);
    box.min.y = Math.min(box.min.y, y - dy);
    box.min.z = Math.min(box.min.z, z - dz);
    box.max.x = Math.max(box.max.x, x + dx);
    box.max.y = Math.max(box.max.y, y + dy);
    box.max.z = Math.max(box.max.z, z + dz);
    // Keep Three's union order and scaled circumsphere, including reflections.
    // Match the transformed origin even for signed zero scales/translations.
    member.center.set(
      xx * 0 + m[i + 4] * 0 + zx * 0 + x,
      m[i + 1] * 0 + yy * 0 + m[i + 9] * 0 + y,
      xz * 0 + m[i + 6] * 0 + zz * 0 + z,
    );
    member.radius = radius * Math.sqrt(Math.max(xx * xx + xz * xz, yy * yy, zx * zx + zz * zz));
    sphere.union(member);
  }
  mesh.boundingBox = box;
  mesh.boundingSphere = sphere;
}
