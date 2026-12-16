import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { packWords } from "./packStreetSurfaces";

const snapshots: Readonly<Record<string, readonly [sha256: string, unitsPerMetre: number]>> = {
  "data/altMitteV169Navigation/packet-000.json": ["19bf634cb6475ce5313e48c720b1f6cb8e9e9879bce2ea0898dd002288c1e4b8", 1],
  "data/altMitteV169Navigation/packet-001.json": ["7c43e591dcfc5429ba9b5b2503df0e8561a3bddf53cbc707c742b8c375d89cc6", 1000],
  "data/altMitteV169Navigation/packet-002.json": ["7d8cfe198ef1f670618157345997b672d51b38eafe92d6a1e9877ee8973eb832", 1000],
};

type SurveyRing = number[][];
type SurveyRow = { ring: SurveyRing; holes: SurveyRing[] };

/** A changed source takes the ordinary lossless JSON path until audited. */
export function packNavigationRings(path: string, source: string, rows: unknown[], exactJson: (value: unknown) => string) {
  const snapshot = snapshots[path];
  if (!snapshot || createHash("sha256").update(source).digest("hex") !== snapshot[0]) return;
  const scale = snapshot[1];
  const coordinates: number[] = [];
  function ringLength(ring: SurveyRing) {
    for (const point of ring) {
      if (point.length !== 2) throw new Error("Unexpected navigation point dimensions");
      for (const value of point) {
        const word = Math.round(value * scale) | 0;
        if (!Object.is(word / scale, value)) throw new Error("Inexact navigation coordinate");
        coordinates.push(word);
      }
    }
    return ring.length;
  }
  const metadata = (rows as SurveyRow[]).map(row => ({
    ...row, ring: ringLength(row.ring), holes: row.holes.map(ringLength),
  }));
  const json = Buffer.from(exactJson(metadata));
  const compressed = gzipSync(json, { level: 9 });
  compressed[9] = 0x13;
  return { metadata: compressed.toString("base64"), metadataBytes: json.length, scale,
    xy: packWords(Uint32Array.from(coordinates), 2) };
}
