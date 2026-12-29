import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { tmpdir } from "node:os";
import { Color, InstancedMesh, Mesh } from "three";
import before from "./fixtures/core-material-v211-before.json";
import native281 from "./fixtures/core-material-native-v281.json";
import nativeAudit281 from "./fixtures/core-material-native-v281-audit.json";
import { buildingAttributes, mappedRoofTone } from "../src/buildingAttributes";
import { preloadAltMitteNativeV169Source } from "../src/AltMitteNativeCoreV169";
import { buildColumnToneLookup } from "../src/MinecraftVoxelWorld";
import { urbanFacadeScope } from "../src/urbanFacadePresentation";
import { cleanedTone, isoFaceShade } from "../src/IsometricCityWorld";
import { genericFacadeTone } from "../src/cityColourV184";
import { coreSourceV211, sourceIdsV211, nativeIdsV211, fixtureV211, drawnV211, nativeV211, snapshotV211, wallColoursV211, disposeV211 } from "./helpers/coreMaterialV211";
import { coreRecordsV281, fileHashCoreV281, hashCoreV281, retainedInstanceRowsV281 } from "./helpers/coreMaterialV281";
import { replayNativeSourceV299 } from "./helpers/sourceHistoryV299";
import { withNativeHistoryBeforeV281 } from "./helpers/nativeHistoryV299Replay";
import history from "./fixtures/native-history-v299-replay.json";
import { assertNativeHistorySourcesV300, nativeSourceAtPublishedV193V300 } from "./helpers/sourceHistoryV300";

// The initial replay verifies the same full Git lineage as the v333 test.
test("v281 native receipt retains frozen historical fixtures, sources and complete pre-change planners", async () => {
  for (const [file, hash] of Object.entries(nativeAudit281.historicalFixtureSha256))
    expect(await fileHashCoreV281(new URL(`./fixtures/${file}`, import.meta.url))).toBe(hash);
  for (const [path, hash] of Object.entries(nativeAudit281.publicSourceSha256))
    expect(await fileHashCoreV281(new URL(`../../../${path}`, import.meta.url))).toBe(hash);
  for (const receipt of nativeAudit281.sourceReplay) {
    let source = replayNativeSourceV299(readFileSync(new URL(`../../../${receipt.path}`, import.meta.url), "utf8"),receipt.currentSha256);
    const digest = (text: string) => createHash("sha256").update(text).digest("hex");
    expect(digest(source)).toBe(receipt.currentSha256);
    for (const replacement of receipt.replacements) {
      expect(source.split(replacement.current)).toHaveLength(2);
      source = source.replace(replacement.current, replacement.before);
    }
    // Replay only the reviewed bounded hunks; all other source bytes must still
    // equal the independent pre-v281 commit, including the old control planner.
    expect(digest(source)).toBe(receipt.beforeSha256);
  }
}, 900_000);

test("real core owners use retained CSS/material evidence in both construction passes without changing geometry", () => {
  for (const id of sourceIdsV211) {
    const part = coreSourceV211.buildings.find(part => part.id === id)!;
    expect(urbanFacadeScope(part)).toBeFalse();
    const immutable = JSON.stringify(part);
    const walls: string[][] = [];
    for (const pass of ["distant", "detailed"] as const) {
      const root = drawnV211(part, pass), other = drawnV211({ ...part, tone: [210, 40, 20] }, pass);
      try {
        const actual = snapshotV211(root), previous = before.drawn[`${id}:${pass}` as keyof typeof before.drawn];
        expect({ ...actual, colours: previous.colours }).toEqual(previous);
        expect(actual.colours).not.toBe(previous.colours);
        expect(actual.colours).toBe(snapshotV211(other).colours);
        walls.push(wallColoursV211(root, part.y0_dm / 10));
      } finally { disposeV211(root); disposeV211(other); }
    }
    expect(walls[0]).toEqual(walls[1]);
    expect(JSON.stringify(part)).toBe(immutable);
  }
});

test("Stadtlicht changes only baked colours of source, hero and sampled façades", () => {
  // Retain every original index, position, normal, buffer count and size.
  const shaded: Record<string, string> = {
    "10895838:distant": "d9b196654880eae90e70bc15ebec3dc1cc8ac6e837140a62f33374e2deee3d13",
    "10895838:detailed": "e2284db8e7fe10648e48fd181ba0b512da4d4639eeaced365ca623fe1ca9b876",
    "gCPv6VJo:distant": "fac7579d2f0ff11360f37aa5176cbbbba5f1052e85ef54822e3e06687f7bc222",
    "gCPv6VJo:detailed": "2d82c826939f43bb721253675ee0cd285eb8df89bd7645a3451300eed38ef4b2",
    "99MFTlRq:distant": "ec03b13d9f263f765f4b00028bf33aaf344ba6bc82510a02726096c835b1d1b9",
    "99MFTlRq:detailed": "b615ce228146fb2cd09da0e28dbd530ee562be9139411fa36bf1cb714833f7f8",
    "v211-coloured:distant": "592df42ebe43996bdbb0d03a5ca43aa5b5550fa50b2f9d8593f1209bed7f7ce7",
    "v211-coloured:detailed": "a35cd03ea4597125e72c71ce8f3d429de460e3d07dfcf94e3cf71c15248593f5",
  };
  for (const id of ["10895838", "gCPv6VJo", "99MFTlRq", "v211-coloured"]) {
    for (const pass of ["distant", "detailed"] as const) {
      const root = drawnV211(fixtureV211(id), pass);
      const key = `${id}:${pass}` as keyof typeof before.drawn;
      try { expect(snapshotV211(root)).toEqual({ ...before.drawn[key], colours: shaded[key] }); }
      finally { disposeV211(root); }
    }
  }
});

test("neutral samples retain continuous neighbouring tones and shared early/late walls", () => {
  const colours = new Set<string>();
  for (let grey = 80; grey <= 200; grey += 20) {
    const part = { ...fixtureV211("v211-neutral"), tone: [grey, grey, grey] as [number, number, number] };
    const distant = drawnV211(part, "distant"), detailed = drawnV211(part, "detailed");
    try {
      const early = wallColoursV211(distant, 4);
      expect(wallColoursV211(detailed, 4)).toEqual(early);
      colours.add(JSON.stringify(early));
      for (const [pass, root] of [["distant", distant], ["detailed", detailed]] as const) {
        const actual = snapshotV211(root), previous = before.drawn[`v211-neutral:${pass}`];
        expect({ ...actual, colours: previous.colours }).toEqual(previous);
      }
    } finally { disposeV211(distant); disposeV211(detailed); }
  }
  expect(colours.size).toBeGreaterThanOrEqual(6);
});

test("the neutral correction reduces the former ivory lift gently in the actual shell", () => {
  const part = fixtureV211("v211-neutral"), root = drawnV211(part, "distant");
  try {
    const old = cleanedTone(part.tone!).lerp(new Color(0xfbf5e4), .38).lerp(genericFacadeTone(part.id), .38);
    const mesh = root.children[0] as Mesh, p = mesh.geometry.getAttribute("position");
    const n = mesh.geometry.getAttribute("normal"), c = mesh.geometry.getAttribute("color");
    let oldLight = 0, newLight = 0, count = 0;
    for (let i = 0; i < p.count; i++) if (p.getY(i) === 4) {
      const shade = isoFaceShade(n.getX(i), n.getY(i), n.getZ(i));
      oldLight += (old.r + old.g + old.b) * shade / 3;
      // Compare the paint before street-level lighting, as in the original sample.
      newLight += (c.getX(i) / .76 + c.getY(i) / .81 + c.getZ(i) / .88) / 3;
      count++;
    }
    const reduction = (oldLight - newLight) / count;
    expect(reduction).toBeGreaterThan(.005);
    expect(reduction).toBeLessThan(.05);
  } finally { disposeV211(root); }
});

test("native source priority preserves roof selection, courts and existing authored paint", () => {
  const parts = nativeIdsV211.map(fixtureV211), first = buildColumnToneLookup({ buildings: parts });
  const other = buildColumnToneLookup({ buildings: parts.map(part => ({ ...part, tone: [210, 40, 20] })) });
  for (const [i, part] of parts.entries()) {
    const x = 8002 + i * 8, z = 8002;
    if (!part.id.startsWith("v211-")) expect(first(x, z)).toBe(other(x, z));
    if (sourceIdsV211.includes(part.id)) expect(first.roofToneAt!(x, z)).toBe(mappedRoofTone(buildingAttributes(part.id)));
  }
  // Existing native hero palette values, before the broader material priority.
  expect(first(8002 + 5 * 8, 8002)).toBe(0xb9684f);
  const holed = { ...fixtureV211("ilN3ccbn"), holes: [[[80010, 80010], [80030, 80010], [80030, 80030], [80010, 80030]]] };
  const lookup = buildColumnToneLookup({ buildings: [holed] });
  expect(lookup(8002, 8002)).toBeNull();
  expect(lookup.roofToneAt!(8002, 8002)).toBeUndefined();
  expect(lookup(8000.5, 8000.5)).not.toBeNull();
});

// The v299 projection starts at its own complete scene. Later replacements,
// including Charité and Alexander-Nord, cannot be reversed by removing a
// couple of current meshes. Give Bun separate module identities just for
// that projection. The placeholders contain no code or city data. As in
// captureNativeHistoryV299, every module comes from its verified bytes.
async function replayFactoryV299(inspect: (factory: typeof nativeV211) => void) {
  const layer = assertNativeHistorySourcesV300(history.currentGraph);
  // The v299 capture matched .json imports only. Its sole ?raw import
  // is independently pinned in the complete v300 published graph.
  const raw = "src/app/src/data/weddingMoabitV229.json";
  const graph: Record<string, string> = { ...history.currentGraph, [raw]: layer.publishedGraph[raw] };
  const repo = resolve(import.meta.dir, "../../..");
  const temp = mkdtempSync(join(tmpdir(), "berlin-native-v299-"));
  const app = join(temp, "src/app");
  try {
    for (const path of Object.keys(graph)) {
      mkdirSync(dirname(join(temp, path)), { recursive: true });
      writeFileSync(join(temp, path), "");
    }
    symlinkSync(resolve(import.meta.dir, "../node_modules"), join(temp, "node_modules"), "junction");
    const helper = join(app, "tests/helpers/coreMaterialV211.ts");
    mkdirSync(dirname(helper), { recursive: true });
    copyFileSync(join(import.meta.dir, "helpers/coreMaterialV211.ts"), helper);
    Bun.plugin({ name: "v299 native source replay", setup(builder) {
      builder.onLoad({filter: /berlin-native-v299-[^/\\]+[/\\]src[/\\]app[/\\](src|public)[/\\]/}, args => {
        const request = relative(temp, args.path).replaceAll("\\", "/");
        const path = request === raw + "?raw" ? raw : request;
        if (!Object.hasOwn(graph, path)) throw Error("Unexpected native import " + path);
        const bytes = nativeSourceAtPublishedV193V300(path, readFileSync(resolve(repo, path)), layer);
        expect(createHash("sha256").update(bytes).digest("hex")).toBe(graph[path]);
        const contents = new TextDecoder().decode(bytes);
        if (request === raw + "?raw") return { exports: { default: contents }, loader: "object" };
        if (!path.endsWith(".json")) return { contents, loader: path.endsWith(".tsx") ? "tsx" : "ts" };
        // Use the very same JavaScript JSON modules as the frozen capture.
        const names = Object.keys(JSON.parse(contents)).filter(k => /^[a-zA-Z_$][\w$]*$/.test(k) && k !== "default");
        return {
          contents: `const json=JSON.parse(${JSON.stringify(contents)});export default json;`
            + names.map((k, i) => `const field${i}=json[${JSON.stringify(k)}];export {field${i} as ${k}};`).join(""),
          loader: "js",
        };
      });
    }});
    const old = await import(join(app, "src/AltMitteNativeCoreV169.ts"));
    const { nativeV211 } = await import(helper);
    await old.preloadAltMitteNativeV169Source();
    inspect(nativeV211);
  } finally { rmSync(temp, { recursive: true, force: true }); }
}

test("v299 native factories retain all full/mobile matrices, indices, caps and buffer sizes", async () => {
  await replayFactoryV299(factory => {
  for (const profile of ["full", "mobile"] as const) {
    const root = factory(profile);
    try {
      // The v219 snapshot predates later authored buildings. A four-capture
      // HEAD/current audit retains it and accounts for every current difference.
      // Unlike the former geometry-only assertion, current colours are exact too.
      // Match capture ordering: resolve pending local/world transforms first.
      root.updateMatrixWorld(true);
      withNativeHistoryBeforeV281(root,profile,linux=>{
      const receipt = nativeAudit281.profiles[profile], records = coreRecordsV281(root);
      expect(snapshotV211(root)).toEqual(linux ? { ...native281[profile], geometry: linux.geometry } : native281[profile]);
      const reviewed = [...receipt.changed.map(r => r.current), ...receipt.added];
      const reviewedKeys = new Set(reviewed.map(r => r.key)), byKey = new Map(records.map(r => [r.key, r]));
      expect(byKey.size).toBe(records.length);
      expect(receipt.removed).toHaveLength(0);
      for (const expected of reviewed) expect(byKey.get(expected.key)).toEqual(expected);
      const unchanged = records.filter(r => !reviewedKeys.has(r.key));
      expect(unchanged).toHaveLength(receipt.unchangedObjectCount);
      // Ordered complete records were identical in independently restored HEAD:
      // attributes, index, local/world matrices, colours, materials and visibility.
      expect(hashCoreV281(unchanged.map(r => [r.key, r.completeSha256]))).toBe(linux?.unchanged ?? receipt.unchangedOrderedSha256);
      for (const retained of receipt.retainedRows) {
        const mesh = root.getObjectByName(retained.name) as InstancedMesh;
        const removed = new Set(retained.removeIndices);
        expect(removed.size).toBe(retained.removeIndices.length);
        expect([...removed].every(i => i >= 0 && i < mesh.count)).toBeTrue();
        expect(retainedInstanceRowsV281(mesh, Array.from({ length: mesh.count }, (_, i) => !removed.has(i))))
          .toEqual(retained.expected);
      }
      });
      const mesh = root.getObjectByName("Voxel building columns") as InstancedMesh;
      const lookup = buildColumnToneLookup({ buildings: nativeIdsV211.map(fixtureV211) });
      const tone = new Color();
      for (let i = 0; i < mesh.count; i++) {
        const m = mesh.instanceMatrix.array, x = m[i * 16 + 12];
        // Body courses exclude the unchanged one-metre plinth/cap layers.
        if (m[i * 16 + 5] <= 1) continue;
        mesh.getColorAt(i, tone);
        expect(tone.getHex()).toBe(lookup(x, 8002)!);
      }
    } finally { disposeV211(root); Bun.gc(true); }
  }
  });
}, 900_000);

test("the native scene adds the DZ Bank façade and retains every v1.0.292 and v1.0.291 buffer", async () => {
  // Independent full-scene captures at 894747cb5a2a64f92831be55a07c17d5af68ab43
  // and source tree ac6380e38a91dfb428f54226059ae11e1f94ecf3, GitHub Actions
  // run 50120644410. Both hosts retain every prior row in order and produce
  // identical additions, with different geometry in the older controls.
  const macArm64 = process.platform === "darwin" && process.arch === "arm64";
  const baseline = macArm64 ? {
    full: "3fdc02dcba21590f7727bba3ebc4ecfb1ae52b0b7a170195adfc8c1405b51f47",
    mobile: "3a5dbdeba5323231f426f8443121d849671bf41bdb7449120510b86bb524dd54",
  } : {
    full: "b732760e3960dbc31b705d5be2d1d9120a9ca0d43743727ff8e11562059a763a",
    mobile: "d903ad272dac57c451c0c183fb29ac3d193608ddeafeb06c936a9a35b39b44fa",
  };
  const current = macArm64 ? {
    full: "fd4ea67ffc740127ef97a233d2ad08c8d513ba2a8606d5c7edb86b1b05d487b6",
    mobile: "f816f2236c46f75614b8984ad1fddd0d951dce417fdd1c086a99035c684c07ca",
  } : {
    full: "507434b030f85346c7e06361ca8a838981fa75855662fb985be0e030afb3fbbe",
    mobile: "a0a53a73abc367c29183a169e0ac7c3812acf1409f4baa62fab277cf179e6fbb",
  };
  const additions = [
    "b592e0081470f03297d897b5492c3be47ff7b43b0347cabaeab8fa7bbeaad746", // US Embassy
    "684005c7fe6f0334eaffcfb9a6615c25b0a0cf1cf36d8840f7427b82ec5a1ebf", // Adlon
  ];
  await preloadAltMitteNativeV169Source();
  for (const profile of ["full", "mobile"] as const) {
    const root = nativeV211(profile);
    try {
      // Capture the new v413 batch independently in the original identity
      // world. Require the exact new record immediately after the US Embassy.
      // Compare all other records in their original order with the v412 pins.
      const scene = coreRecordsV281(root);
      expect(scene[51]).toEqual({
        key: "[\"Minecraft voxel world (LoD2 + OSM + official tree points)\",\"DZ Bank · Behrenstraße 73, four folded bays v413\",0]",
        instances: 829, bytes: 63652, bufferRecords: 2,
        completeSha256: "be4d26a6cfa38ff009dfc8c561e4d11f65b87974816f3f77504549b7eaf20911",
      });
      const records = [...scene.slice(0, 51), ...scene.slice(52)];
      expect(hashCoreV281(records)).toBe(current[profile]);
      const added = records.filter(r => additions.includes(r.completeSha256));
      expect(added.map(r => r.completeSha256)).toEqual(additions);
      const retained = records.filter(r => !added.includes(r));
      expect(retained.reduce((sum, r) => sum + r.bufferRecords, 0)).toBe(profile === "full" ? 652 : 648);
      expect(hashCoreV281(retained)).toBe(baseline[profile]);
    } finally { disposeV211(root); Bun.gc(true); }
  }
}, 180_000);
