export type PanoramaRoofBox = {
  position: [number, number, number];
  size: [number, number, number];
  rotationY: number;
  color: number;
};

type XZ = readonly [number, number];

// Four corners of the uninterrupted atrium span in each retained LoD2 floor
// footprint. The notches outside these spans belong to adjoining roof parts.
// Only the plan is measured. Eave heights and camber follow the panorama.
function opening(parentId: string, prism: string, y: number, a: XZ, b: XZ, c: XZ, d: XZ) {
  const length = (p: XZ, q: XZ) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const width = (length(a, b) + length(d, c)) / 2;
  const depth = (length(a, d) + length(b, c)) / 2;
  const yaw = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  const point = (u: number, v: number, rise: number): [number, number, number] => {
    const t = u / width + .5, s = v / depth + .5;
    const dx = a[0] + (b[0] - a[0]) * t, dz = a[1] + (b[1] - a[1]) * t;
    return [
      dx + (d[0] + (c[0] - d[0]) * t - dx) * s, y + rise,
      dz + (d[1] + (c[1] - d[1]) * t - dz) * s,
    ];
  };
  return { parentId, prism, center: point(0, 0, 0), width, depth, yaw, point };
}

export const POTSDAMER_PANORAMA_ROOFS = [
  opening('DEBE00YYWk0000CD', 'ntLeF3zN', 42.8,
    [205.1,1214.5],[221.5,1220.3],[212.9,1244.5],[196.5,1238.7]),
  opening('DEBE00YYWk0000CB', 'gySWmkw2', 42.7,
    [182.2,1278.4],[198.8,1284.3],[190.1,1308.5],[173.6,1302.6]),
] as const;

export const panoramaCamber = (u: number, width: number) => .65 * (1 - (2 * u / width) ** 2);

export function panoramaGlassColour(column: number, columns: number): number {
  const across = (column + .5) / columns;
  return across < .33 ? 0x829da7 : across < .66 ? 0x7393a1 : 0x607f90;
}

// The native renderer keeps its stepped glass. In drawn mode the glazing
// follows a continuous curved profile while using the same surrounding fittings.
export function potsdamerPanoramaRoofBoxes(voxel = false, includePanes = true): PanoramaRoofBox[] {
  const boxes: PanoramaRoofBox[] = [];
  for (const roof of POTSDAMER_PANORAMA_ROOFS) {
    const add = (u: number, y: number, v: number, w: number, h: number, d: number, color: number) =>
      boxes.push({ position: roof.point(u, v, y), size: [w, h, d], rotationY: roof.yaw, color });
    if (includePanes) {
      const cols = voxel ? 4 : 6, rows = voxel ? 6 : 8;
      const w = roof.width / cols, d = roof.depth / rows;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const u = (c + .5) * w - roof.width / 2, v = (r + .5) * d - roof.depth / 2;
        add(u, panoramaCamber(u, roof.width), v, w - .12, voxel ? .4 : .12, d - .12, panoramaGlassColour(c, cols));
      }
    }
    for (const side of [-1, 1]) {
      add(side * (roof.width / 2 + .14), -.15, 0, .28, .4, roof.depth + .55, 0xc3c9c5);
      add(0, -.15, side * (roof.depth / 2 + .14), roof.width + .55, .4, .28, 0xc3c9c5);
      for (let row = 0; row < 4; row++) {
        add(side * (roof.width / 2 + 1.1), .08, (row - 1.5) * 5.2, .8, .9, 1.25, 0xd4d7cf);
      }
    }
  }
  return boxes;
}
