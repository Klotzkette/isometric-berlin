import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { decodeBase64Bytes } from "./decodeBase64Bytes";

/** Exact double storage, independent of browser endianness. No Float32 conversion. */
export function decodeLosslessRoofCoordinates(source: {
  format: string; triangles: number; bytes: number; gzip: string;
}): Float64Array {
  if (source.format !== "lossless-f64le-roof-triangles-v1" ||
      !Number.isSafeInteger(source.triangles) || source.triangles < 0 ||
      source.bytes !== source.triangles * 9 * 8) throw new Error("Invalid packed roof coordinates");
  const packed = decodeBase64Bytes(source.gzip);
  const decoded = gunzipSync(packed);
  if (decoded.byteLength !== source.bytes) throw new Error("Incomplete packed roof coordinates");
  const littleEndian = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
  if (littleEndian && decoded.byteOffset % 8 === 0)
    return new Float64Array(decoded.buffer, decoded.byteOffset, decoded.byteLength / 8);
  const values = new Float64Array(source.triangles * 9);
  const view = new DataView(decoded.buffer, decoded.byteOffset, decoded.byteLength);
  for (let i = 0; i < values.length; i++) values[i] = view.getFloat64(i * 8, true);
  return values;
}

/** Inflate directly into the final Float64 buffer, then work back from its
 * last block. Each block consumes at most 10 bytes per vertex plus a trailer
 * and writes 24. Copy its palette/corners before expanding the same storage. */
export function decodeMillimetreRoofCoordinates(encoded: string, triangles: number): Float64Array {
  if (!Number.isSafeInteger(triangles) || triangles <= 0 || triangles > 1_000_000)
    throw new RangeError("Invalid navigation roof triangle count");
  const vertices = triangles * 3;
  const packed = decodeBase64Bytes(encoded);
  try {
    if (packed.length < 18) throw new Error("Incomplete navigation roof gzip");
    const bytes = new DataView(packed.buffer, packed.byteOffset, packed.byteLength)
      .getUint32(packed.byteLength - 4, true);
    const blocks = Math.ceil(vertices / 256);
    if (bytes < vertices + blocks * 10 || bytes > vertices * 10 + blocks)
      throw new Error("Invalid navigation roof gzip size");
    const result = new Float64Array(vertices * 3);
    const input = gunzipSync(packed, { out: new Uint8Array(result.buffer, 0, bytes + 1) });
    if (input.length !== bytes) throw new Error("Incomplete navigation roof coordinates");
    const palette = new Float64Array(256 * 3);
    const indices = new Uint8Array(256);
    let cursor = bytes;
    for (let block = blocks - 1; block >= 0; block--) {
      const first = block * 256;
      const count = Math.min(256, vertices - first);
      const size = input[cursor - 1] + 1;
      cursor -= 1 + count + size * 9;
      if (cursor < 0 || size > count) throw new Error("Invalid navigation roof palette");
      for (let axis = 0; axis < 3; axis++) {
        let mm = 0;
        for (let i = 0; i < size; i++) {
          const at = cursor + axis * size + i;
          const code = input[at] | input[at + 3 * size] << 8 | input[at + 6 * size] << 16;
          mm = ((mm + ((code >>> 1) ^ -(code & 1))) << 8) >> 8;
          palette[i * 3 + axis] = mm / 1000;
        }
      }
      const corners = cursor + size * 9;
      indices.set(input.subarray(corners, corners + count));
      for (let i = 0; i < count; i++) {
        if (indices[i] >= size) throw new Error("Invalid navigation roof corner");
        const from = indices[i] * 3;
        const to = (first + i) * 3;
        result[to] = palette[from];
        result[to + 1] = palette[from + 1];
        result[to + 2] = palette[from + 2];
      }
    }
    if (cursor !== 0) throw new Error("Trailing navigation roof coordinates");
    return result;
  } finally {
    releaseScratchBuffer(packed.buffer);
  }
}
