import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { inflateBoundedGzip } from "./inflateBoundedGzip";
import { restoreWords, type PackedStreetField } from "./packedStreetSurfaces";
import { releaseScratchBuffer } from "./releaseScratchBuffer";

type PackedNavigationRings = {
  metadata: string; metadataBytes: number; scale: number; xy: PackedStreetField;
};
type SurveyRow = { ring: number[][]; holes: number[][][] };
type PackedRow = { ring: number; holes: number[] };

/** Decode just the scalar metadata as JSON. Each ring and hole receives its
 * own ordinary mutable coordinate pairs, in the surveyed winding and order. */
export function restoreNavigationRings({ metadata, metadataBytes, scale, xy }: PackedNavigationRings): SurveyRow[] {
  if ((scale !== 1 && scale !== 1000) || !Number.isSafeInteger(metadataBytes) ||
      metadataBytes <= 0 || metadataBytes > 2 * 1024 * 1024)
    throw new RangeError("Invalid navigation metadata");
  const compressed = decodeBase64Bytes(metadata);
  let raw: Uint8Array<ArrayBuffer> | undefined;
  let rows: PackedRow[];
  try {
    raw = inflateBoundedGzip(compressed, metadataBytes);
    rows = JSON.parse(new TextDecoder().decode(raw));
  } finally {
    releaseScratchBuffer(compressed.buffer);
    releaseScratchBuffer(raw?.buffer);
  }
  const words = restoreWords(xy, 2);
  let at = 0;
  function readRing(length: number) {
    if (!Number.isSafeInteger(length) || length < 0 || length * 2 > words.length - at)
      throw new RangeError("Invalid navigation ring length");
    const ring = new Array<number[]>(length);
    for (let point = 0; point < length; point++)
      ring[point] = [(words[at++] | 0) / scale, (words[at++] | 0) / scale];
    return ring;
  }
  try {
    for (const row of rows) {
      const ring = readRing(row.ring);
      const holes = row.holes.map(readRing);
      Object.assign(row, { ring, holes });
    }
    if (at !== words.length) throw new RangeError("Unused navigation coordinates");
    return rows as unknown as SurveyRow[];
  } finally {
    releaseScratchBuffer(words.buffer);
  }
}
