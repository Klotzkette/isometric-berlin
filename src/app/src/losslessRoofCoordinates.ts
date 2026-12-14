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

/** Inflate into the beginning of the final allocation. Expand backwards so writing
 * each double never overwrites a packed coordinate that still needs to be read. */
export function decodeMillimetreRoofCoordinates(encoded: string, triangles: number): Float64Array {
  if (!Number.isSafeInteger(triangles) || triangles <= 0 || triangles * 27 > 0xffffffff)
    throw new RangeError("Invalid navigation roof triangle count");
  const packed = decodeBase64Bytes(encoded);
  const bytes = triangles * 27;
  try {
    if (packed.length < 18 || new DataView(packed.buffer, packed.byteOffset, packed.byteLength)
      .getUint32(packed.byteLength - 4, true) !== bytes)
      throw new Error("Invalid navigation roof gzip size");
    const result = new Float64Array(triangles * 9);
    const input = gunzipSync(packed, { out: new Uint8Array(result.buffer, 0, bytes + 1) });
    if (input.length !== bytes) throw new Error("Incomplete navigation roof coordinates");
    for (let i = result.length - 1; i >= 0; i--) {
      const j = i * 3;
      const mm = (input[j] << 8 | input[j + 1] << 16 | input[j + 2] << 24) >> 8;
      result[i] = mm / 1000;
    }
    return result;
  } finally {
    releaseScratchBuffer(packed.buffer);
  }
}
