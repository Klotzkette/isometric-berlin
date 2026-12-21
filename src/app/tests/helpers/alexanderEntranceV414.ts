import { expect } from "bun:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { type Group, InstancedBufferAttribute, InstancedMesh } from "three";
import v281 from "../fixtures/alexander-retention-v281.json";
import { staticGeometryAudit } from "./staticGeometryAudit";

// Only the mirrored lettering (96 strokes) and the corresponding native
// lettering + fascia (248 blocks) differ from 688c2e38. Keep the previous
// positions, including signed matrix zeros, outside the production bundle.
const raw = readFileSync(new URL("../fixtures/alexander-entrance-v414.json.gz", import.meta.url));
if (createHash("sha256").update(raw).digest("hex") !==
    "25b7704cbfd87579f433e4f36d8b5a1a1de0c0576182987d36e8a2b417f7eebd") {
  throw new Error("Changed entrance history");
}
type Patch = {
  rows: {what: "boxes" | "lines"; first: number; before: number[][]; sha: string};
  mesh: {name: string; first: number; before: number[]; sha: string};
};
const proof: Record<"native" | "drawn", Patch> = JSON.parse(gunzipSync(raw).toString());
const hash = (data: unknown) => createHash("sha256").update(JSON.stringify(data)).digest("hex");

export function replayEntranceV414(current: {boxes: number[][]; lines: number[][]}, native: boolean) {
  const { rows } = proof[native ? "native" : "drawn"];
  // The live scene hash covers the full batches. Pin the corrected label
  // separately before replaying the old entrance in the prefix test.
  expect(hash(current[rows.what].slice(rows.first, rows.first + rows.before.length))).toBe(rows.sha);
  expect(rows.before.length).toBe(native ? 248 : 96);
  current[rows.what].splice(rows.first, rows.before.length, ...rows.before);
}

// Compare the full live scene first, then construct a test-only view of the
// three batches as they stood before the v341 joints, transoms and cinema
// details. No renderer object, original hash or historical limit is changed.
export function realmAtV281(root: Group, native: boolean) {
  const mode = native ? "native" : "drawn";
  const { mesh } = proof[mode];
  const audit = staticGeometryAudit(root);
  expect(audit.hash).toBe(native ? "d6e92d5d52530d0743e4897f8339f39a31c754b384a088e472fb85f094a58d93"
    : "a131639b2dde9a473f11a4016321ca9b10d1970a9ba6b3515f1513dcd4342d94");
  const view = root.clone();
  // Three serialises userData when cloning and loses material prototypes.
  const meta: Record<string, unknown>[] = [];
  root.traverse(m => { meta.push(m.userData); });
  let cursor = 0;
  view.traverse(m => { m.userData = meta[cursor++]; });
  // v341 inserts facade boxes after the v257 prefix, before the v260
  // cinema suffix. Its cinema additions follow the original suffix.
  const facadeCount = native ? 7716 : 3156;
  let removed = 0;
  for (const suffix of v281.realm[mode].suffixes) {
    const m = view.getObjectByName(suffix.name) as InstancedMesh;
    const skip = native || m.name.endsWith(" blocks") ? facadeCount : 0;
    const count = suffix.start + suffix.count;
    expect(m.count).toBeGreaterThanOrEqual(count + skip);
    if (m.name === mesh.name) {
      const bits = new Uint32Array(m.instanceMatrix.array.buffer);
      expect(hash([...bits])).toBe(mesh.sha);
      expect(mesh.first + mesh.before.length / 16).toBe(suffix.start);
      bits.set(mesh.before, mesh.first * 16);
    }
    function retain(attribute: InstancedBufferAttribute) {
      const width = attribute.itemSize, src = attribute.array;
      const cut = suffix.start * width, end = count * width;
      const dst = new Float32Array(end);
      dst.set(src.subarray(0, cut));
      dst.set(src.subarray(cut + skip * width, end + skip * width), cut);
      return new InstancedBufferAttribute(dst, width);
    }
    removed += m.count - count;
    m.count = count;
    m.instanceMatrix = retain(m.instanceMatrix);
    m.instanceColor = retain(m.instanceColor!);
  }
  expect(removed).toBe(native ? 12784 : 4526);
  expect(staticGeometryAudit(root)).toEqual(audit);
  return { view, addedBytes: removed * 76 };
}
