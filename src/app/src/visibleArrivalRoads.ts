import { Box3, Frustum, Matrix4, type PerspectiveCamera } from "three";
import { arrivalRoadIdsV376 } from "./arrivalRoadRangesV376";

// The 425 surveyed road packets occupy this finite 512 m grid. The kerb
// builder assigns whole segments to cells, with a measured maximum spill of
// 108.70 m. The bounded priority list never changes the full worker stream.
const CELL = 512;
const MAX_IDS = 24;
const FRINGE = 16;
const KERB_SPILL = 112;
const KINDS = ["asphalt", "paving", "kerbs"] as const;

export function createVisibleArrivalRoads() {
  const clip = new Matrix4(), previous = new Matrix4(), frustum = new Frustum(), box = new Box3();
  let lastX = NaN, lastZ = NaN, cached: string[] = [];
  return (camera: PerspectiveCamera, x: number, z: number): string[] => {
    camera.updateWorldMatrix(true, false);
    clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (previous.equals(clip) && Math.abs(x - lastX) < 20 && Math.abs(z - lastZ) < 20) return cached;
    previous.copy(clip);
    lastX = x;
    lastZ = z;
    const ids = arrivalRoadIdsV376(x, z);
    frustum.setFromProjectionMatrix(clip, camera.coordinateSystem, camera.reversedDepth);
    const margin = FRINGE + KERB_SPILL;
    box.min.set(-8 * CELL - margin, -10, -8 * CELL - margin);
    box.max.set(5 * CELL + margin, 80, 6 * CELL + margin);
    if (!frustum.intersectsBox(box)) return cached = ids;
    const candidates: { id: string; distance: number }[] = [];
    for (let ix = -8; ix <= 4; ix++) for (let iz = -8; iz <= 5; iz++) {
      const dx = Math.max(ix * CELL - x, x - (ix + 1) * CELL, 0);
      const dz = Math.max(iz * CELL - z, z - (iz + 1) * CELL, 0);
      const distance = dx * dx + dz * dz;
      for (const kind of KINDS) {
        const pad = FRINGE + (kind === "kerbs" ? KERB_SPILL : 0);
        box.min.set(ix * CELL - pad, -10, iz * CELL - pad);
        box.max.set((ix + 1) * CELL + pad, 80, (iz + 1) * CELL + pad);
        if (!frustum.intersectsBox(box)) continue;
        const id = `restored-${kind}-${ix}-${iz}`;
        if (!ids.includes(id)) candidates.push({ id, distance });
      }
    }
    candidates.sort((a, b) => a.distance - b.distance);
    for (const { id } of candidates) {
      if (ids.length >= MAX_IDS) break;
      ids.push(id);
    }
    cached = ids;
    return ids;
  };
}
