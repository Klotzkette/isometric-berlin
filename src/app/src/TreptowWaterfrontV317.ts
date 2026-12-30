/** Complete measured buildings and source-bound waterfront recognition. */
import {
  BufferAttribute, BufferGeometry, Group, InstancedMesh, InterleavedBufferAttribute, Material, Mesh,
  Object3D,
} from "three";
import source from "./data/treptowWaterfrontV317Core.json";
import {
  completePackedRootV307, createPackedRootV307, type RequiredPackedV307,
} from "./requiredPackedRootV307";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { freezeStaticSceneTransforms } from "./staticSceneTransforms";
import { interleaveStaticGeometry } from "./interleaveStaticGeometry";
import { staticStorageInfo } from "./losslessStaticStorage";
import { isSceneGeometryGpuRetirementV309 } from "./sceneGeometryGpuResidency";
import { isSceneInstanceGpuRetirementV309 } from "./sceneGpuResidency";
import {
  hasSchwellenraumMaterialProvenance, schwellenraumMaterialFor,
} from "./visual-modes/schwellenraum/materialGrade";
import { hasMinecraftMaterialProvenance } from "./visual-modes/minecraft/materialMode";

export { treptowWaterfrontV317Solids } from "./treptowWaterfrontV317Navigation";

type NativeRows = {
  key: string; native: true; origin: number[]; count: number;
  columns: string[]; tones: string; palette: number[];
};
type Facade = [number,number,number,number,number,number,number,number,number,number,number,number,number,string];
type Data = { schemaVersion: number; models: (RequiredPackedV307 | NativeRows)[]; facades: Facade[] };
type Attribute = BufferAttribute | InterleavedBufferAttribute;
type AttributePin = {
  attribute: Attribute; version: number; count: number; itemSize: number;
  normalized: boolean; storage: ReturnType<typeof staticStorageInfo>;
  backing: BufferAttribute | InterleavedBufferAttribute["data"];
  stride: number; offset: number;
};
type Member = {
  mesh: InstancedMesh; geometry: BufferGeometry; count: number; pose: number[];
  attributes: [string, AttributePin][]; index: AttributePin;
  matrix: AttributePin; colors: AttributePin; day: Material; night: Material; grade: Material;
};
type Receipt = {
  native: boolean; base?: Group; members: Member[]; pose: number[]; invalid: boolean;
};
const owner = Symbol("Complete Treptow waterfront v317");
const receipts = new WeakMap<Group, Receipt>();
function sourceControl(value: unknown): number {
  const text = JSON.stringify(value);
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i),16777619) >>> 0;
  return hash;
}
const pose = (o: Object3D): number[] => [
  ...o.position.toArray(), ...o.quaternion.toArray(), ...o.scale.toArray(),
  ...o.matrix.elements, Number(o.matrixAutoUpdate), Number(o.matrixWorldAutoUpdate),
];
const samePose = (o: Object3D, expected: number[]): boolean =>
  pose(o).every((v, i) => Object.is(v, expected[i]));
const backing = (a: Attribute) => a instanceof InterleavedBufferAttribute ? a.data : a;
const stride = (a: Attribute) => a instanceof InterleavedBufferAttribute ? a.data.stride : a.itemSize;
const offset = (a: Attribute) => a instanceof InterleavedBufferAttribute ? a.offset : 0;
function pin(attribute: Attribute): AttributePin {
  return { attribute, version: backing(attribute).version, count: attribute.count,
    itemSize: attribute.itemSize, normalized: attribute.normalized,
    storage: staticStorageInfo(backing(attribute)), backing: backing(attribute),
    stride: stride(attribute), offset: offset(attribute) };
}
function matches(a: Attribute | undefined | null, p: AttributePin): boolean {
  if (!a || a !== p.attribute || backing(a) !== p.backing || p.backing.version !== p.version ||
    a.count !== p.count || a.itemSize !== p.itemSize || a.normalized !== p.normalized ||
    stride(a) !== p.stride || offset(a) !== p.offset) return false;
  const s = staticStorageInfo(p.backing);
  return s.arrayIdentity === p.storage.arrayIdentity && s.bufferIdentity === p.storage.bufferIdentity &&
    s.byteLength === p.storage.byteLength && s.bufferBytes === p.storage.bufferBytes;
}
function validMaterial(mesh: Mesh, day: Material, night: Material): boolean {
  const candidate = mesh.material;
  return !Array.isArray(candidate) && (candidate === day || candidate === night ||
    hasSchwellenraumMaterialProvenance(mesh, day, candidate) ||
    hasMinecraftMaterialProvenance(mesh, day, candidate) ||
    hasMinecraftMaterialProvenance(mesh, night, candidate));
}

/** Private complete construction, transforms and resource lifetime admit owners. */
export function hasCompleteTreptowWaterfrontV317(root: Group, native?: boolean): boolean {
  const r = receipts.get(root);
  return !!r && !r.invalid && root.visible && (native === undefined || native === r.native) &&
    samePose(root, r.pose) && root.children.length === r.members.length + (r.base ? 1 : 0) &&
    (!r.base || root.children[0] === r.base && r.base.parent === root &&
    completePackedRootV307(r.base, owner, r.native)) && r.members.every((p, i) =>
      root.children[i + (r.base ? 1 : 0)] === p.mesh && p.mesh.parent === root && p.mesh.visible &&
      p.mesh.geometry === p.geometry && p.mesh.count === p.count && samePose(p.mesh, p.pose) &&
      p.geometry.drawRange.start === 0 &&
      (p.geometry.drawRange.count === Infinity || p.geometry.drawRange.count === p.index.count) &&
      Object.keys(p.geometry.attributes).length === p.attributes.length &&
      p.attributes.every(([key, a]) => matches(p.geometry.getAttribute(key) as Attribute, a)) &&
      matches(p.geometry.index, p.index) && matches(p.mesh.instanceMatrix, p.matrix) &&
      matches(p.mesh.instanceColor, p.colors) && p.mesh.userData.dayMaterial === p.day &&
      p.mesh.userData.nightMaterial === p.night && p.mesh.userData.schwellenraumMaterial === p.grade &&
      validMaterial(p.mesh, p.day, p.night));
}

function nativeRows(q: NativeRows): number[][] {
  if (q.columns.length !== 6 || q.origin.length !== 3 || q.count <= 0) throw Error("Incomplete v317 native rows");
  const columns = q.columns.map(s => {
    const b = decodeBase64Bytes(s);
    if (b.byteLength !== q.count * 2) throw Error("Incomplete v317 native column");
    return new Uint16Array(b.buffer, b.byteOffset, q.count);
  });
  const tones = decodeBase64Bytes(q.tones);
  if (tones.length !== q.count || tones.some(t => t >= q.palette.length)) throw Error("Incomplete v317 native palette");
  return Array.from({ length: q.count }, (_, i) => {
    const row = columns.map((c, field) => c[i] / 100 + (field < 3 ? q.origin[field] : 0));
    const tower = q.key === "treptowers-cardinal" && row[1] + row[4]/2 > 100;
    return [...row, tower ? 0x557483 : q.palette[tones[i]]];
  });
}

// The surveyed roof and all 75 source leaves stay in the packed base.
// Display dimensions below follow the October 2025 river elevations and
// Priedemann details. All fittings use the existing one instanced box draw.
function elevation(rows: number[][], a: readonly number[], b: readonly number[]) {
  const [x,z] = a, length = Math.hypot(b[0]-x, b[1]-z);
  const dx = (b[0]-x)/length, dz = (b[1]-z)/length;
  const yaw = Math.atan2(-dz, dx);
  const fit = (u: number, y: number, w: number, h: number, depth: number, offset: number, paint: number) =>
    rows.push([x + dx*u + dz*offset, y, z + dz*u - dx*offset, w, h, depth, yaw, paint]);
  return { length, fit };
}

function treptowersCurtainWall(rows: number[][]): void {
  const corners = [[6037.809,2748.873],[6057.653,2721.753],[6084.783,2741.607],[6064.939,2768.737]];
  const base = 42.65, eaves = 125.55, vent = 2.45;
  const pitch = (eaves - 1.12 - base - 3*vent) / 20;
  const lit = [0x537989, 0x608596, 0x698fa0, 0x7499a8, 0x83a4b1, 0x91afba];
  for (let side=0; side<4; side++) {
    const {length, fit} = elevation(rows, corners[side], corners[(side+1)%4]);
    const mid = length/2, bay = length/4;
    // Four groups of five lights. Two banks flank the central plant floor.
    for (let bank=0; bank<2; bank++) {
      const start = base + (bank+1)*vent + bank*10*pitch;
      for (let row=0; row<10; row++) {
        const y = start + pitch*row;
        for (let j=0; j<4; j++) {
          const tint = (side%2)*2 + bank + ((row+j*7+side)%5===0 ? 2 : 1);
          fit((j+.5)*bay,y+pitch/2,bay,pitch,.10,.135,lit[tint]);
        }
        fit(mid,y+.11,length,.22,.15,.25,0x40545a);
        fit(mid,y+.26,length,.09,.16,.28,0xc0cfcb);
      }
    }
    for (let i=0; i<3; i++) {
      const y = base + i*(10*pitch+vent);
      fit(mid,y+vent/2,length,vent,.12,.17,0x283941);
      for (let fin=0; fin<8; fin++)
        fit(mid,y+(fin+.5)*vent/8,length,.115,.20,.31,0x89958f);
    }
    for (let j=0; j<=20; j++) {
      const major = j%5===0, u = (j/20)*length;
      fit(u,(base+eaves)/2,major ? .47 : .087, eaves-base, major ? .42 : .14,
        major ? .40 : .29, major ? 0x25363d : 0x9caeb2);
      if (major) fit(u-.115,(base+eaves)/2,.16,eaves-base,.11,.647,0xd1dad9);
    }
    // Double-height stone frames on the base, including the stone returns.
    const bottom = 8.66, level = (base-bottom)/4;
    for (let j=0; j<4; j++) {
      for (let k=0; k<4; k++)
        fit((j+.5)*bay,bottom+(k+.5)*level,bay,level,.10,.13,
          side%2===0 ? 0x395967 : (k===3 ? 0x83a4b1 : 0x577787));
      for (let k=1; k<5; k++)
        fit((j+k/5)*bay,(bottom+base)/2,.11,base-bottom,.16,.26,0xb5bec0);
    }
    for (let j=0; j<=4; j++) {
      const u = j*bay, y = bottom+j*level;
      const stone = side%2===0 ? 0x685f54 : 0xa1917d;
      fit(u,(bottom+base)/2,1.22,base-bottom,.84,.42,stone);
      fit(mid,y,length,1.21,.84,.42,stone);
      fit(mid,y-.65,length,.13,.48,.42,0x3c3934);
      fit(mid,y+.61,length,.085,.65,.53,0xc8bcac);
      if (j<4) fit(mid,y+level/2,length,.24,.19,.28,0x33474b);
    }
    // Bare aluminium parapet, lightning conductors and roof equipment.
    fit(mid,eaves-.54,length+.86,1.14,.47,.29,0xbfc4c1);
    fit(mid,eaves-.01,length+.92,.12,.58,.34,0xe0e1da);
    fit(.32,eaves+2.55,.105,5.1,.105,-.30,0x36464c);
    for (let j=0; j<20; j++) fit((j+.5)*length/20,eaves+.20,.10,.38,.12,-.23,0x576568);
  }
  // The river ends have full-height glazed stairs. The three front edges
  // belong to measured leaves DEBE3DWA9611sPNr, DEBE3DtYlOYdiUQ6 and
  // DEBE3Dq3MqI7da8a, with a six-metre return behind each end.
  for (const [a,b,roof] of [
    [[6006.459,2692.762],[6016.794,2700.327],49.45],
    [[5960.730,2659.275],[5971.065,2666.841],49.36],
    [[5915.011,2625.788],[5925.336,2633.374],49.34],
  ] as const) {
    const {length,fit} = elevation(rows,a,b);
    const mid=length/2;
    const low=5.1, high=roof-2.14;
    for (let j=0; j<11; j++) {
      const y=low+j*(high-low)/11, h=(high-low)/11;
      fit(mid,y+h/2,length,h,.15,.50,j%3===0 ? 0x395967 : 0x537989);
      fit(mid,y,length+.46,.27,.68,.63,0x354953);
      fit(mid,y+.17,length+.40,.10,.73,.68,0x9caeb2);
      for(const u of [0,length]) {
        fit(u,y+h/2,.84,h,5.86,-2.36,0x395967);
        fit(u,y,1.04,.28,6.6,-2.36,0x37484e);
      }
    }
    for(let j=0;j<=8;j++) fit(j*length/8,(low+high)/2,.12,high-low,.23,.69,0xb5bec0);
    fit(mid,roof-1.10,length,2.1,.34,.49,0x26373e);
    for(let j=0;j<=4;j++) fit(j*length/4,roof-1.1,.16,2.2,.19,.92,0xb5bec0);
    fit(mid,roof+.05,length+4.4,.30,14,-4.35,0x34454a);
    fit(mid,roof+.235,length+4.4,.11,14,-4.35,0xc0c3ba);
  }
}

function facadeRows(recipes: Facade[], native: boolean): number[][] {
  const rows: number[][] = [];
  for (const [x,y0,z,dx,dz,nx,nz,uStep,yStart,yStep,w,h,tone,encoded] of recipes) {
    const bytes = decodeBase64Bytes(encoded);
    if (bytes.byteLength % 2) throw Error("Incomplete v317 facade slots");
    const slots = new Uint16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2);
    const tower = yStep === 3.8, offices = yStep === 3.25;
    // The full-height stair screens own the three river heads and
    // the adjacent short returns. All other slots remain source-clipped.
    const stairHead = offices && yStart === 7 && nz < 0 && nx > 0 &&
      (Math.abs(x-6006.459)<.02 || Math.abs(x-5960.73)<.02 || Math.abs(x-5915.011)<.02);
    if (!native && (tower || stairHead)) continue;
    const yaw = Math.atan2(-dz, dx);
    // Each high office bar has five complete, vertically aligned rows
    // above its stone base. Share the rails and fins across those same
    // slots. Never span a missing bay, step or courtyard.
    const ribbon = offices && yStart + Math.floor(slots[slots.length-1]/256)*yStep === 46;
    if (ribbon && !native) {
      const first = slots.findIndex(slot => yStart + Math.floor(slot/256)*yStep === 33);
      const bays = (slots.length-first)/5, column = slots[first] % 256;
      if (first < 0 || !Number.isInteger(bays)) throw Error("Incomplete upper Treptowers glazing");
      for (let i=0; i<5*bays; i++) {
        if (slots[first+i] !== slots[first] + Math.floor(i/bays)*256 + i%bays) throw Error("Gap in Treptowers glazing");
      }
      const start = 1.7 + column*uStep - w/2, span = (bays-1)*uStep+w, mid = start+span/2;
      const fit = (u:number, y:number, width:number, height:number, depth:number, offset:number, color:number) =>
        rows.push([x+dx*u+nx*offset, y, z+dz*u+nz*offset, width, height, depth, yaw, color]);
      // Four projecting glazed storeys below the recessed roof screen.
      for (let j=0; j<4; j++) {
        const y = 31.38+(j+.5)*3.94;
        fit(mid, y, span, 3.94, .10, .145, j%2 ? 0x537989 : 0x698fa0);
        fit(mid, y-1.77, span, .40, .25, .29, 0x3e5967);
        fit(mid, y-1.56, span, .12, .42, .32, 0xb9c6c7);
        fit(mid, y+.78, span, .08, .12, .27, 0x97adb4);
      }
      for (let j=0; j<bays; j++) {
        const u = start + w/2 + j*uStep;
        fit(u, 39.26, .125, 15.76, .22, .30, 0xb5bec0);
        if (j) fit(u-uStep/2, 39.26, .22, 15.76, .26, .31, 0xd1dad9);
      }
      fit(mid, 31.32, span+.18, .24, .60, .30, 0xb9c6c7);
      fit(mid, 48.17, span+.22, 2.08, .16, .16, 0x273940);
      for (let j=0; j<bays; j++) fit(start+w/2+j*uStep,48.15,.135,2.12,.18,.66,0xb5bec0);
      fit(mid, 48.96, span+.76, .27, 2.25, 1.02, 0x455b64);
      fit(mid, 49.14, span+.80, .16, 2.32, 1.03, 0xd1dad9);
    }
    for (const slot of slots) {
      const u = 1.7 + (slot % 256) * uStep, y = yStart + Math.floor(slot / 256) * yStep;
      if (!native && ribbon && y > 32.8) continue;
      const paint = tower ? (native && y > 32.8 ? 0x91afba : 0x395967)
        : offices && y > 24 ? 0x537989 : offices && slot % 7 === 0 ? 0x577787 : tone;
      if (native) {
        for (let t = -w / 2; t < w / 2; t += .7) {
          rows.push([Math.round((x + dx * (u + t) + nx * .18) * 2) / 2, y,
            Math.round((z + dz * (u + t) + nz * .18) * 2) / 2, .5, h, .5, paint]);
        }
      } else {
        rows.push([x + dx * u + nx * .09, y, z + dz * u + nz * .09, w, h, .055, yaw, paint]);
        rows.push([x + dx * u + nx * .20, y, z + dz * u + nz * .20, .105, h, .10, yaw, 0xB5BEC0]);
      }
    }
    // y0 is retained with the measured source wall plane for reproducibility.
    if (!Number.isFinite(y0)) throw Error("Invalid v317 wall datum");
  }
  if (!native) treptowersCurtainWall(rows);
  return rows;
}

/** No source owner yields until all source bodies, deck and fittings are present. */
export function createTreptowWaterfrontV317(native = false): Group {
  const data = source as unknown as Data;
  if (data.schemaVersion !== 1 || data.models.length !== 6 || !data.facades.length ||
    sourceControl(data) !== 1643095016) throw Error("Incomplete v317 source inventory");
  const root = new Group();
  root.name = `Treptowers, Arena Berlin and Badeschiff v317${native ? " native" : ""}`;
  const receipt: Receipt = { native, members: [], pose: [], invalid: false };
  const resources = new Set<{ dispose(): void }>();
  const invalidate = (): void => { receipt.invalid = true; };
  try {
    const drawn = data.models.filter(q => !q.native) as RequiredPackedV307[];
    if (!native) {
      receipt.base = createPackedRootV307(owner, "Complete v317 source surfaces", false, drawn,
        { sourceLeaves: 80, sourceEvidence: "treptow-waterfront-v317-source.json.gz" });
      root.add(receipt.base);
    }
    const groups: [string, number[][]][] = native ?
      (data.models.filter(q => q.native) as NativeRows[]).map(q => [q.key, nativeRows(q)]) : [];
    groups.push(["Source-clipped windows and silver mullions", facadeRows(data.facades, native)]);
    for (const [name, rows] of groups) {
      const mesh = justicePalaceV183Boxes(rows, native);
      mesh.name = name;
      if (!native) mesh.userData.treptowGlazing = true;
      resources.add(mesh); resources.add(mesh.geometry);
      resources.add(mesh.userData.dayMaterial); resources.add(mesh.userData.nightMaterial);
      mesh.geometry.addEventListener("dispose", () => {
        if (!isSceneGeometryGpuRetirementV309(mesh.geometry)) invalidate();
      });
      mesh.addEventListener("dispose", () => {
        if (!isSceneInstanceGpuRetirementV309(mesh)) invalidate();
      });
      mesh.userData.dayMaterial.addEventListener("dispose", invalidate);
      mesh.userData.nightMaterial.addEventListener("dispose", invalidate);
      const grade = schwellenraumMaterialFor(mesh, mesh.userData.dayMaterial);
      resources.add(grade); grade.addEventListener("dispose", invalidate);
      root.add(mesh);
    }
    root.userData = { textureFree: true, fullStaticDetailOnTouch: true,
      nativeMinecraft: native, blockNative: native, keepInMinecraft: native,
      requiredCompleteReplacement: true, fittingDimensionsEstimated: true };
    // These new immutable stock-box streams receive their final mobile layout
    // before the private receipt. The later whole-world pass is idempotent.
    // The complete Uint16 source models retain their existing packed receipts.
    interleaveStaticGeometry(root);
    freezeStaticSceneTransforms(root);
    receipt.pose = pose(root);
    receipt.members = (root.children.slice(receipt.base ? 1 : 0) as InstancedMesh[]).map(mesh => ({
      mesh, geometry: mesh.geometry, count: mesh.count, pose: pose(mesh),
      attributes: Object.entries(mesh.geometry.attributes).map(([key, a]) => [key, pin(a as Attribute)]),
      index: pin(mesh.geometry.index!), matrix: pin(mesh.instanceMatrix), colors: pin(mesh.instanceColor!),
      day: mesh.userData.dayMaterial, night: mesh.userData.nightMaterial,
      grade: mesh.userData.schwellenraumMaterial,
    }));
    receipts.set(root, receipt);
    return root;
  } catch (error) {
    receipt.base?.traverse(o => {
      if (o instanceof Mesh) {
        resources.add(o.geometry);
        for (const m of [o.userData.dayMaterial,o.userData.nightMaterial,o.userData.schwellenraumMaterial]) if (m) resources.add(m);
      }
    });
    for (const r of resources) r.dispose();
    root.clear();
    throw error;
  }
}
