import {
  BufferAttribute, Frustum, InterleavedBufferAttribute, Matrix4, type BufferGeometry, type Camera, type GeometryGroup,
  type LineBasicMaterial, type LineSegments, type Material, type Mesh, type Object3D, type WebGLRenderer,
} from "three";
import {isParkedStaticStorageV321, staticStorageInfo} from "./losslessStaticStorage";
import {inkLineViewBias} from "./inkDrawVisibility";
import {groundRangeShaderSafeV383} from "./groundRangeShaderProvenanceV383";

// One contiguous interval ends on both triangle and line-pair boundaries.
// Preserve the input order of the pavement, its kerb strokes and markings.
const BLOCK = 3 * 192;
const MAX_CALLS = 8;
const MIN_INDICES = BLOCK * 32;
const installed = new WeakMap<WebGLRenderer, () => void>();
// Each batch spans several sites. Its original index order groups neighbouring
// features, so whole off-camera intervals can be omitted in both the opaque
// and glass transmission passes. Unrecognised vertex shaders keep the full draw.
const cityBodies = new Set([
  "bridge structure bodies", "smooth quay walls", "monument bodies",
  "riverside venue bodies", "railway deck, piers and rails",
]);
const verticesPerPrimitive = new Map<string, number>([
  ["District raised kerbstones", 3], ["District asphalt carriageways", 3], ["District mapped paved walkways", 3],
  ["smooth shoreline ink", 2], ["District kerb ink", 2], ["District lane markings", 2],
]);
for (const name of cityBodies) verticesPerPrimitive.set(name, 3);

type PartialMesh = Material & {wireframe?: boolean; displacementMap?: unknown};
type Position = BufferAttribute | InterleavedBufferAttribute;
const positionStorage = (position: Position) =>
  position instanceof InterleavedBufferAttribute ? position.data : position;
const LAWN = "smooth parkland lawns";
const SAND = "smooth park paths";
const EARTH = "smooth earth desire paths";
const parkBounds = new WeakMap<BufferGeometry, IndexedBounds>();
const packedTiles = new WeakMap<BufferGeometry, {size: 2 | 3; bounds: IndexedBounds}>();

function supportedMesh(object: Object3D, material: PartialMesh, geometry: BufferGeometry) {
  const mesh = object as Mesh;
  return mesh.isMesh && object.frustumCulled &&
    !("isInstancedMesh" in mesh) && !("isSkinnedMesh" in mesh) && !("isBatchedMesh" in mesh) &&
    !material.wireframe && !material.displacementMap && !("isShaderMaterial" in material) &&
    !geometry.morphAttributes.position?.length && !("isInstancedBufferGeometry" in geometry);
}

class IndexedBounds {
  readonly boxes: Float32Array;
  readonly primitiveCount: number;
  readonly positionVersion: number;
  readonly indexVersion: number;
  readonly positionIdentity: object;
  readonly indexIdentity: object | undefined;
  readonly positionCount: number;
  readonly stride: number;
  readonly ranges = new Uint32Array(2 * MAX_CALLS);
  private readonly projection = new Matrix4();
  private readonly gapStart = new Int32Array(MAX_CALLS - 1);
  private readonly gapEnd = new Int32Array(MAX_CALLS - 1);
  private readonly gapSize = new Int32Array(MAX_CALLS - 1);
  private lastStart = -1;
  private lastEnd = -1;
  private lastCoordinateSystem = -1;
  private lastReversed = false;
  private count = 0;

  constructor(position: Position, index: BufferAttribute | null, private readonly blockSize = BLOCK) {
    const storage = positionStorage(position);
    this.positionVersion = storage.version;
    this.indexVersion = index?.version ?? -1;
    this.positionIdentity = staticStorageInfo(storage).arrayIdentity;
    this.indexIdentity = index ? staticStorageInfo(index).arrayIdentity : undefined;
    this.positionCount = position.count;
    this.primitiveCount = index?.count ?? position.count;
    this.stride = position instanceof InterleavedBufferAttribute ? position.data.stride : 3;
    this.boxes = new Float32Array(Math.ceil(this.primitiveCount / this.blockSize) * 6);
  }

  *build(position: Position, index: BufferAttribute | null, margin: number): Generator<void> {
    const xyz = position.array, indices = index?.array, blockSize = this.blockSize;
    for (let start = 0, k = 0; start < this.primitiveCount; start += blockSize, k += 6) {
      let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
      const end = Math.min(start + blockSize, this.primitiveCount);
      for (let i = start; i < end; i++) {
        const vertex = this.stride * (indices ? indices[i] : i);
        const x = xyz[vertex], y = xyz[vertex + 1], z = xyz[vertex + 2];
        x0 = Math.min(x0,x); y0 = Math.min(y0,y); z0 = Math.min(z0,z);
        x1 = Math.max(x1,x); y1 = Math.max(y1,y); z1 = Math.max(z1,z);
      }
      // Leave room at clipping planes for Float32 GPU matrix multiplication.
      this.boxes[k] = x0-margin; this.boxes[k+1] = y0-margin; this.boxes[k+2] = z0-margin;
      this.boxes[k+3] = x1+margin; this.boxes[k+4] = y1+margin; this.boxes[k+5] = z1+margin;
      if ((k / 6 + 1) % 16 === 0) yield;
    }
  }

  matches(p: Position, idx: BufferAttribute | null) {
    // The backing's opaque identity survives lossless CPU parking. Reading the
    // array merely to compare identity would inflate the whole city on each pass.
    const storage = positionStorage(p);
    const stride = p instanceof InterleavedBufferAttribute ? p.data.stride : 3;
    return this.stride === stride && this.positionVersion === storage.version && this.positionCount === p.count &&
      this.primitiveCount === (idx?.count ?? p.count) && this.indexVersion === (idx?.version ?? -1) &&
      this.positionIdentity === staticStorageInfo(storage).arrayIdentity &&
      this.indexIdentity === (idx ? staticStorageInfo(idx).arrayIdentity : undefined);
  }

  plan(matrix: Matrix4, camera: Camera, frustum: Frustum, start: number, end: number) {
    if (this.projection.equals(matrix) && this.lastStart === start && this.lastEnd === end &&
        this.lastCoordinateSystem === camera.coordinateSystem && this.lastReversed === camera.reversedDepth) return this.count;
    this.projection.copy(matrix);
    this.lastStart = start;
    this.lastEnd = end;
    this.lastCoordinateSystem = camera.coordinateSystem;
    this.lastReversed = camera.reversedDepth;
    frustum.setFromProjectionMatrix(matrix, camera.coordinateSystem, camera.reversedDepth);
    const boxes=this.boxes, gaps=MAX_CALLS-1, blockSize=this.blockSize;
    this.gapSize.fill(0);
    let first=-1, previousEnd=-1;
    for (let block=Math.floor(start/blockSize); block*blockSize<end; block++) {
      const offset=block*6;
      let visible=true;
      for (const plane of frustum.planes) {
        const {x,y,z}=plane.normal;
        if (x*boxes[offset+(x<0?0:3)] + y*boxes[offset+(y<0?1:4)] +
            z*boxes[offset+(z<0?2:5)] + plane.constant < 0) { visible=false; break; }
      }
      if (!visible) continue;
      const begin=Math.max(start,block*blockSize);
      if (first<0) first=begin;
      if (previousEnd>=0 && begin>previousEnd) {
        // Keep the seven largest interior gaps, in source order. A missed
        // culling opportunity only submits additional original triangles.
        let slot=0;
        for (let i=1;i<gaps;i++) if (this.gapSize[i]<this.gapSize[slot]) slot=i;
        const size=begin-previousEnd;
        if (size>this.gapSize[slot]) {
          this.gapStart[slot]=previousEnd; this.gapEnd[slot]=begin; this.gapSize[slot]=size;
        }
      }
      previousEnd=Math.min(end,(block+1)*blockSize);
    }
    this.count=0;
    if (first<0) return 0;
    let cursor=first, kept=0;
    while (cursor<previousEnd) {
      let next=-1;
      for (let i=0;i<gaps;i++) if (this.gapSize[i] && this.gapStart[i]>=cursor &&
          (next<0 || this.gapStart[i]<this.gapStart[next])) next=i;
      const stop=next<0?previousEnd:this.gapStart[next];
      this.ranges[2*this.count]=cursor;
      this.ranges[2*this.count+1]=stop-cursor;
      this.count++; kept+=stop-cursor;
      cursor=next<0?previousEnd:this.gapEnd[next];
    }
    // One ordinary draw is cheaper than splitting a skyline-wide view.
    if (this.count>1 && kept>(end-start)*.78) {
      this.ranges[0]=first; this.ranges[1]=previousEnd-first; this.count=1;
    }
    return this.count;
  }
}

/** Freeze only the source index intervals of an already-built surrounding tile.
 * As with its existing bounding sphere, no duplicate vertex or index array is kept. */
export function* registerPackedSurroundingDraws(geometry: BufferGeometry, size: 2 | 3): Generator<void, number> {
  const position = geometry.getAttribute("position"), index = geometry.index;
  if (!position || position.itemSize !== 3 || position.normalized ||
      (position instanceof InterleavedBufferAttribute && position.offset !== 0) ||
      (index && index.itemSize !== 1)) return 0;
  const count = index?.count ?? position.count;
  if (count < MIN_INDICES || count % size || !(position.array instanceof Uint16Array)) return 0;
  const bounds = new IndexedBounds(position, index);
  // Surrounding tile positions are centimetre offsets, scaled by .01 on the mesh.
  yield* bounds.build(position, index, 16);
  packedTiles.set(geometry, {size, bounds});
  return bounds.boxes.byteLength;
}

/** Build from the final draped positions, after all local park and path cuts.
 * Publish atomically. During preparation and after mutations, use the normal draw. */
export function* prepareParkLawnDraws(root: Object3D, batch = ""): Generator<void> {
  const name = batch === "surface-sand" ? SAND : batch === "surface-earth" ? EARTH : LAWN;
  const mesh = root.getObjectByName(name) as Mesh | undefined;
  if (!mesh?.isMesh || mesh.parent?.name !== "smooth OSM water and parkland") return;
  const geometry = mesh.geometry, position = geometry.getAttribute("position"), index = geometry.index;
  if (!index || index.itemSize !== 1 || index.count < (name === LAWN ? 150_000 : MIN_INDICES) || index.count % 3 ||
      !position || position.itemSize !== 3 || position.normalized ||
      (position instanceof InterleavedBufferAttribute && position.offset !== 0) ||
      isParkedStaticStorageV321(positionStorage(position)) || isParkedStaticStorageV321(index) ||
      !(position.array instanceof Float32Array) ||
      !(index.array instanceof Uint16Array || index.array instanceof Uint32Array) ||
      parkBounds.get(geometry)?.matches(position, index)) return;
  // At most 3,072 six-float boxes (72 KiB) for a citywide lawn. Use larger
  // blocks than a street tile: the lawn alone can contain 1.6 million faces.
  const blockSize = 3 * Math.max(name === LAWN ? 768 : 192, Math.ceil(index.count / (3 * 3072)));
  const bounds = new IndexedBounds(position, index, blockSize);
  yield* bounds.build(position, index, .125);
  if (geometry.getAttribute("position") === position && geometry.index === index && bounds.matches(position, index))
    parkBounds.set(geometry, bounds);
}

/** Refine the normal Three.js draw without changing its geometry, render list,
 * shader, attributes or material callbacks. Its drawRange (including a zero-count
 * prewarm) and material group remain authoritative. Unsupported paths pass through. */
export function installDistrictDrawCullingV383(renderer: WebGLRenderer): () => void {
  const active=installed.get(renderer);
  if (active) return active;
  const original=renderer.renderBufferDirect;
  const cache=new WeakMap<BufferGeometry, IndexedBounds>();
  const clip=new Matrix4(), frustum=new Frustum();
  const partial: GeometryGroup={start:0,count:0,materialIndex:0};
  const wrapped: WebGLRenderer["renderBufferDirect"]=function(camera,scene,geometry,material,object,group) {
    const packed = packedTiles.get(geometry);
    const park = parkBounds.get(geometry);
    const size = packed?.size ?? (park ? 3 : object && verticesPerPrimitive.get(object.name));
    if (!size) return original.call(renderer,camera,scene,geometry,material,object,group);
    let viewBias = 0;
    if (size === 2) {
      const bias = inkLineViewBias(material);
      if (!(object as LineSegments).isLineSegments || !object.frustumCulled ||
          !(material as LineBasicMaterial).isLineBasicMaterial || bias === undefined ||
          geometry.morphAttributes.position?.length || "isInstancedBufferGeometry" in geometry) {
        return original.call(renderer,camera,scene,geometry,material,object,group);
      }
      viewBias = bias;
    } else if (!supportedMesh(object,material,geometry) ||
        ((packed || park || cityBodies.has(object.name)) && !groundRangeShaderSafeV383(material))) {
      return original.call(renderer,camera,scene,geometry,material,object,group);
    }
    const p=geometry.getAttribute("position"), idx=geometry.index;
    if ((!packed && !park && !(p instanceof BufferAttribute)) || !p || p.itemSize!==3 ||
        ((packed || park) && (p.normalized || (p instanceof InterleavedBufferAttribute && p.offset!==0))) ||
        (idx && idx.itemSize!==1)) {
      return original.call(renderer,camera,scene,geometry,material,object,group);
    }
    const total=idx?.count ?? p.count;
    const start=Math.max(0,geometry.drawRange.start,group?.start ?? 0);
    const end=Math.min(total,geometry.drawRange.start+geometry.drawRange.count,group?group.start+group.count:Infinity);
    if (end-start<MIN_INDICES || start%size || end%size) return original.call(renderer,camera,scene,geometry,material,object,group);
    let map=packed?.bounds ?? park ?? cache.get(geometry);
    if (!map?.matches(p,idx)) {
      if (park || packed || isParkedStaticStorageV321(positionStorage(p)) ||
          (idx && isParkedStaticStorageV321(idx)) || !(p.array instanceof Float32Array) || (idx && !(idx.array instanceof Uint16Array || idx.array instanceof Uint32Array)))
        return original.call(renderer,camera,scene,geometry,material,object,group);
      map=new IndexedBounds(p,idx);
      for (const _ of map.build(p,idx,.125)) {}
      cache.set(geometry,map);
    }
    // Match the stock line shader's optional view-space depth adjustment
    // before projection, including for scaled objects and perspective cameras.
    clip.copy(camera.matrixWorldInverse);
    clip.elements[14] += viewBias;
    clip.premultiply(camera.projectionMatrix).multiply(object.matrixWorld);
    const count=map.plan(clip,camera,frustum,start,end);
    if (count===1 && map.ranges[0]===start && map.ranges[1]===end-start)
      return original.call(renderer,camera,scene,geometry,material,object,group);
    partial.materialIndex=group?.materialIndex ?? 0;
    for (let i=0;i<count;i++) {
      partial.start=map.ranges[2*i];
      partial.count=map.ranges[2*i+1];
      original.call(renderer,camera,scene,geometry,material,object,partial);
    }
  };
  renderer.renderBufferDirect=wrapped;
  const dispose=() => {
    if (renderer.renderBufferDirect===wrapped) renderer.renderBufferDirect=original;
    installed.delete(renderer);
  };
  installed.set(renderer,dispose);
  return dispose;
}
