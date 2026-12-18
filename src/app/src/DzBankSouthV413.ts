import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { freezeStaticSceneTransform } from "./staticSceneTransforms";
import { MINECRAFT_ARCHITECTURAL_BLOCKS as B } from "./visual-modes/minecraft/palette";

// Gehry's apartment elevation opposite the memorial. The limestone screen at
// Pariser Platz and the steel/glass roof belong to PariserPlatzNeighboursV374.
// Coordinates in metres from the resident Alt-Mitte packets, before fittings.
// See docs/dz-bank-south-v413.md for the two 2025 photographic references.
type Point = [number, number];
const street: Point[] = [
  [490.84, 457.99], [494.03, 457.73], [497.16, 456.50], [500.44, 457.19],
  [522.77, 455.33], [525.89, 454.08], [529.18, 454.80], [532.37, 454.53],
];
const folds: Point[] = [
  [490.64, 455.66], [493.90, 456.14], [497.03, 454.92], [500.30, 455.61],
  [503.48, 455.34], [506.60, 454.12], [509.87, 454.82], [513.07, 454.56],
  [516.17, 453.31], [519.43, 454.10], [522.63, 453.77], [525.76, 452.51],
  [529.03, 453.22], [532.15, 452.12],
];
const penthouse: Point[] = [
  [490.64, 455.66], [493.83, 455.33], [496.98, 454.13], [500.21, 454.85],
  [503.42, 454.60], [506.54, 453.44], [509.80, 454.06], [513, 453.79],
  [516.11, 452.65], [519.37, 453.26], [522.58, 452.99], [525.67, 451.71],
  [528.99, 452.46], [532.15, 452.12],
];

// Native has its own 2 m wall grid. Each digit is the number of 2 m
// steps south of z=450, from x=490 to x=532. First band covers y=3…21.
// Subsequent bands are 2 m high, including the two identical middle bands.
const steps = [
  "444444444444433333333",
  "444344444333333333233",
  "444333333333323322233",
  "444333333333323322233",
  "333333333333323322222",
  "332233332333222222222",
  "232222232332222221111",
  "222222222222212211011",
  "222222221112111111111",
];
const nativeAxes = [491, 495, 497, 501, 505, 507, 511, 515, 517, 521, 525, 527, 531];

export function createDzBankSouthV413(native = false) {
  const boxes: number[][] = [];
  const light = native ? B.quartzIvory : 0xefe3cd;
  const stone = native ? B.limestone : 0xdecdb0;
  const joint = native ? B.marbleShadow : 0xb8a587;
  const bronze = native ? B.deepRecess : 0x534d46;
  const metal = native ? B.iron : 0x9ca3a0;
  const shadow = native ? B.deepRecess : 0x28373d;
  const panes = native ? [B.tealGlass, B.iceGlass, B.iron] : [0x78999f, 0x93aeb3, 0x658692];

  function along([x, z]: Point, [endX, endZ]: Point) {
    const length = Math.hypot(endX - x, endZ - z);
    const dx = (endX - x) / length, dz = (endZ - z) / length;
    const yaw = Math.atan2(-dz, dx);
    function block(u: number, y: number, depth: number, width: number, height: number, back: number, color: number) {
      // depth is the exposed face, back the thickness measured inwards.
      const offset = depth - back / 2;
      const px = x + dx * u - dz * offset, pz = z + dz * u + dx * offset;
      if (native) boxes.push([px, y, pz, width, height, back, color]);
      else boxes.push([px, y, pz, width, height, back, yaw, color]);
    }
    function course(low: number, high: number, front: number, thickness: number, color: number) {
      block(length / 2, (low + high) / 2, front, length, high - low, thickness, color);
    }
    return { block, course, length };
  }
  type Span = ReturnType<typeof along>;

  function boxWindow(wall: Span, u: number, level: number, axis: number, low: number, high: number,
    front: number, backing: number) {
    const upper = level >= 6;
    const y = (low + high) / 2, h = high - low - (upper ? .62 : .53);
    const w = native ? 1.64 : upper ? 1.57 : 1.83;
    const { block } = wall;
    const tint = panes[(axis + (level % 3 === 0 ? 1 : 0)) % 3];
    // Box windows under and above the terrace have different projections.
    block(u, y, front, w, h, backing, bronze);
    block(u, y, front + .045, w - .17, h - .19, .06, tint);
    block(u, y, front + .10, .081, h - .14, .065, shadow);
    block(u, y - h / 2, front + .14, w + .16, .109, .33, metal);
    if (!upper) {
      // Lower guard glass, silver top rail and folded side return.
      block(u, y - h / 2 + .5, front + .18, w - .11, .86, .075, panes[(axis + 1) % 3]);
      block(u, y - h / 2 + .945, front + .21, w, .067, .135, metal);
      if (!native) {
        const side = axis % 3 === 2 ? -1 : 1;
        block(u + side * (w / 2 - .037), y - h / 2 + .5, front + .17, .075, .94, .18, metal);
      }
    }
  }

  function portals(wall: Span, centers: number[], widths: number[]) {
    for (let j = 0; j < centers.length; j++) {
      const w = widths[j], u = centers[j], lobby = j === 2;
      // The two flanking folds recess by almost one metre at entrance level.
      const backing = !native && (j === 0 || j === 4) ? 1.36 : .20;
      wall.block(u, 6.41, .335, w, 3.21, backing, lobby ? shadow : bronze);
      const n = lobby ? 5 : j === 0 ? 3 : 2;
      for (let k = 0; k < n; k++) {
        wall.block(u + w * ((k + .5) / n - .5), 6.42, .39, w / n - .095, 3.08, .085,
          lobby || j === 3 ? panes[2] : j === 4 ? shadow : metal);
      }
      wall.block(u, 7.99, .53, w + .16, .12, .43, joint);
      if (lobby) {
        wall.block(u, 7.41, .47, w, .102, .127, bronze);
        wall.block(u, 7.98, .86, w + .15, .085, .51, metal);
      }
    }
  }

  if (!native) {
    // At the seam x=512 the same long face continues in the next packet.
    // The shallow screen sits in front of the previous streamed window cues.
    let axis = 0;
    for (let i = 0; i < street.length - 1; i++) {
      const wall = along(street[i], street[i + 1]), bays = i === 3 ? 7 : 1;
      // The triangulated roof in the middle rises to y=22.30. Keep the
      // fifth row outside its slope before stepping back to the next fold.
      wall.course(4.80, 22.595, .245, .31, stone);
      wall.course(8.13, 8.52, .32, .25, light);
      for (let k = 0; k < 5; k++) {
        const lo = 8.52 + k * 2.815;
        wall.course(lo, lo + .073, .27, .11, joint);
        for (let j = 0; j < bays; j++)
          boxWindow(wall, (j + .5) * wall.length / bays, k, axis + j, lo, lo + 2.815, .58, .395);
      }
      if (i === 0 || i === 6) {
        wall.block(wall.length / 2, 6.42, .32, 1.58, 3.22, .13, bronze);
        wall.block(wall.length / 2, 6.42, .36, .065, 3.22, .07, metal);
      }
      axis += bays;
    }
    const south = along(street[0], street[7]);
    portals(south, [6.68, 15.92, 22.43, 27.23, 35.81], [5.41, 4.87, 5.20, 1.89, 5.53]);
    // Intermediate returns close the shallow terrace cheeks against the
    // retained end piers. The upper three residential levels recede separately.
    along(street[1], street[6]).course(22.415, 22.595, .31, 3.55, light);
    for (const i of [1, 12]) {
      const side = i === 1 ? along(street[1], folds[i]) : along(folds[i], street[6]);
      side.course(22.595, 26.06, .08, .15, stone);
    }
    for (let i = 0; i < 13; i++) {
      const wall = i === 0 ? along(street[0], street[1]) :
        i === 12 ? along(street[6], street[7]) : along(folds[i], folds[i + 1]);
      const color = i % 3 === 1 ? 0xd6c4a8 : i % 3 === 2 ? light : stone;
      wall.course(22.595, 26.06, .205, .28, color);
      wall.course(25.89, 26.06, .26, .32, light);
      boxWindow(wall, wall.length / 2, 5, i, 22.595, 26.06, .46, .32);
      const top = along(penthouse[i], penthouse[i + 1]);
      // The LoD2 stepped roof transects the curved wall at varying heights.
      // Keep that roof and the final crest. The new skin backs into the
      // existing steps. End bays sit behind the two main piers.
      top.course(26.06, 29.52, 1.02, 2.50, color);
      top.course(29.52, 34.96, .21, 2.78, color);
      for (let k = 0; k < 3; k++) {
        const lo = k === 0 ? 26.99 : 29.52 + (k - 1) * 2.72;
        const hi = k === 0 ? 29.52 : lo + 2.72;
        boxWindow(top, top.length / 2, k + 6, i, lo, hi, k === 0 ? 1.29 : .43, .32);
        if (k === 0) continue;
        top.course(lo, lo + .105, 1.32, 1.23, light);
        top.course(lo + .945, lo + 1.02, 1.31, .102, metal);
        for (let b = 0; b < 6; b++)
          top.block(top.length * (b + .5) / 6, lo + .525, 1.28, .046, .88, .054, metal);
      }
    }
  } else {
    // Use the exposed cardinal faces of the native v169 shell. A projecting
    // window spanning a vertical step backs into the shallowest support too.
    for (let band = 0; band < steps.length; band++) {
      const lo = band === 0 ? 4.8 : 19 + 2 * band;
      const hi = 21 + 2 * band;
      for (let start = 0, end = 0; start < 21; start = end) {
        const step = steps[band][start], z = 450 + 2 * Number(step);
        end = start + 1;
        while (end < 21 && steps[band][end] === step) end++;
        along([490 + 2 * start, z], [490 + 2 * end, z]).course(lo, hi, .18, .24, stone);
      }
    }
    for (let k = 0; k < 9; k++) {
      const lo = 8.52 + k * 3.14, hi = lo + 3.14;
      for (let i = 0; i < 13; i++) {
        const x = nativeAxes[i], col = (x - 491) / 2;
        const firstBand = Math.max(0, Math.floor((lo - 19) / 2));
        const endBand = Math.max(1, Math.ceil((hi - 19) / 2));
        const planes = steps.slice(firstBand, endBand)
          .map(row => 450 + 2 * Number(row[col]));
        const z = Math.max(...planes);
        const wall = along([x - 1, z], [x + 1, z]);
        boxWindow(wall, 1, k, i, lo, hi, .53, .42 + z - Math.min(...planes));
        if (k >= 7) {
          wall.course(lo, lo + .12, 1.06, 1.04, light);
          wall.course(lo + .91, lo + 1.01, 1.05, .15, metal);
          for (const u of [.1, .94, 1.9]) wall.block(u, lo + .5, 1.04, .10, .9, .13, metal);
        }
      }
    }
    portals(along([490, 458], [516, 458]), [6.7, 15.9, 22.4], [5.4, 4.9, 5.2]);
    portals(along([516, 456], [532, 456]), [1.4, 9.8], [1.9, 5.5]);
  }
  const mesh = justicePalaceV183Boxes(boxes, native);
  mesh.name = "DZ Bank · Behrenstraße 73, four folded bays v413";
  mesh.userData.nativeMinecraft = native;
  mesh.userData.fullStaticDetailOnTouch = true;
  return freezeStaticSceneTransform(mesh);
}
