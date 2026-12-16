import { decodeBase64Bytes, encodeBase64Bytes } from "./decodeBase64Bytes";
import { inflateBoundedGzip } from "./inflateBoundedGzip";
import { decodeWordPlaneBytes } from "./losslessWordStreamV309";
import { releaseScratchBuffer } from "./releaseScratchBuffer";

const MAX_SURFACE_FIELD_BYTES = 2 * 1024 * 1024;
const littleEndian = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;

export type PackedStreetField = readonly [encoded: string, byteLength: number];
export type PackedStreetSurface = {
  positions_cm_b64: PackedStreetField;
  indices_b64: PackedStreetField;
};

export function restoreWords([encoded, size]: PackedStreetField, stride: 1 | 2) {
  if (!Number.isSafeInteger(size) || size <= 0 || size > MAX_SURFACE_FIELD_BYTES ||
      size % (4 * stride) !== 0 || typeof encoded !== "string" || encoded.length > MAX_SURFACE_FIELD_BYTES * 2) {
    throw new RangeError("Invalid packed street surface dimensions");
  }
  const compressed = decodeBase64Bytes(encoded);
  let planes: Uint8Array<ArrayBuffer> | undefined;
  try {
    planes = inflateBoundedGzip(compressed, size);
    return decodeWordPlaneBytes(planes, size / 4, stride);
  } finally {
    releaseScratchBuffer(compressed.buffer);
    releaseScratchBuffer(planes?.buffer);
  }
}

function restoreField(field: PackedStreetField, stride: 1 | 2): string {
  const words = restoreWords(field, stride);
  try {
    if (!littleEndian) {
      const view = new DataView(words.buffer);
      for (let i = 0; i < words.length; i++) view.setUint32(i * 4, words[i], true);
    }
    return encodeBase64Bytes(new Uint8Array(words.buffer));
  } finally {
    releaseScratchBuffer(words.buffer);
  }
}

/** Recreate the original writable records and their canonical base64 strings.
 * Each temporary frame holds one attribute of one surveyed road surface. */
export function restoreStreetSurfaces(rows: readonly PackedStreetSurface[]) {
  return rows.map(row => ({
    ...row,
    positions_cm_b64: restoreField(row.positions_cm_b64, 2),
    indices_b64: restoreField(row.indices_b64, 1),
  }));
}

export type PackedStreetKerbs = { lengths: number[]; xyCm: PackedStreetField };

export function restoreStreetKerbs({ lengths, xyCm }: PackedStreetKerbs) {
  const words = restoreWords(xyCm, 2);
  try {
    let i = 0;
    const paths = lengths.map(length => {
      if (!Number.isSafeInteger(length) || length < 0 || i + 2 * length > words.length)
        throw new RangeError("Invalid kerb path length");
      const path = new Array<number[]>(length);
      for (let point = 0; point < length; point++)
        path[point] = [(words[i++] | 0) / 100, (words[i++] | 0) / 100];
      return path;
    });
    if (i !== words.length) throw new RangeError("Unused kerb coordinates");
    return paths;
  } finally {
    releaseScratchBuffer(words.buffer);
  }
}
