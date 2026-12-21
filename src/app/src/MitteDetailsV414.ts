import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial,
} from "three";
import { bebelplatzPartContains, bebelplatzPartRoofAt } from "./bebelplatzBuildingProfile";
import { GendarmenmarktFacadeBuilder as Builder } from "./GendarmenmarktFacadeBuilder";
import { GENDARMENMARKT_PROFILE as P } from "./gendarmenmarktProfile";
import {
  FERNSEHTURM_PAVILION_ENCLOSED as bodies, FERNSEHTURM_PAVILION_PROFILE as pavilion,
  FERNSEHTURM_PAVILION_ROOFS as roofs,
} from "./fernsehturmPavilionProfile";
import garden from "./data/mitteDetailsV414.json";
import { freezeStaticSceneTransforms } from "./staticSceneTransforms";

type Point = [number, number, number];
const ashlar = 0xcebea4, light = 0xe7d9be, shade = 0x93806a, bronze = 0x46534e, brass = 0xc3a372;

// Use the same local axes as the existing porticoes, including the two
// lateral fronts. Positive depth always faces out into the square.
function front(b: Builder, [cx, cz]: readonly number[], angle: number) {
  const yaw = P.bearingRadians - angle;
  const c = Math.cos(yaw), s = -Math.sin(yaw);
  const at = (u: number, y: number, depth: number): Point =>
    [cx + c * depth - s * u, y, cz + s * depth + c * u];
  function panel(u: number, y: number, depth: number, w: number, h: number, d: number, tint: number) {
    b.box(at(u, y, depth), [w, h, d], tint, yaw - Math.PI / 2);
  }
  return { at, panel };
}

function portico(b: Builder, frame: ReturnType<typeof front>, theatre: boolean, reach: number) {
  const { at, panel } = frame;
  const plane = theatre ? 8.4 : reach + .85, base = theatre ? 24.9 : 22;
  const pitch = theatre ? 4.25 : 3.15;
  const axis = theatre ? 7.1 : reach - .8, neck = theatre ? 22.54 : 20.25;
  // Capital collars and carved shadow line. Leave the existing lettering clear.
  for (let j = 0; j < 6; j++) {
    const u = (j - 2.5) * pitch;
    panel(u, neck - .16, axis, 1.16, .15, 1.16, shade);
    panel(u, neck + .07, axis, 1.31, .23, 1.31, light);
    for (const sign of [-1, 1]) panel(u + sign * .55, neck + .16, axis + .53, .36, .34, .33, ashlar);
  }
  const span = theatre ? 13.3 : 9.3, count = theatre ? 18 : 13;
  panel(0, base - .48, plane + .17, span * 2 + .75, .21, .22, shade);
  for (let j = -count; j <= count; j++) panel(j * span / count, base - .43, plane + .27, .38, .23, .18, light);
  // Shallow sculptural silhouettes diminish into both corners of the gable.
  const scale = theatre ? 1.34 : 1;
  for (let j = -5; j <= 5; j++) {
    const u = j * span * .148, h = (1 - Math.abs(j) * .142) * scale * 2.25;
    const foot = base + .12, lean = Math.sign(j) * h * .12;
    panel(u, foot + .22 * h, plane + .055, .78 * scale, .44 * h, .19, shade);
    panel(u - lean, foot + .59 * h, plane + .11, .65 * scale, .48 * h, .24, light);
    panel(u - lean, foot + .91 * h, plane + .14, .29 * scale, .21 * h, .25, ashlar);
    b.beam(at(u - lean, foot + .74 * h, plane + .26), at(u + .56 * scale, foot + .48 * h, plane + .26), .17, ashlar);
  }
}

function gendarmenmarkt(b: Builder) {
  for (const { centre } of [P.germanTower, P.frenchTower]) {
    for (const angle of [0, Math.PI / 2, -Math.PI / 2]) {
      const frame = front(b, centre, angle), { panel } = frame;
      portico(b, frame, false, angle === 0 ? 16.5 : 18.1);
      // The lateral faces reach 10.9 m. Bring their inset doors and glazing
      // forward of that face instead of leaving them buried inside the core.
      panel(0, 9.36, 11, 3.55, 6.24, .17, bronze);
      for (const sign of [-1, 1]) {
        panel(sign * 1.92, 9.5, 11.07, .28, 6.6, .31, light);
        for (const y of [7.6, 9.9]) {
          panel(sign * .873, y, 11.12, 1.44, 1.93, .12, 0x796442);
          panel(sign * .873, y, 11.18, 1.17, 1.66, .09, 0x475753);
        }
        panel(sign * .22, 8.2, 11.31, .09, .66, .11, brass);
        const u = sign * 6.1;
        panel(u, 13.7, 11.02, 2.22, 6.8, .14, 0x506568);
        for (const k of [-1, 0, 1]) panel(u + k * 1.14, 13.7, 11.14, k ? .24 : .095, 6.98, .16, ashlar);
        for (const y of [10.26, 12.59, 14.81, 17.14]) panel(u, y, 11.25, 2.57, .15, .16, light);
      }
      panel(0, 12.9, 11.22, 4.52, .31, .62, ashlar);
      panel(0, 11.25, 11.18, 3.58, .13, .22, brass);
    }
    for (let i = 0; i < P.columnsPerDrum; i++) {
      const { at, panel } = front(b, centre, (i + .5) * Math.PI / 6);
      const r = (b.minecraft ? 8.18 : 7.57) + .17;
      for (const sign of [-1, 1]) panel(sign * .55, 35.6, r, .115, 6.32, .14, ashlar);
      for (const y of [33.97, 35.6, 37.23]) panel(0, y, r + .065, 3.31, .115, .165, light);
      panel(0, 32.39, r, 3.95, .25, .48, light);
      panel(0, 38.88, r, 3.92, .23, .45, shade);
      for (const sign of [-1, 1]) b.beam(at(sign * 1.94, 39.05, r), at(0, 39.73, r), .22, light);
      panel(0, 39.62, r + .08, .39, .51, .33, ashlar);
    }
  }
  portico(b, front(b, P.konzerthaus.frontCentre, 0), true, 0);
}

// Interpolate the actual three-dimensional fold, not an XZ bounding rectangle.
// Larger non-triangular facets already have seam marks in Alexander V257.
function foldedRoof(b: Builder) {
  for (const part of roofs) for (const surface of part.surfaces) {
    const ring = surface.rings[0];
    if (surface.kind !== "RoofSurface" || ring.length !== 3) continue;
    const [a, p, q] = ring;
    const rib = (end: number[], t: number): Point => [
      a[0] + (end[0] - a[0]) * t, a[1] + (end[1] - a[1]) * t + .055, a[2] + (end[2] - a[2]) * t,
    ];
    const n = Math.ceil(Math.hypot(p[0] - a[0], p[2] - a[2]) / 2.1);
    for (let k = 1; k < n; k++) b.beam(rib(p, k / n), rib(q, k / n), .145, 0xa2aaa6);
  }
  for (const part of bodies) {
    if (part.id === "DEBE3DltuFr02ehH") continue; // elevated passage
    for (let i = 0; i < part.ring.length; i++) {
      const a = part.ring[i], end = part.ring[(i + 1) % part.ring.length];
      const dx = end[0] - a[0], dz = end[1] - a[1], length = Math.hypot(dx, dz);
      if (length < 2.5) continue;
      let nx = dz / length, nz = -dx / length;
      if (bebelplatzPartContains(part, a[0] + dx / 2 + nx * .2, a[1] + dz / 2 + nz * .2)) {
        nx *= -1; nz *= -1;
      }
      const n = Math.max(1, Math.round(length / pavilion.glazingPitchM)), pitch = length / n;
      const yaw = -Math.atan2(dz, dx);
      for (let k = 0; k < n; k++) {
        const x = a[0] + dx * (k + .5) / n, z = a[1] + dz * (k + .5) / n;
        if (bodies.some(other => other !== part && bebelplatzPartContains(other, x + nx * .25, z + nz * .25))) continue;
        const top = bebelplatzPartRoofAt(part, x - nx * .08, z - nz * .08) ?? part.top_y_m;
        if (top < 9.55) continue;
        const pane = (y: number, out: number, w: number, h: number, color: number) =>
          b.box([x + nx * out, y, z + nz * out], [w, h, .13], color, yaw);
        // Couple to the paired pulls every fifth bay of the v155 glass wall.
        if (k % 5 === 0) {
          pane(7.21, .29, .094, 3.31, 0x33474a);
          pane(8.92, .41, pitch - .15, .19, 0xe9dbc0);
          pane(5.89, .26, pitch - .18, .41, 0x465854);
        } else pane(6.32, .27, pitch - .18, 1.31, (i + k) % 3 ? 0x456369 : 0x506f74);
        if (top > 15.75) {
          pane(13.02, .285, pitch - .2, .79, 0x405e60);
          pane(13.49, .31, pitch - .14, .115, 0xbfc4b7);
        }
      }
    }
  }
}

function neptunbrunnen(b: Builder): Mesh {
  const lawn: number[] = [];
  for (const [, ax, az, bx, bz, cx, cz] of garden.lawns) {
    const triangle = [[ax, az], [bx, bz], [cx, cz]];
    for (let i = 0; i < 3; i++) {
      const [x, z] = triangle[i], [u, v] = triangle[(i + 1) % 3];
      lawn.push(x, 5.343, z);
      const dx = u - x, dz = v - z;
      b.box([(x + u) / 2, 5.297, (z + v) / 2], [Math.hypot(dx, dz), .19, .22], 0xc6b99f, -Math.atan2(dz, dx));
    }
  }
  // OSM direction is a clockwise compass bearing of the sitter. The back is
  // on the opposite side. All selected nodes specify wood, back and no arms.
  for (const [, x, z, direction, seats] of garden.benches) {
    const angle = direction * Math.PI / 180, width = seats * .52, c = Math.cos(angle), s = Math.sin(angle);
    const at = (u: number, y: number, rear: number): Point => [x + c * u - s * rear, y, z + s * u + c * rear];
    for (const side of [-1, 1]) b.box(at(side * width * .345, 5.475, 0), [.115, .55, .405], 0x434d49, -angle);
    b.box(at(0, 5.745, 0), [width, .13, .52], 0x9a6d4b, -angle);
    b.box(at(0, 5.968, .225), [width, .36, .078], 0xbb8b5e, -angle);
    b.box(at(0, 5.976, .179), [width, .048, .018], 0x80563c, -angle);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(lawn, 3));
  geometry.computeVertexNormals();
  const dayMaterial = new MeshBasicMaterial({ color: 0x799254, side: DoubleSide });
  const nightMaterial = new MeshStandardMaterial({ color: 0x799254, side: DoubleSide });
  const mesh = new Mesh(geometry, dayMaterial);
  mesh.name = "Neptunbrunnen triangular lawns";
  mesh.userData = { dayMaterial, nightMaterial, textureFree: true };
  return mesh;
}

export function createMitteDetailsV414(native = false): Group {
  const root = new Group();
  root.name = "Gendarmenmarkt and Fernsehturm public details v414";
  root.userData = { textureFree: true, blockNative: native, keepInMinecraft: native, fullAndMobileIdentical: true };
  const square = new Builder(native), tower = new Builder(native), park = new Builder(native);
  gendarmenmarkt(square);
  foldedRoof(tower);
  const lawns = neptunbrunnen(park);
  root.add(square.finish("Gendarmenmarkt gables and portals"), tower.finish("Fernsehturm folds and entrances"),
    park.finish("Neptunbrunnen seats and edges"), lawns);
  return freezeStaticSceneTransforms(root);
}
