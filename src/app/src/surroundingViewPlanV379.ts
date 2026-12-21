import { Box3, Matrix4, Vector3, type Camera, type Frustum } from "three";
import type { SurroundingChunkDescriptor } from "./SurroundingCity";
import owners from "./data/districtContext/owners.json";
import coverage from "./data/districtContext/coverage.json";
import horizonMask from "./data/horizonMaskV412.json";
import horizonRows from "./data/horizonHostsV409.json";

type Tile = SurroundingChunkDescriptor;
type Point = { x: number; z: number };
type Item = { tile: Tile; west: number; north: number; east: number; south: number; top: number; order: number; local: boolean; base: boolean; distance: number };
type Bucket = { box: Box3; items: Item[]; local: boolean; horizon: boolean };

function distanceToBox(box: Box3, x: number, z: number): number {
  const dx = Math.max(box.min.x - x, 0, x - box.max.x);
  const dz = Math.max(box.min.z - z, 0, z - box.max.z);
  return dx * dx + dz * dz;
}

// Estimate the share of the actual screen covered by each mapped ground owner.
// Several district packets can have identical bounds but contain different
// parcels. Their independently baked footprint masks distinguish those cases.
function createGroundCoverageOrder() {
  const distant = new Uint16Array(owners.length + horizonRows.length);
  const candidates: number[] = [];
  const weights: number[] = [];
  const rows = atob(coverage);
  const horizon = atob(horizonMask);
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
  // The regional ground has large holes around central Berlin. Its 4 km
  // rectangles alone exaggerate the part actually occupied on screen.
  const regions = new Map<number, Map<number, number>>();
  for (let i=0; i<horizonRows.length; i++) {
    const [west,north] = horizonRows[i];
    let column = regions.get(west);
    if (!column) { column = new Map(); regions.set(west,column); }
    column.set(north,i);
    slots.set("horizon409-"+west+"_"+north, tiles.length+i);
  }
  const hits = new Uint16Array(tiles.length+horizonRows.length);
  const priority = new Uint32Array(6), scores = new Uint16Array(6);
  const worldFromClip = new Matrix4(), point = new Vector3();
  return (camera: Camera, ordered: Tile[], shallow: boolean, wide: boolean, extend: boolean, aerial?: Point) => {
    if (aerial) distant.fill(0);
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
      const farGround = aerial && (point.x - aerial.x) ** 2 + (point.z - aerial.z) ** 2 >= 1_000_000;
      const west = Math.floor(point.x / 512) * 512, north = Math.floor(point.z / 512) * 512;
      const cell = columns.get(west)?.get(north);
      if (cell) {
        const mask = 1 << Math.floor((point.x - west) / 64);
        const maskRow = Math.floor((point.z - north) / 64);
        for (const owner of cell) {
          if (rows.charCodeAt(owner * 8 + maskRow) & mask) {
            hits[owner]++;
            if (farGround) distant[owner]++;
          }
        }
      }
      if (!extend) continue;
      const rx = Math.floor(point.x / 4096) * 4096, rz = Math.floor(point.z / 4096) * 4096;
      const region = regions.get(rx)?.get(rz);
      if (region !== undefined) {
        const u = Math.floor((point.x-rx)/256), v = Math.floor((point.z-rz)/256);
        if (horizon.charCodeAt(region*32+v*2+(u>>3)) & (1<<(u&7))) {
          hits[tiles.length+region]++;
          if (farGround) distant[tiles.length+region]++;
        }
      }
    }
    // Keep the first eight requests and the established two shallow-view
    // district slots. Four samples cover about one percent of the screen.
    for (let position = 8; shallow && position < Math.min(10, ordered.length); position++) {
      let best = position, bestHits = 3;
      for (let i = position; i < ordered.length; i++) {
        const owner = slots.get(ordered[i].id);
        if (owner !== undefined && owner < tiles.length && hits[owner] > bestHits) {
          best = i; bestHits = hits[owner];
        }
      }
      const current = slots.get(ordered[position].id);
      const currentHits = current === undefined || current >= tiles.length ? 0 : hits[current];
      if (best === position || bestHits < currentHits + Math.max(4, currentHits * .25)) continue;
      const tile = ordered[best];
      ordered.copyWithin(position + 1, position, best);
      ordered[position] = tile;
    }
    if (!extend) return;
    // Interleave up to six high-coverage ground packets with ordinary detail.
    // Rank only already-admitted owners. The masks never decide visibility
    // or residency. Keep the unpromoted queue stable, including companions.
    const districtMinimum = wide ? 2 : shallow ? 8 : 4;
    let count = 0;
    for (let i=10; i<ordered.length; i++) {
      const owner = slots.get(ordered[i].id);
      if (owner === undefined) continue;
      const score = hits[owner];
      if (score < (owner < tiles.length ? districtMinimum : 2)) continue;
      // Keep just the six best indices, stable on ties. The whole plan can
      // span thousands of packets, even though only 375 rays were sampled.
      let at = count;
      while (at > 0 && score > scores[at-1]) at--;
      if (at === priority.length) continue;
      priority.copyWithin(at+1,at,count);
      scores.copyWithin(at+1,at,count);
      priority[at] = i;
      scores[at] = score;
      if (count < priority.length) count++;
    }
    for (let i=0, position=10; i<count; i++) {
      const best = priority[i];
      if (best < position) continue;
      const tile = ordered[best];
      ordered.copyWithin(position+1,position,best);
      ordered[position] = tile;
      for (let j=i+1; j<count; j++) if (priority[j]>=position && priority[j]<best) priority[j]++;
      position+=2;
    }
    if (!aerial) return;
    // The existing 21 foreground and first-coverage slots are fixed. On
    // ascent, interleave a bounded continuation of actual district surfaces
    // beyond 1 km. Only move owners forward and never promote companions.
    // Compact the eligible indices once. Looking up every tile for every
    // slot is expensive in high views with thousands of admitted tiles.
    let countFar = 0;
    for (let i = 22; i < ordered.length; i++) {
      const owner = slots.get(ordered[i].id);
      if (owner === undefined || distant[owner] < 2) continue;
      candidates[countFar] = i;
      weights[countFar++] = distant[owner];
    }
    for (let i = 0, position = 22; i < 24 && position < ordered.length; i++, position += 2) {
      let winner = -1;
      for (let j = 0; j < countFar; j++) {
        if (candidates[j] >= position && (winner < 0 || weights[j] > weights[winner])) winner = j;
      }
      if (winner < 0) break;
      const best = candidates[winner];
      const tile = ordered[best];
      ordered.copyWithin(position + 1, position, best);
      ordered[position] = tile;
      candidates[winner] = position;
      for (let j = 0; j < countFar; j++) {
        if (j !== winner && candidates[j] >= position && candidates[j] < best) candidates[j]++;
      }
    }
  };
}

/** The broad phase uses the union of the actual member boxes, including roofs.
 * Only the existing exact frustum/distance predicates decide tile admission. */
export function createSurroundingViewPlanV379(
  tiles: readonly Tile[], ceiling: (tile: Tile) => number, local: (tile: Tile) => boolean,
  base: (tile: Tile) => boolean,
  aerialCoverage = false,
) {
  // The descriptor already owns the exact horizontal limits. Reuse one
  // intersection box instead of retaining three Three objects per tile.
  const box = new Box3();
  const buckets = new Map<string, Bucket>();
  for (let order = 0; order < tiles.length; order++) {
    const tile = tiles[order], [x0, z0, x1, z1] = tile.bounds;
    const key = Math.floor(x0 / 2048) + ":" + Math.floor(z0 / 2048);
    let bucket = buckets.get(key);
    if (!bucket) { bucket = { box: new Box3(), items: [], local: true, horizon: false }; buckets.set(key, bucket); }
    const top = ceiling(tile);
    box.min.set(x0,-12,z0);
    box.max.set(x1,top,z1);
    bucket.box.union(box);
    const localOnly = local(tile);
    bucket.local &&= localOnly;
    bucket.horizon ||= tile.id.startsWith("horizon409-");
    bucket.items.push({ tile, west:x0, north:z0, east:x1, south:z1, top, order, local: localOnly, base: base(tile), distance: 0 });
  }
  // Cull 8 km regions before the 2 km buckets. The bounds are unions of
  // actual children, so long crossings and footprints spanning cells survive.
  const regions = new Map<string,{box:Box3; children:Bucket[]}>();
  for (const bucket of buckets.values()) {
    const key = Math.floor(bucket.box.min.x/8192)+":"+Math.floor(bucket.box.min.z/8192);
    let region = regions.get(key);
    if (!region) { region = {box:new Box3(), children:[]}; regions.set(key,region); }
    region.box.union(bucket.box);
    region.children.push(bucket);
  }
  const groups = Array.from(regions.values());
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
    for (const region of groups) {
      if (distanceToBox(region.box,position.x,position.z) >= 180 ** 2 && !frustum.intersectsBox(region.box)) continue;
      for (const bucket of region.children) {
        // Skip a whole distant regional bucket using its actual union. Mixed
        // buckets retain the previous per-owner decisions and ordering.
        const eyeDistance = distanceToBox(bucket.box, position.x, position.z);
        if (bucket.local && !bucket.horizon && eyeDistance > siteReachSquared &&
            distanceToBox(bucket.box, focus.x, focus.z) > siteReachSquared) continue;
        if (eyeDistance >= 180 ** 2 && !frustum.intersectsBox(bucket.box)) continue;
        for (const item of bucket.items) {
          const d = Math.max(item.west-focus.x,0,focus.x-item.east)**2 +
            Math.max(item.north-focus.z,0,focus.z-item.south)**2;
          const eye = Math.max(item.west-position.x,0,position.x-item.east)**2 +
            Math.max(item.north-position.z,0,position.z-item.south)**2;
          if (item.local && d > siteReachSquared && eye > siteReachSquared &&
              !(bucket.horizon && item.tile.id.startsWith("horizon409-") && Math.min(d,eye) < 8192**2)) continue;
          if (eye >= 180 ** 2) {
            box.min.set(item.west,-12,item.north);
            box.max.set(item.east,item.top,item.south);
            if (!frustum.intersectsBox(box)) continue;
          }
          item.distance = d; visible.push(item);
        }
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
        const item = visible.find(v => v.base && near.x >= v.west && near.x < v.east &&
          near.z >= v.north && near.z < v.south);
        if (item) promoted.add(item);
      }
    }
    for (let i = 0; i < Math.min(nearest, visible.length); i++) {
      promoted.delete(visible[i]); ordered.push(visible[i].tile);
    }
    for (const item of promoted) ordered.push(item.tile);
    for (let i = nearest; i < visible.length; i++) if (!promoted.has(visible[i])) ordered.push(visible[i].tile);
    // Within a quarter of a district tile, nearby companion geometry can
    // fill the foreground even across a tile boundary (Weinbergspark).
    // Retain the original close-up order, including both shallow slots.
    const extend = range >= 128;
    if (detailPhase && (shallow || extend) && ordered.length > (shallow ? 8 : 10)) {
      orderGround ??= createGroundCoverageOrder();
      orderGround(camera, ordered, shallow, wide, extend,
        aerialCoverage && wide && position.y >= 300 ? focus : undefined);
    }
    return ordered;
  };
}
