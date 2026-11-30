import { gzipSync } from "node:zlib";
import { encodeLosslessWordPlanesV309 } from "./src/losslessWordStreamV309";
import type { PackedStreetField } from "./src/packedStreetSurfaces";

function packField(encoded: string, stride: 1 | 2): PackedStreetField {
  const raw = Buffer.from(encoded, "base64");
  if (!raw.length || raw.length > 2 * 1024 * 1024 || raw.length % (stride * 4) || raw.toString("base64") !== encoded) {
    throw new Error("Unexpected pinned street surface field");
  }
  const words = new Uint32Array(raw.length / 4);
  for (let i = 0; i < words.length; i++) words[i] = raw.readUInt32LE(i * 4);
  const compressed = gzipSync(encodeLosslessWordPlanesV309(words, stride), { level: 9 });
  compressed[9] = 0x13;
  return [compressed.toString("base64"), raw.length];
}

/** Called only after v320's entire-file and eager-field SHA-256 checks. */
export function packStreetSurfaces(rows: { positions_cm_b64: string; indices_b64: string }[]) {
  return rows.map(row => ({
    ...row,
    positions_cm_b64: packField(row.positions_cm_b64, 2),
    indices_b64: packField(row.indices_b64, 1),
  }));
}
