import { Mesh, type MeshStandardMaterial } from "three";
import { CarvedStone } from "./BrandenburgGateOrder";

// East elevation, in metres relative to the centre of the 7.63 × 1.51 m panel.
// The wheel, palm and four smaller figures pulling the garland distinguish
// Eirene's procession from the four-horse sculpture on the roof above it.
export function atticProcession(depth: number, stone: MeshStandardMaterial): Mesh {
  const carved = new CarvedStone();
  type UV = [number, number];
  const faceX = depth / 2 - 0.091;
  const point = ([u, v]: UV, projection: number): [number, number, number] =>
    [faceX + projection, 19.52 + v, -u];
  const edge = 0xa89b86, light = 0xd3c8b3, fold = 0xb5a994;
  function facet(tone: number, projection: number, ...corners: UV[]) {
    carved.face(tone, ...corners.map(p => point(p, projection)));
  }
  function ridge(a: UV, b: UV, width: number, tone = light, lift = 0.073) {
    const du = b[0] - a[0], dv = b[1] - a[1];
    const half = width / (2 * Math.hypot(du, dv));
    const offset = (p: UV, sign: number): UV => [p[0] - sign * dv * half, p[1] + sign * du * half];
    carved.face(tone, point(a, lift), point(b, lift), point(offset(b, 1), lift / 2), point(offset(a, 1), lift / 2));
    carved.face(fold, point(offset(a, -1), lift / 2), point(offset(b, -1), lift / 2), point(b, lift), point(a, lift));
  }
  function figure(u: number, floor: number, height: number, lean: number, gesture: number, dressed: boolean) {
    const p = (x: number, y: number): UV => [u + height * (x + y * lean), floor + height * y];
    const shoulder = p(0, 0.76), waist = p(-0.02, 0.49), hem = p(0, 0.10);
    if (dressed) {
      // Split the drapery along one projecting fold, with an asymmetrical hem.
      carved.face(fold, point(p(-0.17, 0.04), 0.036), point(hem, 0.109), point(shoulder, 0.10), point(p(-0.095, 0.74), 0.041));
      carved.face(light, point(hem, 0.109), point(p(0.13, 0.06), 0.04), point(p(0.11, 0.52), 0.051), point(shoulder, 0.10));
    } else {
      ridge(p(-0.15, 0.01), waist, 0.087 * height);
      ridge(p(0.13, 0.025), p(0.09, 0.25), 0.085 * height);
      ridge(p(0.09, 0.25), waist, 0.10 * height);
    }
    ridge(waist, shoulder, 0.23 * height, light);
    const elbow = p(0.145, 0.52 + gesture * 0.14);
    ridge(shoulder, elbow, 0.075 * height);
    ridge(elbow, p(0.25, 0.61 + gesture * 0.24), 0.062 * height);
    // Raised cheek and temple with a shaded hairline form the head in profile.
    const chin = p(0.018, 0.79), nose = p(0.095, 0.873), crown = p(0, 0.99), back = p(-0.074, 0.92);
    const cheek = point(p(0.012, 0.885), 0.116);
    carved.face(light, point(chin, 0.057), point(nose, 0.063), point(crown, 0.073), cheek);
    carved.face(fold, point(chin, 0.057), cheek, point(crown, 0.073), point(back, 0.035));
  }

  // Irregular heights and spacing follow the adult and child groups on either
  // side of the chariot. The individual folds and poses are interpretations.
  const attendants = [
    [-3.61, 1.18, 0.04], [-3.32, 0.85, 0.02], [-3.05, 1.28, 0.10], [-2.72, 0.90, -0.07],
    [-2.48, 1.32, 0.08], [-2.12, 1.14, 0.15], [-1.76, 0.78, -0.06], [-1.54, 1.23, -0.07],
    [-1.20, 1.27, 0.12], [-0.84, 1.36, 0.06],
  ];
  attendants.forEach(([u, h, lean], i) => figure(u, -0.69, h, lean, (i % 3) - 1, i !== 1 && i !== 6));
  figure(-0.15, -0.33, 1.03, 0.055, 1, true);
  const drawTeam = [0.41, 0.76, 1.14, 1.56];
  for (const [i, u] of drawTeam.entries()) figure(u, -0.67, 0.64 + i * 0.036, 0.29, 0.5, false);
  for (const [i, u] of [1.95, 2.29, 2.69, 3.13, 3.47].entries()) figure(u, -0.67, 1.12 + (i % 2) * 0.20, i % 2 ? 0.10 : -0.08, 1 - i % 3, true);

  const hub: UV = [-0.11, -0.46];
  for (let i = 0; i < 16; ++i) {
    const rim = (n: number): UV => [hub[0] + 0.198 * Math.cos(n * Math.PI / 8), hub[1] + 0.198 * Math.sin(n * Math.PI / 8)];
    ridge(rim(i), rim(i + 1), 0.046, light, 0.14);
    if (i % 2 === 0) ridge(hub, rim(i), 0.026, light, 0.124);
  }
  facet(edge, 0.04, [-0.52, -0.33], [0.18, -0.33], [0.15, -0.13], [-0.40, -0.18], [-0.51, -0.04]);
  ridge([-0.5, -0.32], [0.2, -0.32], 0.042, light, 0.138);
  const garland: UV[] = [[0.08, -0.12], [0.52, -0.26], [1.05, -0.19], [1.52, -0.03], [1.83, 0.10]];
  for (let i = 1; i < garland.length; i++) ridge(garland[i - 1], garland[i], 0.043, light, 0.12);
  ridge([0.03, 0.27], [0.34, 0.66], 0.035);
  for (let i = 0; i < 4; i++) {
    const u = 0.14 + i * 0.048, v = 0.42 + i * 0.052;
    ridge([u, v], [u - 0.025, v + 0.14], 0.038);
    ridge([u, v], [u + 0.13, v + 0.04], 0.038);
  }

  // Frame projects beyond the neighbouring attic courses; the cast shadow is
  // narrow at the base and widest immediately beneath the coping.
  facet(0x958974, 0.024, [-3.92, 0.69], [3.92, 0.69], [3.92, 0.76], [-3.92, 0.76]);
  ridge([-3.93, -0.762], [3.93, -0.762], 0.11, light);
  for (const u of [-3.88, 3.88]) ridge([u, -0.78], [u, 0.78], 0.13);
  // Shallow steps of the metal-clad shoulders flank the projecting centre.
  for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
    const y = -1.02 + i * 0.185;
    const end = side * (11.57 - i * 1.18);
    const start = side * 4.00;
    const a = Math.min(start, end), b = Math.max(start, end);
    facet(0xa6a597, 0.028, [a,y], [b,y], [b,y + 0.10], [a,y + 0.10]);
    facet(0xbbbdb0, 0.039, [a,y + 0.10], [b,y + 0.10], [b,y + 0.139], [a,y + 0.139]);
  }
  const material = stone.clone();
  material.color.setHex(0xffffff);
  material.vertexColors = true;
  material.polygonOffset = false;
  const mesh = new Mesh(carved.geometry(), material);
  mesh.name = "Brandenburg Gate central attic relief figures";
  mesh.receiveShadow = mesh.castShadow = true;
  return mesh;
}
