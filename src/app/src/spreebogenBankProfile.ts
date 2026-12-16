import { gustavPanoramaBaseV296, gustavPathTrianglesV296 } from "./waterfrontV296Profile";
/** Exact committed OSM axes; height ordinates preserve the prior DGM-linked profile.
 * The 5m relative upper path envelope is a documented landscape display value,
 * not a survey of every intermediate section. */
export const LUDWIG_ERHARD_UFER_WORLD_M = [
  [268.89, 1.692, -317.78],
  [240.53, 1.86, -345.51],
  [198.6, 2.086, -376.21],
  [154.86, 2.237, -397.92],
  [123.4, 1.982, -409.83],
  [106.26, 2.16, -414.97],
  [86.51, 2.164, -419.46],
  [75.63, 2.129, -420.57],
  [41.91, 2.308, -421.66],
  [23.85, 2.362, -421.39],
  [15.07, 2.353, -420.69],
  [-0.7, 2.382, -418.45],
  [-36.98, 2.35, -409.76],
  [-60.73, 2.101, -398.32],
  [-88.06, 1.867, -381.07],
  [-101.12, 1.864, -369.88],
  [-117.12, 1.927, -353.66],
  [-120.98, 2.005, -348.44],
  [-121.24, 2.031, -343.09],
  [-122.65, 2.081, -340.58],
  [-124.93, 2.139, -337.69],
  [-129.97, 2.066, -336.05],
  [-139.87, 2.214, -323.67],
] as const;

export const PANORAMAWEG_WORLD_M = [
  [-124.22, -325.56],
  [-98.49, -360.63],
  [-84.53, -372.27],
  [-70.48, -381.67],
  [-55.74, -390.26],
  [-46.62, -394.77],
  [-38.07, -398.56],
  [-20.48, -405.16],
  [-7.26, -408.73],
  [8.02, -411.42],
  [22.26, -412.29],
  [51.8, -412.48],
  [78.25, -411.51],
  [94.85, -409.16],
  [121.64, -402.9],
  [137.36, -397.98],
  [154.08, -391.58],
] as const;

export type SpreebogenPoint = readonly [number, number];

export const SPREEBOGEN_SHORE_WORLD_M: readonly SpreebogenPoint[] = [
  [-145.7, -328.7],
  [-132.1, -350.9],
  [-127.1, -358.1],
  [-123.1, -363.4],
  [-117.7, -369.8],
  [-109.4, -378.8],
  [-96.7, -389.4],
  [-90.4, -393.9],
  [-83.6, -398.3],
  [-74.6, -403.3],
  [-61.6, -410],
  [-50.1, -415.4],
  [-34.6, -422],
  [-23.7, -425.3],
  [-16.5, -427.2],
  [-3.7, -430.1],
  [7.2, -432],
  [17.1, -433.2],
  [26.1, -433.8],
  [41.1, -434.2],
  [54.9, -434],
  [68.3, -432.6],
  [77.1, -432],
  [93.6, -429.7],
  [116.9, -425.2],
  [141.9, -417.7],
  [159, -410.7],
  [169.2, -405.6],
  [176.3, -401.5],
  [182.9, -397.9],
  [200, -386.7],
  [214.7, -375.6],
  [234.1, -359.7],
  [245.2, -349.8],
  [252, -343.5],
  [268.3, -328],
  [274.7, -321],
];

export const SPREEBOGEN_BANK_SOURCES = {
  park: "https://www.openstreetmap.org/way/737280675",
  lowerPaths: [
    "https://www.openstreetmap.org/way/34834265",
    "https://www.openstreetmap.org/way/1128036906",
  ],
  upperPath: "https://www.openstreetmap.org/way/4395332",
  officialDescription:
    "https://www.berlin.de/sen/uvk/natur-und-gruen/landschaftsplanung/gruene-hauptwege/die-wege-im-ueberblick/artikel.930432.php",
  heightStatus:
    "Lower path ordinates retained from the committed profile; continuous grading and the upper-to-lower envelope up to 5m are procedural display interpolation, not new DGM measurements",
  shoreStatus:
    "Exact retained decimetre vertices of the three committed OSM river surface rings; source data are unchanged",
} as const;

const lower2d = LUDWIG_ERHARD_UFER_WORLD_M.map((p) => [p[0], p[2]] as const);

function samplePath(path: readonly SpreebogenPoint[]) {
  const segments = path.slice(1).map(([bx, bz], i) => {
    const [ax, az] = path[i], dx = bx - ax, dz = bz - az;
    return { ax, az, dx, dz, lengthSquared: dx * dx + dz * dz,
      minX: Math.min(ax, bx), maxX: Math.max(ax, bx), minZ: Math.min(az, bz), maxZ: Math.max(az, bz) };
  });
  return (x: number, z: number, radius = Infinity) => {
    // All three polylines run roughly east/west. A nearby real vertex is an
    // upper bound even at a bend. Test the surviving segments in source order
    // so equidistant segment ends retain their original height and normal.
    let limit = radius + 1e-9;
    if (radius === Infinity) {
      const fraction = (x - path[0][0]) / (path[path.length - 1][0] - path[0][0]);
      const seed = path[Math.round(Math.max(0, Math.min(1, fraction)) * segments.length)] ?? path[0];
      limit = Math.hypot(x - seed[0], z - seed[1]) + 1e-9;
    }
    let index = 0, t = 0, distance = Infinity;
    for (let i = 0; i < segments.length; i++) {
      const s = segments[i];
      if (x + limit < s.minX || x - limit > s.maxX || z + limit < s.minZ || z - limit > s.maxZ) continue;
      const rx = x - s.ax, rz = z - s.az;
      const along = Math.max(0, Math.min(1, (rx * s.dx + rz * s.dz) / s.lengthSquared));
      const d = Math.hypot(rx - along * s.dx, rz - along * s.dz);
      if (d <= radius && d < distance) {
        index = i; t = along; distance = d;
        limit = d + 1e-9;
      }
    }
    return { index, t, distance };
  };
}
const nearestLower = samplePath(lower2d);
const nearestShore = samplePath(SPREEBOGEN_SHORE_WORLD_M);
const nearestPanorama = samplePath(PANORAMAWEG_WORLD_M);
export const SPREEBOGEN_BANK_BOUNDS = {
  minX: -148,
  maxX: 278,
  minZ: -439,
  maxZ: -230,
} as const;
const inBounds = (x: number, z: number): boolean =>
  x >= SPREEBOGEN_BANK_BOUNDS.minX &&
  x <= SPREEBOGEN_BANK_BOUNDS.maxX &&
  z >= SPREEBOGEN_BANK_BOUNDS.minZ &&
  z <= SPREEBOGEN_BANK_BOUNDS.maxZ;

export function spreebogenLowerPathYAt(x: number, z: number): number {
  return lowerHeight(nearestLower(x, z));
}
function lowerHeight(q: ReturnType<typeof nearestLower>): number {
  const a = LUDWIG_ERHARD_UFER_WORLD_M[q.index],
    b = LUDWIG_ERHARD_UFER_WORLD_M[q.index + 1];
  return a[1] + (b[1] - a[1]) * q.t;
}

/** Lower promenade and the actual land strip to its OSM shore only. */
export function spreebogenPromenadeYAt(x: number, z: number): number | null {
  if (!inBounds(x, z)) return null;
  const q = nearestLower(x, z, 18);
  if (q.distance > 18) return null;
  const a = lower2d[q.index],
    b = lower2d[q.index + 1];
  const dx = b[0] - a[0],
    dz = b[1] - a[1],
    length = Math.hypot(dx, dz);
  const inland = ((x - a[0]) * dz - (z - a[1]) * dx) / length;
  // A round endcap is deliberately not extended along another bank.
  if (inland > 2.12) return null;
  const shore = nearestShore(x, z);
  const sa = SPREEBOGEN_SHORE_WORLD_M[shore.index],
    sb = SPREEBOGEN_SHORE_WORLD_M[shore.index + 1];
  const shoreInland =
    ((x - sa[0]) * (sb[1] - sa[1]) - (z - sa[1]) * (sb[0] - sa[0])) /
    Math.hypot(sb[0] - sa[0], sb[1] - sa[1]);
  // Shore runs west -> east; its land lies to the right/south.
  if (shoreInland > 0.15) return null;
  return ribbonYAt(lowerTriangles, x, z) ?? lowerHeight(q) + 0.055;
}

/** Optional replacement for coarse terrain only in the owned promenade strip. */
export function spreebogenTerrainYAt(
  x: number,
  z: number,
  fallback: number,
): number {
  return spreebogenPromenadeYAt(x, z) ?? spreebogenParkGradeAt(x, z, fallback);
}

/** Quay stone cap at the retained shoreline; all other banks keep their sampler. */
export function spreebogenBankTopAt(x: number, z: number): number | null {
  if (!inBounds(x, z) || nearestShore(x, z, 4.5).distance > 4.5)
    return null;
  return spreebogenLowerPathYAt(x, z) + 0.1;
}

export function spreebogenPanoramaYAt(index: number): number {
  const [x, z] = PANORAMAWEG_WORLD_M[index];
  const t = index / (PANORAMAWEG_WORLD_M.length - 1);
  const previous = spreebogenLowerPathYAt(x, z) + 0.15 + 4.85 * Math.sin(t * Math.PI) ** 0.72;
  return gustavPanoramaBaseV296(x, z, previous);
}

/** The same triangulated cross-section used by rendered path and navigation. */
export function spreebogenWalkSurfaceAt(
  x: number,
  z: number,
  currentY = Infinity,
  minecraft = false,
  mobileLike = false,
): number | null {
  if (!inBounds(x, z)) return null;
  if (minecraft) {
    const profile = minecraftPathProfile(mobileLike);
    const key = `${Math.floor(x / profile.step)}:${Math.floor(z / profile.step)}`;
    const upper = profile.upper.get(key);
    if (upper && currentY >= upper.y - 0.65) return upper.y;
    return profile.lower.get(key)?.y ?? spreebogenPromenadeYAt(x, z);
  }
  const lower = spreebogenPromenadeYAt(x, z);
  const q = nearestPanorama(x, z, 1.2);
  if (q.distance <= 1.2) {
    const upper = ribbonYAt(upperTriangles, x, z);
    if (upper !== null && currentY >= upper - 0.65) return upper;
  }
  return lower;
}

/** Only displayed coarse cells under the replacement strip / intersecting its shore. */
export function isSpreebogenRasterReplacementAt(
  x: number,
  z: number,
  cell: number,
): boolean {
  if (!inBounds(x, z)) return false;
  return (
    inPark(x, z) ||
    spreebogenPromenadeYAt(x, z) !== null ||
    nearestShore(x, z, cell * Math.SQRT1_2).distance <= cell * Math.SQRT1_2
  );
}

export type SpreebogenPathSection = {
  left: [number, number, number];
  right: [number, number, number];
  centre: [number, number, number];
};
export function spreebogenPathSections(
  path: readonly SpreebogenPoint[],
  height: (i: number) => number,
  width: number,
): SpreebogenPathSection[] {
  return path.map((p, i) => {
    const a = path[Math.max(0, i - 1)],
      b = path[Math.min(path.length - 1, i + 1)],
      dx = b[0] - a[0],
      dz = b[1] - a[1],
      length = Math.hypot(dx, dz) || 1;
    return {
      left: [
        p[0] - ((dz / length) * width) / 2,
        height(i),
        p[1] + ((dx / length) * width) / 2,
      ],
      right: [
        p[0] + ((dz / length) * width) / 2,
        height(i),
        p[1] - ((dx / length) * width) / 2,
      ],
      centre: [p[0], height(i), p[1]],
    };
  });
}
function pathTriangles(profile: readonly SpreebogenPathSection[], upper: boolean) {
  return profile.slice(1).flatMap((b, i) => gustavPathTrianglesV296(profile[i], b, upper).map(([p, q, r]) => {
    const dx = q[0] - p[0], dz = q[2] - p[2], ex = r[0] - p[0], ez = r[2] - p[2];
    return { p, dx, dz, ex, ez, den: dx * ez - dz * ex, qy: q[1] - p[1], ry: r[1] - p[1] };
  }));
}
function ribbonYAt(triangles: ReturnType<typeof pathTriangles>, x: number, z: number): number | null {
  for (const { p, dx, dz, ex, ez, den, qy, ry } of triangles) {
    if (Math.abs(den) < 1e-9) continue;
    const u = ((x - p[0]) * ez - (z - p[2]) * ex) / den;
    const v = (dx * (z - p[2]) - dz * (x - p[0])) / den;
    if (u >= -1e-8 && v >= -1e-8 && u + v <= 1 + 1e-8) return p[1] + u * qy + v * ry;
  }
  return null;
}
const lowerSections = spreebogenPathSections(
  lower2d,
  (i) => LUDWIG_ERHARD_UFER_WORLD_M[i][1] + 0.09,
  4,
);
const upperSections = spreebogenPathSections(
  PANORAMAWEG_WORLD_M,
  (i) => spreebogenPanoramaYAt(i) + 0.11,
  2.4,
);

const lowerTriangles = pathTriangles(lowerSections, false);
const upperTriangles = pathTriangles(upperSections, true);

export type SpreebogenMinecraftPathCell = {
  x: number;
  y: number;
  z: number;
  size: number;
  kind: "lower" | "upper";
};
type MinecraftPathProfile = {
  step: number;
  lower: Map<string, SpreebogenMinecraftPathCell>;
  upper: Map<string, SpreebogenMinecraftPathCell>;
};
const minecraftPathProfiles = new Map<boolean, MinecraftPathProfile>();

/** Clip a source triangle against a voxel cell, retaining its interpolated Y. */
function clippedPathTriangle(
  triangle: readonly number[][],
  x0: number,
  z0: number,
  step: number,
): number[][] {
  let polygon = triangle.map((p) => [...p]);
  for (const [axis, boundary, direction] of [
    [0, x0, 1], [0, x0 + step, -1], [2, z0, 1], [2, z0 + step, -1],
  ]) {
    const clipped: number[][] = [];
    for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i], b = polygon[(i + 1) % polygon.length];
      const insideA = (a[axis] - boundary) * direction >= 0;
      const insideB = (b[axis] - boundary) * direction >= 0;
      if (insideA) clipped.push(a);
      if (insideA !== insideB) {
        const t = (boundary - a[axis]) / (b[axis] - a[axis]);
        clipped.push(a.map((value, d) => value + (b[d] - value) * t));
      }
    }
    polygon = clipped;
    if (!polygon.length) break;
  }
  return polygon;
}

function minecraftPathProfile(mobileLike: boolean): MinecraftPathProfile {
  const cached = minecraftPathProfiles.get(mobileLike);
  if (cached) return cached;
  const step = mobileLike ? 2 : 1.4;
  const result: MinecraftPathProfile = { step, lower: new Map(), upper: new Map() };
  for (const kind of ["lower", "upper"] as const) {
    const sections = kind === "lower" ? lowerSections : upperSections;
    for (let i = 0; i < sections.length - 1; i++) {
      const a = sections[i], b = sections[i + 1];
      for (const triangle of gustavPathTrianglesV296(a,b,kind === "upper")) {
        const x0 = Math.floor(Math.min(...triangle.map((p) => p[0])) / step);
        const x1 = Math.floor(Math.max(...triangle.map((p) => p[0])) / step);
        const z0 = Math.floor(Math.min(...triangle.map((p) => p[2])) / step);
        const z1 = Math.floor(Math.max(...triangle.map((p) => p[2])) / step);
        for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
          const clipped = clippedPathTriangle(triangle, x * step, z * step, step);
          let area = 0;
          for (let k = 0; k < clipped.length; k++) {
            const p = clipped[k], q = clipped[(k + 1) % clipped.length];
            area += p[0] * q[2] - p[2] * q[0];
          }
          if (Math.abs(area) < 1e-8) continue;
          const y = clipped.reduce((sum, p) => sum + p[1], 0) / clipped.length;
          const key = `${x}:${z}`;
          if ((result[kind].get(key)?.y ?? -Infinity) >= y) continue;
          result[kind].set(key, { x: (x + 0.5) * step, y, z: (z + 0.5) * step, size: step, kind });
        }
      }
    }
  }
  minecraftPathProfiles.set(mobileLike, result);
  return result;
}

/** Every cell intersecting a path has a deck; rendering and walking share its top. */
export function spreebogenMinecraftPathCells(mobileLike = false): readonly SpreebogenMinecraftPathCell[] {
  const profile = minecraftPathProfile(mobileLike);
  return [...profile.lower.values(), ...profile.upper.values()];
}

export const SPREEBOGEN_PARK_RING_DM = [
  [1419, -4177],
  [1829, -3979],
  [2000, -3867],
  [2341, -3597],
  [2747, -3210],
  [2462, -3036],
  [1573, -2304],
  [1451, -2306],
  [197, -2338],
  [208, -2730],
  [-307, -2736],
  [-318, -2349],
  [-483, -2352],
  [-1457, -3287],
  [-1271, -3581],
  [-1094, -3788],
  [-836, -3983],
  [-346, -4220],
  [-37, -4301],
  [261, -4338],
  [549, -4340],
  [1169, -4252],
  [1419, -4177],
] as const;

export function isSpreebogenParkSurface(surface: {
  name?: string;
  ring: readonly (readonly number[])[];
}): boolean {
  return (
    surface.name === "Spreebogenpark" &&
    surface.ring.length === SPREEBOGEN_PARK_RING_DM.length &&
    surface.ring.every(
      (p, i) =>
        p[0] === SPREEBOGEN_PARK_RING_DM[i][0] &&
        p[1] === SPREEBOGEN_PARK_RING_DM[i][1],
    )
  );
}
const parkEdges = SPREEBOGEN_PARK_RING_DM.map(([x, z], i, ring) => {
  const [bx, bz] = ring[(i + ring.length - 1) % ring.length];
  const ax = x / 10, az = z / 10, dx = bx / 10 - ax, dz = bz / 10 - az;
  // Include the existing sub-millimetre boundary tolerance for float32 mesh vertices.
  return { ax, az, bz: bz / 10, dx, dz, lengthSquared: dx * dx + dz * dz || 1,
    minX: Math.min(x, bx) / 10 - 0.000101, maxX: Math.max(x, bx) / 10 + 0.000101,
    minZ: Math.min(z, bz) / 10 - 0.000101, maxZ: Math.max(z, bz) / 10 + 0.000101 };
});
function inPark(x: number, z: number): boolean {
  let inside = false;
  for (const e of parkEdges) {
    if (z < e.minZ || z > e.maxZ) continue;
    if (x >= e.minX && x <= e.maxX) {
      const rx = x - e.ax, rz = z - e.az;
      const t = Math.max(0, Math.min(1, (rx * e.dx + rz * e.dz) / e.lengthSquared));
      if (Math.hypot(rx - t * e.dx, rz - t * e.dz) < 0.0001) return true;
    }
    if (e.az > z !== e.bz > z && x < (e.dx * (z - e.az)) / e.dz + e.ax) inside = !inside;
  }
  return inside;
}
/** Local presentation terrain, retaining the source grid elsewhere. */
export function spreebogenParkGradeAt(
  x: number,
  z: number,
  fallback: number,
): number {
  if (!inBounds(x, z) || !inPark(x, z)) return fallback;
  const q = nearestLower(x, z, 20);
  if (q.distance >= 20) return fallback;
  const a = lower2d[q.index],
    b = lower2d[q.index + 1],
    dx = b[0] - a[0],
    dz = b[1] - a[1],
    length = Math.hypot(dx, dz);
  const inland = ((x - a[0]) * dz - (z - a[1]) * dx) / length;
  if (inland < 14) {
    const lower = lowerHeight(q) + 0.015;
    const t = Math.max(0, Math.min(1, (inland - 4) / 10));
    return lower * (1 - t) + fallback * t;
  }
  return fallback;
}
