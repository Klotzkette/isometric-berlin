import { gzipSync } from "node:zlib";
import { encodeLosslessWordPlanesV309 } from "./src/losslessWordStreamV309";
import type { PackedStreetField, PackedStreetKerbs } from "./src/packedStreetSurfaces";

function packField(encoded: string, stride: 1 | 2): PackedStreetField {
  const raw = Buffer.from(encoded, "base64");
  if (!raw.length || raw.length > 2 * 1024 * 1024 || raw.length % (stride * 4) || raw.toString("base64") !== encoded) {
    throw new Error("Unexpected pinned street surface field");
  }
  const words = new Uint32Array(raw.length / 4);
  for (let i = 0; i < words.length; i++) words[i] = raw.readUInt32LE(i * 4);
  return packWords(words, stride);
}

export function packWords(words: Uint32Array, stride: 1 | 2): PackedStreetField {
  const compressed = gzipSync(encodeLosslessWordPlanesV309(words, stride), { level: 9 });
  compressed[9] = 0x13;
  return [compressed.toString("base64"), words.byteLength];
}

/** Reuse the road XY word planes only for exact signed centimetres. */
export function packStreetKerbs(rows: number[][][]): PackedStreetKerbs | undefined {
  const lengths = rows.map(row => row.length);
  const count = lengths.reduce((sum, size) => sum + size, 0);
  if (!count || count > 262144) return;
  const words = new Uint32Array(count * 2);
  let index = 0;
  for (const row of rows) {
    for (const point of row) {
      if (point.length !== 2) return;
      for (const coordinate of point) {
        const cm = Math.round(coordinate * 100);
        words[index++] = cm;
        if (!Object.is((cm | 0) / 100, coordinate)) return;
      }
    }
  }
  return { lengths, xyCm: packWords(words, 2) };
}

/** Called only after v320's entire-file and eager-field SHA-256 checks. */
export function packStreetSurfaces(rows: { positions_cm_b64: string; indices_b64: string }[]) {
  return rows.map(row => ({
    ...row,
    positions_cm_b64: packField(row.positions_cm_b64, 2),
    indices_b64: packField(row.indices_b64, 1),
  }));
}
