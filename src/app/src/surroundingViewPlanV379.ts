import { Box3, Matrix4, Vector3, type Camera, type Frustum } from "three";
import type { SurroundingChunkDescriptor } from "./SurroundingCity";
import owners from "./data/districtContext/owners.json";
import coverage from "./data/districtContext/coverage.json";

type Tile = SurroundingChunkDescriptor;
type Point = { x: number; z: number };
type Item = { tile: Tile; box: Box3; order: number; local: boolean; base: boolean; distance: number };
type Bucket = { box: Box3; items: Item[] };

function distanceToBox(box: Box3, x: number, z: number): number {
  const dx = Math.max(box.min.x - x, 0, x - box.max.x);
  const dz = Math.max(box.min.z - z, 0, z - box.max.z);
  return dx * dx + dz * dz;
}

// Estimate the share of the actual screen covered by each mapped ground owner.
// Several district packets can have identical bounds but contain different
// parcels. Their independently baked footprint masks distinguish those cases.
function createGroundCoverageOrder() {
  const rows = atob(coverage);
  const slots = new Map<string, number>();
  const columns = new Map<number, Map<number, number[]>>();
  const tiles = owners as [string, number, number][];
  for (let i = 0; i < tiles.length; i++) {
    const [id, west, north] = tiles[i];
    slots.set(id, i);
    let column = columns.get(west);
    if (!column) { column = new Map(); columns.set(west, column); }
    const cell = column.get(north);
    if (cell) cell.push(i); else column.set(north, [i]);
  }
  const hits = new Uint16Array(tiles.length);
  const worldFromClip = new Matrix4(), point = new Vector3();
  return (camera: Camera, ordered: Tile[]) => {
    hits.fill(0);
    worldFromClip.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
    const m = worldFromClip.elements;
    // At ground level homogeneous world Y equals 3 * W. Solve that linear
    // equation for clip depth once per screen position, including rolled or
    // orthographic lenses. The resulting depth must lie in the actual frustum.
    const divisor = m[9] - 3 * m[11];
    if (!divisor) return;
    const depthX = (3 * m[3] - m[1]) / divisor, depthY = (3 * m[7] - m[5]) / divisor;
    const depthOrigin = (3 * m[15] - m[13]) / divisor;
    for (let row = 0; row < 15; row++) for (let col = 0; col < 25; col++) {
      // Stagger the rays within their screen cells. A thin band at the
      // horizon must not receive the weight of an entire row of samples.
      const x = (col + ((row * 7) % 15 + .5) / 15) * 2 / 25 - 1;
      const y = (row + ((col * 11) % 25 + .5) / 25) * 2 / 15 - 1;
      const depth = depthX * x + depthY * y + depthOrigin;
      if (!(depth >= -1 && depth <= 1)) continue;
      point.set(x, y, depth).applyMatrix4(worldFromClip);
      const west = Math.floor(point.x / 512) * 512, north = Math.floor(point.z / 512) * 512;
      const cell = columns.get(west)?.get(north);
      if (!cell) continue;
      const mask = 1 << Math.floor((point.x - west) / 64);
      const maskRow = Math.floor((point.z - north) / 64);
      for (const owner of cell) {
        if (rows.charCodeAt(owner * 8 + maskRow) & mask) hits[owner]++;
      }
    }
    // Keep the entire first eight requests. Only two additional visible
    // districts can jump ahead of the ordinary nearest-first queue. Four
    // samples correspond to about one percent of the whole viewport.
    for (let position = 8; position < Math.min(10, ordered.length); position++) {
      let best = position, bestHits = 3;
      for (let i = position; i < ordered.length; i++) {
        const owner = slots.get(ordered[i].id);
        if (owner !== undefined && hits[owner] > bestHits) {
          best = i; bestHits = hits[owner];
        }
      }
      const current = slots.get(ordered[position].id);
      const currentHits = current === undefined ? 0 : hits[current];
      if (best === position || bestHits < currentHits + Math.max(4, currentHits * .25)) continue;
      const tile = ordered[best];
      ordered.copyWithin(position + 1, position, best);
      ordered[position] = tile;
    }
  };
}

/** The broad phase uses the union of the actual member boxes, including roofs.
 * Only the existing exact frustum/distance predicates decide tile admission. */
export function createSurroundingViewPlanV379(
  tiles: readonly Tile[], ceiling: (tile: Tile) => number, local: (tile: Tile) => boolean,
  base: (tile: Tile) => boolean,
) {
  const buckets = new Map<string, Bucket>();
  for (let order = 0; order < tiles.length; order++) {
    const tile = tiles[order], [x0, z0, x1, z1] = tile.bounds;
    const key = Math.floor(x0 / 2048) + ":" + Math.floor(z0 / 2048);
    let bucket = buckets.get(key);
    if (!bucket) { bucket = { box: new Box3(), items: [] }; buckets.set(key, bucket); }
    const box = new Box3(new Vector3(x0, -12, z0), new Vector3(x1, ceiling(tile), z1));
    bucket.box.union(box);
    bucket.items.push({ tile, box, order, local: local(tile), base: base(tile), distance: 0 });
  }
  const projection = new Matrix4(), view = new Matrix4();
  const near = new Vector3(), far = new Vector3();
  const visible: Item[] = [], ordered: Tile[] = [];
  const wideSamples = [[-.62, .28], [.62, .28], [-.62, -.28], [.62, -.28]];
  const shallowSamples = [[-.8,.33],[.8,.33],[0,.33],[-.65,.59],[0,.59],[.65,.59]];
  const promoted = new Set<Item>();
  let orderGround: ReturnType<typeof createGroundCoverageOrder> | undefined;
  let previousDetailPhase = false;
  let focusX = NaN, focusZ = NaN;

  return (camera: Camera, frustum: Frustum, position: Vector3, focus: Point, detailPhase = true): readonly Tile[] => {
    if (previousDetailPhase === detailPhase && focusX === focus.x && focusZ === focus.z && projection.equals(camera.projectionMatrix) &&
        view.equals(camera.matrixWorldInverse)) return ordered;
    previousDetailPhase = detailPhase;
    focusX = focus.x; focusZ = focus.z;
    projection.copy(camera.projectionMatrix); view.copy(camera.matrixWorldInverse);
    const range = Math.hypot(position.x - focus.x, position.y, position.z - focus.z);
    const siteReachSquared = Math.max(1100, 1.5 * range) ** 2;
    visible.length = 0;
    for (const bucket of buckets.values()) {
      if (distanceToBox(bucket.box, position.x, position.z) >= 180 ** 2 && !frustum.intersectsBox(bucket.box)) continue;
      for (const item of bucket.items) {
        const d = distanceToBox(item.box, focus.x, focus.z);
        const eye = distanceToBox(item.box, position.x, position.z);
        if (item.local && d > siteReachSquared && eye > siteReachSquared) continue;
        if (eye >= 180 ** 2 && !frustum.intersectsBox(item.box)) continue;
        item.distance = d; visible.push(item);
      }
    }
    visible.sort((a,b) => a.distance - b.distance || a.order - b.order);
    ordered.length = 0;
    if (!visible.length) return ordered;
    // Wide views preserve their four established nearest slots. At a shallow
    // pitch alternate the pivot with real base tiles behind landmarks, so an
    // eight-packet phone opening can cover the screen beyond the pivot too.
    const wide = range >= 900 && visible.length >= 24;
    const shallow = !wide && position.y < 310 && position.y < range * .55;
    const nearest = wide ? 4 : 1;
    promoted.clear();
    if (wide || shallow) {
      for (const [x, y] of wide ? wideSamples : shallowSamples) {
        near.set(x,y,-1).unproject(camera); far.set(x,y,1).unproject(camera);
        const t = ((wide ? 0 : 3) - near.y) / (far.y - near.y);
        if (!(t >= 0 && t <= 1)) continue;
        near.lerp(far,t);
        const item = visible.find(v => v.base && near.x >= v.box.min.x && near.x < v.box.max.x &&
          near.z >= v.box.min.z && near.z < v.box.max.z);
        if (item) promoted.add(item);
      }
    }
    for (let i = 0; i < Math.min(nearest, visible.length); i++) {
      promoted.delete(visible[i]); ordered.push(visible[i].tile);
    }
    for (const item of promoted) ordered.push(item.tile);
    for (let i = nearest; i < visible.length; i++) if (!promoted.has(visible[i])) ordered.push(visible[i].tile);
    if (shallow && detailPhase && ordered.length > 8) {
      orderGround ??= createGroundCoverageOrder();
      orderGround(camera, ordered);
    }
    return ordered;
  };
}
