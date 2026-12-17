import { InstancedMesh, Mesh, type Object3D } from "three";

/** S Schöneberg: relation 3673123 (Ring) is layer 2, 6863392 (S1) layer 1.
 * Keep the two existing display heights, exchanging their original reversed
 * assignment. Preserve all v190/v205 asset receipts and fixed roof elevations.
 * The upper Ring batch retains its local frame for both sides of the v232 sign. */
export const RING_RISE_V406 = 10.46 - 3.96;

export function correctSchoenebergV406(host: Object3D, accents: InstancedMesh): void {
  if (host.userData.schoenebergLevelsV406) return;
  host.userData.schoenebergLevelsV406 = true;
  host.position.y += RING_RISE_V406;
  const m = accents.instanceMatrix.array;
  for (let i=0; i<accents.count; i++) {
    const y = i*16+13;
    // The shallow 20 cm v190 fasciae are shared between the two storeys.
    // Other lower-deck elements end at 7.18 m, upper-deck elements start
    // at 10.28 m. All existing v378 tactile strips here belong to the Ring.
    if (Math.abs(m[i*16+5]-.2)<1e-5) m[y] -= RING_RISE_V406;
    else if (m[y] > 9) m[y] -= 2*RING_RISE_V406;
  }
  accents.instanceMatrix.needsUpdate = true;
  accents.computeBoundingBox();
  accents.computeBoundingSphere();
  // Drawn-only, station-local merged platform caps. The native horizontal
  // runs were handled with the other instances above.
  for (const mesh of host.children) {
    if (!(mesh instanceof Mesh) || !mesh.name.endsWith("complete source platform surfaces")) continue;
    const points = mesh.geometry.getAttribute("position");
    for (let i=0; i<points.count; i++) {
      const y = points.getY(i);
      if (y > 9) points.setY(i,y-2*RING_RISE_V406);
    }
    points.needsUpdate = true;
    mesh.geometry.computeBoundingBox();
    mesh.geometry.computeBoundingSphere();
  }
}
