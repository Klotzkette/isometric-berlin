import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { BufferGeometry, InterleavedBufferAttribute, Material, Mesh, LineSegments } from "three";
import crossingOwners from "../src/data/crossingPavingOwnersV368.json";
import { crossingPavingPart, type CrossingPavingBank } from "../src/crossingPavingV368";
import kerbs from "../src/cityKerbCrossingSourceV365";
import { crossingKerbPart } from "../src/cityKerbCrossingsV365";
import { synchronousSurveyedPavingV368 } from "../src/synchronousSurveyedPavingV368";
import { surveyedPavingPart } from "../src/surveyedPavingV368";
import roofs from "../src/data/roofHouseV233.json";
import doors from "../src/data/houseDoorsV233.json";
import curbs from "../src/data/houseCurbsV233.json";
import boulevard from "../src/data/boulevardArchitectureV235.json";
import citywest from "../src/data/citywestStreetsV235.json";
import { prepareRoofHouseV233 } from "../src/roofHouseV233";
import { prepareOuterRoofsV262 } from "../src/outerRoofsV262";
import { prepareOuterFacadesV262 } from "../src/outerFacadesV262";
import { prepareGreyFacadesV263 } from "../src/greyFacadesV263";
import { prepareAllotmentsV264 } from "../src/AllotmentsV264";
import { prepareStreetCurvesV276, streetCurveExtraLineVerticesV276 } from "../src/streetCurvesV276";
import { prepareCityWestTransportV281 } from "../src/CityWestTransportV281";
import { prepareMierendorffV269 } from "../src/MierendorffV269";
import { prepareNordMauerparkV266 } from "../src/NordMauerparkV266";
import { prepareFriedrichshainV266 } from "../src/FriedrichshainV266";
import { prepareScheunenV265 } from "../src/ScheunenV265";
import { prepareKreuzbergStreetsV267 } from "../src/KreuzbergStreetsV267";
import { prepareFeuerwacheKreuzbergV267 } from "../src/FeuerwacheKreuzbergV267";
import { prepareKoepenickerLandmarksV268 } from "../src/KoepenickerLandmarksV268";
import { prepareKoepenickerStreetsV268 } from "../src/KoepenickerStreetsV268";
import { prepareKraftwerkBerlinV268 } from "../src/KraftwerkBerlinV268";
import { prepareMoabitHousesV269 } from "../src/MoabitHousesV269";
import { prepareAugustFrontsV274 } from "../src/AugustFrontsV274";
import { preparePotsdamerCorridorV288 } from "../src/PotsdamerCorridorV288";
import { prepareChinaEmbassyV288 } from "../src/MitteEmbassiesV288";
import { prepareEastStadtbahnV288 } from "../src/EastStadtbahnV288";
import { prepareSouthFidelityV294 } from "../src/SouthFidelityV294Packets";
import { prepareTachelesFrontsV270 } from "../src/TachelesFrontsV270Receipts";
import { prepareLittenStadthausV297 } from "../src/LittenStadthausV297Packets";
import { prepareMauerparkTerrainV298 } from "../src/MauerparkTerrainV298Packets";
import { captureStralauSisyphosV299, prepareStralauSisyphosV299 } from "../src/StralauSisyphosV299Packets";
import { captureNeighbourhoodFidelityV300, prepareNeighbourhoodFidelityV300 } from "../src/NeighbourhoodFidelityV300";
import streetCurves from "../src/data/streetCurvesV276.json";
import cityWestTransport from "../src/data/citywestTransportV281.json";
import { prepareHouseDoorsV233 } from "../src/houseDoorsV233";
import { prepareHouseCurbsV233 } from "../src/houseCurbsV233";
import { prepareBoulevardArchitectureV235 } from "../src/boulevardArchitectureV235";
import { prepareWestShopfrontsV254 } from "../src/westShopfrontsV254";
import { prepareWestShopfrontsV341 } from "../src/westShopfrontsV341";
import { prepareTempelhoferFieldV345 } from "../src/TempelhoferFieldV345";
import { prepareCitywestStreetsV235 } from "../src/CitywestStreetsV235";
import { prepareCityStreetsV249 } from "../src/CityStreetsV249";
import { prepareMainStreetEdgesV254 } from "../src/MainStreetEdgesV254";
import { prepareNamedSiteV238 } from "../src/namedSiteReplacementsV238";
import { prepareEurefTransfersV262, applyEurefTransfersV262Triangles } from "../src/eurefTransfersV262";
import { replacePanoramaFacadeV202 } from "../src/panoramaFacadeV202";
import { transferSiteTrianglesV209 } from "../src/siteOwnershipV209";
import { createSurroundingCityChunk, type SurroundingCityChunk } from "../src/SurroundingCityGeometry";

const root = new URL("../public/mesh/surrounding-berlin-v159/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("manifest.json", root), "utf8"));
const descriptors = new Map<string, any>(manifest.chunks.map((d: { id: string }) => [d.id, d]));
const keys = [...new Set([...Object.keys(roofs.packets), ...Object.keys(curbs.packets),
  ...Object.keys(doors.chunks).flatMap(id => [`drawn:${id}`, `minecraft:${id}`]),
  ...Object.keys(boulevard.packets), ...Object.keys(citywest.packets)])].sort();
function finish<T>(it: Generator<void, T>): T { let n = it.next(); while (!n.done) n = it.next(); return n.value; }
const bytes = (encoded: string) => Buffer.from(encoded, "base64").length;
function load(key: string): SurroundingCityChunk {
  const [family, id] = key.split(":");
  return JSON.parse(gunzipSync(readFileSync(new URL(descriptors.get(id)[family].url, root))).toString());
}
const replayPreparers = [prepareNordMauerparkV266, prepareFriedrichshainV266, prepareScheunenV265,
    prepareAllotmentsV264, prepareRoofHouseV233, prepareOuterRoofsV262, prepareOuterFacadesV262, prepareGreyFacadesV263,
    prepareHouseDoorsV233, prepareHouseCurbsV233, prepareBoulevardArchitectureV235,
    prepareWestShopfrontsV254, prepareWestShopfrontsV341, prepareCitywestStreetsV235, prepareCityStreetsV249,
    prepareMainStreetEdgesV254, prepareNamedSiteV238, prepareSouthFidelityV294, prepareEurefTransfersV262,
    prepareKreuzbergStreetsV267, prepareFeuerwacheKreuzbergV267, prepareKoepenickerLandmarksV268,
    prepareKoepenickerStreetsV268, prepareKraftwerkBerlinV268, prepareMoabitHousesV269,
    prepareMierendorffV269, prepareTachelesFrontsV270, prepareAugustFrontsV274, prepareCityWestTransportV281,
    prepareStreetCurvesV276, preparePotsdamerCorridorV288, prepareChinaEmbassyV288, prepareEastStadtbahnV288,
    prepareLittenStadthausV297, prepareMauerparkTerrainV298] as const;
function prepare(chunk: SurroundingCityChunk, id: string, native: boolean): SurroundingCityChunk {
  // Replay the actual entire production chain. In particular the already-v192
  // v288 append was missing here (49,440 decoded bytes on drawn:5_-1). Source
  // retirement options remain default-off exactly as in this decoder invocation.
  const neighbourhood=finish(captureNeighbourhoodFidelityV300(chunk,id,native));
  const ticket=finish(captureStralauSisyphosV299(chunk,id,native));
  for(const prepare of replayPreparers)chunk=finish(prepare(chunk,id,native));
  chunk=finish(prepareStralauSisyphosV299(chunk,ticket));
  chunk=finish(prepareNeighbourhoodFidelityV300(chunk,neighbourhood));
  return finish(prepareTempelhoferFieldV345(chunk,id,native));
}

test("the historical fixture replays every production preparer in the exact source-admission order",()=>{
  const source=readFileSync(new URL("../src/SurroundingCityGeometry.ts",import.meta.url),"utf8");
  const predecessorStart=source.indexOf("function* prepareSurroundingQuarterFromSourcesV362(");
  const buildStart=source.indexOf("function* buildCityChunkWithPaletteV362(");
  expect(predecessorStart).toBeGreaterThan(0);expect(predecessorStart).toBeLessThan(buildStart);
  const body=source.slice(predecessorStart,buildStart);
  const actual=[...body.matchAll(/chunk\s*=\s*yield\*\s*(prepare\w+)\(/g)].map(m=>m[1]);
  expect(replayPreparers.length).toBe(35);
  expect([...replayPreparers.map(f=>f.name),"prepareStralauSisyphosV299","prepareNeighbourhoodFidelityV300","prepareTempelhoferFieldV345"]).toEqual(actual);
  expect(body.indexOf("captureStralauSisyphosV299(")).toBeLessThan(body.indexOf("prepareNordMauerparkV266("));
  expect(body.indexOf("captureNeighbourhoodFidelityV300(")).toBeLessThan(body.indexOf("captureStralauSisyphosV299("));
  // The decoder invokes that unchanged complete predecessor exactly once,
  // before its explicitly opted-in new quarter stage and all allocation.
  const wrapper=source.slice(buildStart,source.indexOf("const root = new Group()",buildStart));
  expect([...wrapper.matchAll(/chunk\s*=\s*yield\*\s*(prepare\w+)\(/g)].map(m=>m[1]))
    .toEqual(["prepareSurroundingQuarterFromSourcesV362","prepareSourceQuarterPacketV303",
      "prepareNeighbourhoodPacketV300","prepareNeighbourhoodPacketV300","prepareNamedSiteV238",
      "prepareNeukoellnBuildingsV342","prepareNeighbourhoodPacketV300"]);
  expect(wrapper.indexOf("captureSourceQuarterPacketV303(")).toBeLessThan(wrapper.indexOf("prepareSurroundingQuarterFromSourcesV362("));
  expect(wrapper).toContain("ownership.sourceQuartersV303===true");
});
function budget(packet: SurroundingCityChunk, native: boolean, original?: SurroundingCityChunk, id?: string) {
  const meshes = [...packet.meshes];
  if (original && id) {
    const kerb = crossingKerbPart(original, kerbs[(native ? "minecraft:" : "drawn:") + id]);
    if (kerb) meshes.push(kerb);
    if (!native) {
      const bank = (crossingOwners as Record<string, number>)[id];
      if (bank !== undefined) {
        const source: CrossingPavingBank = JSON.parse(readFileSync(new URL(`../src/data/crossingPavingV368_${bank}.json`, import.meta.url), "utf8"));
        const paving = finish(crossingPavingPart(original, source[id]));
        if (paving) meshes.push(paving);
      }
      const survey = finish(surveyedPavingPart(original, synchronousSurveyedPavingV368(id)));
      if (survey) meshes.push(survey);
    }
  }
  const vertices = meshes.reduce((n, p) => n + bytes(p.positions) / 6, 0);
  const indices = meshes.reduce((n, p) => n + bytes(p.indices) / 4, 0);
  const lineVertices = !native && packet.lines?.positions
    ? bytes(packet.lines.positions) / 6 + streetCurveExtraLineVerticesV276(packet) : 0;
  return { vertices, indices, buffers: (vertices && indices ? 2 : 0) + (lineVertices ? 1 : 0),
    geometryBytes: vertices * 12 + indices * (vertices <= 65535 ? 2 : 4) + lineVertices * (packet.lines?.colors ? 12 : 6) };
}

test("every v233–v235 house and boulevard tile composes safely within unchanged packet limits and preserves its encoded source", () => {
  expect(keys.length).toBeGreaterThan(300);
  for (const key of keys) {
    const [family, id] = key.split(":"), native = family === "minecraft";
    const original = load(key), snapshot = JSON.stringify(original);
    const result = prepare(original, id, native), counts = budget(result, native);
    expect(result.meshes.length, key).toBeLessThanOrEqual(16);
    expect(counts.vertices, key).toBeLessThanOrEqual(400000);
    expect(counts.indices, key).toBeLessThanOrEqual(2400000);
    original.meshes.forEach((part, i) => expect(result.meshes[i], key).toBe(part));
    if (result.nav !== original.nav) {
      // Replay both independent source-owned navigation additions. V276 adds
      // its exact road crescents; the already-v192 v288 rail append adds its
      // represented elevated floors. Every old path, building and hole stays.
      let expectedNav=original.nav;
      const curve = (streetCurves.chunks as Record<string, { roads: unknown[] }>)[id];
      if(result.nav.roads!==original.nav.roads){
        expect(native,key).toBeFalse();expect(curve,key).toBeDefined();
        expectedNav={...expectedNav,roads:[...(original.nav.roads??[]),...curve.roads] as typeof original.nav.roads};
      }
      const railOnly=finish(prepareEastStadtbahnV288(original,id,native));
      if(railOnly!==original)expectedNav={...expectedNav,spreeBridgesV242:railOnly.nav.spreeBridgesV242};
      expect(result.nav,key).toEqual(expectedNav);
    }
    expect(result.lines, key).toBe(original.lines);
    expect(JSON.stringify(original), key).toBe(snapshot);
    expect(prepare(result, id, native), key).toBe(result);
  }
}, 60000);

test("the integrated decoder accounts for every extra byte and buffer in all affected families", () => {
  for (const key of keys) {
    const [family, id] = key.split(":"), native = family === "minecraft";
    const original = load(key), prepared = prepare(original, id, native), expected = budget(prepared, native, original, id);
    const built = createSurroundingCityChunk(original, id, native);
    // Dense facade finishes carry one additional unsigned byte per source vertex.
    const body = built.root.children.find(child => child instanceof Mesh) as Mesh;
    const finishes = body?.geometry.getAttribute("architecturalFinishId");
    if (finishes) {
      expect(finishes.count, key).toBe(expected.vertices);
      expected.geometryBytes += expected.vertices;
      expected.buffers++;
    }
    expect(built.geometryBytes, key).toBe(expected.geometryBytes);
    expect(built.bufferCount, key).toBe(expected.buffers);
    const transport = (cityWestTransport.packets as Record<string, typeof cityWestTransport.packets[keyof typeof cityWestTransport.packets]>)[key];
    if (transport && prepared.meshes.some(part => part.kind === "citywest-transport-v281")) {
      // Only the two receipted building=roof proxies yield to their separate
      // open roof/post solids. Ground, paths, holes and all other owners survive.
      const owned = new Set(transport.retiredOwners);
      expect(built.nav.buildings.filter(b => owned.has(b.sourceId)), key).toEqual(transport.buildings);
      expect(built.nav.buildings.filter(b => !owned.has(b.sourceId)), key)
        .toEqual(prepared.nav.buildings.filter(b => !owned.has(b.sourceId)));
      expect({ ...built.nav, buildings: prepared.nav.buildings }, key).toEqual(prepared.nav);
    }
    const arrays = new Set<ArrayBufferLike>(), geometry = new Set<BufferGeometry>(), materials = new Set<Material>();
    built.root.traverse(object => {
      if (!(object instanceof Mesh || object instanceof LineSegments)) return;
      geometry.add(object.geometry);
      for (const a of Object.values(object.geometry.attributes)) arrays.add(a instanceof InterleavedBufferAttribute ? a.data.array.buffer : a.array.buffer);
      if (object.geometry.index) arrays.add(object.geometry.index.array.buffer);
      for (const m of Array.isArray(object.material) ? object.material : [object.material]) materials.add(m);
      for (const v of Object.values(object.userData)) if (v instanceof Material) materials.add(v);
    });
    expect([...arrays].reduce((n, a) => n + a.byteLength, 0), key).toBe(built.geometryBytes);
    for (const g of geometry) g.dispose(); for (const m of materials) m.dispose(); built.root.clear();
  }
}, 240000);

test("active EUREF packet descriptors retain every existing v233 roof and mapped-door recipe", () => {
  for (const id of ["-3_7", "-3_8", "-2_7"]) for (const family of ["drawn", "minecraft"]) {
    const key = `${family}:${id}`, native = family === "minecraft";
    const previous = JSON.parse(gunzipSync(readFileSync(new URL(`${id}.${family}.json.gz`, root))).toString()) as SurroundingCityChunk;
    const active = load(key), snapshot = JSON.stringify(active);
    for (const [prepare, kind] of [[prepareRoofHouseV233, "roof-house-v233"],
      [prepareHouseDoorsV233, "house-doors-v233"]] as const) {
      const oldFitted = finish(prepare(previous, id, native)), newFitted = finish(prepare(active, id, native));
      const oldPart = oldFitted.meshes.find(part => part.kind === kind);
      expect(oldPart, `${key}:${kind}: predecessor receipt must be active`).toBeDefined();
      expect(newFitted.meshes.find(part => part.kind === kind), `${key}:${kind}: retained active receipt`).toEqual(oldPart);
      expect(newFitted.meshes.length, `${key}:${kind}`).toBe(active.meshes.length + 1);
    }
    expect(JSON.stringify(active), key).toBe(snapshot);
  }
});

test("shared tiles retain original vertices and retire exactly the receipted flat-house triangles", () => {
  const shared = keys.filter(key => Object.hasOwn(roofs.packets, key) && Object.hasOwn(curbs.packets, key) && Object.hasOwn(doors.chunks, key.split(":")[1]));
  expect(shared.length).toBeGreaterThan(5);
  for (const key of shared) {
    const [family, id] = key.split(":"), native = family === "minecraft";
    const original = load(key), snapshot = JSON.stringify(original);
    const prepared = prepare(original, id, native);
    const receipt = (roofs.packets as Record<string, any>)[key];
    const built = createSurroundingCityChunk(original, id, native);
    const body = built.root.children.find(child => child instanceof Mesh) as Mesh;
    const position = body.geometry.getAttribute("position"), colour = body.geometry.getAttribute("color"), indices = body.geometry.index!;
    expect(built.root.userData.rosenthalerGroundTrianglesV228 ?? 0, key).toBe(0);
    let vertexOffset = 0, indexOffset = 0, siteTransferred = 0, panoramaTransferred = 0;
    for (const [meshIndex, part] of original.meshes.entries()) {
      const pBuffer = Buffer.from(part.positions, "base64"), iBuffer = Buffer.from(part.indices, "base64");
      const pp = new Uint16Array(pBuffer.buffer, pBuffer.byteOffset, pBuffer.length / 2);
      const ii = new Uint32Array(iBuffer.buffer, iBuffer.byteOffset, iBuffer.length / 4);
      // Replay the existing ownership baseline before applying the v233 receipt.
      // Shared tiles can legitimately contain already retired landmark triangles.
      const baseline = Uint32Array.from(ii, v => v + vertexOffset);
      panoramaTransferred += finish(replacePanoramaFacadeV202(id, native, part, baseline, 0));
      siteTransferred += finish(transferSiteTrianglesV209(id, native, part, baseline, 0));
      // EUREF retires only its exact old owner triangles after preserving every
      // original encoded stream for the older v233/material guards.
      finish(applyEurefTransfersV262Triangles(prepared, meshIndex, baseline, 0));
      const retired = new Set<number>(receipt.records.filter((r: { mesh: number }) => r.mesh === meshIndex).flatMap((r: { triangles: number[] }) => r.triangles));
      for (let i = 0; i < pp.length; i += 3) {
        const j = vertexOffset + i / 3;
        if (position.getX(j) !== pp[i] || position.getY(j) !== pp[i + 1] || position.getZ(j) !== pp[i + 2]) throw new Error(`${key}: altered original source vertex ${j}`);
      }
      for (let i = 0; i < ii.length; i += 3) for (let j = 0; j < 3; j++) {
        const expected = baseline[i + (retired.has(i / 3) ? 0 : j)];
        if (indices.getX(indexOffset + i + j) !== expected) throw new Error(`${key}: unrelated triangle retirement at ${meshIndex}:${i / 3}`);
      }
      vertexOffset += pp.length / 3; indexOffset += ii.length;
    }
    expect(built.root.userData.siteTransferredTrianglesV209 ?? 0, key).toBe(siteTransferred);
    expect(built.root.userData.panoramaTransferredTriangles ?? 0, key).toBe(panoramaTransferred);
    // V264 allotments precede the roof append on shared source tiles. Resolve
    // the exact receipted roof part instead of assuming it is the first append.
    const roofIndex = prepared.meshes.findIndex(part => part.kind === "roof-house-v233");
    expect(roofIndex, key).toBeGreaterThanOrEqual(original.meshes.length);
    expect(prepared.meshes[roofIndex], key).toEqual(receipt.replacement);
    const roofOffset = prepared.meshes.slice(0, roofIndex).reduce((sum, part) => sum + bytes(part.positions) / 6, 0);
    const roofColours = Buffer.from(receipt.replacement.colors, "base64");
    for (let i = 0; i < roofColours.length; i += 3) {
      const j = roofOffset + i / 3;
      for (const [a, channel] of [colour.getX(j), colour.getY(j), colour.getZ(j)].entries()) {
        if (Math.abs(channel - roofColours[i + a] / 255) > 1e-7) throw new Error(`${key}: source roof colour altered at ${j}`);
      }
    }
    expect(JSON.stringify(original), key).toBe(snapshot);
    built.root.traverse(object => { if (object instanceof Mesh || object instanceof LineSegments) {
      object.geometry.dispose(); for (const m of Array.isArray(object.material) ? object.material : [object.material]) m.dispose();
      for (const v of Object.values(object.userData)) if (v instanceof Material) v.dispose();
    } }); built.root.clear();
  }
}, 60000);
