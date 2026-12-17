import { Group } from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { addSurveyTreesV380, createSurveySurfaceV380 } from "./prenzlauerStreetsV380";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import north from "./data/northV185.json";
import street from "./data/kulturbrauereiV252.json";
import sites from "./data/prenzSitesV410.json";
import walk from "./data/prenzWalkV410.json";
import yard from "./data/prenzYardV410.json";
import stack from "./data/prenzStackV410-drawn.json";
import stepped from "./data/prenzStackV410-minecraft.json";

const iron = 0x445556, stone = 0xe9dcc1, shade = 0x998e7c, timber = 0xb07d54;

class Detail {
  rows: number[][] = [];
  constructor(readonly native: boolean) {}

  box(x: number, y: number, z: number, w: number, h: number, d: number, c: number, yaw = 0) {
    if (!this.native) {
      this.rows.push([x, y, z, w, h, d, yaw, c]);
      return;
    }
    const tx = Math.cos(yaw), tz = -Math.sin(yaw);
    const count = Math.max(1, Math.ceil(w * Math.min(Math.abs(tx), Math.abs(tz)) / .24));
    for (let i = 0; i < count; ++i) {
      const u = w * ((i + .5) / count - .5);
      this.rows.push([x + tx * u, y, z + tz * u, Math.abs(tx) * w / count + Math.abs(tz) * d, h,
        Math.abs(tz) * w / count + Math.abs(tx) * d, c]);
    }
  }

  plane(a: number[], b: number[], n: number[], shift = 0) {
    const yaw = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    return (u: number, y: number, w: number, h: number, out: number, d: number, c: number) =>
      this.box(a[0] + Math.cos(yaw) * u + n[0] * (shift + out), y,
        a[1] - Math.sin(yaw) * u + n[1] * (shift + out), w, h, d, c, yaw);
  }

  // Match existing V185 reveals and arched glazing in place, including the
  // separate setback of the block version. Keep the outer details untouched.
  ornaments(brewery: boolean) {
    for (const f of north.faces) {
      if (f.kind !== (brewery ? "kulturbrauerei" : "hagenauer")) continue;
      const length = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]);
      const wall = this.plane(f.a, f.b, f.normal, this.native ? 1.05 : 0);
      const low = 3 + f.wallBottom, high = 3 + f.wallTop, height = high - low;
      const levels = Math.min(7, Math.max(1, Math.floor((height - 1) / (brewery ? 4.2 : 3.65))));
      const dy = (height - 1.5) / levels, h = Math.min(2, dy * .58);
      const bays = Math.max(1, Math.floor(length / (brewery ? 3.8 : 3.7))), pitch = length / bays;
      const tint = [0xe3c7a2, 0xd7d4be, 0xe7d9bb][Math.floor(Math.abs(f.a[1])) % 3];
      if (!brewery) {
        for (const x of [.21, length - .21]) {
          wall(x, (high + low) / 2, .34, height - 1.5, .21, .22, tint);
          wall(x, high - .93, .49, .29, .30, .32, stone);
        }
      }
      for (let level = 0; level < levels; level++) {
        const y = low + 1.85 + level * dy;
        if (y + 1.15 >= high - .8) continue;
        if (!brewery && level === 1) {
          wall(length / 2, y - 1.52, length - .16, .28, .23, .21, shade);
          wall(length / 2, y - 1.42, length - .12, .17, .30, .34, stone);
        }
        for (let i = 0; i < bays; ++i) {
          const u = (i + .5) * pitch;
          if (brewery) {
            wall(u, y + h / 2 + .12, .28, .27, .33, .22, 0xe8c292);
            for (const sign of [-1, 1]) wall(u + sign * .91, y - .11, .23, .13, .33, .19, 0xa96443);
            if (!level) wall(u, high - .95, .41, .32, .25, .36, 0xb57651);
          } else {
            // The local tile can open well before the northern landmark batch.
            // Recessed inner glazing and casements occupy its exact V185 bays.
            // Their outer planes stay behind the later frame (.26), pane (.35),
            // mullion (.42) and sill (.49), also with the cardinal offset.
            const w = Math.min(1.65, pitch * .48);
            wall(u, y, w + .22, h + .20, .09, .12, 0xd9d0ba);
            wall(u, y, w, h, .19, .06, 0x748e90);
            wall(u, y, .075, h, .255, .055, 0xd4d6c9);
            wall(u, y - h / 2 - .1, w + .34, .12, .195, .23, 0xd9d0ba);
            wall(u, y + h * .21, w - .01, .07, .42, .08, 0xebe6d3);
            wall(u, y + h / 2 + .17, 2.04, .16, .26, .21, shade);
            wall(u, y + h / 2 + .29, 2.22, .13, .34, .29, tint);
            if (level === 1 || level === 2) {
              wall(u, y + h / 2 + .46, 1.77, .23, .24, .20, tint);
              wall(u, y + h / 2 + .60, 1.94, .09, .31, .23, stone);
              wall(u, y + h / 2 + .41, .32, .37, .39, .18, stone);
            }
          }
        }
      }
    }
  }

  hagenauer() {
    this.ornaments(false);
    const family = this.native ? sites.minecraft : sites.drawn;
    for (const [x, z, u, v, height] of family.fronts) {
      const wall = this.plane([x, z], [u, v], [1, 0]), length = Math.hypot(x - u, z - v);
      const bays = Math.round(length / 3.2);
      wall(length / 2, height + 1.12, length, .22, .22, .39, stone);
      wall(length / 2, 7.72, length, .26, .19, .27, 0xcbbba1);
      for (let level = 0; level < 5; level++) {
        const y = 5.62 + (height - 5.8) * level / 5;
        for (let i = 0; i < bays; i++) {
          const along = (i + .5) * length / bays;
          if (!level && sites.doors.some(([a,b]) => Math.abs(a-x)<2 && Math.abs(z-along-b)<1.9)) continue;
          wall(along, y, 1.65, 2.17, .12, .23, 0xd4c2aa);
          wall(along, y, 1.42, 1.95, .26, .09, i % 2 ? 0x6c8186 : 0x748e90);
          wall(along, y, .08, 1.93, .32, .09, stone);
          wall(along, y + .42, 1.43, .07, .33, .09, stone);
          wall(along, y - 1.05, 1.86, .14, .31, .33, stone);
          wall(along, y + 1.14, 1.84, .16, .22, .30, level === 1 ? 0xeee3cc : 0xb9ac94);
        }
      }
    }
    for (const [a, z] of sites.doors) {
      const sign = a < 3094 ? 1 : -1;
      const x = this.native ? 2 * Math.round(a / 2) : a;
      const wall = this.plane([x,z],[x,z+1],[sign,0]);
      // Keep door openings behind pre-existing glass and trims.
      wall(0, 4.79, 1.84, 2.78, .09, .10, 0x465654);
      wall(0, 5.90, 1.62, .37, .152, .03, 0x849b98);
      wall(0, 4.55, .058, 2.27, .17, .07, 0x977659);
      for (const s of [-1,1]) {
        wall(.98*s, 4.86, .17, 2.92, .17, .21, 0xcbbda7);
        wall(.47*s, 4.64, .64, 1.71, .15, .06, 0x576863);
      }
      wall(0, 6.36, 2.37, .18, .24, .31, stone);
    }
  }

  brewery() {
    this.ornaments(true);
    const { ring, height } = this.native ? sites.minecraft : sites.drawn;
    for (let i = 1; i < ring.length; i++) {
      const [x,z] = ring[i-1], [u,v] = ring[i], length = Math.hypot(u-x,v-z);
      const wall = this.plane([x,z],[u,v],[(z-v)/length,(u-x)/length]);
      // Fired-clay facing on the exposed upper shaft of the retained southern stack.
      wall(length/2,(height+16)/2,length+.025,height-16,.017,.041,i%2 ? 0xa6573d : 0xb86a45);
      for (let y = height - 3.8; y > 18; y -= 3.6) wall(length / 2,y,length+.16,.12,0,.18,0x645146);
      wall(length/2,height-1.6,length+.26,.25,0,.35,0x964f37);
      wall(length/2,height-.39,length+.53,.47,0,.51,0xb46a48);
      wall(length/2,height-.11,length+.62,.22,0,.6,0xdaaa7f);
    }
    this.box(2935, height+.025, -2106, 1.91, .05, 1.91, 0x43332a, .26);
    for (const [x,z,garden] of sites.tables) {
      this.box(x,4.04,z,1.88,.11,.73,timber);
      for (const s of [-1,1]) {
        this.box(x,3.71,z+s*.71,1.86,.10,.39,0x965e3b);
        this.box(x+s*.69,3.61,z,.12,.68,1.59,iron);
      }
      if (Math.floor((x+z)/4)%2===0) {
        this.box(x,4.65,z,.07,2.77,.07,iron);
        this.box(x,5.72,z,2.55,.14,2.55,garden ? 0xa2543e : 0xefe1bd);
        this.box(x,5.87,z,1.96,.16,1.96,garden ? 0xb76a4f : 0xf8ebc9);
        this.box(x,6,z,1.21,.13,1.21,stone);
      }
    }
  }

  sredzki(east: boolean) {
    for (const f of this.native ? street.native : street.drawn) {
      if (!f.existing || (f.a[0] >= 3280) !== east) continue;
      const wall = this.plane(f.a, f.b, f.n);
      for (const [u,y,w,h] of f.windows) {
        wall(u+w/2+.045,y,.07,h+.10,.15,.045,0xc5c4b6);
        if (y+h/2+.32 < f.high) wall(u,y+h/2+.208,w+.36,.095,.20,.16,0xeee0c7);
        if (y-h/2-.61 > f.low) wall(u,y-h/2-.38,w*.87,.32,.11,.10,0xc3b59f);
      }
    }
  }

  furniture(id: string) {
    for (const [x,z] of sites.lamps) {
      const hagenauer = x > 3082 && x < 3106 && z < -2110;
      if (id !== (hagenauer ? "prenz410-hagenauer" :
        x >= 3280 ? "prenz410-sredzki-ost" : "prenz410-sredzki-west")) continue;
      this.box(x,3.8,z,.23,1,.23,iron);
      this.box(x,6,z,.11,5.34,.11,iron);
      this.box(x,8.52,z,.35,.13,.35,0x313e40);
      this.box(x,8.81,z,.4,.46,.4,0xffedc5);
      this.box(x,9.1,z,.59,.13,.59,iron);
      this.box(x,9.22,z,.31,.11,.31,iron);
    }
    for (const [x,z] of sites.benches) {
      if (id !== (x < 2950 ? "prenz410-kesselhof" : "prenz410-sredzki-west")) continue;
      const yaw = x < 2950 ? -1.37 : -.14;
      this.box(x,3.79,z,1.89,.12,.49,timber,yaw);
      for (const s of [-.68,.68]) this.box(x+Math.cos(yaw)*s,3.48,z-Math.sin(yaw)*s,.13,.57,.44,iron,yaw);
    }
  }
}

export function installPrenzV410(entry: SurroundingChunkGeometry, id: string, native: boolean) {
  const part = new Group(), detail = new Detail(native);
  part.name = id;
  part.userData = { nativeMinecraft: native, keepInMinecraft: native };
  if (id === "prenz410-kesselhof") {
    part.add(createSurveySurfaceV380(yard,"Kulturbrauerei · Pflasterhöfe und Biergärten"));
    part.add(createSurveySurfaceV380(native ? stepped : stack,"Kulturbrauerei · Schornstein am Maschinenhaus"));
    addSurveyTreesV380(part, yard.trees, native);
    detail.brewery();
  } else if (id === "prenz410-hagenauer") {
    part.add(createSurveySurfaceV380(walk,"Hagenauer Straße · Mosaik, Überfahrten und Borde"));
    detail.hagenauer();
  } else if (id === "prenz410-sredzki-west" || id === "prenz410-sredzki-ost") {
    detail.sredzki(id === "prenz410-sredzki-ost");
  } else throw new Error("Unknown Prenzlauer Berg site " + id);
  detail.furniture(id);
  const batch = justicePalaceV183Boxes(detail.rows, native);
  batch.name = id + " · Fassadendetails und Straßenmöbel";
  part.add(batch);
  attachWorldSpaceDetail(entry, part);
}
