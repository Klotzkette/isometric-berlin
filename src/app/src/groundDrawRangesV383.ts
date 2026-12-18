import {
  Box3, BoxGeometry, Camera, Frustum, InstancedBufferAttribute, InstancedInterleavedBuffer,
  InstancedMesh, InterleavedBufferAttribute, Matrix4, Object3D,
  Vector3, type BufferAttribute, type WebGLRenderer,
} from "three";

import { buildGroundSlabEnvelope, restrictGroundSlabRanges } from "./groundSlabDrawRange";
import { staticStorageInfo } from "./losslessStaticStorage";
import { groundRangeShaderSafeV383 } from "./groundRangeShaderProvenanceV383";

// These static layers each span multiple buildings or city blocks. A single
// city-wide sphere admitted up to 40,883 facade cuboids even in a close-up.
const layers = new Set([
  "Drawn ground slabs", "Voxel ground runs",
  "Source-bound ministry reveals, unlit glazing and seven public colonnade arches",
  "Wilhelm street source-supported composed architecture fittings",
  "Library glazing, stone orders, gold magazine joints and reading-room fins",
  "Measured-wall-clipped individual Moabit/Mitte facade members",
  "Mapped Spree bank railings members",
  "Voxel building columns",
  "North rail concrete, rails, catenary and park furniture",
  "Court stonework, public fronts, church recognition and open Rolleracht bridge",
  "Parliament interior room furniture and stairs",
  "Wall concrete seams, coping, fence and source-edge fittings",
  "Schloss and Naturkunde source-bound facade recognition box",
]);
// These immutable batches also include cylinders and indexed window frames.
// All their vertices use the ordinary instanced transform. Prepare them only
// when their city block first enters a rendering pass.
const architecture = new Set([
  "Rotes Rathaus and St. Marien source-bound architecture round",
  "Rotes Rathaus and St. Marien source-bound architecture blocks",
  "Charite individual historic campus facades masonry windows and portals",
  "Alexander north: complete Park Inn, Pressehaus, Tor and street sources",
  "Wilhelm source-supported joinery and French rails",
  "Zionskirche paired belfry arches clocks galleries tracery ribs and cross",
  "Open paired fluted stone columns", "Luisen corridor masonry and metal details",
  "Hackescher Markt and Hackesche Hoefe source architecture",
  "Parliament source-bound architecture facade and roof details",
  "Friedrichstrasse masonry and metal", "Moabit — individual historic street fronts stone",
  "Independent cardinal Moabit/Mitte source body roofs and full facade members",
  "Independent cardinal walls, artwork mosaics and public-space fittings",
  "Independent orthogonal Opera theatre surface cells and recognition",
  "Schloss and Naturkunde source-bound wall and roof blocks", "Independent cardinal parliament interiors",
  "Voxel extrapolated ground", "Voxel tree crowns", "Voxel tree trunks",
]);

const signalParts = new Set(["traffic signal poles", "traffic signal heads", "traffic signal lamps", "traffic signal visor hoods v206"]);
const parkParts = new Set(["Vermessene Baumkronen", "Nadelkronen", "Vermessene Baumstämme"]);

// These multi-site facade batches share source-ordered unit cubes. A block
// of 64 transforms usually stays on one building or neighbouring storefronts.
const facadeRuns = new Set([
  "Estimated ordinary windows on retained storey and bay axes v288",
  "Source clipped City West facade and garden edge details",
  "Bounded facade windows, blue glass cube stack and Funkturm decks",
  "TU aluminium ribbons sandstone arcades and VWS panel window details",
  "West-square source-clipped facade windows and mullions",
  "Bounded airport facade divisions and indicative runway dashes",
]);

/** At most two draws omit the largest invisible gap in a scattered batch,
 * while preserving source order and the matching colour offsets. */
function sparseInstanceStand(mesh: InstancedMesh): boolean {
  const parent = mesh.parent;
  // The park seats, architectural fittings and railings span several distinct
  // sites. Use the same ordered two-range plan as the other static box runs.
  if (mesh.geometry instanceof BoxGeometry) {
    if (parent?.name === "Source-mapped Humboldthain and Friedrichshain park details v190")
      return mesh.name.endsWith(" mapped benches, stone basin edges and rails");
    if (parent?.name === "Northern neighbourhoods: bounded source-bound accents v185")
      return mesh.name === "North v185 kulturbrauerei: source-bound shallow additions" ||
        mesh.name === "North v185 hagenauer: source-bound shallow additions";
    if (parent?.name === "Mitte parks cemeteries and measured historical buildings" && !mesh.name) return true;
    if (mesh.name === "Europacity rails, girders and bridge fittings v313" &&
        parent?.name === "Europacity rail junction and Perleberger Brücke v313") return true;
  }
  if (facadeRuns.has(mesh.name)) return true;
  if (parent?.name === "smooth OSM water and parkland") return mesh.name.startsWith("source-backed OSM scrub ");
  if (parent?.name.startsWith("Bounded BVG U-Bahn accesses V326 ")) return mesh.name.startsWith("BVG source accesses ");
  if (parent?.name === "OSM traffic signals") return signalParts.has(mesh.name);
  // Full park batches can be attached directly or partitioned into named cells.
  // Limit this to static trunks, branches and crowns from the tree inventory.
  const park = "Additive open-data park and civic surface details";
  if (parent?.name === park || parent?.parent?.name === park) {
    if (mesh.name.startsWith("OSM instanced granular tree ") ||
        mesh.name.startsWith("OSM instanced five-lobed tree crowns") ||
        (mesh.name.startsWith("Geoportal Berlin ") && mesh.name.includes("crowns variant"))) return true;
  }
  if (parent?.parent?.name === "Mitte source trees awaiting the complete park")
    return mesh.name.startsWith("OSM instanced ") || mesh.name.startsWith("Geoportal Berlin ");
  return parkParts.has(mesh.name) && parent?.parent?.parent?.name === "Großer Tiergarten · kartierte Bäume beim Anflug";
}

function supportsInstanceRanges(mesh: InstancedMesh): boolean {
  if (layers.has(mesh.name)) return mesh.geometry instanceof BoxGeometry;
  return architecture.has(mesh.name) ||
    (mesh.name === "Thin facade windows, pale frames and open tower members" &&
      mesh.parent?.name === "Source-bound Berlin courthouses and Charlottenburg recognition v183") ||
    (mesh.userData.hospitalRecognitionV228 === true && mesh.name.endsWith(" shared glazed windows")) ||
    (!mesh.name && mesh.parent?.name === "Southern named-site source architecture and open elevated railway v294");
}

type Range = {start: number; end: number};
type Layout = {batches: Float64Array; batchSize: number; sparse: boolean; matrix: InstancedBufferAttribute; version: number; count: number;
  positions: BufferAttribute | InterleavedBufferAttribute; positionVersion: number; offset: number; stride: number; matrixId: object; positionId: object;
  slabs?: Float64Array; projection?: Matrix4; ranges?: Range[]; reversed?: boolean; coordinateSystem?: number};
const layouts = new WeakMap<InstancedMesh, Layout>();
const installed = new WeakSet<WebGLRenderer>();

// Slabs arrive in source row order. Keep the order and the entire geometry,
// including terrain side faces and the separately drawn block-mode undersides.
export function prepareGroundDrawRangesV383(root: Object3D): void {
  root.traverse(mesh => {
    if (mesh instanceof InstancedMesh && mesh.geometry instanceof BoxGeometry && layers.has(mesh.name)) prepare(mesh);
  });
}

function prepare(mesh: InstancedMesh, sparse = false): Layout | undefined {
  const positions = mesh.geometry.getAttribute("position");
  const verticesPerInstance = mesh.geometry.index?.count ?? positions?.count ?? 0;
  let batchSize = verticesPerInstance >= 180 ? 8 : 64;
  if (sparse) batchSize = facadeRuns.has(mesh.name) ? 64 : 16;
  if (!positions || positions.itemSize !== 3 || positions.normalized || mesh.count < (sparse ? 128 : batchSize === 8 ? 256 : 2048) ||
      mesh.geometry.morphAttributes.position?.length) return;
  const matrix = mesh.instanceMatrix;
  if (matrix.itemSize !== 16 || matrix.normalized || matrix.meshPerAttribute !== 1) return;
  const storage = "data" in positions ? positions.data : positions;
  const offset = "data" in positions ? positions.offset : 0, stride = "data" in positions ? positions.data.stride : positions.itemSize;
  const matrixId = staticStorageInfo(matrix).arrayIdentity, positionId = staticStorageInfo(storage).arrayIdentity;
  const previous = layouts.get(mesh);
  if (previous && previous.sparse === sparse && previous.batchSize === batchSize &&
      matrix === previous.matrix && matrix.version === previous.version &&
      matrixId === previous.matrixId && positionId === previous.positionId &&
      previous.count === mesh.count && positions === previous.positions && storage.version === previous.positionVersion && previous.offset === offset && previous.stride === stride) return previous;

  const base = new Box3(), point = new Vector3();
  for (let i=0; i<positions.count; i++) base.expandByPoint(point.fromBufferAttribute(positions,i));
  const c = base.getCenter(new Vector3()), h = base.getSize(new Vector3()).multiplyScalar(0.5);
  const values = matrix.array;
  const ground = mesh.name === "Drawn ground slabs" ? buildGroundSlabEnvelope(values, mesh.count, c, h, batchSize) : undefined;
  // Six original-precision extrema per run replace a record, a Box3 and two
  // Vector3 objects. The source interval follows directly from the run index.
  const batches = ground?.batches ?? new Float64Array(6 * Math.ceil(mesh.count / batchSize));
  if (!ground) for (let start = 0, slot = 0; start < mesh.count; start += batchSize, slot += 6) {
    const end = Math.min(start + batchSize, mesh.count);
    for (let o = start * 16; o < end * 16; o += 16) {
      if (values[o+3] !== 0 || values[o+7] !== 0 || values[o+11] !== 0 || values[o+15] !== 1) return;
    }
    // Walk a short run per axis. The inner loop has no iterators, property
    // dispatch or vector writes, including for the 444k native building columns.
    for (let axis = 0; axis < 3; axis++) {
      let min = Infinity, max = -Infinity;
      for (let o = start * 16; o < end * 16; o += 16) {
        const a = values[o+axis], b = values[o+4+axis], d = values[o+8+axis];
        const mid = a*c.x + b*c.y + d*c.z + values[o+12+axis];
        const half = Math.abs(a)*h.x + Math.abs(b)*h.y + Math.abs(d)*h.z;
        min = Math.min(min, mid - half);
        max = Math.max(max, mid + half);
      }
      if (!Number.isFinite(min) || !Number.isFinite(max)) return;
      // The CPU bounds use doubles while the GPU transforms use floats.
      batches[slot + axis] = min - 0.05;
      batches[slot + axis + 3] = max + 0.05;
    }
  }
  const layout = {slabs: ground?.records, batches, batchSize, sparse, matrix, matrixId, positionId, version:matrix.version, count:mesh.count, positions, positionVersion:storage.version, offset, stride};
  layouts.set(mesh, layout);
  return layout;
}
// Equivalent to Frustum.intersectsBox on the six packed extrema.
function intersectsBatch(bounds: Float64Array, offset: number): boolean {
  const planes = frustum.planes;
  for (let i = 0; i < 6; i++) {
    const { normal, constant } = planes[i];
    const x = bounds[offset + (normal.x > 0 ? 3 : 0)];
    const y = bounds[offset + (normal.y > 0 ? 4 : 1)];
    const z = bounds[offset + (normal.z > 0 ? 5 : 2)];
    if (normal.x * x + normal.y * y + normal.z * z + constant < 0) return false;
  }
  return true;
}

const clip = new Matrix4(), frustum = new Frustum();
// A diagonal view crosses hundreds of separate source rows. Keep the largest
// invisible gaps and submit the smaller gaps in the original order.
function boundedColumnRanges(ranges: Range[]): Range[] {
  const maxDraws = 16;
  if (ranges.length <= maxDraws) return ranges;
  const gaps = ranges.slice(1).map((range, index) => ({
    next: index + 1, size: range.start - ranges[index].end,
  }));
  gaps.sort((a, b) => b.size - a.size);
  const cuts = gaps.slice(0, maxDraws - 1).map(gap => gap.next).sort((a, b) => a - b);
  const joined: Range[] = [];
  let first = 0;
  for (const end of [...cuts, ranges.length]) {
    joined.push({start: ranges[first].start, end: ranges[end - 1].end});
    first = end;
  }
  return joined;
}

function sparseRanges(layout: Layout, trianglesPerInstance: number): Range[] {
  const { batches, batchSize, count } = layout;
  let first = -1, end = 0, gapStart = 0, gapEnd = 0;
  for (let slot = 0, start = 0; slot < batches.length; slot += 6, start += batchSize) {
    if (!intersectsBatch(batches, slot)) continue;
    if (first < 0) first = start;
    else if (start - end > gapEnd - gapStart) {
      gapStart = end; gapEnd = start;
    }
    end = Math.min(start + batchSize, count);
  }
  if (first < 0) return [];
  if ((gapEnd - gapStart) * trianglesPerInstance < 3000) return [{start: first, end}];
  return [{start: first, end: gapStart}, {start: gapEnd, end}];
}

function visibleRanges(layout: Layout, camera: Camera, mesh: InstancedMesh) {
  clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(mesh.matrixWorld);
  if (layout.projection?.equals(clip) && layout.coordinateSystem === camera.coordinateSystem &&
      layout.reversed === camera.reversedDepth && layout.ranges) return layout.ranges;
  (layout.projection ??= new Matrix4()).copy(clip);
  layout.coordinateSystem = camera.coordinateSystem;
  layout.reversed = camera.reversedDepth;
  frustum.setFromProjectionMatrix(clip, camera.coordinateSystem, camera.reversedDepth);
  if (layout.sparse) {
    const triangles = (mesh.geometry.index?.count ?? layout.positions.count) / 3;
    return layout.ranges = limitDraws(sparseRanges(layout, triangles), mesh.count);
  }
  const ranges: Range[] = [];
  const { batches, batchSize, count } = layout;
  for (let slot = 0, start = 0; slot < batches.length; slot += 6, start += batchSize) {
    if (!intersectsBatch(batches, slot)) continue;
    const end = Math.min(start + batchSize, count);
    const last = ranges[ranges.length - 1];
    // It costs less to submit a short invisible gap than a second draw.
    if (last && start - last.end <= 3 * batchSize) last.end = end;
    else ranges.push({start, end});
  }
  if (layout.slabs) {
    const narrowed = restrictGroundSlabRanges(ranges, layout.slabs, frustum);
    // The untightened draw may itself have fallen back to a single full draw.
    // In that case preserve its draw-call budget, including on wide views.
    if (narrowed.length > 1 && requiresFullDraw(ranges, mesh.count))
      return layout.ranges = [{start: narrowed[0].start, end: narrowed[narrowed.length - 1].end}];
    return layout.ranges = limitDraws(narrowed, mesh.count);
  }
  const selected = mesh.name === "Voxel building columns" ? boundedColumnRanges(ranges) : ranges;
  return layout.ranges = limitDraws(selected, mesh.count);
}

// WebGL2 vertexAttribPointer supports a byte offset into an already uploaded
// instanced buffer. Three r185 exposes it through InterleavedBufferAttribute.
// Give the original storage its stride/divisor description so both bindings
// refer to the same WebGLAttributes cache entry, including after context restore.
const views = new WeakMap<InstancedBufferAttribute, Map<number, InterleavedBufferAttribute>>();
function bindingAt(storage: InstancedBufferAttribute, start: number) {
  let bindings = views.get(storage);
  if (!bindings) {
    bindings = new Map();
    views.set(storage, bindings);
  }
  let attribute = bindings.get(start);
  if (!attribute) {
    attribute = new InterleavedBufferAttribute(storage as unknown as InstancedInterleavedBuffer,
      storage.itemSize, start * storage.itemSize, storage.normalized);
    bindings.set(start, attribute);
  }
  return attribute;
}

function bindStride(storage: InstancedBufferAttribute) {
  Object.defineProperties(storage, {
    stride: {value:storage.itemSize, configurable:true},
    isInstancedInterleavedBuffer: {value:true, configurable:true},
  });
}
function unbindStride(storage: InstancedBufferAttribute) {
  Reflect.deleteProperty(storage, "stride");
  Reflect.deleteProperty(storage, "isInstancedInterleavedBuffer");
}
function canBind(storage: InstancedBufferAttribute) {
  return Object.isExtensible(storage) && !("stride" in storage) && !("isInstancedInterleavedBuffer" in storage);
}

function requiresFullDraw(ranges: Range[], count: number): boolean {
  return ranges.length > 48 || ranges.reduce((n, r) => n + r.end - r.start, 0) > count * 0.75;
}

// Retain the single-draw budget for wide views. Invisible outer runs can
// still be omitted without splitting, reordering or copying any instances.
function limitDraws(ranges: Range[], count: number): Range[] {
  if (ranges.length > 1 && requiresFullDraw(ranges, count)) {
    ranges[0].end = ranges[ranges.length - 1].end;
    ranges.length = 1;
  }
  return ranges;
}

export function installGroundDrawCullingV383(renderer: WebGLRenderer): void {
  if (installed.has(renderer)) return;
  installed.add(renderer);
  const draw = renderer.renderBufferDirect.bind(renderer);
  renderer.renderBufferDirect = (camera, scene, geometry, material, mesh, group) => {
    if (!(mesh instanceof InstancedMesh) || mesh.geometry !== geometry) return draw(camera, scene, geometry, material, mesh, group);
    const sparse = sparseInstanceStand(mesh);
    if ((!sparse && !supportsInstanceRanges(mesh)) ||
        "isInstancedBufferGeometry" in geometry || ("wireframe" in material && material.wireframe) ||
        geometry.attributes.instanceMatrix || geometry.attributes.instanceColor || mesh.morphTexture ||
        !groundRangeShaderSafeV383(material) || ("displacementMap" in material && material.displacementMap) ||
        ("isShaderMaterial" in material) || mesh.instanceColor && mesh.instanceColor.meshPerAttribute !== 1 ||
        geometry.drawRange.count === 0) return draw(camera, scene, geometry, material, mesh, group);
    // Only the object's matrix and color get rebased when a range starts midway.
    for (const attribute of Object.values(geometry.attributes)) {
      if (("isInstancedBufferAttribute" in attribute && attribute.isInstancedBufferAttribute) ||
          ("data" in attribute && "isInstancedInterleavedBuffer" in attribute.data && attribute.data.isInstancedInterleavedBuffer))
        return draw(camera, scene, geometry, material, mesh, group);
    }
    const layout = prepare(mesh, sparse);
    if (!layout) return draw(camera, scene, geometry, material, mesh, group);
    const ranges = visibleRanges(layout, camera, mesh);
    const count = mesh.count;
    if (!ranges.length) return;
    if (ranges.length === 1 && ranges[0].start === 0) {
      // A prefix uses the ordinary instance and colour bindings directly.
      if (ranges[0].end === count) return draw(camera, scene, geometry, material, mesh, group);
      mesh.count = ranges[0].end;
      try { return draw(camera, scene, geometry, material, mesh, group); }
      finally { mesh.count = count; }
    }
    const matrix = mesh.instanceMatrix, color = mesh.instanceColor;
    if (!canBind(matrix) || color && !canBind(color)) return draw(camera, scene, geometry, material, mesh, group);
    bindStride(matrix);
    try {
      if (color) bindStride(color);
      for (const range of ranges) {
        geometry.setAttribute("instanceMatrix", bindingAt(mesh.instanceMatrix, range.start));
        if (mesh.instanceColor) geometry.setAttribute("instanceColor", bindingAt(mesh.instanceColor, range.start));
        mesh.count = range.end - range.start;
        draw(camera, scene, geometry, material, mesh, group);
      }
    } finally {
      geometry.deleteAttribute("instanceMatrix");
      geometry.deleteAttribute("instanceColor");
      mesh.count = count;
      unbindStride(matrix);
      if (color) unbindStride(color);
    }
  };
}
