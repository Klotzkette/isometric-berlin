import {
  BufferGeometry, Color, Float32BufferAttribute, Group, InstancedMesh, Int8BufferAttribute,
  LatheGeometry, Matrix4, Mesh, MeshStandardMaterial, Uint8BufferAttribute, Vector2,
} from "three";
import { gateDoricShaftV374 } from "./BrandenburgGateWingsV374";

type Point = [number, number, number];
type Section = [number, number];

// The original twenty flutes and six drums provide the exact outer radii and
// entasis. The photograph shows pale arrises, a shaded flank to each flute,
// and changes of stone tone at the drum beds even under diffuse light.
export function gateOrderShaft(base: number, top: number, height: number): BufferGeometry {
  const geometry = gateDoricShaftV374(base, top, height);
  const positions = geometry.getAttribute("position");
  const colors = geometry.getAttribute("color");
  const drumTints = [1.01, 1.015, 0.997, 1.012, 1.005, 1];
  for (let i = 0; i < positions.count; i++) {
    const angle = Math.atan2(positions.getZ(i), positions.getX(i));
    const phase = angle * 20;
    const flute = 0.92 + 0.10 * Math.cos(phase) - 0.11 * Math.sin(phase);
    const drum = Math.floor(i / (positions.count / drumTints.length));
    const shade = colors.getX(i) * flute;
    colors.setXYZ(i, shade * drumTints[drum], shade, shade * (2 - drumTints[drum]));
  }
  return geometry;
}

/** Convex echinus with a narrow neck and a flattened shoulder below the abacus. */
export function gateOrderEchinus(): BufferGeometry {
  const profile: Section[] = [[0.75, -0.34], [0.8, -0.28], [0.93, -0.2], [1.06, -0.08],
    [1.125, 0.048], [1.14, 0.16], [1.14, 0.34]];
  const geometry = new LatheGeometry(profile.map(([r, y]) => new Vector2(r, y)), 32);
  const colors: number[] = [];
  const positions = geometry.getAttribute("position");
  for (let i = 0; i < positions.count; i++) {
    const y = positions.getY(i);
    const shoulder = Math.min(1, (y + 0.34) / 0.51);
    const angle = Math.atan2(positions.getZ(i), positions.getX(i));
    const shade = (0.65 + 0.34 * shoulder) * (0.93 + 0.07 * Math.cos(angle - 0.6));
    colors.push(shade, shade, shade);
  }
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return geometry;
}

export class CarvedStone {
  private positions: number[] = [];
  private colors: number[] = [];
  private indices: number[] = [];
  private paint = new Color();

  face(tone: number, ...points: Point[]): void {
    const first = this.positions.length / 3;
    this.paint.setHex(tone);
    for (const point of points) {
      this.positions.push(...point);
      this.colors.push(Math.round(this.paint.r * 255), Math.round(this.paint.g * 255), Math.round(this.paint.b * 255));
    }
    for (let i = 1; i < points.length - 1; i++) this.indices.push(first, first + i, first + i + 1);
  }

  geometry(): BufferGeometry {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute("color", new Uint8BufferAttribute(this.colors, 3, true));
    geometry.setIndex(this.indices);
    geometry.computeVertexNormals();
    const normals = geometry.getAttribute("normal").array;
    geometry.setAttribute("normal", new Int8BufferAttribute(Int8Array.from(normals, n => Math.round(n * 127)), 3, true));
    return geometry;
  }
}

const wallStone = 0xcac1b2, recess = 0xb9ae9d, topLip = 0x8e8170;
const reliefBed = 0x9b8e7c, reliefLight = 0xc3b7a4, reliefShade = 0xa59884;
const wallHalfDepth = 4.1, wallHalfWidth = 0.71, wallTop = 13.18;
const tondoY = 10.96, panelY = 7.72;

function passageWall(
  masonry: CarvedStone, sculpture: CarvedStone, z: number, side: number,
  central: boolean, passage: number,
): void {
  const map = (x: number, y: number, depth = 0): Point => [side * x, y, z + side * (wallHalfWidth + depth)];
  const surface = (x0: number, x1: number, y0: number, y1: number, tone = wallStone, d = 0) =>
    masonry.face(tone, map(x0, y0, d), map(x1, y0, d), map(x1, y1, d), map(x0, y1, d));
  function recessedField(x0: number, x1: number, y0: number, y1: number, bed: number, d: number): void {
    surface(x0, x1, y0, y1, bed, -d);
    masonry.face(topLip, map(x1, y1), map(x0, y1), map(x0, y1, -d), map(x1, y1, -d));
    masonry.face(0xc3b6a2, map(x0, y0), map(x1, y0), map(x1, y0, -d), map(x0, y0, -d));
    for (const x of [x0, x1]) {
      const points = [map(x, y0), map(x, y1), map(x, y1, -d), map(x, y0, -d)];
      masonry.face(x === x0 ? 0xab9d88 : 0xb9ac98, ...(x === x0 ? points.reverse() : points));
    }
  }

  // Photographs show tall, unornamented lower recesses and a rectangular
  // carving below the tondo. The centre passage has smaller relief fields.
  // Sizes and relief depths below are photographic estimates in local metres.
  const panelHalf = central ? 2.44 : 2.9;
  const panelHeight = central ? 1.55 : 1.77;
  const low = panelY - panelHeight / 2, high = panelY + panelHeight / 2;
  surface(-wallHalfDepth, wallHalfDepth, 0, 0.36, 0xac9f8c);
  const lowerRecesses = central ? [[-2.16, 2.16]] : [[-2.89, -0.19], [0.19, 2.89]];
  let edge = -wallHalfDepth;
  for (const [left, right] of lowerRecesses) {
    surface(edge, left, 0.36, 5.86);
    recessedField(left, right, 0.36, 5.86, recess, 0.15);
    edge = right;
  }
  surface(edge, wallHalfDepth, 0.36, 5.86);
  surface(-wallHalfDepth, wallHalfDepth, 5.86, low);
  surface(-wallHalfDepth, -panelHalf, low, high);
  recessedField(-panelHalf, panelHalf, low, high, reliefBed, 0.13);
  surface(panelHalf, wallHalfDepth, low, high);
  surface(-wallHalfDepth, wallHalfDepth, high, wallTop);

  // Small convex, faceted silhouettes give the shallow carvings asymmetric
  // drapery, shoulders and limbs. They interpret the photographs without
  // assigning individual mythological episodes to unsurveyed wall positions.
  const count = central ? 4 : 5;
  // The final pair belongs inside the upper circular field, whose bed projects
  // from the otherwise continuous wall face. Keep its relief inside the rim.
  for (let i = 0; i < count + 2; i++) {
    const upper = i >= count;
    const x = upper ? (i - count - 0.5) * 0.67 : panelHalf * (2 * (i + 0.5) / count - 1);
    const scale = upper ? (central ? 0.73 : 0.83) : (0.89 + 0.06 * ((i + passage) % 3)) * panelHeight / 1.77;
    const mirror = (i + passage + side) % 2 === 0 ? 1 : -1;
    const crouching = (passage + i) % 3 === 0;
    const reliefBase = upper ? tondoY - 0.53 : low + 0.13;
    const lean = ((passage + i) % 3 - 1) * 0.11;
    const project = (u: number, v: number, d: number): Point =>
      map(x + (u + v * lean) * scale * mirror, reliefBase + v * scale * (crouching ? 0.83 : 1), upper ? d + 0.159 : d);
    const facet = (outline: Section[], u: number, v: number) => {
      const apex = project(u, v, -0.01);
      for (let j = 0; j < outline.length; j++) {
        const a = outline[j], b = outline[(j + 1) % outline.length];
        const corners = [project(a[0], a[1], -0.115), project(b[0], b[1], -0.115)];
        if (mirror < 0) corners.reverse();
        sculpture.face(j < 2 ? reliefLight : reliefShade, ...corners, apex);
      }
    };
    facet([[-0.24, 0.03], [0.12, 0.06], [0.23, 0.61], [0.08, 0.81], [-0.13, 0.72]], 0.01, 0.57);
    facet([[-0.12, 0.69], [0.08, 0.68], [0.29, 1.05], [0.2, 1.16], [-0.12, 1.11], [-0.21, 0.93]], 0.07, 0.93);
    facet([[0.08, 1.13], [0.23, 1.14], [0.28, 1.28], [0.20, 1.37], [0.07, 1.32], [0.04, 1.23]], 0.18, 1.26);
    facet([[0.13, 1.06], [0.15, 0.97], [0.46, 1.12], [0.47, 1.21]], 0.3, 1.10);
  }
}

/** Broad underside, bevelled face and regular projecting mutules of the
 * principal cornice. Each strip returns around both ends of the central order. */
function doricCornice(masonry: CarvedStone, depth: number, width: number): void {
  // Large pale blocks, interrupted by occasional buff stones, are legible in
  // the band directly above the capitals. The individual joints are estimates.
  const ashlar = [0xcac1b2, 0xc3b7a4, 0xcbbeaa, 0xd1c7b9, 0xc4b9a7, 0xd2c7b5, 0xc5b6a1];
  const lengths = [2.28, 1.64, 2.43, 1.93, 2.12];
  for (const side of [-1, 1]) {
    const x = side * (depth / 2 + 0.058);
    let left = -width / 2;
    for (let i = 0; left < width / 2; i++) {
      const right = Math.min(width / 2, left + lengths[i % lengths.length]);
      const a = side * left, b = side * right;
      masonry.face(ashlar[i % ashlar.length], [x, 13.82, b], [x, 13.82, a], [x, 15.11, a], [x, 15.11, b]);
      left = right;
    }
  }
  const courses: Array<[number, number, number, number]> = [
    [0.018, 0.00, 17.12, 0xbfaf99], [0.08, 0.08, 17.18, 0xa89b86],
    [0.215, 0.31, 17.31, 0x978a76], [0.215, 0.31, 17.47, 0xcfc3b0],
    [0.12, 0.21, 17.51, 0xd3c7b5],
  ];
  const perimeter = ([dx, dz, y]: number[]): Point[] => {
    const x = depth / 2 + dx, z = width / 2 + dz;
    return [[-x, y, -z], [-x, y, z], [x, y, z], [x, y, -z]];
  };
  for (let level = 1; level < courses.length; level++) {
    const lower = perimeter(courses[level - 1]), upper = perimeter(courses[level]);
    for (let face = 0; face < 4; face++) {
      const next = (face + 1) % 4;
      masonry.face(courses[level][3], lower[face], lower[next], upper[next], upper[face]);
    }
  }
  // One mutule above each surviving triglyph. Faces are smaller than the
  // interval, so their undersides read as separate shadows across the facade.
  for (const side of [-1, 1]) for (let i = 0; i <= 16; i++) {
    const centre = (i / 16 - 0.5) * width;
    const p = (out: number, y: number, dz: number): Point => [side * (depth / 2 + out), y, centre + side * dz];
    const a = p(0.223, 17.12, -0.32), b = p(0.223, 17.12, 0.32);
    masonry.face(0x887b68, a, b, p(0.08, 17.17, 0.32), p(0.08, 17.17, -0.32));
    masonry.face(0xc5b6a1, b, a, p(0.223, 17.34, -0.32), p(0.223, 17.34, 0.32));
    for (const dz of [-0.32, 0.32]) {
      const flank = [p(0.08, 17.17, dz), p(0.223, 17.12, dz), p(0.223, 17.34, dz), p(0.08, 17.25, dz)];
      masonry.face(0xb1a28e, ...(dz > 0 ? flank : flank.reverse()));
    }
  }
}

function medallion(): BufferGeometry {
  const profile: Section[] = [[0, 0.018], [0.85, 0.018], [0.91, 0.05], [0.96, 0.115],
    [1.045, 0.125], [1.10, 0.07], [1.18, 0.006]];
  const tones = [0x9b8e7e, 0x9b8e7e, 0xa89a86, 0xb5a691, 0xc2b39f, 0xaf9e87, 0xbeb3a1];
  // Trace the lip toward the centre so the turned disc faces the passage.
  const geometry = new LatheGeometry(profile.reverse().map(([r, d]) => new Vector2(r, d)), 32);
  tones.reverse();
  const colors: number[] = [], color = new Color();
  for (let i = 0; i < geometry.getAttribute("position").count; i++) {
    color.setHex(tones[i % profile.length]);
    colors.push(color.r, color.g, color.b);
  }
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return geometry.rotateX(Math.PI / 2);
}

/** The measured passage axes are passed directly by the main gate factory.
 * Sources: Wikimedia public-space photos in references/wikimedia and Pauline
 * Ahrens, Szenen Herkules-Sage, https://bildhauerei-in-berlin.de/bildwerk/szenen-herkules-sage-10443/ . */
export function addBrandenburgGateOrder(
  group: Group, fineDetails: Group, axes: readonly number[], depth: number, width: number, sandstone: MeshStandardMaterial,
): void {
  const masonry = new CarvedStone(), sculpture = new CarvedStone();
  const finish = sandstone.clone();
  finish.color.setHex(0xffffff);
  finish.vertexColors = true;
  finish.polygonOffset = false;
  // The passages receive indirect light under the entablature, even while the
  // free-standing outer shafts are directly floodlit in the night profile.
  finish.userData.nightEmissiveIntensity = 0.25;
  const medallions = new InstancedMesh(medallion(), finish.clone(), 2 * (axes.length - 1));
  medallions.name = "Brandenburg Gate passage round relief medallions";
  const transform = new Matrix4(), scale = new Matrix4();
  let instance = 0;
  for (const [index, z] of axes.entries()) {
    // End returns and cap of each of the six solid walls, between its two shafts.
    for (const x of [-wallHalfDepth, wallHalfDepth]) {
      const cap: Point[] = [[x, 0, z - wallHalfWidth], [x, wallTop, z - wallHalfWidth],
        [x, wallTop, z + wallHalfWidth], [x, 0, z + wallHalfWidth]];
      masonry.face(0xb6a895, ...(x < 0 ? cap.reverse() : cap));
    }
    masonry.face(wallStone, [-wallHalfDepth, wallTop, z - wallHalfWidth], [-wallHalfDepth, wallTop, z + wallHalfWidth],
      [wallHalfDepth, wallTop, z + wallHalfWidth], [wallHalfDepth, wallTop, z - wallHalfWidth]);
    for (const side of [-1, 1]) {
      const passage = side > 0 ? index : index - 1;
      if (passage < 0 || passage >= axes.length - 1) {
        const outside = z + side * wallHalfWidth;
        masonry.face(wallStone, [-side * wallHalfDepth, 0, outside], [side * wallHalfDepth, 0, outside],
          [side * wallHalfDepth, wallTop, outside], [-side * wallHalfDepth, wallTop, outside]);
        continue;
      }
      const central = passage === 2;
      passageWall(masonry, sculpture, z, side, central, passage);
      const radius = central ? 0.89 : 1;
      transform.makeRotationY(side > 0 ? 0 : Math.PI).multiply(scale.makeScale(radius, radius, 1));
      transform.setPosition(0, tondoY, z + side * (wallHalfWidth + 0.014));
      medallions.setMatrixAt(instance++, transform);
    }
  }
  doricCornice(masonry, depth, width);
  const walls = new Mesh(masonry.geometry(), finish);
  walls.name = "Brandenburg Gate sandstone passage walls and Doric cornice";
  const panels = new Mesh(sculpture.geometry(), finish.clone());
  panels.name = "Brandenburg Gate passage rectangular bas-reliefs";
  const dividerDetail = new Group();
  dividerDetail.name = "Brandenburg Gate passage masonry divider";
  dividerDetail.add(panels, medallions);
  fineDetails.add(dividerDetail);
  group.add(walls);
  for (const mesh of [walls, panels, medallions]) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
  }
}
