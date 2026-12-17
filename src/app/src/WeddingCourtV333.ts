import { facadeCues } from "./weddingTraceryV411";
import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, Group, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, ShapeUtils, Vector2,
} from "three";
import drawnEnvelopes from "./data/districtCourtsV229Envelopes.json";
import nativeEnvelopes from "./data/districtCourtsV229Native.json";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { freezeStaticSceneTransforms } from "./staticSceneTransforms";

type Point = readonly [u: number, y: number];
type Cue = { ring: readonly Point[]; depth: number; color: number };
type Label = { text: string; center: number[]; direction: number[]; normal: number[]; height: number; color: number };
type Recognition = {
  key: string; owner: string; boxes: number[][]; rods: number[][]; nativeRows: number[][]; labels: Label[];
};
type Range = readonly [first: number, last: number];

const OWNER = "DEBE01YYK00041Iw";
const CENTER_X = 254.6545;
const CENTER_Z = -3439.5005;
const DX = 0.6998499207070085;
const DZ = 0.7142899190709567;
const BASE_Y = 5.2;
const DRAWN_BOXES: readonly Range[] = [[1136, 1147], [1164, 1175], [1192, 1203], [1220, 1231], [1960, 1960], [2056, 2061]];
const DRAWN_RODS: readonly Range[] = [[144, 149], [178, 187]];
const NATIVE_ROWS: readonly Range[] = [[2564, 2608], [2653, 2673], [2702, 2722], [2751, 2771], [4527, 4536], [4820, 4871]];
const V293_PANES = [284, 285, 286, 291, 292, 293, 298, 299, 300, 305, 306, 307];

function control(value: unknown): number {
  const json = JSON.stringify(value);
  let hash = 2166136261;
  for (let i = 0; i < json.length; i++) hash = Math.imul(hash ^ json.charCodeAt(i), 16777619);
  return hash >>> 0;
}

function outside(rows: number[][], ranges: readonly Range[]): number[][] {
  return rows.filter((_, i) => ranges.every(([first, last]) => i < first || i > last));
}

/** The V293 layer generates both modes from the same pane and plaque records. */
export function weddingCourtV333PreviousPanes(site: {
  key: string; sourceOwner: string; panes: number[][]; label: Label;
}): ReadonlySet<number> | null {
  if (site.key !== "wedding" || site.sourceOwner !== OWNER ||
    control([site.key, site.sourceOwner, site.panes, site.label]) !== 4055527600) return null;
  return new Set(V293_PANES);
}

function keepDrawnPlinthEnds(row: number[]): number[][] {
  const [x, y, z, width, height, depth, yaw, color] = row;
  const halfOpening = 3.58;
  const flankWidth = width / 2 - halfOpening;
  const center = halfOpening + flankWidth / 2;
  return [-center, center].map(u => [
    x + Math.cos(yaw) * u, y, z - Math.sin(yaw) * u, flankWidth, height, depth, yaw, color,
  ]);
}

function drawnFacade(cues: readonly Cue[]): Mesh {
  const positions: number[] = [], colors: number[] = [];
  const color = new Color();
  const point = ([u, y]: Point, depth: number) => [
    CENTER_X + DX * u - DZ * depth, y, CENTER_Z + DZ * u + DX * depth,
  ];
  const triangle = (a: number[], b: number[], c: number[]) => {
    positions.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) colors.push(color.r, color.g, color.b);
  };
  for (const {ring, depth, color: tint} of cues) {
    const front = ring.map(p => point(p, depth)), back = ring.map(p => point(p, .025));
    color.setHex(tint);
    for (const [a, b, c] of ShapeUtils.triangulateShape(ring.map(([x, y]) => new Vector2(x, y)), []))
      triangle(front[a], front[b], front[c]);
    color.multiplyScalar(.80);
    for (let i = 0; i < ring.length; i++) {
      const next = (i + 1) % ring.length;
      triangle(back[i], back[next], front[next]);
      triangle(back[i], front[next], front[i]);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute("color", new BufferAttribute(new Float32Array(colors), 3));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const day = new MeshBasicMaterial({vertexColors: true, side: DoubleSide});
  const night = new MeshStandardMaterial({vertexColors: true, side: DoubleSide, roughness: .88});
  const mesh = new Mesh(geometry, day);
  mesh.userData = {dayMaterial: day, nightMaterial: night};
  return mesh;
}

function contains(ring: readonly Point[], u: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i], [c, d] = ring[j];
    if ((b > y) !== (d > y) && u < a + (y - b) * (c - a) / (d - b)) inside = !inside;
  }
  return inside;
}

function nativeFacade(cues: readonly Cue[], blocks: number[][]): Mesh | null {
  const rows: number[][] = [];
  // Rasterize onto the exposed cardinal Z faces of the actual one-metre wall
  // columns. Coalesce adjacent equal cells vertically before allocating buffers.
  const step = .125;
  const sorted = [...cues].sort((a, b) => b.depth - a.depth);
  const firstColumn = Math.floor((CENTER_X - DX * 5.3) / step);
  const lastColumn = Math.ceil((CENTER_X + DX * 5.3) / step);
  const firstCell = Math.floor(BASE_Y / step), endCell = Math.ceil(25.85 / step);
  for (let column = firstColumn; column < lastColumn; column++) {
    const x = (column + .5) * step, u = (x - CENTER_X) / DX;
    const expectedZ = CENTER_Z + DZ * u;
    const front = blocks.reduce((best, [bx, by, bz, w, h, d]) => {
      const face = bz + d / 2;
      return Math.abs(x - bx) < w / 2 && by - h / 2 <= BASE_Y && by + h / 2 >= 25.8 &&
        Math.abs(face - expectedZ) <= 1.45 ? Math.max(best, face) : best;
    }, -Infinity);
    let active: Cue | undefined;
    let start = 0;
    for (let cell = firstCell; cell <= endCell; cell++) {
      const cue = cell === endCell ? undefined : sorted.find(p => contains(p.ring, u, (cell + .5) * step));
      if (cue?.depth === active?.depth && cue?.color === active?.color) continue;
      if (active) {
        if (!Number.isFinite(front)) return null;
        const height = (cell - start) * step, depth = .08 + active.depth * .76;
        rows.push([x, start * step + height / 2, front + depth / 2 - .012,
          step, height, depth, active.color]);
      }
      start = cell;
      active = cue;
    }
  }
  return rows.length ? justicePalaceV183Boxes(rows, true) : null;
}

/** Prepare the replacement before omitting any old rows. The full existing
 * mode-specific recognition and source envelope must both match. */
export function createWeddingCourtV333(site: Recognition, native: boolean, annexOnly = false) {
  if (site.key !== "wedding" || site.owner !== OWNER) return null;
  const envelope = native ? nativeEnvelopes.sites.find(s => s.key === "wedding") :
    drawnEnvelopes.sites.find(s => s.key === "wedding");
  if (!envelope) return null;
  const envelopeRows = "blocks" in envelope ? envelope.blocks : envelope.surfaces;
  if (control([envelope.key, envelope.owners, envelopeRows]) !== (native ? 1114846709 : 752879898)) return null;
  const rows = native ? site.nativeRows : site.boxes;
  const proof = native ? [site.key, site.owner, rows, site.labels] : [site.key, site.owner, rows, site.rods, site.labels];
  if (control(proof) !== (native ? 3830337895 : 2508507545)) return null;
  if (annexOnly) {
    // Restore the plain window rows on the second building. The tracery
    // moves to the surveyed Brunnenplatz frontage in WeddingV411.
    return {
      root: new Group(), rows: rows.slice(0, native ? 4820 : 2056),
      rods: native ? [] : site.rods.slice(0,178), labels: site.labels.slice(1),
    };
  }
  const cues = facadeCues();
  const mesh = "blocks" in envelope ? nativeFacade(cues, envelope.blocks) : drawnFacade(cues);
  if (!mesh) return null;
  mesh.name = "Wedding Brunnenplatz curtain arch, tracery and double portal v333";
  const meta = {
    siteKey: "wedding", sourceOwner: OWNER, textureFree: true, requiredBeforeNavigation: true,
    blockNative: native, nativeMinecraft: native, keepInMinecraft: native, fullStaticDetailOnTouch: true,
  };
  Object.assign(mesh.userData, meta);
  const root = new Group();
  root.name = "Amtsgericht Wedding – Brunnenplatz 1, Schaufassade v333";
  root.userData = meta;
  root.add(mesh);
  const retainedRows = outside(rows, native ? NATIVE_ROWS : DRAWN_BOXES);
  if (!native) retainedRows.push(...keepDrawnPlinthEnds(site.boxes[1960]));
  return {
    root: freezeStaticSceneTransforms(root), rows: retainedRows,
    rods: native ? [] : outside(site.rods, DRAWN_RODS), labels: site.labels.slice(1),
  };
}
