import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { BufferAttribute, BufferGeometry, StaticDrawUsage } from "three";

/** Bound transient integer scratch to at most 12 MiB per geometry. */
export const EXACT_INDEX_MAX_VERTICES = 1_048_576;

export type ExactGeometryIndexResult = {
  changed: boolean;
  originalBytes: number;
  indexedBytes: number;
  savedBytes: number;
  originalVertexCount: number;
  vertexCount: number;
};

type AttributeView = {
  attribute: BufferAttribute;
  bytes: Uint8Array;
  words: Uint32Array | null;
  stride: number;
  wordStride: number;
};

function view(attribute: BufferAttribute): AttributeView {
  const array = attribute.array;
  const stride = attribute.itemSize * array.BYTES_PER_ELEMENT;
  const wordAligned = stride % 4 === 0 && array.byteOffset % 4 === 0;
  return {
    attribute,
    bytes: new Uint8Array(array.buffer, array.byteOffset, array.byteLength),
    words: wordAligned
      ? new Uint32Array(array.buffer, array.byteOffset, array.byteLength / 4)
      : null,
    stride,
    wordStride: wordAligned ? stride / 4 : 0,
  };
}

function immutable(attribute: BufferAttribute): boolean {
  return attribute.usage === StaticDrawUsage &&
    !("isInstancedBufferAttribute" in attribute) &&
    !("isFloat16BufferAttribute" in attribute) &&
    attribute.updateRanges.length === 0 &&
    attribute.onUploadCallback === BufferAttribute.prototype.onUploadCallback;
}

function hashVertex(views: AttributeView[], vertex: number): number {
  let hash = 2166136261;
  for (const entry of views) {
    if (entry.words) {
      const start = vertex * entry.wordStride;
      for (let i = 0; i < entry.wordStride; i++) {
        hash = Math.imul(hash ^ entry.words[start + i], 16777619);
      }
    } else {
      const start = vertex * entry.stride;
      for (let i = 0; i < entry.stride; i++) {
        hash = Math.imul(hash ^ entry.bytes[start + i], 16777619);
      }
    }
  }
  // Float positions frequently end in zero mantissa bits. Mix those upper
  // bits into the table address instead of clustering axis-aligned vertices.
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x7feb352d);
  hash ^= hash >>> 15;
  return hash >>> 0;
}

function equalVertex(views: AttributeView[], left: number, right: number): boolean {
  for (const entry of views) {
    if (entry.words) {
      const a = left * entry.wordStride;
      const b = right * entry.wordStride;
      for (let i = 0; i < entry.wordStride; i++) {
        if (entry.words[a + i] !== entry.words[b + i]) return false;
      }
    } else {
      const a = left * entry.stride;
      const b = right * entry.stride;
      for (let i = 0; i < entry.stride; i++) {
        if (entry.bytes[a + i] !== entry.bytes[b + i]) return false;
      }
    }
  }
  return true;
}

/** The city kits emit XYZ lines and XYZ + RGB surfaces. Read these common
 * complete layouts directly; custom attributes still participate in full. */
function vertexKeys(views: AttributeView[]) {
  const xyz = views[0].words;
  const colour = views[1];
  if (!xyz || views[0].wordStride !== 3 || views.length > 2 ||
      (colour && colour.stride !== 3)) {
    return {
      hash: (v: number) => hashVertex(views, v),
      equal: (a: number, b: number) => equalVertex(views, a, b),
    };
  }
  const rgb = colour?.bytes;
  const packed = (i: number) => rgb![i] | (rgb![i + 1] << 8) | (rgb![i + 2] << 16);
  return {
    hash(v: number): number {
      const i = v * 3;
      let h = Math.imul(xyz[i] ^ (xyz[i] >>> 16), 0x85ebca6b);
      h = Math.imul(h ^ xyz[i + 1], 0xc2b2ae35) ^ xyz[i + 2];
      if (rgb) h ^= Math.imul(packed(i), 0x165667b1);
      h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
      return h ^ (h >>> 15);
    },
    equal(a: number, b: number): boolean {
      const i = a * 3, j = b * 3;
      return xyz[i] === xyz[j] && xyz[i + 1] === xyz[j + 1] &&
        xyz[i + 2] === xyz[j + 2] && (!rgb || packed(i) === packed(j));
    },
  };
}

/**
 * Index one immutable geometry in place, merging only byte-identical vertices.
 * Triangle/line order, attribute bits, groups, draw range and bounds survive.
 * This is intended at construction boundaries before upload or animation;
 * callers must not apply it to authored vertex-range mutation schemes.
 * Scratch storage is two integer tables; no per-vertex strings or objects.
 */
export function indexGeometryExactly(geometry: BufferGeometry): ExactGeometryIndexResult {
  const position = geometry.getAttribute("position");
  const entries = Object.entries(geometry.attributes);
  const originalVertexCount = position?.count ?? 0;
  const originalBytes = entries.reduce((sum, [, attribute]) =>
    sum + attribute.array.byteLength, geometry.index?.array.byteLength ?? 0);
  const unchanged: ExactGeometryIndexResult = {
    changed: false, originalBytes, indexedBytes: originalBytes,
    savedBytes: 0, originalVertexCount, vertexCount: originalVertexCount,
  };
  if (!position || originalVertexCount < 3 ||
    !Number.isSafeInteger(originalVertexCount) || originalVertexCount > EXACT_INDEX_MAX_VERTICES ||
    Object.values(geometry.morphAttributes).some((attributes) => attributes.length > 0) ||
    (geometry.index && !immutable(geometry.index)) ||
    entries.some(([, attribute]) => !(attribute instanceof BufferAttribute) ||
      attribute.count !== originalVertexCount || !immutable(attribute))) return unchanged;

  const views = entries.map(([, attribute]) => view(attribute as BufferAttribute));
  const vertexBytes = views.reduce((sum, entry) => sum + entry.stride, 0);
  const indexCount = geometry.index?.count ?? originalVertexCount;
  if (indexCount * 2 >= originalBytes) return unchanged;
  // At most 70% occupancy even for a geometry with no duplicate vertices.
  let capacity = 8;
  while (capacity < originalVertexCount / 0.7) capacity *= 2;
  type Lookup = Uint16Array<ArrayBuffer> | Uint32Array<ArrayBuffer>;
  const LookupArray = originalVertexCount <= 65535 ? Uint16Array : Uint32Array;
  let table: Lookup | undefined;
  let remap: Lookup | undefined;
  try {
    table = new LookupArray(capacity);
    remap = new LookupArray(originalVertexCount);
    const mask = capacity - 1;
    const keys = vertexKeys(views);
    let uniqueCount = 0;
    for (let vertex = 0; vertex < originalVertexCount; vertex++) {
      let slot = keys.hash(vertex) & mask;
      while (table[slot] !== 0 && !keys.equal(vertex, table[slot] - 1)) {
        slot = (slot + 1) & mask;
      }
      if (table[slot] === 0) {
        table[slot] = vertex + 1;
        remap[vertex] = uniqueCount++;
        // Unique count can only increase. Stop before allocating output when
        // even the smallest possible index cannot provide an actual saving.
        if (uniqueCount * vertexBytes + indexCount * 2 >= originalBytes) return unchanged;
      } else {
        remap[vertex] = remap[table[slot] - 1];
      }
    }
    const indexBytes = uniqueCount <= 65535 ? 2 : 4;
    const indexedBytes = uniqueCount * vertexBytes + indexCount * indexBytes;
    if (indexedBytes >= originalBytes) return unchanged;

    // The hash slots are dead now. Reuse that allocation to map each compact
    // vertex back to its first input occurrence, once for all attributes.
    for (let vertex = 0, next = 0; next < uniqueCount; vertex++) {
      if (remap[vertex] === next) table[next++] = vertex;
    }
    const IndexArray = indexBytes === 2 ? Uint16Array : Uint32Array;
    let indices: Lookup;
    if (!geometry.index) {
      // For an unindexed input the remap already is the final index.
      indices = remap instanceof IndexArray ? remap : new IndexArray(remap);
      if (indices === remap) remap = undefined;
    } else {
      indices = new IndexArray(indexCount);
      for (let i = 0; i < indexCount; i++) {
        const vertex = geometry.index.getX(i);
        if (!Number.isInteger(vertex) || vertex < 0 || vertex >= originalVertexCount) return unchanged;
        indices[i] = remap[vertex];
      }
    }
    releaseScratchBuffer(remap?.buffer);
    remap = undefined;
    const replacements: Array<[string, BufferAttribute]> = [];
    for (let entryIndex = 0; entryIndex < entries.length; entryIndex++) {
      const [name] = entries[entryIndex];
      const entry = views[entryIndex];
      const original = entry.attribute;
      const ArrayType = original.array.constructor as { new(length: number): BufferAttribute["array"] };
      const values = new ArrayType(uniqueCount * original.itemSize);
      // Copy integer representations, including NaN payloads and signed zero.
      // No slice/view objects are needed for scattered positions or colours.
      const dest = entry.words ? new Uint32Array(values.buffer) : new Uint8Array(values.buffer);
      const src = entry.words ?? entry.bytes;
      const stride = entry.words ? entry.wordStride : entry.stride;
      if (uniqueCount === originalVertexCount) {
        dest.set(src);
      } else {
        for (let vertex = 0; vertex < uniqueCount; vertex++) {
          const offset = table[vertex] * stride;
          const target = vertex * stride;
          for (let word = 0; word < stride; word++) dest[target + word] = src[offset + word];
        }
      }
      const attribute = new BufferAttribute(values, original.itemSize, original.normalized);
      attribute.name = original.name;
      attribute.gpuType = original.gpuType;
      attribute.setUsage(original.usage);
      replacements.push([name, attribute]);
    }
    for (const [name, attribute] of replacements) geometry.setAttribute(name, attribute);
    const index = new BufferAttribute(indices, 1);
    if (geometry.index) {
      index.name = geometry.index.name;
      index.gpuType = geometry.index.gpuType;
    }
    geometry.setIndex(index);
    return {
      changed: true, originalBytes, indexedBytes, savedBytes: originalBytes - indexedBytes,
      originalVertexCount, vertexCount: uniqueCount,
    };
  } finally {
    // A remap adopted as the final index has already left scratch ownership.
    releaseScratchBuffer(table?.buffer);
    releaseScratchBuffer(remap?.buffer);
  }
}
