import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import { releaseScratchBuffer } from "./releaseScratchBuffer";

const crcTable = Uint32Array.from({ length: 256 }, (_, byte) => {
  let word = byte;
  for (let bit = 0; bit < 8; bit++) word = (word >>> 1) ^ (word & 1 ? 0xedb88320 : 0);
  return word;
});

function crc32(bytes: Uint8Array): number {
  let word = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) word = (word >>> 8) ^ crcTable[(word ^ bytes[i]) & 255];
  return (word ^ 0xffffffff) >>> 0;
}

/** Inflate one bounded frame and validate its complete gzip checksum before publication. */
export function inflateBoundedGzip(compressed: Uint8Array, size: number): Uint8Array<ArrayBuffer> {
  if (compressed.length < 18) throw new Error("Incomplete packed gzip");
  const footer = new DataView(compressed.buffer, compressed.byteOffset + compressed.length - 8, 8);
  if (footer.getUint32(4, true) !== size) throw new Error("Invalid packed gzip size");
  const scratch = new Uint8Array(size + 1);
  try {
    const planes = gunzipSync(compressed, { out: scratch });
    if (planes.length !== size) throw new Error("Invalid expanded gzip size");
    if (crc32(planes) !== footer.getUint32(0, true)) throw new Error("Invalid packed gzip checksum");
    return scratch.subarray(0, size);
  } catch (error) {
    releaseScratchBuffer(scratch.buffer);
    throw error;
  }
}
