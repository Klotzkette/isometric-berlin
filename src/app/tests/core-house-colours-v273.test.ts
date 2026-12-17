import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { BufferAttribute, Mesh, type Group } from "three";
import before from "./fixtures/core-house-colours-v273-before.json";
import gateHistory from "./fixtures/source-history-v374.json";
import { GATE_COLONNADE_PRISMS_V374 } from "../src/BrandenburgGatehouseSourceV374";
import { LEHRTER_BRICK, LEHRTER_TILE, lehrterKulturhausOwnerV366 } from "../src/lehrterKulturhausProfileV366";
import paint from "../src/data/coreHouseColoursV273.json";
import { coreHousePaintV273 } from "../src/CoreHouseColoursV273";
import { coreResidentialFacadeTone } from "../src/coreFacadeAppearance";
import { coreResidentialNativeTone, ORDINARY_FACADE_TONES } from "../src/ordinaryFacadeTones";
import { buildingAttributes, mappedFacadeTone } from "../src/buildingAttributes";
import { MINECRAFT_BUILDING_PALETTE } from "../src/visual-modes/minecraft/palette";
import { buildColumnToneLookup } from "../src/MinecraftVoxelWorld";
import { HERO_PRISM_TONES, HERO_PRISM_ROOF_TONES, PRISM_SUPPRESSED_IDS, PRISM_GLASSED_IDS } from "../src/IsometricCityWorld";
import { attributeDigestV211, coreSourceV211, drawnV211, snapshotV211, disposeV211, wallColoursV211 } from "./helpers/coreMaterialV211";
import {nativeSourceAtV281} from "./helpers/sourceHistoryV299";

test("resolved authored registries and their imported owners are completely excluded", () => {
  const protection = JSON.parse(readFileSync(new URL("../../../geo_data/regierungsviertel/core-house-colours-v273-protected.json", import.meta.url), "utf8"));
  const registries = {
    HERO_PRISM_TONES: Object.keys(HERO_PRISM_TONES).sort(),
    HERO_PRISM_ROOF_TONES: Object.keys(HERO_PRISM_ROOF_TONES).sort(),
    PRISM_SUPPRESSED_IDS: [...PRISM_SUPPRESSED_IDS].sort(),
    PRISM_GLASSED_IDS: [...PRISM_GLASSED_IDS].sort(),
  };
  // v374 replaced the nine thin source prisms with open colonnades. Verify
  // the exact original selection and keep all nine out of ordinary paint.
  const gate = readFileSync(new URL("../src/BrandenburgGatehouseSourceV374.ts", import.meta.url));
  expect(new Bun.CryptoHasher("sha256").update(gate).digest("hex"))
    .toBe(gateHistory.additions["src/app/src/BrandenburgGatehouseSourceV374.ts"]);
  expect(GATE_COLONNADE_PRISMS_V374).toHaveLength(9);
  expect(registries).toEqual({
    ...protection.registries,
    PRISM_SUPPRESSED_IDS: [...protection.registries.PRISM_SUPPRESSED_IDS, ...GATE_COLONNADE_PRISMS_V374].sort(),
  });
  for (const id of Object.values(registries).flat()) {
    expect(Object.hasOwn(paint.owners, id)).toBeFalse();
  }
});

test("every positive residential receipt matches its complete unchanged source and rejects changed samples/geometry", () => {
  let selected = 0;
  for (const part of coreSourceV211.buildings) {
    const row = coreHousePaintV273(part);
    if (!row) continue;
    selected++;
    expect(coreHousePaintV273({ ...part, h_dm: part.h_dm + 1 })).toBeUndefined();
    expect(coreHousePaintV273({ ...part, class: part.class + 1 })).toBeUndefined();
    expect(coreHousePaintV273({ ...part, tone: [part.tone![0] + 1, ...part.tone!.slice(1)] })).toBeUndefined();
    expect(coreHousePaintV273({ ...part, ring: [[part.ring[0][0] + 1, part.ring[0][1]], ...part.ring.slice(1)] })).toBeUndefined();
    expect(coreHousePaintV273({ ...part, holes: [...part.holes ?? [], [[0,0],[1,0],[1,1]]] })).toBeUndefined();
  }
  // v275 gives the sole previously generic Werkhof house its complete model.
  expect(selected).toBe(7173);
  expect(Object.hasOwn(paint.owners, "K0002RLM")).toBe(false);
  expect(coreHousePaintV273({ id: Object.keys(paint.owners)[0], ring: [[0,0],[1,0],[1,1]] })).toBeUndefined();
});

test("exact residential facade tones cover previously unpainted parts and preserve known material precedence", () => {
  const retainedTones = new Set<number>(ORDINARY_FACADE_TONES);
  const nativeTones = new Set<number>(MINECRAFT_BUILDING_PALETTE);
  let missingSamples = 0, oldSamples = 0;
  for (const part of coreSourceV211.buildings) {
    const tone = coreResidentialFacadeTone(part);
    if (tone === undefined) continue;
    expect(retainedTones.has(tone)).toBeTrue();
    expect(mappedFacadeTone(buildingAttributes(part.id))).toBeUndefined();
    if (part.tone) {
      const paint = coreHousePaintV273(part)!;
      expect(nativeTones.has(coreResidentialNativeTone(paint[2], paint[4]))).toBeTrue();
      oldSamples++;
      continue;
    }
    expect(coreResidentialFacadeTone({ ...part, tone: [170, 170, 170] })).toBeUndefined();
    expect(coreResidentialFacadeTone({ ...part, h_dm: part.h_dm + 1 })).toBeUndefined();
    missingSamples++;
  }
  expect(oldSamples).toBe(7173);
  expect(missingSamples).toBe(1969);
});

// Four of the thirteen v273 controls now have window coordinates on their
// existing walls. Check every packed byte separately in each geometry order.
const windowCoordinates: Record<string, { walls: number; openings: number; distant: string; detailed: string }> = {
  K0002QKJ: { walls: 5, openings: 120,
    distant: "228d6d0dcc8ea9fcfe0d91d6841e5befbddcd600bdf8e05e246e60df98397163",
    detailed: "ea6bd64d9e527e10d42591a2e46cd882eb65c3e311153ae934eadfc89471ff4d" },
  K0002OtF: { walls: 7, openings: 60,
    distant: "b8541a4259fefbaa75e90a78846bb8d837bbf79643a0ab9f6ac995b1f681903b",
    detailed: "8f2b264498d2a6c5b1fe015f82d026ddd4cef39d912f8e75cfcdace9b46ade16" },
  "3NiuxJ1V": { walls: 1, openings: 10,
    distant: "46161c190fca5bf509e02dc3f8ebaa9ded5d1e2c1ccb834cf48c81e1e5068512",
    detailed: "ce8fc38f260baa77f8f93f2de3e8e4422c7b7d22ebbc9bf8c67a9e32fcebb6d6" },
  K0002Q40: { walls: 3, openings: 30,
    distant: "29465bf6dbced853474e84a3ae05817855968916e02ffc123f513a75e21da37b",
    detailed: "cd43b5f44e4d1b9628e317a5dd4e4f824b577e4b49607993992e0f3d982177cf" },
};

function originalBuffers(root: Group, id: string, pass: "distant" | "detailed") {
  const expected = windowCoordinates[id];
  if (!expected) return snapshotV211(root);
  const name = pass === "distant" ? "LoD2 distant building shells" : "LoD2 prism buildings";
  const mesh = root.getObjectByName(name) as Mesh;
  expect(mesh).toBeInstanceOf(Mesh);
  const geometry = mesh.geometry;
  const attribute = geometry.getAttribute("mitteBay") as BufferAttribute;
  expect(attribute).toBeInstanceOf(BufferAttribute);
  expect(attribute.array).toBeInstanceOf(Uint8Array);
  expect(attribute.itemSize).toBe(1);
  expect(attribute.normalized).toBeFalse();
  expect(attribute.array.byteLength).toBe(geometry.getAttribute("position").count);
  expect(attributeDigestV211(attribute)).toBe(expected[pass]);
  expect(mesh.userData.mitteWindowsV412).toEqual({ walls: expected.walls, openings: expected.openings, estimated: true });
  geometry.deleteAttribute("mitteBay");
  try { return snapshotV211(root); }
  finally { geometry.setAttribute("mitteBay", attribute); }
}

test("actual early and detailed factories change only existing paint; mapped and authored controls are byte-identical", () => {
  for (const record of before.records) {
    const part = coreSourceV211.buildings[record.index];
    expect(part.id).toBe(record.id);
    const selected = coreHousePaintV273(part) !== undefined;
    let early: string[] | undefined;
    for (const pass of ["distant", "detailed"] as const) {
      const object = drawnV211(part, pass);
      try {
        const current = originalBuffers(object, record.id, pass), previous = record.drawn[pass];
        expect({ ...current, colours: previous.colours }).toEqual(previous);
        if (selected) expect(current.colours).not.toBe(previous.colours);
        else expect(current).toEqual(previous);
        const walls = wallColoursV211(object, part.y0_dm / 10);
        if (pass === "distant") early = walls;
        // Detailed shells retain additional existing recess/junction shading.
        // Every early outer-wall shade remains present in that finer mesh.
        else expect(early!.every(tone => walls.includes(tone))).toBeTrue();
      } finally { disposeV211(object); }
    }
  }
});

test("all 29,818 native sample queries keep mapped caps and exact source ownership, with an unchanged colour complement", () => {
  const lookup = buildColumnToneLookup(coreSourceV211);
  const owners = paint.owners as unknown as Record<string, number[][]>;
  const kulturhaus = new Set(coreSourceV211.buildings.filter(lehrterKulturhausOwnerV366).map(part => part.id));
  let changed = 0, unchanged = 0, authored = 0;
  for (const [x, z, oldPaint, oldRoof, oldOwner] of before.native as [number,number,number|null,number|null,string|null][]) {
    expect(lookup.sourceIdAt!(x, z)).toBe(oldOwner);
    expect(lookup.roofToneAt!(x, z) ?? null).toBe(oldRoof);
    const current = lookup(x,z);
    if (oldOwner && kulturhaus.has(oldOwner)) {
      expect(current).toBe(LEHRTER_BRICK);
      expect(lookup.illustrationRoofToneAt!(x,z)).toBe(LEHRTER_TILE);
      authored++;
    } else if (!oldOwner || !owners[oldOwner]) {
      expect(current).toBe(oldPaint);
      expect(lookup.illustrationRoofToneAt!(x,z)).toBeUndefined();
      unchanged++;
    } else if (current !== oldPaint) {
      expect(owners[oldOwner].some(row => coreResidentialNativeTone(row[2], row[4]) === current)).toBeTrue();
      changed++;
    }
  }
  expect(authored).toBeGreaterThan(0);
  expect(changed).toBeGreaterThan(5000);
  expect(unchanged).toBeGreaterThan(19000);
});

test("the native constructor preserves the historic paint-only change outside exact later ownership hooks", () => {
  const source = nativeSourceAtV281("src/app/src/MinecraftVoxelWorld.ts",readFileSync(new URL("../src/MinecraftVoxelWorld.ts", import.meta.url), "utf8"));
  const constructor = source.slice(source.indexOf("export function* buildMinecraftVoxelWorldSteps("));
  const current = "sourceRoofTone ?? toneLookup?.illustrationRoofToneAt?.(worldX, worldZ) ?? layers.cap";
  expect(constructor.split(current)).toHaveLength(2);
  const operaPreparation = "  const operaTheatresColumnAt = options.operaTheatresV274\n    ? createOperaTheatresColumnTesterV274(options.sourcePrisms, cell) : () => false;\n";
  const operaRetirement = "    if (operaTheatresColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;\n";
  const werkhofPreparation = "  const werkhofColumnAt = options.tiergartenWerkhofV275\n    ? createTiergartenWerkhofColumnTesterV275(options.sourcePrisms, cell) : () => false;\n";
  const werkhofRetirement = "    if (werkhofColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;\n";
  const v276Hooks = [
    "  const zooWestColumnAt = options.zooWestV276 ? createZooWestColumnTesterV276(options.sourcePrisms, cell) : () => false;\n",
    "  const kanzelColumnAt = options.verkehrskanzelV276 ? createVerkehrskanzelColumnTesterV276(options.sourcePrisms, cell) : () => false;\n",
    "    if (zooWestColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;\n",
    "    if (kanzelColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;\n",
  ];
  const v277Hooks = [
    "  const bayerCampusColumnAt = options.bayerCampusV277 ? createBayerCampusColumnTesterV277(options.sourcePrisms, cell) : () => false;\n",
    "  const lehrterColumnAt = options.lehrterV277 ? createLehrterColumnTesterV277(options.sourcePrisms, cell) : () => false;\n",
    "  const rkiMoabitColumnAt = options.rkiMoabitV277 ? createRkiMoabitColumnTesterV277(options.sourcePrisms, cell) : () => false;\n",
    "    if (bayerCampusColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;\n",
    "    if (lehrterColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;\n",
    "    if (rkiMoabitColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;\n",
  ];
  const v281Hooks = [
    "  cutUbahnGroundSlabsV281(groundSlabs, true);\n",
    "  group.add(createWeltkugelV281(true));\n",
    "  const weltkugelColumnAt = createWeltkugelColumnTesterV281(options.sourcePrisms, cell);\n",
    "    if (weltkugelColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;\n",
  ];
  // Exact v274/v275/v276/v277/v281 ownership hooks have separate source, column and
  // actual-constructor tests. HEAD and the working constructor independently
  // retain the original v273 hash after removing only these exact additions.
  // Every other statement remains covered by the historical full comparison.
  for (const hook of [...v276Hooks, ...v277Hooks, ...v281Hooks]) expect(constructor.split(hook)).toHaveLength(2);
  expect(constructor.split(operaPreparation)).toHaveLength(2);
  expect(constructor.split(operaRetirement)).toHaveLength(2);
  expect(constructor.split(werkhofPreparation)).toHaveLength(2);
  expect(constructor.split(werkhofRetirement)).toHaveLength(2);
  let normalized = constructor.replace(current, "sourceRoofTone ?? layers.cap")
    .replace(operaPreparation, "").replace(operaRetirement, "")
    .replace(werkhofPreparation, "").replace(werkhofRetirement, "");
  for (const hook of [...v276Hooks, ...v277Hooks, ...v281Hooks]) normalized = normalized.replace(hook, "");
  expect(new Bun.CryptoHasher("sha256").update(normalized).digest("hex")).toBe(before.nativeConstructorSha256);
  // This fixes the complete full/mobile control flow, all original matrix/size
  // writes, cap allocation, window/tree/landmark construction and return path.
  // Unknown roof paint must never enter roofToneAt and create mobile geometry.
}, 900_000);
