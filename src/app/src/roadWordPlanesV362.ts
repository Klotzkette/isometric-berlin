import { inflateBoundedGzip as inflateRoadWordPlanes } from "./inflateBoundedGzip";
export { inflateRoadWordPlanes };
import { decodeLosslessBase85 } from "./losslessGzipBase85";
import { releaseScratchBuffer } from "./releaseScratchBuffer";

export const ROAD_PLANES_ENCODING = "road-word-planes-gzip-base85";
export type RoadWordBatch = {
  id: string;
  kind: "asphalt" | "paving" | "kerbs";
  xz: ArrayBuffer;
  indices?: ArrayBuffer;
};

/** Keep every bit of each original 32-bit word, including the sign of zero. */
function restoreWords(planes: Uint8Array, start: number, length: number): ArrayBuffer {
  const words = new Uint8Array(length);
  for (let plane = 0; plane < 4; plane++) {
    for (let target = plane; target < length; target += 4) words[target] = planes[start++];
  }
  return words.buffer;
}

type RoadWordRecord = { id: string; kind: RoadWordBatch["kind"]; coords: number; indices: number; encoded: string };

export function readRoadWordRecord(value: unknown, maxBytes: number): RoadWordRecord {
  if (!Array.isArray(value) || value.length !== 5) throw new Error("Invalid packed road record");
  const [id, kind, coords, indices, encoded] = value;
  if (typeof id !== "string" || !["asphalt", "paving", "kerbs"].includes(kind) ||
      !Number.isSafeInteger(coords) || coords < 0 || coords % (kind === "kerbs" ? 16 : 8) ||
      !Number.isSafeInteger(indices) || indices < 0 || indices % 12 ||
      (kind === "kerbs" && indices !== 0) || coords + indices > maxBytes ||
      typeof encoded !== "string" || encoded.length > maxBytes) throw new Error("Invalid packed road dimensions");
  return { id, kind, coords, indices, encoded };
}

export function readRoadWordBatch({ id, kind, coords, indices, encoded }: RoadWordRecord): RoadWordBatch {
  const compressed = decodeLosslessBase85(encoded);
  let planes: Uint8Array<ArrayBuffer> | undefined;
  try {
    planes = inflateRoadWordPlanes(compressed, coords + indices);
    const xz = restoreWords(planes, 0, coords);
    return kind === "kerbs" ? { id, kind, xz } : { id, kind, xz, indices: restoreWords(planes, coords, indices) };
  } finally {
    releaseScratchBuffer(compressed.buffer);
    releaseScratchBuffer(planes?.buffer);
  }
}
