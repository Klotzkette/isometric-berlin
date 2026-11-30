import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { inflateBoundedGzip } from "./inflateBoundedGzip";
import { releaseScratchBuffer } from "./releaseScratchBuffer";

/** A native roof covers [x0,x1) in one integer z row. */
export function readNativeRoofRows(source: { zMin: number; rowCount: number; count: number; gzip: string }) {
  const { zMin, rowCount, count } = source;
  const offsetBytes = (rowCount + 1) * 4;
  const packed = decodeBase64Bytes(source.gzip);
  let bytes: Uint8Array<ArrayBuffer>;
  try {
    bytes = inflateBoundedGzip(packed, offsetBytes + count * 6);
  } finally {
    releaseScratchBuffer(packed.buffer);
  }
  const offsets = new Uint32Array(bytes.buffer, bytes.byteOffset, rowCount + 1);
  const values = new Int16Array(bytes.buffer, bytes.byteOffset + offsetBytes, count * 3);
  if (new Uint8Array(new Uint16Array([1]).buffer)[0] !== 1) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    for (let i = 0; i < offsets.length; i++) offsets[i] = view.getUint32(i * 4, true);
    for (let i = 0; i < values.length; i++) values[i] = view.getInt16(offsetBytes + i * 2, true);
  }
  return (x: number, z: number): number | null => {
    if (!Number.isFinite(x) || !Number.isFinite(z)) return null;
    const row = Math.floor(z) - zMin;
    if (row < 0 || row >= rowCount) return null;
    const cellX = Math.floor(x), first = offsets[row];
    let left = first, right = offsets[row + 1];
    while (left < right) {
      const mid = (left + right) >>> 1;
      if (values[mid] <= cellX) left = mid + 1;
      else right = mid;
    }
    const i = left - 1;
    return i >= first && cellX < values[count + i] ? values[2 * count + i] : null;
  };
}
