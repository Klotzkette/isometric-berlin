import { Box3, Frustum, Matrix4, Vector3, WebGLCoordinateSystem, type PerspectiveCamera } from "three";
import { NORTHERN_CORE_BATCH_IDS_V319 } from "./northernCoreReadinessV319";
import { northernFidelityVisibleV309, northernNavigationNearV309 } from "./northernVisibilityV309";
import type { SurfaceTerrain } from "./surfaceTerrain";

const cellSize = 512, approachMargin = 48, kerbSpill = 112;
const northernRoads = NORTHERN_CORE_BATCH_IDS_V319.filter(id => id.startsWith("restored-"));

function roadHeightRange(terrain?: SurfaceTerrain): [number, number] | undefined {
  if (!terrain) return;
  const {ground_height: h} = terrain;
  if (!(terrain.cell_m > 0 && h.stride_cells > 0 && h.cols > 0 && h.rows > 0) ||
      h.y_dm.length !== h.cols * h.rows) return;
  // The road sampler interpolates neighbouring decimetre heights. Include
  // the fixed Spree promenade, kerb lips and terrain intersection margins.
  let low = -10, high = 80;
  for (const y of h.y_dm) {
    if (!Number.isFinite(y)) return;
    low = Math.min(low, y / 10 - 2);
    high = Math.max(high, y / 10 + 2);
  }
  return [low, high];
}

/** Source proof and byte bounds live in the road transport. Unknown data can
 * always run sequentially. All selected cells, including the far side of a
 * panorama, qualify independently of the smaller speculative range budget. */
export function createMobileRoadDemand(terrain?: SurfaceTerrain) {
  return roadSelector(roadHeightRange(terrain));
}

function roadSelector(range?: [number, number]) {
  const boxes: {plate: Box3; kerb: Box3; asphalt: string; paving: string; kerbs: string}[] = [];
  if (range) {
    for (let x = -8; x <= 4; x++) for (let z = -8; z <= 5; z++) {
      const plate = new Box3(
        new Vector3(x * cellSize - approachMargin, range[0], z * cellSize - approachMargin),
        new Vector3((x + 1) * cellSize + approachMargin, range[1], (z + 1) * cellSize + approachMargin),
      );
      const kerb = plate.clone();
      kerb.min.x -= kerbSpill; kerb.min.z -= kerbSpill;
      kerb.max.x += kerbSpill; kerb.max.z += kerbSpill;
      const suffix = `${x}-${z}`;
      boxes.push({plate, kerb, asphalt: `restored-asphalt-${suffix}`,
        paving: `restored-paving-${suffix}`, kerbs: `restored-kerbs-${suffix}`});
    }
  }
  const clip = new Matrix4(), previous = new Matrix4(), frustum = new Frustum();
  let lastX = NaN, lastZ = NaN, selected = new Set<string>();
  let scratch = new Set<string>();
  return (camera: PerspectiveCamera, x: number, z: number): ReadonlySet<string> | undefined => {
    if (!range || !Number.isFinite(x) || !Number.isFinite(z) ||
        !camera.isPerspectiveCamera || camera.parent || "isArrayCamera" in camera ||
        camera.coordinateSystem !== WebGLCoordinateSystem) return;
    camera.updateWorldMatrix(true, false);
    clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (x === lastX && z === lastZ && clip.equals(previous)) return selected;
    if (!clip.elements.every(Number.isFinite) || clip.determinant() === 0) return;
    lastX = x; lastZ = z; previous.copy(clip);
    frustum.setFromProjectionMatrix(clip, camera.coordinateSystem, camera.reversedDepth);
    scratch.clear();
    for (const cell of boxes) {
      const near = x >= cell.plate.min.x - 180 && x <= cell.plate.max.x + 180 &&
        z >= cell.plate.min.z - 180 && z <= cell.plate.max.z + 180;
      if (!near && !frustum.intersectsBox(cell.kerb)) continue;
      scratch.add(cell.kerbs);
      if (near || frustum.intersectsBox(cell.plate)) {
        scratch.add(cell.asphalt);
        scratch.add(cell.paving);
      }
    }
    if (northernNavigationNearV309(x, z) || northernFidelityVisibleV309(camera))
      for (const id of northernRoads) scratch.add(id);
    if (selected.size !== scratch.size || [...scratch].some(id => !selected.has(id))) {
      // Consumers may retain older snapshots across a pending network read.
      selected = scratch;
      scratch = new Set();
    }
    return selected;
  };
}
