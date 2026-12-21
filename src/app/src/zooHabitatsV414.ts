import { BoxGeometry, Color, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial } from 'three';
import { createZooAnimalsV282, type ZooHabitatActorV282 } from './ZooAnimalsV282';
import { attachWorldSpaceDetail } from './attachWorldSpaceDetail';
import type { SurroundingChunkGeometry } from './SurroundingCityGeometry';
import type { ZooAnimalBoxV282 } from './zooAnimalShapesV282';

// Original cardinal silhouettes in metres, +X forward. The drawn family rounds
// its body and head members. Hoppers keep both feet on the same beat.
function recipe(scale = 1) {
  const shape: ZooAnimalBoxV282[] = [];
  const add = (part: string, color: number, x: number, y: number, z: number, w: number, h: number, d: number) =>
    shape.push({ part, color, x: x * scale, y: y * scale, z: z * scale, w: w * scale, h: h * scale, d: d * scale });
  return { shape, add };
}
const ink = 0x251e1a, cream = 0xe9d5af;

function kangaroo(rock: boolean, scale: number) {
  const { shape, add } = recipe(scale);
  const coat = rock ? 0x948474 : 0xb5663c, limbs = rock ? 0xd79c40 : 0xad5732;
  add('body', coat, -.135, .603, 0, .56, .608, .401);
  add('body', coat, .095, .821, 0, .398, .56, .324);
  add('body', cream, .193, .698, 0, .238, .565, .28);
  add('body', coat, .225, 1.091, 0, .217, .393, .206);
  add('body', cream, .303, 1.112, 0, .105, .357, .157);
  add('head', coat, .335, 1.327, 0, .336, .248, .214);
  add('head', coat, .543, 1.292, 0, .186, .132, .157);
  add('head', cream, .522, 1.238, 0, .201, .066, .131);
  add('head', ink, .631, 1.312, 0, .062, .08, .117);
  for (const s of [-1, 1]) {
    add('head', coat, .245, 1.521, s * .081, .097, .226, .078);
    add('ear', 0x6a483d, .291, 1.53, s * .082, .015, .139, .051);
    add('ear', ink, .231, 1.647, s * .085, .062, .056, .055);
    add('head', cream, .409, 1.317, s * .105, .158, .042, .027);
    add('head', ink, .427, 1.371, s * .106, .052, .05, .035);
    add('body', coat, -.105, .493, s * .196, .435, .515, .21);
    add('hock', limbs, -.133, .256, s * .215, .137, .4, .115);
    add('foot', limbs, .006, .054, s * .215, .411, .108, .131);
    add('foot', ink, .229, .044, s * .215, .089, .078, .121);
    add('paw', limbs, .231, .855, s * .18, .109, .293, .087);
    add('paw', limbs, .323, .737, s * .181, .223, .091, .084);
    add('paw', ink, .427, .693, s * .179, .076, .114, .076);
    if (rock) {
      add('bib', ink, .073, .858, s * .164, .071, .298, .039);
      add('bib', cream, -.01, .909, s * .168, .083, .243, .037);
    }
  }
  for (let i = 0; i < 10; i++) {
    const size = .22 - .014 * i;
    add('tail', rock ? (i % 2 ? 0x543a2d : 0xc98e40) : i === 9 ? ink : coat,
      -.417 - .102 * i, .537 - .046 * i, 0, .132, size, size);
  }
  return shape;
}

function anteater() {
  const { shape, add } = recipe();
  // Myrmecophaga silhouette with a sweeping plume, dark diagonal bib,
  // pale forelegs and a narrow, low feeding muzzle.
  const coat = 0x857a66;
  add('body', coat, -.092, .578, 0, .931, .485, .379);
  add('body', 0x706756, -.243, .765, 0, .537, .182, .277);
  add('body', coat, .364, .597, 0, .371, .328, .302);
  for (let i = 0; i < 6; i++) {
    const size = .208 - .027 * i;
    add('head', coat, .566 + i * .078, .561 - i * .059, 0, .152, size, size);
    // Break the equal-width middle pair so the two plume shades do
    // not fight for the same side face at a grazing camera angle.
    add('tail', i % 2 ? 0x534c42 : 0x474037, -.56 - i * .135, .553 - i * .056, 0,
      .201, .364 + .047 * Math.min(i, 5 - i), .202 + .034 * Math.min(i, 5 - i) - .004 * i);
  }
  add('nose', ink, 1.045, .231, 0, .073, .075, .074);
  for (const s of [-1, 1]) {
    const front = s === 1 ? 'leg-front-left' : 'leg-front-right';
    const back = s === 1 ? 'leg-back-left' : 'leg-back-right';
    add('head', ink, .606, .597, s * .104, .04, .036, .026);
    add('ear', 0x574238, .421, .714, s * .139, .076, .112, .066);
    for (let i = 0; i < 5; i++) {
      add('bib', cream, -.18 + i * .119, .761 - i * .055, s * .189, .157, .092, .042);
      add('bib', ink, -.18 + i * .119, .702 - i * .069, s * .191, .162, .086 + .024 * i, .053);
    }
    add(front, cream, .282, .236, s * .136, .158, .388, .133);
    add(front, ink, .29, .164, s * .201, .096, .09, .038);
    add(front, 0x50443a, .324, .055, s * .134, .198, .11, .143);
    add(back, 0x534b40, -.405, .256, s * .148, .191, .499, .151);
    add(back, ink, -.351, .045, s * .143, .226, .09, .172);
  }
  return shape;
}

const chimpTile = 'zoo-west379--5_2', westTile = 'zoo-west379--4_2', eastTile = 'outer187-20_3';

// OSM enclosure polygons checked in tests. Loops, individual numbers and
// enrichment details are illustrative, not live animal or surveyed objects.
export function zooHabitatActorsV414(tile: string): ZooHabitatActorV282[] {
  const east = tile === eastTile, siteId = east ? 'tierpark' : 'zoo', groundY = east ? 3.12 : 5.32;
  const pair = (id: string, x: number, z: number, w: number, d: number, speed: number) =>
    [0, .5].map(phase => ({
      id: id + (phase ? '-2' : '-1'), siteId, groundY, speed, phase,
      routeXZ: [[x, z], [x + w, z], [x + w, z + d], [x, z + d]],
      shape: kangaroo(east, (east ? .53 : .97) * (phase ? .86 : 1)),
    }));
  if (east) return pair('tierpark-way-39980131-rock-wallaby', 10697, 1884, 5, 4, .55);
  if (tile === westTile) return [
    ...pair('zoo-way-551946070-red-kangaroo', -1785, 1086, 11, 6, .76),
    { id: 'zoo-way-18440288-anteater-1', siteId, groundY, speed: .32, phase: 0,
      routeXZ: [[-1946, 1082], [-1939.5, 1082], [-1939.5, 1087.25], [-1946, 1087.25]], shape: anteater() },
  ];
  return [];
}

function habitatFurniture(tile: string, native: boolean) {
  const { shape, add } = recipe();
  const floor = tile === eastTile ? 3.12 : 5.32;
  if (tile === chimpTile) {
    // Suspended ladder, a shaded platform and climbing poles inside the
    // existing chimpanzee loop. Keep the four walking lanes unobstructed.
    const x = -2340, z = 1350.5;
    for (const i of [-1, 1]) for (const j of [-1, 1]) {
      const px = x + i * 2.64, pz = z + j * 1.15, h = i === 1 ? 3.94 : 3.23;
      add('pole', 0x806046, px, floor + h / 2 - .09, pz, .246, h + .18, .246);
      add('cut', 0xd4b183, px, floor + h + .019, pz, .241, .038, .241);
      for (let k = 0; k < 2; k++) add('lash', 0x4f4136, px, floor + h - .24 - k * .097, pz, .26, .064, .26);
    }
    for (let i = 0; i < 9; i++) add('plank', i % 2 ? 0xb48b5c : 0x9b704d,
      x + 2.55, floor + 2.31, z + (i - 4) * .32, 1.66, .138, .309);
    for (const dx of [-2.64, 2.64]) add('beam', 0x644530, x + dx, floor + 2.16, z, .24, .208, 2.99);
    for (const s of [-1, 1]) add('rope', 0xb9a57c, x, floor + 2.23, z + s * .47, 5.38, .079, .079);
    for (let i = 0; i < 12; i++) add('rung', 0x9d764e, x - 2.58 + i * .37, floor + 2.19, z, .145, .132, 1.143);
    for (const s of [-1, 1]) add('rope', 0xcbb88b, x - 2.64, floor + 1.31, z + s * .48, .062, 1.81, .062);
    for (let j = 0; j < 5; j++) add('rung', 0x816249, x - 2.64, floor + .417 + j * .349, z, .102, .084, 1.09);
  } else {
    const east = tile === eastTile;
    const x = east ? 10699.5 : -1779, z = east ? 1886 : 1089;
    // Low stepped sunning ledges among tussocks. Native keeps block edges.
    for (let k = 0; k < 3; k++) {
      const h = (east ? .61 : .29) * (1 - k * .23), px = x + (k - 1) * 1.04;
      const pz = z + (k % 2 ? .18 : -.16);
      add('stone', 0x947962, px, floor + h / 2 - .11, pz, 1.067, h + .22, 1.132);
      add('ledge', 0xc2976d, px + .061, floor + h + .074, pz, 1.075, .151, 1.044);
      add('stone', 0xd3ad84, px + .094, floor + h + .208, pz - .023, .849, .13, .89);
    }
    if (!east) {
      // Hollow log with exposed end grain in the anteater paddock.
      add('log', 0x714832, -1942.8, floor + .171, 1084.5, 2.151, .591, .604);
      for (const s of [-1, 1]) {
        add('cut', 0xc19771, -1942.8 + s * 1.09, floor + .211, 1084.5, .033, .472, .529);
        add('hollow', 0x473527, -1942.8 + s * 1.11, floor + .211, 1084.5, .014, .297, .341);
      }
    }
    const tufts = east ? [[x - .63, z + .66], [x + .58, z - .62]] :
      [[x - 1.66, z + .77], [x + .86, z - .75], [-1943.6, 1085.1], [-1942.7, 1083.9]];
    for (const [tx, tz] of tufts) for (let j = 0; j < 7; j++) {
      const h = .231 + .067 * ((j * 3) % 4);
      add('rush', j % 3 ? 0x899648 : 0xb4a755, tx + (j - 3) * .105,
        floor + h / 2 - .1, tz + .108 * ((j % 3) - 1), .07, h + .2, .084);
    }
  }
  const geo = new BoxGeometry();
  geo.computeBoundingSphere();
  const night = new MeshStandardMaterial({ roughness: .94 });
  const day = native ? night : new MeshBasicMaterial();
  const batch = new InstancedMesh(geo, day, shape.length), matrix = new Matrix4(), color = new Color();
  shape.forEach((v, i) => {
    batch.setMatrixAt(i, matrix.makeScale(v.w, v.h, v.d).setPosition(v.x, v.y, v.z));
    batch.setColorAt(i, color.setHex(v.color));
  });
  batch.name = tile === chimpTile ? 'Schimpansen · Klettergerüst' :
    tile === eastTile ? 'Felsenkängurus · Sandsteinstufen' : 'Kängurus und Ameisenbären · Felsen, Gräser und Totholz';
  batch.userData = { dayMaterial: day, nightMaterial: night, keepInMinecraft: true, textureFree: true };
  batch.computeBoundingSphere();
  return batch;
}

export function attachZooHabitatsV414(entry: SurroundingChunkGeometry, tile: string, native: boolean) {
  if (tile !== chimpTile && tile !== westTile && tile !== eastTile) return;
  if (entry.root.userData.zooHabitatsV414) return;
  const root = new Group();
  root.add(habitatFurniture(tile, native));
  const roster = zooHabitatActorsV414(tile);
  if (roster.length) {
    const animals = createZooAnimalsV282(tile === eastTile ? 'tierpark' : 'zoo', native, [], undefined, roster);
    animals.traverse(m => {
      if (m instanceof Mesh && !m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
    });
    root.add(animals);
  }
  attachWorldSpaceDetail(entry, root);
  entry.root.userData.zooHabitatsV414 = true;
}
