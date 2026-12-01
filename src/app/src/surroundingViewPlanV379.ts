import { Box3, Matrix4, Vector3, type Camera, type Frustum } from "three";
import type { SurroundingChunkDescriptor } from "./SurroundingCity";

type Tile = SurroundingChunkDescriptor;
type Point = { x: number; z: number };
type Item = { tile: Tile; box: Box3; order: number; local: boolean; base: boolean; distance: number };
type Bucket = { box: Box3; items: Item[] };

function distanceToBox(box: Box3, x: number, z: number): number {
  const dx = Math.max(box.min.x - x, 0, x - box.max.x);
  const dz = Math.max(box.min.z - z, 0, z - box.max.z);
  return dx * dx + dz * dz;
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
  let focusX = NaN, focusZ = NaN;

  return (camera: Camera, frustum: Frustum, position: Vector3, focus: Point): readonly Tile[] => {
    if (focusX === focus.x && focusZ === focus.z && projection.equals(camera.projectionMatrix) &&
        view.equals(camera.matrixWorldInverse)) return ordered;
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
    return ordered;
  };
}
