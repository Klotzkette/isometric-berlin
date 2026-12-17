import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { freezeStaticSceneTransform } from "./staticSceneTransforms";
import { MINECRAFT_ARCHITECTURAL_BLOCKS as B } from "./visual-modes/minecraft/palette";

/**
 * DEBE01YYK00000k5, Pariser Platz 2. Existing square front and flag remain
 * with PariserPlatzArchitecture and EmbassyGateV264. World metres, absolute Y.
 * Edges follow the shipped LoD2 prisms or the independently stepped 4 m
 * voxel runs. Bay rhythm/colours are interpretations of the architects' views
 * and Commons File:Berlin, Mitte, Ebertstrasse, US-Botschaft.jpg.
 */
export function createUsEmbassyV412(native = false) {
  const boxes: number[][] = [];
  const stone = native ? B.limestone : 0xe2d6c1;
  const light = native ? B.quartzIvory : 0xf1e8d8;
  const joint = native ? B.marbleShadow : 0xb7a58f;
  const metal = native ? B.iron : 0x879399;
  const trim = native ? B.silver : 0xd5d9d5;
  const dark = native ? B.deepRecess : 0x283941;
  const glass = native ? B.deepRecess : 0x465f6a;
  const reflected = native ? B.tealGlass : 0x718990;

  // Outward is the local +Z normal. In world coordinates +Z points south.
  function edge(x: number, z: number, endX: number, endZ: number) {
    const length = Math.hypot(endX - x, endZ - z);
    const dx = (endX - x) / length, dz = (endZ - z) / length;
    const yaw = Math.atan2(-dz, dx);
    function block(u: number, y: number, offset: number, w: number, h: number, d: number, hex: number) {
      const px = x + dx * u - dz * offset, pz = z + dz * u + dx * offset;
      if (native) boxes.push([px, y, pz, dx === 0 ? d : w, h, dx === 0 ? w : d, hex]);
      else boxes.push([px, y, pz, w, h, d, yaw, hex]);
    }
    function band(bottom: number, top: number, depth: number, hex: number) {
      block(length / 2, (top + bottom) / 2, depth / 2 - .025, length, top - bottom, depth + .05, hex);
    }
    return { length, block, band };
  }
  type Edge = ReturnType<typeof edge>;

  // The glass sits against the prism. Solid piers and spandrels form actual
  // recessed openings. Shared transoms disappear into piers between lights.
  function bays({ length, block, band }: Edge, base: number, top: number, count: number,
                levels: number, style: "street" | "court" | "zinc" | "base" = "street") {
    const pitch = length / count, storey = (top - base) / levels;
    const gap = style === "base" ? pitch * .38 : Math.min(pitch * .62, 3.2);
    const pier = pitch - gap, height = Math.min(storey * .54, 2.55);
    const face = style === "zinc" ? trim : stone;
    let previous = base;
    for (let floor = 0; floor < levels; floor++) {
      const mid = base + (floor + .5) * storey;
      const bottom = mid - height / 2, head = mid + height / 2;
      band(previous, bottom, .35, face);
      band(bottom, head, .09, glass);
      block(length / 2, mid - .28 * height, .135, length, .105, .08, trim);
      block(length / 2, bottom, .235, length, .12, .48, light);
      if (floor || style === "base") block(length / 2, previous + .38, .36, length, .115, .055, style === "zinc" ? metal : joint);
      for (let i = 0; i <= count; i++) {
        const w = i === 0 || i === count ? pier / 2 : pier;
        const u = i === 0 ? w / 2 : i === count ? length - w / 2 : i * pitch;
        block(u, mid, .19, w, height, .42, face);
        if (i === count) break;
        const centre = (i + .5) * pitch;
        if ((i + floor * 2) % 4 === 1) block(centre, mid + .08 * height, .11, gap, .64 * height, .025, reflected);
        block(centre - .21 * gap, mid, .18, .145, height, .16, trim);
        if (style === "street") {
          block(centre, head - .045, .32, gap, .19, .41, joint);
          block(centre, head + .065, .57, gap + .36, .14, 1.06, light);
        }
      }
      previous = head;
    }
    band(previous, top, .35, face);
    band(top - .22, top, .53, style === "zinc" ? metal : light);
  }

  function curtain({ length, block, band }: Edge, base: number, top: number, columns: number, levels: number) {
    band(base, top, .13, glass);
    const frame = native ? metal : dark;
    for (let i = 0; i <= columns; i++)
      block(.105 + (length - .21) * i / columns, (base + top) / 2, .215, .21, top - base, .24, frame);
    for (let i = 1; i <= levels; i++) {
      const y = base + (top - base) * i / levels;
      block(length / 2, y - .42, .16, length, .53, .05, reflected);
      block(length / 2, y - .1, .235, length, .2, .28, frame);
    }
  }

  function canopy({ length, block }: Edge, y: number) {
    block(length / 2, y, 1, length, .28, 2.22, dark);
    block(length / 2, y + .17, 1, length, .12, 2.26, metal);
    for (let u = .7; u < length; u += 3.7)
      block(u, y - .265, .94, .18, .25, 2.1, dark);
  }

  function podium(wall: Edge, base: number, top: number, doors: boolean) {
    const { length, block, band } = wall;
    band(base, top, .26, stone);
    for (let y = base + .45; y < top; y += 1.09)
      block(length / 2, y, .28, length, .19, .08, joint);
    if (doors) {
      for (const fraction of [.17, .27]) {
        const u = length * fraction;
        block(u, base + 2.31, .36, 1.96, 4.62, .12, dark);
        block(u, base + 2.31, .46, .14, 4.62, .14, trim);
        block(u, base + 3.42, .49, 1.96, .14, .12, trim);
        for (const sign of [-1, 1]) block(u + sign, base + 2.31, .48, .24, 4.62, .4, light);
      }
    }
    canopy(wall, top - .38);
  }

  function drum({ length, block, band }: Edge, base: number, top: number) {
    band(base, top, .26, metal);
    for (const t of [.22, .45, .68]) block(length / 2, base + (top - base) * t, .295, length + .13, .14, .1, dark);
    block(length / 2, top - .31, .24, length + .22, .61, .57, trim);
  }

  if (!native) {
    // Behrenstraße, looking north from the memorial. The low glazed corner
    // wraps around onto Ebertstraße, ahead of the set-back office floors.
    curtain(edge(428, 456.2, 427.2, 462.7), 4.7, 15.2, 3, 3);
    curtain(edge(427.2, 462.7, 436.9, 461.9), 4.7, 15.2, 5, 3);
    curtain(edge(437, 462.5, 440.9, 462.2), 4.7, 15.2, 2, 3);
    podium(edge(440.9, 462.2, 468.5, 459.9), 4.6, 12.6, true);
    // Shed/gable roof edges stop at the eave, below the surveyed ridge.
    podium(edge(468.5, 459.9, 481.8, 458.8), 4.5, 8.42, false);
    curtain(edge(481.8, 458.8, 488, 458.2), 4.5, 10.75, 3, 2);
    curtain(edge(486.4, 456.9, 490.7, 456.6), 12.7, 27.1, 2, 4);
    curtain(edge(485.9, 450.5, 486.4, 456.9), 12.7, 27.1, 3, 4);
    const corner = edge(434.4, 455.7, 450.9, 454.2);
    bays(corner, 15.2, 29.9, 4, 3);
    canopy(corner, 29.55);
    const south = edge(450.9, 454.2, 482.4, 451.5);
    bays(south, 12.6, 23.6, 8, 2);
    south.band(23.6, 28.6, .35, stone);
    south.band(25.1, 25.24, .38, joint);
    south.band(28.3, 28.6, .51, light);
    edge(450.9, 453.6, 482.4, 450.81).band(28.6, 29.9, .34, trim);
    bays(edge(482.4, 450.8, 485.9, 450.5), 12.7, 29.9, 1, 3, "court");
    bays(edge(433.7, 447.8, 434.4, 455.7), 10.8, 29.9, 2, 4);
    bays(edge(428.8, 447.3, 433.7, 447.8), 4.9, 31.9, 1, 5);
    // Ebertstraße has a lower stone wing, a metallic joint below the
    // circular roof and a taller projecting wing towards the memorial.
    const west = edge(437.5, 363.5, 432.9, 408.4);
    bays(west, 5, 25.6, 11, 4);
    bays(edge(440.2, 361.3, 445, 411.9), 25.6, 29.9, 12, 1, "zinc");
    const link = edge(432.9, 408.4, 431.7, 420);
    bays(link, 4.9, 30.8, 3, 5, "zinc");
    canopy(link, 30.45);
    const wing = edge(431.7, 420, 428.8, 447.3);
    bays(wing, 4.9, 12.4, 6, 1, "base");
    bays(wing, 12.4, 27.6, 6, 3);
    wing.band(27.6, 31.9, .35, stone);
    wing.band(31.62, 31.9, .47, light);
    // Inner court, including the step under the upper penthouse. Stop at
    // the party walls, which belong to the neighbouring DZ Bank.
    bays(edge(450.4, 426.6, 455.5, 378), 4.9, 26, 12, 4, "court");
    bays(edge(484.2, 431.9, 453.7, 434.7), 4.9, 29.9, 7, 5, "court");
    bays(edge(454.4, 427, 437.5, 425.3), 14.1, 33.8, 4, 4, "zinc");
    bays(edge(455.5, 378, 475.3, 376.2), 17.5, 26, 5, 2, "court");
    curtain(edge(455.2, 380.6, 465.3, 379.8), 4.9, 15.7, 5, 3);
    curtain(edge(465.2, 381.1, 472.6, 380.5), 4.9, 16.29, 4, 3);
    bays(edge(472.4, 379.1, 483.8, 378.1), 4.8, 22.8, 3, 4, "court");
    bays(edge(439.6, 449.1, 452.3, 448), 29.9, 33.8, 4, 1, "zinc");
    bays(edge(437.5, 425.3, 439.6, 449.1), 29.9, 33.8, 6, 1, "zinc");
    bays(edge(452.3, 448, 454.4, 427), 29.9, 33.8, 5, 1, "zinc");
    // All sixteen surveyed facets, so that the drum meets the sampled roof.
    const rim = [[438,419.8],[436.7,419.3],[435.1,417.8],[434.5,415.7],[434.7,414.3],[435.3,412.9],[436.3,411.9],[437.7,411.3],[439.8,411.2],[441.2,411.7],[442.3,412.7],[443.2,414.6],[443.3,416.1],[442.5,418],[441.5,419.1],[439.5,419.8]];
    for (let i = 0; i < rim.length; i++) {
      const [x, z] = rim[i], [u, v] = rim[(i + 1) % rim.length];
      drum(edge(u, v, x, z), 30.8, 35.3);
    }
  } else {
    // Each run starts and stops on an occupied voxel face. No smooth wall
    // cut through a step and no borrowed inclined transforms.
    curtain(edge(428, 456, 428, 464), 4.8, 16.7, 4, 3);
    curtain(edge(428, 464, 440, 464), 4.7, 16.6, 6, 3);
    curtain(edge(440, 464, 444, 464), 4.6, 12.6, 2, 2);
    curtain(edge(444, 464, 444, 460), 4.6, 12.6, 2, 2);
    podium(edge(444, 460, 480, 460), 4.6, 12.5, true);
    curtain(edge(480, 460, 488, 460), 4.5, 16.5, 4, 3);
    curtain(edge(488, 456, 492, 456), 4.5, 28.5, 2, 5);
    const corner = edge(436, 456, 452, 456);
    bays(corner, 16.7, 32.7, 4, 3);
    canopy(corner, 32.25);
    bays(edge(452, 452, 488, 452), 12.7, 32.5, 9, 4);
    bays(edge(432, 452, 436, 452), 4.8, 32.8, 1, 5);
    bays(edge(436, 452, 436, 456), 4.7, 32.7, 1, 5);
    bays(edge(452, 456, 452, 452), 12.7, 32.7, 1, 4);
    bays(edge(432, 448, 432, 452), 4.8, 32.8, 1, 5);
    bays(edge(428, 448, 432, 448), 4.8, 32.8, 1, 5);
    bays(edge(436, 364, 436, 396), 5, 28.9, 8, 5);
    bays(edge(432, 396, 432, 416), 4.9, 28.9, 5, 5, "zinc");
    bays(edge(432, 416, 432, 436), 4.9, 32.9, 5, 5);
    bays(edge(428, 436, 428, 448), 4.9, 32.8, 3, 5);
    bays(edge(456, 392, 456, 380), 4.9, 28.9, 3, 5, "court");
    bays(edge(452, 408, 452, 392), 4.9, 28.9, 4, 5, "court");
    bays(edge(452, 428, 452, 408), 16.9, 28.9, 5, 3, "court");
    bays(edge(488, 432, 460, 432), 4.9, 32.5, 7, 5, "court");
    bays(edge(456, 428, 448, 428), 16.9, 36.9, 2, 4, "zinc");
    curtain(edge(456, 380, 464, 380), 4.9, 16.9, 4, 3);
    curtain(edge(464, 380, 472, 380), 4.9, 20.9, 4, 4);
    bays(edge(472, 380, 484, 380), 4.9, 24.8, 3, 4, "court");
    bays(edge(440, 448, 452, 448), 32.9, 36.8, 3, 1, "zinc");
    bays(edge(440, 432, 440, 448), 32.9, 36.8, 4, 1, "zinc");
    drum(edge(436, 412, 436, 420), 32.9, 36.9);
    drum(edge(436, 420, 444, 420), 32.9, 36.9);
    drum(edge(444, 420, 444, 412), 32.9, 36.9);
    drum(edge(444, 412, 436, 412), 32.9, 36.9);
  }
  const mesh = justicePalaceV183Boxes(boxes, native);
  mesh.name = "US Embassy · Behrenstraße, Ebertstraße and courtyard v412";
  mesh.userData.nativeMinecraft = native;
  mesh.userData.fullStaticDetailOnTouch = true;
  return freezeStaticSceneTransform(mesh);
}
