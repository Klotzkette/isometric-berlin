import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import { releaseScratchBuffer } from "./releaseScratchBuffer";

// Each additional slice advances a byte's CRC by one more trailing zero byte.
const crcTable = new Uint32Array(8 * 256);
for (let byte = 0; byte < 256; byte++) {
  let word = byte;
  for (let bit = 0; bit < 8; bit++) word = (word >>> 1) ^ (word & 1 ? 0xedb88320 : 0);
  crcTable[byte] = word;
}
for (let i = 256; i < crcTable.length; i++) {
  const prior = crcTable[i - 256];
  crcTable[i] = (prior >>> 8) ^ crcTable[prior & 255];
}

function crc32(bytes: Uint8Array): number {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let word = 0xffffffff;
  let at = 0;
  // Slicing by eight removes the sequential lookup dependency for a whole
  // block. DataView also handles unaligned views and either host byte order.
  for (; at + 8 <= bytes.length; at += 8) {
    const first = word ^ view.getUint32(at, true);
    const second = view.getUint32(at + 4, true);
    word = crcTable[7 * 256 + (first & 255)] ^ crcTable[6 * 256 + ((first >>> 8) & 255)]
      ^ crcTable[5 * 256 + ((first >>> 16) & 255)] ^ crcTable[4 * 256 + (first >>> 24)]
      ^ crcTable[3 * 256 + (second & 255)] ^ crcTable[2 * 256 + ((second >>> 8) & 255)]
      ^ crcTable[256 + ((second >>> 16) & 255)] ^ crcTable[second >>> 24];
  }
  for (; at < bytes.length; at++) word = (word >>> 8) ^ crcTable[(word ^ bytes[at]) & 255];
  return (~word) >>> 0;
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
