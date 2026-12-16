import { bindMitteCoursesV405, gradeMitteSurfaceV405 } from "./mitteSurfaceV405";
import { admitSurveyedShellsV377, applySurveyedShellPartV377, retireSurveyedShellInkV377, surveyedShellNavigationV377, type ShellDataV377 } from "./surveyedBuildingShellsV377";
import { createParkPathAccessMeshV373, isParkPathAccessSourceV373 } from "./ParkPathAccessV373";
import { surveyedPavingPart } from "./surveyedPavingV368";
import { markKoepenickCourtWalls } from "./civicArchitecturalFinish";
import { PackedArchitecturalFinish } from "./packedArchitecturalFinish";
import { markMappedBuildingWalls } from "./highRiseWallFinish";
import { bindGroundFinishV348, certifyPacketGroundFinishV348Steps, markPacketGroundFinishV348, type GroundFinishPartSpanV348 } from "./GroundFinishV348";
import { certifyPackedRiverWaterV348, type PackedRiverSelectorV348 } from "./WaterRipplesV348";
import { prepareTempelhoferFieldV345, applyTempelhoferFieldV345, bindTempelhoferFieldV345 } from "./TempelhoferFieldV345";
import { decodeGardenTerrainV330 } from "./GardenTerrainV330";
import { measuredTerrainOwnersV342 } from "./MeasuredTerrainOwnersV342";
import { prepareNeukoellnBuildingsV342 } from "./NeukoellnBuildingsV342";
import { applySourceQuarterTrianglesV303, applySourceQuarterLinesV303, sourceQuarterExtraLineVerticesV303, sourceQuarterNavigationV303, sourceQuarterOwnersV303, captureSourceQuarterPacketV303, prepareSourceQuarterPacketV303, type SourceQuarterSourceV303, type SourceQuarterTicketV303 } from "./SourceQuarterPacketV303";
import { captureDistrictNeighbourhoods as captureNeighbourhoodFidelityV300, prepareNeighbourhoodFidelityV300 } from "./NeighbourhoodFidelityV300";
import { applyNeighbourhoodTrianglesV300, neighbourhoodPacketAdmittedV300, captureNeighbourhoodPacketV300, prepareNeighbourhoodPacketV300, neighbourhoodPacketCandidateV300, type NeighbourhoodSourceV300 } from "./NeighbourhoodPacketV300";
import { prepareChinaEmbassyV288 } from "./MitteEmbassiesV288";
import { preparePotsdamerCorridorV288 } from "./PotsdamerCorridorV288";
import { prepareEastStadtbahnV288 } from "./EastStadtbahnV288";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import { registerPackedSurroundingDraws } from "./districtDrawCullingV383";
import { transferMitteEnsembleTrianglesV281 } from "./mitteEnsembleV281Ownership";
import { prepareStreetCurvesV276, streetCurveExtraLineVerticesV276, applyStreetCurveLinesV276 } from "./streetCurvesV276";
import { prepareCityWestTransportV281, applyCityWestTransportV281Triangles, applyCityWestTransportV281Lines, cityWestTransportNavigationV281 } from "./CityWestTransportV281";
import { transferOperaTheatreTrianglesV274, transferOperaTheatreLinesV274, operaTheatreNavigationV274 } from "./operaTheatresV274Ownership";
import { primaryColourBankIndexV362, loadSurroundingDetailSourcesV362, type SurroundingDetailSourcesV362 } from "./primaryColourBankV362";
import { primaryHousePaletteV273 } from "./primaryHousePaletteV273";
import { applyLegacyHouseMaterialsV273 } from "./legacyHouseMaterialsV273";
import { applyRemainingAltMitteColoursV273 } from "./remainingAltMitteColoursV273";
import { applyWeinbergLegacyMaterialsV271 } from "./weinbergLegacyMaterialsV271";
import { applyNorthMitteColoursV271 } from "./northMitteColoursV271";
import { applyKollwitzMaterialsV271 } from "./kollwitzMaterialsV271";
import { applyGolgathaColoursV270, transferGolgathaTrianglesV270, transferGolgathaLinesV270 } from "./golgathaV270Ownership";
import { prepareTachelesFrontsV270, applyTachelesFrontsV270Triangles } from "./TachelesFrontsV270Receipts";
import { prepareMoabitHousesV269 } from "./MoabitHousesV269";
import { prepareMierendorffV269, applyMierendorffTrianglesV269, mierendorffNavigationV269 } from "./MierendorffV269";
import { prepareKoepenickerStreetsV268 } from "./KoepenickerStreetsV268";
import { prepareKraftwerkBerlinV268, applyKraftwerkBerlinV268Triangles, kraftwerkBerlinNavigationV268 } from "./KraftwerkBerlinV268";
import { prepareKoepenickerLandmarksV268, applyKoepenickerLandmarksV268Triangles, applyKoepenickerLandmarksV268Lines, koepenickerLandmarksNavigationV268 } from "./KoepenickerLandmarksV268";
import { prepareFeuerwacheKreuzbergV267, applyFeuerwacheKreuzbergV267Triangles, applyFeuerwacheKreuzbergV267Lines, feuerwacheKreuzbergNavigationV267 } from "./FeuerwacheKreuzbergV267";
import { prepareKreuzbergStreetsV267 } from "./KreuzbergStreetsV267";
import { prepareNordMauerparkV266 } from "./NordMauerparkV266";
import { prepareLittenStadthausV297, applyLittenStadthausTrianglesV297 } from "./LittenStadthausV297Packets";
import { prepareMauerparkFromSourceV362 as prepareMauerparkTerrainV298, applyMauerparkTerrainTrianglesV298, mauerparkTerrainAdmittedV298, mauerparkTerrainExtraLineVerticesV298, applyMauerparkTerrainLinesV298 } from "./MauerparkTerrainV298Packets";
import { captureStralauFromSourceV299 as captureStralauSisyphosV299, prepareStralauSisyphosV299 } from "./StralauSisyphosV299Packets";
import { prepareFriedrichshainV266 } from "./FriedrichshainV266";
import { prepareScheunenV265 } from "./ScheunenV265";
import { prepareAugustFrontsV274 } from "./AugustFrontsV274";
import { prepareAllotmentsV264 } from "./AllotmentsV264";
import { admitAllotmentDetailsV360, packAllotmentDetailsV360, type AllotmentDetailPlanV360 } from "./AllotmentDetailsV360";
import { prepareEurefTransfersV262, applyEurefTransfersV262Triangles, applyEurefTransfersV262Lines, eurefNavigationV262 } from "./eurefTransfersV262";
import { prepareOuterFacadesV262 } from "./outerFacadesV262";
import { prepareGreyFacadesV263 } from "./greyFacadesV263";
import { prepareOuterRoofsV262, applyOuterRoofsV262Triangles, applyOuterRoofsV262Lines } from "./outerRoofsV262";
import { prepareNamedSiteFromSourceV238 as prepareNamedSiteV238, applyNamedSiteTrianglesV238, applyNamedSiteLinesV238, namedSiteNavigationV238, type NamedSiteSourceV238 } from "./namedSiteReplacementsV238";
import { prepareSouthFidelityV294, applySouthFidelityTrianglesV294, applySouthFidelityLinesV294, southFidelityNavigationV294 } from "./SouthFidelityV294Packets";
import { applyOuterMaterialsV232 } from "./outerMaterialsV232";
import { applyOuterMaterialsV254 } from "./outerMaterialsV254";
import { applyOuterMaterialsV263 } from "./outerMaterialsV263";
import { applyGreyClusterColoursV263 } from "./greyClusterColoursV263";
import { prepareRoofHouseFromSourceV233 as prepareRoofHouseV233, applyRoofHouseV233Triangles, applyRoofHouseV233Lines } from "./roofHouseV233";
import { prepareHouseDoorsV233 } from "./houseDoorsV233";
import { crossingPavingPart } from "./crossingPavingV368";
import { crossingKerbPart } from "./cityKerbCrossingsV365";
import { prepareHouseCurbsV233 } from "./houseCurbsV233";
import { prepareBoulevardArchitectureV235 } from "./boulevardArchitectureV235";
import { prepareWestShopfrontsV341 } from "./westShopfrontsV341";
import { prepareWestShopfrontsV254 } from "./westShopfrontsV254";
import { prepareCitywestStreetsV235 } from "./CitywestStreetsV235";
import { prepareCityStreetsV249 } from "./CityStreetsV249";
import { prepareMainStreetEdgesV254 } from "./MainStreetEdgesV254";
import { applySpreeFacadeColoursV231 } from "./spreeFacadeOwnershipV231";
import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { cutRosenthalerPackedGroundV228 } from "./rosenthalerPackedGroundV228";
import { parkStaticGeometrySteps } from "./losslessStaticStorage";
import { replacePanoramaFacadeV202 } from "./panoramaFacadeV202";
import { siteNavigationV209, transferSiteLinesV209, transferSiteTrianglesV209 } from "./siteOwnershipV209";
import {
  Box3, BufferAttribute, BufferGeometry, DoubleSide, Group, InterleavedBuffer,
  InterleavedBufferAttribute, LineBasicMaterial, LineSegments, Mesh,
  Material, MeshBasicMaterial, MeshStandardMaterial, Sphere, Vector3,
} from "three";
import { markArchitecturalAccentInk, markArchitecturalInk } from "./architecturalInk";
import { freezeStaticSceneTransforms } from "./staticSceneTransforms";
import { surroundingColourOwners, surroundingGenericColour, type SurroundingColourOwners } from "./surroundingCityColourV184";
import {validRoofUndersideV345,roofUndersideAtV345} from "./roofUndersideV345";
import { shadeAltMitteFacadeV186 } from "./altMitteFacadeReliefV186";
import { applyAltMitteAppearanceV213 } from "./altMitteAppearanceV213";
import { shadeOuterHousePanesV230, refineOuterRoofsV230 } from "./outerHousePresentationV230";
import { refineOuterHousePaletteV262 } from "./outerHousePaletteV262";
import { shadeDistrictHousePanesV226 as shadeDistrictHousePanesV225 } from "./districtHousePresentationV226";

export type SurroundingPolygon = { ring: number[][]; holes: number[][][] };
export type SurroundingBuilding = SurroundingPolygon & {
  height: number; minHeight: number; sourceId: string;
  /** Rigid DGM placement of this complete source building; heights stay relative. */
  groundOffset?: number;
  /** Complete represented roof, local XZ and ground-relative Y. */
  roofTriangles?: number[][][];
  /** Optional matching thin-roof underside; below this plane remains passable. */
  bottomRoofTriangles?: number[][][];
  /** Independently built cardinal roof caps, local XZ and relative top Y. */
  nativeRoofCaps?: number[][];
};
export type SurroundingNavigation = {
  ground: SurroundingPolygon[];
  buildings: SurroundingBuilding[];
  water: SurroundingPolygon[];
  roads?: SurroundingPolygon[];
  bridges?: SurroundingPolygon[];
  /** Packet-owned mapped bridge floors and represented side barriers. XZ is
   * local to the packet; vertical levels are absolute scene coordinates. */
  spreeBridgesV242?: {
    floors: (SurroundingPolygon & { y: number })[];
    solids: (SurroundingPolygon & { low: number; high: number })[];
  };
  /** Absolute scene Y; explicitly an unsurveyed display height. */
  groundY: number;
};
export type SurroundingPackedMesh = {
  kind: string;
  positions: string;
  positionType: "u16cm";
  colors: string;
  /** Omitted/u8 is the original source palette. u16linear retains the exact
   * final decoder colours of a source-owned terrain complement. */
  colorType?: "u8" | "u16linear";
  indices: string;
};
export type SurroundingPackedLines = {
  positions: string;
  positionType?: "u16cm";
  colors?: string;
};
export type SurroundingCityChunk = {
  schemaVersion: 1;
  origin: [number, number, number];
  meshes: SurroundingPackedMesh[];
  lines?: SurroundingPackedLines;
  gardenTerrainV330?: string;
  nav: SurroundingNavigation;
};
export type SurroundingChunkGeometry = {
  root: Group;
  geometryBytes: number;
  bufferCount: number;
  nav: SurroundingNavigation;
  gardenTerrainV330?: DataView;
  origin: [number, number, number];
};

const MAX_VERTEX_COUNT = 400_000;
const MAX_INDEX_COUNT = 2_400_000;

export function validSurroundingPolygon(value: unknown): value is SurroundingPolygon {
  const polygon = value as SurroundingPolygon;
  const ring = (points: unknown): points is number[][] => Array.isArray(points) &&
    points.length >= 3 && points.length <= 100_000 && points.every(point =>
      Array.isArray(point) && point.length === 2 && point.every(Number.isFinite));
  return !!polygon && ring(polygon.ring) && Array.isArray(polygon.holes) &&
    polygon.holes.length <= 1_000 && polygon.holes.every(ring);
}

export function validNavigation(value: SurroundingNavigation): boolean {
  return !!value && Number.isFinite(value.groundY) &&
    (!value.spreeBridgesV242 || (
      Array.isArray(value.spreeBridgesV242.floors) && value.spreeBridgesV242.floors.length <= 20_000 &&
      value.spreeBridgesV242.floors.every(p => validSurroundingPolygon(p) && Number.isFinite(p.y)) &&
      Array.isArray(value.spreeBridgesV242.solids) && value.spreeBridgesV242.solids.length <= 20_000 &&
      value.spreeBridgesV242.solids.every(p => validSurroundingPolygon(p) &&
        Number.isFinite(p.low) && Number.isFinite(p.high) && p.high >= p.low))) &&
    [value.ground, value.water, value.buildings, value.roads ?? [], value.bridges ?? []]
      .every(polygons => Array.isArray(polygons) && polygons.length <= 20_000 && polygons.every(validSurroundingPolygon)) &&
    value.buildings.every(building => Number.isFinite(building.height) && Number.isFinite(building.minHeight) &&
      building.height >= building.minHeight && typeof building.sourceId === "string" &&
      (building.groundOffset === undefined || Number.isFinite(building.groundOffset)) &&
      (building.roofTriangles === undefined || Array.isArray(building.roofTriangles) && building.roofTriangles.length <= 100000 && building.roofTriangles.every(t => Array.isArray(t) && t.length === 3 && t.every(p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite)))) &&
      (building.nativeRoofCaps === undefined || Array.isArray(building.nativeRoofCaps) && building.nativeRoofCaps.length <= 100000 && building.nativeRoofCaps.every(r => Array.isArray(r) && r.length === 5 && r.every(Number.isFinite) && r[2] > r[0] && r[3] > r[1])) && validRoofUndersideV345(building));
}

function encodedBytes(encoded: string, multiple: number): number {
  if (typeof encoded !== "string" || encoded.length > 16 * 1024 * 1024 || encoded.length % 4 !== 0) {
    throw new Error("Invalid surrounding-city binary encoding");
  }
  const count = encoded.length / 4 * 3 - (encoded.endsWith("==") ? 2 : encoded.endsWith("=") ? 1 : 0);
  if (count % multiple !== 0) throw new Error("Invalid surrounding-city binary alignment");
  return count;
}

// A decode checkpoint handles at most 48 KiB; bounds scans use 4,096 vertices.
// Both public builders consume this same iterator, so yielding never changes
// packet topology, colours, bounds, navigation or the final buffer ownership.
const DECODE_BASE64_CHARACTERS = 65_536;
const VERTEX_SLICE = 4_096;

/** Decode one bounded stream slice directly into its final destination. No full
 * positions, colours or source-index copy overlaps the resident GPU/CPU arrays.
 * Native base64 decoding is optional; older Safari/Android use the same bytes. */
function* binarySlices(encoded: string, multiple: number): Generator<Uint8Array> {
  const count = encodedBytes(encoded, multiple);
  let offset = 0;
  const fromBase64 = (Uint8Array as typeof Uint8Array & {
    fromBase64?: (value: string) => Uint8Array;
  }).fromBase64;
  for (let start = 0; start < encoded.length; start += DECODE_BASE64_CHARACTERS) {
    const text = encoded.slice(start, start + DECODE_BASE64_CHARACTERS);
    let bytes: Uint8Array;
    if (fromBase64) bytes = fromBase64(text);
    else {
      const value = atob(text);
      bytes = new Uint8Array(value.length);
      for (let i = 0; i < value.length; i++) bytes[i] = value.charCodeAt(i);
    }
    offset += bytes.length;
    if (bytes.length % multiple !== 0 || offset > count)
      throw new Error("Invalid surrounding-city binary alignment");
    yield bytes;
  }
  if (offset !== count) throw new Error("Invalid surrounding-city binary alignment");
}

function* interleavedPositions(encoded: string, values: Uint16Array,
  vertexOffset: number, stride: number): Generator<void> {
  let to = vertexOffset * stride;
  for (const bytes of binarySlices(encoded, 6)) {
    const source = new Uint16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2);
    for (let i = 0; i < source.length; i += 3, to += stride) {
      values[to] = source[i]; values[to + 1] = source[i + 1]; values[to + 2] = source[i + 2];
    }
    yield;
  }
}

function* interleavedColors(encoded: string, values: Uint16Array,
  vertexOffset: number, owners?: SurroundingColourOwners, grounded = false,
  linearWords = false): Generator<void> {
  let to = vertexOffset * 6 + 3;
  if (linearWords) {
    for (const bytes of binarySlices(encoded, 6)) {
      const source = new Uint16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2);
      for (let i = 0; i < source.length; i += 3, to += 6) {
        values[to] = source[i]; values[to + 1] = source[i + 1]; values[to + 2] = source[i + 2];
      }
      yield;
    }
    return;
  }
  const scratch: [number, number, number] = [0, 0, 0];
  for (const bytes of binarySlices(encoded, 3)) {
    for (let i = 0; i < bytes.length; i += 3, to += 6) {
      const tone = owners && surroundingGenericColour(owners, values[to - 3], values[to - 1], bytes[i], bytes[i + 1], bytes[i + 2],
        grounded ? values[to - 2] : undefined, scratch);
      values[to] = (tone?.[0] ?? bytes[i]) * 257;
      values[to + 1] = (tone?.[1] ?? bytes[i + 1]) * 257;
      values[to + 2] = (tone?.[2] ?? bytes[i + 2]) * 257;
    }
    yield;
  }
}

function* geometryBounds(geometry: BufferGeometry, values: Uint16Array, stride: number): Generator<void> {
  geometry.userData.exactIndexPending = false;
  const wordsPerSlice = VERTEX_SLICE * stride;
  let west = Infinity, bottom = Infinity, north = Infinity;
  let east = -Infinity, top = -Infinity, south = -Infinity;
  for (let start = 0; start < values.length; start += wordsPerSlice) {
    const end = Math.min(start + wordsPerSlice, values.length);
    for (let i = start; i < end; i += stride) {
      const x = values[i], y = values[i + 1], z = values[i + 2];
      if (x < west) west = x;
      if (y < bottom) bottom = y;
      if (z < north) north = z;
      if (x > east) east = x;
      if (y > top) top = y;
      if (z > south) south = z;
    }
    yield;
  }
  const bounds = new Box3(new Vector3(west, bottom, north), new Vector3(east, top, south));
  const sphere = new Sphere();
  const { x, y, z } = bounds.getCenter(sphere.center);
  let radiusSquared = 0;
  for (let start = 0; start < values.length; start += wordsPerSlice) {
    const end = Math.min(start + wordsPerSlice, values.length);
    for (let i = start; i < end; i += stride) {
      const dx = x - values[i], dy = y - values[i + 1], dz = z - values[i + 2];
      radiusSquared = Math.max(radiusSquared, dx * dx + dy * dy + dz * dz);
    }
    yield;
  }
  sphere.radius = Math.sqrt(radiusSquared);
  geometry.boundingBox = bounds;
  geometry.boundingSphere = sphere;
}

function disposeUnpublishedChunk(root: Group): void {
  const materials = new Set<Material>();
  root.traverse(object => {
    if (!(object instanceof Mesh || object instanceof LineSegments)) return;
    object.geometry.dispose();
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material);
    for (const value of Object.values(object.userData)) if (value instanceof Material) materials.add(value);
  });
  for (const material of materials) material.dispose();
  root.clear();
}

/**
 * Centimetre coordinates stay Uint16 through publication, rather than expanding
 * to Float32. A common Uint16 stream carries both position and normalized colour
 * (byte * 257 is exact). Every tile uses one vertex/index pair and at most one
 * interleaved ink buffer. Nothing is triangulated or voxelised on the phone.
 */
export type SurroundingOwnershipOptions = {
  cullPackedSurroundingDraws?: boolean;
  surveyedShellsV377?: ShellDataV377;
  surveyedNativeShellsV378?: boolean;
  groundFinishV348?: boolean;
  riverFinishV348?: (mesh: Mesh, selector: PackedRiverSelectorV348) => void;
  neukoellnBuildingsV342?: SourceQuarterSourceV303;
  groundOverlaysV329?: boolean;
  separateParkPathAccessV373?: boolean;
  allotmentDetailsV360?: AllotmentDetailPlanV360;
  transportDetailsV334?: boolean;
  namedTransportSourceV334?: NamedSiteSourceV238;
  /** Caller guarantees complete v239 bodies in the same publication transaction. */
  schlossplatzV239?: boolean;
  /** Caller guarantees the v240 opera recognition and native restoration. */
  staatsoperV240?: boolean;
  architectureV241?: boolean;
  /** Required v281 frontages are attached in the same city transaction. */
  mitteEnsembleV281?: boolean;
  /** Complete documented planetarium is already attached by the required city transaction. */
  prenzlbergV264?: boolean;
  chariteBridgesV265?: boolean;
  operaTheatresV274?: boolean;
  northernSitesV266?: boolean;
  golgathaV270?: boolean;
  tachelesFrontsV270?: boolean;
  /** Complete v294 source owners belong to the same active city transaction. */
  southFidelityV294?: boolean;
  littenStadthausV297?: boolean;
  wallGalleryV298?: boolean;
  stralauSisyphosV299?: boolean;
  neighbourhoodV300?: boolean;
  clusterFacadesV320?: NeighbourhoodSourceV300;
  streamClusterFacadesV320?: boolean;
  berlinSenateV321?: NeighbourhoodSourceV300;
  streamBerlinSenateV321?: boolean;
  governmentOfficesV321?:boolean;
  universitiesV322?:boolean;
  /** Complete resident Wilhelm housing fittings, proved by the main-thread owner. */
  wilhelmHousingV324?:boolean;
  wilhelmStreetFrontsV325?:boolean;
  sourceQuartersV303?: boolean;
  southWestSitesV326?:boolean;
  sourceQuarterSourcesV303?: readonly {source:SourceQuarterSourceV303;kind:string;requiredReplacement?:boolean;admission?:"north-v309"|"treptow-v317"|"government-v321"|"universities-v322"|"wilhelm-v324"|"wilhelm-street-v325"|"southwest-sites-v326"}[];
  neukoellnLandmarksV305?: boolean;
  northFidelityV309?: boolean;
  treptowWaterfrontV317?: boolean;
  westKiezV302?: boolean;
};

/** Exact prior construction stage for bounded, source-bound quarter receipts.
 * No scene allocation, publication, new quarter edit or ownership default. */
function* prepareSurroundingQuarterFromSourcesV362(
  chunk: SurroundingCityChunk, id: string, minecraft = false,
  ownership: SurroundingOwnershipOptions = {},
  sources: SurroundingDetailSourcesV362 = {},
): Generator<void, SurroundingCityChunk> {
  // Add source-bound ordinary-house fittings inside the existing tile lifetime.
  // Cancellation can discard preparation before any scene/GPU object is made.
  const neighbourhoodTicketsV300=yield* captureNeighbourhoodFidelityV300(chunk,id,minecraft,ownership.neighbourhoodV300===true,ownership.westKiezV302===true,sources);
  const stralauTicketV299=yield* captureStralauSisyphosV299(chunk,id,minecraft,ownership.stralauSisyphosV299===true,sources.stralau);
  chunk = yield* prepareNordMauerparkV266(chunk, id, minecraft);
  chunk = yield* prepareFriedrichshainV266(chunk, id, minecraft);
  chunk = yield* prepareScheunenV265(chunk, id, minecraft);
  chunk = yield* prepareAllotmentsV264(chunk, id, minecraft);
  chunk = yield* prepareRoofHouseV233(chunk, id, minecraft, sources.roofHouse);
  chunk = yield* prepareOuterRoofsV262(chunk, id, minecraft);
  chunk = yield* prepareOuterFacadesV262(chunk, id, minecraft);
  chunk = yield* prepareGreyFacadesV263(chunk, id, minecraft);
  chunk = yield* prepareHouseDoorsV233(chunk, id, minecraft);
  chunk = yield* prepareHouseCurbsV233(chunk, id, minecraft);
  chunk = yield* prepareBoulevardArchitectureV235(chunk, id, minecraft);
  chunk = yield* prepareWestShopfrontsV254(chunk, id, minecraft);
  chunk = yield* prepareWestShopfrontsV341(chunk, id, minecraft);
  chunk = yield* prepareCitywestStreetsV235(chunk, id, minecraft);
  chunk = yield* prepareCityStreetsV249(chunk, id, minecraft);
  chunk = yield* prepareMainStreetEdgesV254(chunk, id, minecraft);
  chunk = yield* prepareNamedSiteV238(chunk, id, minecraft, sources.namedSite, true);
  chunk = yield* prepareSouthFidelityV294(chunk, id, minecraft, ownership.southFidelityV294 === true);
  chunk = yield* prepareEurefTransfersV262(chunk, id, minecraft);
  chunk = yield* prepareKreuzbergStreetsV267(chunk, id, minecraft);
  chunk = yield* prepareFeuerwacheKreuzbergV267(chunk, id, minecraft);
  chunk = yield* prepareKoepenickerLandmarksV268(chunk, id, minecraft);
  chunk = yield* prepareKoepenickerStreetsV268(chunk, id, minecraft);
  chunk = yield* prepareKraftwerkBerlinV268(chunk, id, minecraft);
  chunk = yield* prepareMoabitHousesV269(chunk, id, minecraft);
  chunk = yield* prepareMierendorffV269(chunk, id, minecraft);
  chunk = yield* prepareTachelesFrontsV270(chunk, id, minecraft, ownership.tachelesFrontsV270 === true);
  chunk = yield* prepareAugustFrontsV274(chunk, id, minecraft);
  chunk = yield* prepareCityWestTransportV281(chunk, id, minecraft);
  chunk = yield* prepareStreetCurvesV276(chunk, id, minecraft);
  chunk = yield* preparePotsdamerCorridorV288(chunk, id, minecraft);
  chunk = yield* prepareChinaEmbassyV288(chunk, id, minecraft);
  chunk = yield* prepareEastStadtbahnV288(chunk, id, minecraft);
  chunk = yield* prepareLittenStadthausV297(chunk,id,minecraft,ownership.littenStadthausV297===true);
  chunk = yield* prepareMauerparkTerrainV298(chunk,id,minecraft,ownership.wallGalleryV298===true,sources.mauerpark);
  chunk = yield* prepareStralauSisyphosV299(chunk,stralauTicketV299);
  chunk = yield* prepareNeighbourhoodFidelityV300(chunk,neighbourhoodTicketsV300);
  chunk = yield* prepareTempelhoferFieldV345(chunk,id,minecraft);
  return chunk;
}

export const groundOverlayKindsV329: ReadonlySet<string> = new Set([
  "public-green-v329",
  "park-paths-v329",
  "zebra-crossings-v329",
]);

function* buildCityChunkWithPaletteV362(
  chunk: SurroundingCityChunk,
  id: string,
  minecraft = false,
  parkBacking = false,
  ownership: SurroundingOwnershipOptions = {},
  sources: SurroundingDetailSourcesV362 = {},
): Generator<void, SurroundingChunkGeometry> {
  if (chunk?.schemaVersion !== 1 || !Array.isArray(chunk.origin) ||
      chunk.origin.length !== 3 || !chunk.origin.every(Number.isFinite) ||
      !Array.isArray(chunk.meshes) || chunk.meshes.length > 16 ||
      !validNavigation(chunk.nav)) {
    throw new Error("Invalid surrounding-city chunk");
  }
  // Earlier owners can add real curved street margins to navigation. Check the
  // surveyed fit against its source roads before those independent additions.
  const crossingPaving = minecraft ? undefined : yield* crossingPavingPart(chunk, sources.crossingPaving);
  const kerbPart = crossingKerbPart(chunk, sources.crossingKerbs);
  const surveyedPaving = minecraft ? undefined : yield* surveyedPavingPart(chunk, sources.surveyedPaving, ownership.southWestSitesV326);
  const allotmentPlan = id === "3_-3" || id === "4_-3" ? undefined :
    yield* admitAllotmentDetailsV360(chunk, ownership.allotmentDetailsV360);
  let gardenTerrainV330: DataView | undefined;
  if (chunk.gardenTerrainV330 !== undefined) {
    if (!/^gardens330-\d+_-?\d+$/.test(id) && !/^tegeler-forst--1[45]_-1[678]$/.test(id) && !measuredTerrainOwnersV342.has(id)) {
      throw Error("Unexpected measured terrain owner");
    }
    gardenTerrainV330 = decodeGardenTerrainV330(chunk.gardenTerrainV330, minecraft);
  }
  // The main viewer supplies its finite weak catalogue. Core workers that do
  // not render these fronts retain no copy of that catalogue.
  const berlinSenate = ownership.berlinSenateV321 ?? (ownership.streamBerlinSenateV321 ? sources.berlinSenate : undefined);
  const senateTicketV321 = berlinSenate
    ? yield* captureNeighbourhoodPacketV300(chunk, id, minecraft, true, berlinSenate, "berlin-senate-v321")
    : undefined;
  const clusterFacades = ownership.clusterFacadesV320 ?? (ownership.streamClusterFacadesV320 ? sources.clusterFacades : undefined);
  const clusterTicketV320 = clusterFacades
    ? yield* captureNeighbourhoodPacketV300(chunk, id, minecraft, true, clusterFacades, "cluster-facades-v320")
    : undefined;
  const quarterTicketsV303:SourceQuarterTicketV303[]=[];
  let separateParkTicket: SourceQuarterTicketV303 | undefined;
  const groundOverlayTicketsV329: SourceQuarterTicketV303[] = [];
  if(ownership.sourceQuartersV303===true)for(const entry of ownership.sourceQuarterSourcesV303??[]){
    if(entry.admission==="southwest-sites-v326"?ownership.southWestSitesV326!==true:
      entry.admission==="north-v309"?ownership.northFidelityV309!==true:
      entry.admission==="treptow-v317"?ownership.treptowWaterfrontV317!==true:
      entry.admission==="government-v321"?ownership.governmentOfficesV321!==true:
      entry.admission==="universities-v322"?ownership.universitiesV322!==true:
      entry.admission==="wilhelm-v324"?ownership.wilhelmHousingV324!==true:
      entry.admission==="wilhelm-street-v325"?ownership.wilhelmStreetFrontsV325!==true:
      entry.requiredReplacement&&ownership.neukoellnLandmarksV305!==true)continue;
    if(!neighbourhoodPacketCandidateV300(entry.source as unknown as NeighbourhoodSourceV300,id,minecraft))continue;
    const plan=entry.source.packets[`${minecraft?"minecraft":"drawn"}:${id}`];
    const overlay = groundOverlayKindsV329.has(entry.kind);
    const separatePark = ownership.separateParkPathAccessV373 === true && ownership.groundOverlaysV329 === false &&
      entry.kind === "park-paths-v329" && plan?.append?.positionType === "u16cm" && !plan.append.colorType &&
      isParkPathAccessSourceV373(id, minecraft, chunk.origin, plan.appendFingerprint);
    // The older Rosenthaler aperture validates the complete decoded lengths.
    // Admit only ordinary additive ground recipes, after the older owners.
    if (overlay && ((!separatePark && ownership.groundOverlaysV329 === false) || id === "3_-3" || id === "4_-3" ||
        !plan || plan.preparedRecords || plan.retire?.length !== 0)) continue;
    const ticket=plan?.preparedRecords
      ?yield*captureSourceQuarterPacketV303(chunk,id,minecraft,true,entry.source,entry.kind,entry.requiredReplacement)
      :yield*captureNeighbourhoodPacketV300(chunk,id,minecraft,true,entry.source as unknown as NeighbourhoodSourceV300,entry.kind);
    if (ticket && separatePark) separateParkTicket = ticket;
    else if (ticket) (overlay ? groundOverlayTicketsV329 : quarterTicketsV303).push(ticket);
  }
  chunk = yield* prepareSurroundingQuarterFromSourcesV362(chunk,id,minecraft,ownership,sources);
  for(const ticket of quarterTicketsV303)chunk=yield*prepareSourceQuarterPacketV303(chunk,ticket);
  chunk = yield* prepareNeighbourhoodPacketV300(chunk, clusterTicketV320);
  chunk = yield* prepareNeighbourhoodPacketV300(chunk, senateTicketV321);
  if (ownership.namedTransportSourceV334) {
    chunk = yield* prepareNamedSiteV238(chunk, id, minecraft, ownership.namedTransportSourceV334);
  }
  chunk = yield* prepareNeukoellnBuildingsV342(chunk, id, minecraft, ownership.neukoellnBuildingsV342);
  const surveyedShellsV377 = (!minecraft || ownership.surveyedNativeShellsV378 === true) && ownership.surveyedShellsV377
    ? yield* admitSurveyedShellsV377(chunk, id, ownership.surveyedShellsV377) : undefined;
  if (surveyedShellsV377) {
    chunk = { ...chunk, meshes: [...chunk.meshes, ...surveyedShellsV377.shells.map(shell => shell.mesh)] };
  }
  const firstGroundOverlayPart = chunk.meshes.length;
  for (const ticket of groundOverlayTicketsV329) chunk = yield* prepareNeighbourhoodPacketV300(chunk, ticket);
  let separatePath: SurroundingPackedMesh | undefined;
  if (separateParkTicket) {
    const checked = yield* prepareNeighbourhoodPacketV300(chunk, separateParkTicket);
    if (checked.meshes.length === chunk.meshes.length + 1) separatePath = checked.meshes[chunk.meshes.length];
  }
  const allotmentPart = yield* packAllotmentDetailsV360(chunk, allotmentPlan, minecraft);
  // Keep the authenticated predecessor object and its weakly held ownership data.
  const sourceParts = allotmentPart ? [...chunk.meshes, allotmentPart] : chunk.meshes;
  if (sourceParts.length > 16) throw new Error("Surrounding-city mesh parts exceed the bounded tile budget");
  // The authenticated kerb cap is internal vertex/index tail data, even when
  // all sixteen source slots are occupied. It shares the existing allocation,
  // draw call and byte/vertex/index limits of the assembled street mesh.
  const kerbParts = kerbPart ? [...sourceParts, kerbPart] : sourceParts;
  const roadParts = crossingPaving ? [...kerbParts, crossingPaving] : kerbParts;
  const meshParts = surveyedPaving ? [...roadParts, surveyedPaving] : roadParts;
  const hasTail = !!(allotmentPart || kerbPart || crossingPaving || surveyedPaving);
  const root = new Group();
  root.name = `Surrounding Berlin outline ${id}${minecraft ? " native Minecraft" : ""}`;
  root.position.fromArray(chunk.origin);
  root.userData.surroundingCity = true;
  root.userData.sourceGeometry = "Geoportal Berlin LoD2 and OpenStreetMap; rudimentary mapped outline extension";
  root.userData.unsurveyedGround = true;
  root.userData.nativeMinecraft = minecraft;
  root.userData.neighbourhoodV300=neighbourhoodPacketAdmittedV300(chunk);
  root.userData.mauerparkTerrainV298=mauerparkTerrainAdmittedV298(chunk);
  bindTempelhoferFieldV345(root,chunk,minecraft);
  root.userData.sourceKinds = [...new Set(meshParts.map(part => part.kind))];

  let completed = false;
  try {
    // Validate counts before allocating the aggregate destination. Decoding is
    // deliberately serial: the largest temporary is one bounded source stream.
    let vertexCount = 0, indexCount = 0;
    for (const part of meshParts) {
      if (part.positionType !== "u16cm" || typeof part.positions !== "string" ||
          typeof part.colors !== "string" || typeof part.indices !== "string" ||
          (part.colorType !== undefined && part.colorType !== "u8" && part.colorType !== "u16linear")) {
        throw new Error("Invalid surrounding-city mesh encoding");
      }
      const positionBytes = encodedBytes(part.positions, 6);
      const colorStride = part.colorType === "u16linear" ? 6 : 3;
      const colorBytes = encodedBytes(part.colors, colorStride);
      const indexBytes = encodedBytes(part.indices, 12);
      const count = positionBytes / 6;
      if (colorBytes !== count * colorStride) throw new Error("Surrounding-city colour count differs from positions");
      vertexCount += count;
      indexCount += indexBytes / 4;
      if (vertexCount > MAX_VERTEX_COUNT || indexCount > MAX_INDEX_COUNT) {
        throw new Error("Surrounding-city geometry exceeds the bounded tile budget");
      }
    }
    let vertices = new Uint16Array(vertexCount * 6);
    // Most outline tiles fit the native 16-bit index range. Preserve every
    // source index while avoiding four-byte indices where two are sufficient.
    // WebGL2 reserves 0xffff for primitive restart, so 65,536 vertices require U32.
    let indices = vertexCount <= 65_535 ? new Uint16Array(indexCount) : new Uint32Array(indexCount);
    const colourOwners = chunk.meshes.some(part => part.kind === "city" && part.colorType !== "u16linear")
      ? yield* surroundingColourOwners(chunk.nav.buildings, chunk.nav.groundY, chunk.origin[1], chunk.origin[0], chunk.origin[2], undefined, refineOuterRoofsV230(id), refineOuterHousePaletteV262(id), refineOuterHousePaletteV262(id) ? primaryHousePaletteV273 : undefined) : undefined;
    let mitteCoursesV405: Uint8Array | undefined;
    const surfaceFinish = minecraft ? undefined : new PackedArchitecturalFinish();
    let vertexOffset = 0, indexOffset = 0;
    let groundOverlayStart: number | undefined;
    let originalVertexWords = vertices.length, originalIndexCount = indices.length;
    const groundSpansV348: GroundFinishPartSpanV348[] = [];
    for (const [meshIndex, part] of meshParts.entries()) {
      if (meshIndex === firstGroundOverlayPart && meshIndex < chunk.meshes.length) groundOverlayStart = indexOffset;
      const count = encodedBytes(part.positions, 6) / 6;
      yield* interleavedPositions(part.positions, vertices, vertexOffset, 6);
      yield* interleavedColors(part.colors, vertices, vertexOffset, part.kind === "city" ? colourOwners : undefined, !minecraft, part.colorType === "u16linear");
      let written = 0;
      for (const bytes of binarySlices(part.indices, 12)) {
        const source = new Uint32Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 4);
        for (let i = 0; i < source.length; i++) {
          if (source[i] >= count) throw new Error("Surrounding-city index exceeds the source mesh");
          indices[indexOffset + written + i] = vertexOffset + source[i];
        }
        written += source.length;
        yield;
      }
      if (meshIndex >= chunk.meshes.length) {
        if (meshIndex === chunk.meshes.length) {
          originalVertexWords = vertexOffset * 6;
          originalIndexCount = indexOffset;
        }
        vertexOffset += count;
        indexOffset += written;
        continue;
      }
      const panoramaTransferred = yield* replacePanoramaFacadeV202(id, minecraft, part, indices, indexOffset);
      if (panoramaTransferred) root.userData.panoramaTransferredTriangles = (root.userData.panoramaTransferredTriangles ?? 0) + panoramaTransferred;
      const golgathaTransferred = yield* transferGolgathaTrianglesV270(ownership.golgathaV270 === true, id, minecraft, part, indices, indexOffset);
      if (golgathaTransferred) root.userData.golgathaTransferredTrianglesV270 = (root.userData.golgathaTransferredTrianglesV270 ?? 0) + golgathaTransferred;
      const operaTransferred = yield* transferOperaTheatreTrianglesV274(ownership.operaTheatresV274 === true, id, minecraft, part, indices, indexOffset);
      if (operaTransferred) root.userData.operaTheatreTrianglesV274 = (root.userData.operaTheatreTrianglesV274 ?? 0) + operaTransferred;
      const mitteTransferred = yield* transferMitteEnsembleTrianglesV281(ownership.mitteEnsembleV281 === true, id, minecraft, part, indices, indexOffset);
      if (mitteTransferred) root.userData.mitteEnsembleTrianglesV281 = (root.userData.mitteEnsembleTrianglesV281 ?? 0) + mitteTransferred;
      const siteTransferred = yield* transferSiteTrianglesV209(id, minecraft, part, indices, indexOffset, ownership.schlossplatzV239 === true, ownership.staatsoperV240 === true, ownership.architectureV241 === true, ownership.prenzlbergV264 === true, ownership.chariteBridgesV265 === true, ownership.northernSitesV266 === true);
      if (siteTransferred) root.userData.siteTransferredTrianglesV209 = (root.userData.siteTransferredTrianglesV209 ?? 0) + siteTransferred;
      // The v169 core resident packets contain source shells only. Refine the
      // existing streamed drawn window recipes; never add a second facade.
      if (part.colorType !== "u16linear" && !minecraft && !id.startsWith("alt-mitte-v169-") && part.kind === "alt-mitte-v169") {
        const shaded = yield* shadeAltMitteFacadeV186(vertices, indices, indexOffset, written, chunk.origin);
        root.userData.altMitteWindowRelief = (root.userData.altMitteWindowRelief ?? 0) + shaded;
      }
      // Already-decoded linear colours must not pass through historical palette
      // recipes a second time. Source topology transfers still run below.
      if (part.colorType !== "u16linear") {
      const greyCorners = yield* applyGreyClusterColoursV263(chunk, id, minecraft, meshIndex, vertices, vertexOffset, count, undefined, primaryHousePaletteV273);
      if (greyCorners) root.userData.greyClusterColourVerticesV263 = (root.userData.greyClusterColourVerticesV263 ?? 0) + greyCorners;
      if (part.kind === "city" && primaryColourBankIndexV362(id, minecraft) !== undefined) {
        if (!sources.primaryColours) throw new Error("Missing facade colours for " + id);
        const changed = yield* applyGreyClusterColoursV263(chunk, id, minecraft, meshIndex, vertices, vertexOffset, count, sources.primaryColours, primaryHousePaletteV273);
        if (changed) root.userData.primaryColourVerticesV273 = (root.userData.primaryColourVerticesV273 ?? 0) + changed;
      }
      const legacyColours = yield* applyLegacyHouseMaterialsV273(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (legacyColours) root.userData.legacyColourVerticesV273 = (root.userData.legacyColourVerticesV273 ?? 0) + legacyColours;
      const appearance = yield* applyAltMitteAppearanceV213(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (appearance) root.userData.altMitteAppearanceVerticesV213 = (root.userData.altMitteAppearanceVerticesV213 ?? 0) + appearance;
      const northMitte = yield* applyNorthMitteColoursV271(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (northMitte) root.userData.northMitteColourVerticesV271 = (root.userData.northMitteColourVerticesV271 ?? 0) + northMitte;
      const legacyWeinberg = yield* applyWeinbergLegacyMaterialsV271(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (legacyWeinberg) root.userData.weinbergLegacyMaterialVerticesV271 = (root.userData.weinbergLegacyMaterialVerticesV271 ?? 0) + legacyWeinberg;
      const remainingMitte = yield* applyRemainingAltMitteColoursV273(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (remainingMitte) root.userData.remainingMitteColourVerticesV273 = (root.userData.remainingMitteColourVerticesV273 ?? 0) + remainingMitte;
      const spreeAppearance = yield* applySpreeFacadeColoursV231(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (spreeAppearance) root.userData.spreeFacadeVerticesV231 = (root.userData.spreeFacadeVerticesV231 ?? 0) + spreeAppearance;
      const outerAppearance = yield* applyOuterMaterialsV232(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (outerAppearance) root.userData.outerMaterialVerticesV232 = (root.userData.outerMaterialVerticesV232 ?? 0) + outerAppearance;
      const outerAppearanceV254 = yield* applyOuterMaterialsV254(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (outerAppearanceV254) root.userData.outerMaterialVerticesV254 = (root.userData.outerMaterialVerticesV254 ?? 0) + outerAppearanceV254;
      const outerAppearanceV263 = yield* applyOuterMaterialsV263(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (outerAppearanceV263) root.userData.outerMaterialVerticesV263 = (root.userData.outerMaterialVerticesV263 ?? 0) + outerAppearanceV263;
      const kollwitz = yield* applyKollwitzMaterialsV271(id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (kollwitz) root.userData.kollwitzMaterialVerticesV271 = (root.userData.kollwitzMaterialVerticesV271 ?? 0) + kollwitz;
      const districtPanes = yield* shadeDistrictHousePanesV225(part.kind, vertices, indices, indexOffset, written, chunk.origin[0], chunk.origin[2], minecraft);
      if (districtPanes) root.userData.districtHousePanesV225 = (root.userData.districtHousePanesV225 ?? 0) + districtPanes;
      const outerPanes = yield* shadeOuterHousePanesV230(part.kind, vertices, indices, indexOffset, written, chunk.origin[0], chunk.origin[2], minecraft);
      if (outerPanes) root.userData.outerHousePanesV230 = (root.userData.outerHousePanesV230 ?? 0) + outerPanes;
      const golgathaAppearance = yield* applyGolgathaColoursV270(ownership.golgathaV270 === true, id, minecraft, part, meshIndex, vertices, vertexOffset, count);
      if (golgathaAppearance) root.userData.golgathaMaterialVerticesV270 = (root.userData.golgathaMaterialVerticesV270 ?? 0) + golgathaAppearance;
      }
      if (surveyedShellsV377) yield* applySurveyedShellPartV377(surveyedShellsV377, chunk, part, meshIndex, vertices, indices, indexOffset, written);
      const replacedRoof = yield* applyRoofHouseV233Triangles(chunk, meshIndex, indices, indexOffset);
      if (replacedRoof) root.userData.roofHouseTrianglesV233 = (root.userData.roofHouseTrianglesV233 ?? 0) + replacedRoof;
      const outerRoofs = yield* applyOuterRoofsV262Triangles(chunk, meshIndex, indices, indexOffset);
      if (outerRoofs) root.userData.outerRoofTrianglesV262 = (root.userData.outerRoofTrianglesV262 ?? 0) + outerRoofs;
      const namedTransfer = yield* applyNamedSiteTrianglesV238(chunk, meshIndex, indices, indexOffset);
      if (namedTransfer) root.userData.namedSiteTrianglesV238 = (root.userData.namedSiteTrianglesV238 ?? 0) + namedTransfer;
      const southTransfer = yield* applySouthFidelityTrianglesV294(chunk, meshIndex, indices, indexOffset);
      if (southTransfer) root.userData.southFidelityTrianglesV294 = (root.userData.southFidelityTrianglesV294 ?? 0) + southTransfer;
      const eurefTransfer = yield* applyEurefTransfersV262Triangles(chunk, meshIndex, indices, indexOffset);
      if (eurefTransfer) root.userData.eurefTransferredTrianglesV262 = (root.userData.eurefTransferredTrianglesV262 ?? 0) + eurefTransfer;
      const fireStationTransfer = yield* applyFeuerwacheKreuzbergV267Triangles(chunk, meshIndex, indices, indexOffset);
      if (fireStationTransfer) root.userData.feuerwacheTransferredTrianglesV267 = (root.userData.feuerwacheTransferredTrianglesV267 ?? 0) + fireStationTransfer;
      const cityWestTransfer = yield* applyCityWestTransportV281Triangles(chunk, meshIndex, indices, indexOffset);
      if (cityWestTransfer) root.userData.cityWestTransferredTrianglesV281 = (root.userData.cityWestTransferredTrianglesV281 ?? 0) + cityWestTransfer;
      const koepenickerLandmarkTransfer = yield* applyKoepenickerLandmarksV268Triangles(chunk, meshIndex, indices, indexOffset);
      if (koepenickerLandmarkTransfer) root.userData.koepenickerLandmarksTransferredTrianglesV268 = (root.userData.koepenickerLandmarksTransferredTrianglesV268 ?? 0) + koepenickerLandmarkTransfer;
      const kraftwerkTransfer = yield* applyKraftwerkBerlinV268Triangles(chunk, meshIndex, indices, indexOffset);
      if (kraftwerkTransfer) root.userData.kraftwerkBerlinTransferredTrianglesV268 = (root.userData.kraftwerkBerlinTransferredTrianglesV268 ?? 0) + kraftwerkTransfer;
      const tachelesTransfer = yield* applyTachelesFrontsV270Triangles(chunk, meshIndex, indices, indexOffset);
      if (tachelesTransfer) root.userData.tachelesFrontTransferredTrianglesV270 = (root.userData.tachelesFrontTransferredTrianglesV270 ?? 0) + tachelesTransfer;
      const mierendorffTransfer = yield* applyMierendorffTrianglesV269(chunk, meshIndex, indices, indexOffset);
      if (mierendorffTransfer) root.userData.mierendorffTransferredTrianglesV269 = (root.userData.mierendorffTransferredTrianglesV269 ?? 0) + mierendorffTransfer;
      const littenTransfer=yield* applyLittenStadthausTrianglesV297(chunk,meshIndex,indices,indexOffset);
      if(littenTransfer)root.userData.littenStadthausTrianglesV297=(root.userData.littenStadthausTrianglesV297??0)+littenTransfer;
      const neighbourhoodTransfer=yield* applyNeighbourhoodTrianglesV300(chunk,meshIndex,indices,indexOffset);
      root.userData.sourceQuarterTrianglesV303 = (root.userData.sourceQuarterTrianglesV303 ?? 0) + (yield* applySourceQuarterTrianglesV303(chunk, meshIndex, indices, indexOffset));
      if(neighbourhoodTransfer)root.userData.neighbourhoodTrianglesV300=(root.userData.neighbourhoodTrianglesV300??0)+neighbourhoodTransfer;
      yield* applyTempelhoferFieldV345(chunk,meshIndex,indices,indexOffset);
      const hillTransfer=yield* applyMauerparkTerrainTrianglesV298(chunk,meshIndex,indices,indexOffset);
      if(hillTransfer)root.userData.mauerparkTerrainTrianglesV298=(root.userData.mauerparkTerrainTrianglesV298??0)+hillTransfer;
      if (meshIndex === 0 && id.startsWith("alt-mitte-v169-") && part.kind === "alt-mitte-v169") {
        const finish = yield* gradeMitteSurfaceV405(id, minecraft, part, vertices, count, chunk.origin[1]);
        if (finish?.changed) {
          root.userData.mitteSurfaceVerticesV405 = finish.changed;
          if (count === vertexCount) mitteCoursesV405 = finish.courses;
        }
      }
      if (ownership.groundFinishV348 && !minecraft) groundSpansV348.push({kind:part.kind,indexStart:indexOffset,indexCount:written});
      if (surfaceFinish) {
        // Köpenick's courthouse already identifies its masonry and glazing separately.
        if (part.kind === "city" || (part.kind === "public-institutions-v326" && id !== "publicInstitutions326-27_14-p0")) {
          yield* markMappedBuildingWalls(vertices, indices, indexOffset, written, vertexOffset, count,
            chunk.nav, chunk.origin[1], vertex => surfaceFinish.mark(vertex));
        } else if (part.kind === "public-institutions-v326") {
          markKoepenickCourtWalls(id, part, vertexOffset, vertex => surfaceFinish.mark(vertex));
        } else {
          yield* surfaceFinish.markPart(part.kind, vertices, vertexOffset, count, part.colorType === "u16linear");
        }
      }
      vertexOffset += count;
      indexOffset += written;
    }
    const apertures = yield* cutRosenthalerPackedGroundV228(id, minecraft, chunk.origin, vertices, indices);
    if (apertures) {
      // These exclusive unpublished scratch arrays have no geometry owner yet.
      releaseScratchBuffer(vertices.buffer); releaseScratchBuffer(indices.buffer);
      vertices = apertures.vertices; indices = apertures.indices;
      vertexCount = vertices.length / 6; indexCount = indices.length;
      root.userData.rosenthalerGroundTrianglesV228 = apertures.changed;
    }
    let geometryBytes = vertices.byteLength + indices.byteLength;
    let bufferCount = 0;
    const lines = chunk.lines?.positions && !minecraft ? chunk.lines : null;
    const sourceLineCount = lines ? encodedBytes(lines.positions, 12) / 6 : 0;
    const hillLineStartV298=sourceLineCount+streetCurveExtraLineVerticesV276(chunk);
    const quarterLineStartV303=hillLineStartV298+mauerparkTerrainExtraLineVerticesV298(chunk);
    const lineCount = quarterLineStartV303+sourceQuarterExtraLineVerticesV303(chunk);
    if (lineCount > MAX_VERTEX_COUNT) {
      throw new Error("Surrounding-city ink exceeds the tile budget");
    }
    const hasLineColors = !!lines?.colors;
    if (hasLineColors && encodedBytes(lines!.colors!, 3) !== sourceLineCount * 3) {
      throw new Error("Surrounding-city ink colour count differs from positions");
    }
    if (vertexCount && indexCount) {
      const geometry = new BufferGeometry();
      const data = new InterleavedBuffer(vertices, 6);
      geometry.setAttribute("position", new InterleavedBufferAttribute(data, 3, 0, false));
      geometry.setAttribute("color", new InterleavedBufferAttribute(data, 3, 3, true));
      geometry.setIndex(new BufferAttribute(indices, 1));
      const nightMaterial = new MeshStandardMaterial({
        vertexColors: true, flatShading: true, roughness: 1, metalness: 0, side: DoubleSide,
      });
      const dayMaterial = minecraft ? nightMaterial : new MeshBasicMaterial({ vertexColors: true, side: DoubleSide });
      const body = new Mesh<BufferGeometry, Material | Material[]>(geometry, dayMaterial);
      body.name = `${root.name} mapped surfaces and massing`;
      body.scale.setScalar(0.01);
      body.userData.dayMaterial = dayMaterial;
      body.userData.nightMaterial = nightMaterial;
      if (mitteCoursesV405) {
        geometry.setAttribute("mitteWall", new BufferAttribute(mitteCoursesV405, 1));
        geometryBytes += mitteCoursesV405.byteLength;
        bufferCount++;
        bindMitteCoursesV405(dayMaterial);
        bindMitteCoursesV405(nightMaterial);
      }
      if (groundOverlayStart !== undefined) {
        const offsetMaterial = (source: MeshBasicMaterial | MeshStandardMaterial) => {
          const material = source.clone();
          material.polygonOffset = true;
          material.polygonOffsetFactor = -1;
          material.polygonOffsetUnits = -2;
          return material;
        };
        const overlayDay = offsetMaterial(dayMaterial);
        const overlayNight = minecraft ? overlayDay : offsetMaterial(nightMaterial);
        geometry.addGroup(0, groundOverlayStart, 0);
        geometry.addGroup(groundOverlayStart, indexCount - groundOverlayStart, 1);
        body.userData.groundOverlayDayV329 = overlayDay;
        body.userData.groundOverlayNightV329 = overlayNight;
        body.material = [dayMaterial, overlayDay];
      }
      if (ownership.groundFinishV348 && !minecraft && !apertures) {
        const ground = yield* certifyPacketGroundFinishV348Steps(chunk,
          hasTail ? vertices.subarray(0, originalVertexWords) : vertices,
          hasTail ? indices.subarray(0, originalIndexCount) : indices, groundSpansV348);
        if (ground && markPacketGroundFinishV348(body, ground)) bindGroundFinishV348(body);
      }
      if (ownership.riverFinishV348 && !minecraft) {
        const river = yield* certifyPackedRiverWaterV348(chunk.origin[1], chunk.nav,
          hasTail ? vertices.subarray(0, originalVertexWords) : vertices,
          hasTail ? indices.subarray(0, originalIndexCount) : indices);
        if (river) ownership.riverFinishV348(body, river);
      }
      const finishBytes = surfaceFinish?.attach(body) ?? 0;
      geometryBytes += finishBytes;
      if (finishBytes) bufferCount++;
      body.userData.surroundingCity = true;
      root.add(body);
      yield* geometryBounds(geometry, vertices, 6);
      if (ownership.cullPackedSurroundingDraws) geometryBytes += yield* registerPackedSurroundingDraws(geometry, 3);
      bufferCount += 2;
    }
    if (lines && lineCount) {
      const geometry = new BufferGeometry();
      const values = new Uint16Array(lineCount * (hasLineColors ? 6 : 3));
      // Attach ownership before the first decode checkpoint so cancellation
      // disposes this unpublished geometry/material as well as the mesh.
      if (hasLineColors) {
        const data = new InterleavedBuffer(values, 6);
        geometry.setAttribute("position", new InterleavedBufferAttribute(data, 3, 0));
        geometry.setAttribute("color", new InterleavedBufferAttribute(data, 3, 3, true));
      } else geometry.setAttribute("position", new BufferAttribute(values, 3));
      const material = hasLineColors
        ? markArchitecturalAccentInk(new LineBasicMaterial({ vertexColors: true }), 0xffffff, "silhouette")
        : markArchitecturalInk(new LineBasicMaterial(), "silhouette");
      const ink = new LineSegments(geometry, material);
      ink.name = `${root.name} ink lines`;
      ink.scale.setScalar(0.01);
      ink.renderOrder = 2;
      root.add(ink);
      yield* interleavedPositions(lines.positions, values, 0, hasLineColors ? 6 : 3);
      if (hasLineColors) yield* interleavedColors(lines.colors!, values, 0);
      root.userData.golgathaTransferredLineSegmentsV270 = yield* transferGolgathaLinesV270(ownership.golgathaV270 === true, id, lines, values, hasLineColors ? 6 : 3);
      root.userData.operaTheatreLinesV274 = yield* transferOperaTheatreLinesV274(ownership.operaTheatresV274 === true, id, lines, values, hasLineColors ? 6 : 3);
      root.userData.siteTransferredLineSegmentsV209 = yield* transferSiteLinesV209(id, lines, values, hasLineColors ? 6 : 3, ownership.schlossplatzV239 === true, ownership.architectureV241 === true, ownership.prenzlbergV264 === true, ownership.chariteBridgesV265 === true, ownership.northernSitesV266 === true);
      if (surveyedShellsV377) retireSurveyedShellInkV377(surveyedShellsV377, values, hasLineColors ? 6 : 3);
      root.userData.roofHouseLineSegmentsV233 = yield* applyRoofHouseV233Lines(chunk, values, hasLineColors ? 6 : 3);
      root.userData.outerRoofLineSegmentsV262 = yield* applyOuterRoofsV262Lines(chunk, values, hasLineColors ? 6 : 3);
      root.userData.namedSiteLineSegmentsV238 = yield* applyNamedSiteLinesV238(chunk, values, hasLineColors ? 6 : 3);
      root.userData.southFidelityLineSegmentsV294 = yield* applySouthFidelityLinesV294(chunk, values, hasLineColors ? 6 : 3);
      root.userData.eurefTransferredLineSegmentsV262 = yield* applyEurefTransfersV262Lines(chunk, values, hasLineColors ? 6 : 3);
      root.userData.feuerwacheTransferredLineSegmentsV267 = yield* applyFeuerwacheKreuzbergV267Lines(chunk, values, hasLineColors ? 6 : 3);
      root.userData.cityWestTransferredLineSegmentsV281 = yield* applyCityWestTransportV281Lines(chunk, values, hasLineColors ? 6 : 3);
      root.userData.koepenickerLandmarksTransferredLineSegmentsV268 = yield* applyKoepenickerLandmarksV268Lines(chunk, values, hasLineColors ? 6 : 3);
      root.userData.streetCurveSegmentsV276 = yield* applyStreetCurveLinesV276(chunk, values.subarray(0,hillLineStartV298*(hasLineColors?6:3)), hasLineColors ? 6 : 3, sourceLineCount);
      root.userData.mauerparkTerrainLineSegmentsV298=yield* applyMauerparkTerrainLinesV298(chunk,values.subarray(0,quarterLineStartV303*(hasLineColors?6:3)),hasLineColors?6:3,hillLineStartV298);
      root.userData.sourceQuarterLineSegmentsV303=yield*applySourceQuarterLinesV303(chunk,values,hasLineColors?6:3,quarterLineStartV303);
      geometryBytes += values.byteLength;
      yield* geometryBounds(geometry, values, hasLineColors ? 6 : 3);
      if (ownership.cullPackedSurroundingDraws) geometryBytes += yield* registerPackedSurroundingDraws(geometry, 2);
      bufferCount++;
    }
    // These fresh per-tile arrays are owned only by this unpublished root.
    if (separatePath && sourceParts.length < 16 &&
        vertexCount + encodedBytes(separatePath.positions, 6) / 6 <= MAX_VERTEX_COUNT &&
        indexCount + encodedBytes(separatePath.indices, 12) / 4 <= MAX_INDEX_COUNT) {
      const path = createParkPathAccessMeshV373(separatePath, minecraft);
      // Only the original direct terrain carriers own the station openings.
      // This separately surveyed surface is disjoint from all of their mouths.
      const paths = new Group();
      paths.add(path.mesh);
      root.add(paths);
      root.userData.sourceKinds.push(separatePath.kind);
      geometryBytes += path.bytes;
      bufferCount += 3;
    }
    if (parkBacking) yield* parkStaticGeometrySteps(root, true);
    root.userData.sourceQuarterOwnersV303=sourceQuarterOwnersV303(chunk);
    root.userData.sourceQuarterNativeV303=minecraft;
    const result = { root: freezeStaticSceneTransforms(root), geometryBytes: geometryBytes + (gardenTerrainV330?.byteLength ?? 0), bufferCount,
      ...(gardenTerrainV330 ? { gardenTerrainV330 } : {}),
      nav: sourceQuarterNavigationV303(chunk,southFidelityNavigationV294(chunk, cityWestTransportNavigationV281(chunk, mierendorffNavigationV269(chunk, kraftwerkBerlinNavigationV268(chunk, koepenickerLandmarksNavigationV268(chunk, feuerwacheKreuzbergNavigationV267(chunk, eurefNavigationV262(chunk, namedSiteNavigationV238(chunk, siteNavigationV209(id, operaTheatreNavigationV274(ownership.operaTheatresV274 === true, id, minecraft, chunk.nav, root.userData.operaTheatreTrianglesV274 ?? 0), ownership.prenzlbergV264 === true)))))))))), origin: chunk.origin };
    if (surveyedShellsV377) {
      result.nav = surveyedShellNavigationV377(result.nav, surveyedShellsV377);
      root.userData.surveyedShellOwnersV377 = [...surveyedShellsV377.roofs.keys()];
      root.userData.surveyedShellIndexRangesV377 = surveyedShellsV377.figures;
    }
    completed = true;
    return result;
  } finally {
    // A cancelled camera load or an invalid later stream must not retain an
    // unfinished mesh/material family. Nothing is added to the scene until done.
    if (!completed) disposeUnpublishedChunk(root);
  }
}

// The standalone synchronous API has access to every colour bank. Authored
// centre models and the streamed viewer use the bounded decoder above.
export { buildCityChunkWithPaletteV362 as buildAuthoredCityChunk, prepareSurroundingQuarterFromSourcesV362 as prepareQuarterWithDistrictRecipes };
export { prepareSurroundingQuarterFromSourcesV362, buildCityChunkWithPaletteV362, prepareSurroundingQuarterPredecessorV303, buildSurroundingCityChunk, createSurroundingCityChunk } from "./surroundingCityStandaloneV362";

export type SurroundingChunkSchedule = {
  signal?: AbortSignal;
  budgetMs?: number;
  now?: () => number;
  yield?: () => Promise<void>;
};

export { yieldSurroundingTask } from "./surroundingTaskYield";

/** Cooperative loading retains the complete synchronous geometry contract. */
export async function createSurroundingCityChunkCooperatively(
  chunk: SurroundingCityChunk, id: string, minecraft = false,
  schedule: SurroundingChunkSchedule = {},
  ownership: SurroundingOwnershipOptions = {},
  preloadedSources?: SurroundingDetailSourcesV362,
): Promise<SurroundingChunkGeometry> {
  const now = schedule.now ?? (() => performance.now());
  const yieldTask = schedule.yield ?? yieldSurroundingTask;
  const budget = Math.max(0, schedule.budgetMs ?? 3);
  if (schedule.signal?.aborted) throw new DOMException("Aborted", "AbortError");
  const sources = preloadedSources ?? await loadSurroundingDetailSourcesV362(id, minecraft, ownership, schedule.signal);
  const iterator = buildCityChunkWithPaletteV362(chunk, id, minecraft, true, ownership, sources);
  let started = now();
  try {
    while (true) {
      if (schedule.signal?.aborted) throw new DOMException("Aborted", "AbortError");
      const next = iterator.next();
      if (next.done) return next.value;
      if (now() - started >= budget) {
        await yieldTask();
        started = now();
      }
    }
  } finally {
    iterator.return(undefined as never);
  }
}

export function surroundingRingContains(ring: readonly number[][], x: number, z: number): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}

// Weak ownership is important: source rings disappear with an evicted tile.
const polygonBounds = new WeakMap<SurroundingPolygon, readonly [number, number, number, number]>();
export function surroundingPolygonBounds(polygon: SurroundingPolygon): readonly [number, number, number, number] {
  let bounds = polygonBounds.get(polygon);
  if (!bounds) {
    let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
    for (const point of polygon.ring) {
      minX = Math.min(minX, point[0]); minZ = Math.min(minZ, point[1]);
      maxX = Math.max(maxX, point[0]); maxZ = Math.max(maxZ, point[1]);
    }
    bounds = [minX, minZ, maxX, maxZ]; polygonBounds.set(polygon, bounds);
  }
  return bounds;
}

export function surroundingPolygonContains(polygon: SurroundingPolygon, x: number, z: number): boolean {
  const [west, north, east, south] = surroundingPolygonBounds(polygon);
  return x >= west && x <= east && z >= north && z <= south && surroundingRingContains(polygon.ring, x, z) &&
    !polygon.holes.some(hole => surroundingRingContains(hole, x, z));
}

function ringDistanceSquared(ring: number[][], x: number, z: number): number {
  let nearest = Infinity;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[j], b = ring[i], dx = b[0] - a[0], dz = b[1] - a[1];
    const length = dx * dx + dz * dz;
    const t = length > 0 ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / length)) : 0;
    nearest = Math.min(nearest, (x - a[0] - t * dx) ** 2 + (z - a[1] - t * dz) ** 2);
  }
  return nearest;
}

/** Expand represented walls only; an open courtyard remains an open courtyard. */
export function surroundingBuildingSolidAt(
  nav: SurroundingNavigation, x: number, y: number, z: number, radius = 0,
): boolean {
  return nav.buildings.some(building => {
    const ground = nav.groundY + (building.groundOffset ?? 0);
    if (y < ground + building.minHeight || y > ground + building.height) return false;
    if(building.bottomRoofTriangles!==undefined){
      if(!Number.isFinite(y)||!validRoofUndersideV345(building))return false;
      const bottom=roofUndersideAtV345(building.bottomRoofTriangles,x,z,radius);
      if(bottom===null||y<ground+bottom-radius)return false;
    }
    if (building.nativeRoofCaps && !building.nativeRoofCaps.some(c => x >= c[0]-radius && x <= c[2]+radius && z >= c[1]-radius && z <= c[3]+radius && y <= ground+c[4])) return false;
    if (building.roofTriangles) {
      const [west,north,east,south]=surroundingPolygonBounds(building);
      if(x+radius<west||x-radius>east||z+radius<north||z-radius>south)return false;
      let top = -Infinity, edgeTop = -Infinity, nearestEdge = Infinity;
      for (const [a,b,c] of building.roofTriangles) {
        const det=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);
        if (Math.abs(det)<1e-9) continue;
        const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/det;
        const v=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/det;
        if(u>=-1e-7&&v>=-1e-7&&u+v<=1+1e-7)top=Math.max(top,u*a[1]+v*b[1]+(1-u-v)*c[1]);
        else if(radius>0)for(const [p,q] of [[a,b],[b,c],[c,a]]){
          const dx=q[0]-p[0],dz=q[2]-p[2],length=dx*dx+dz*dz;
          const t=length>0?Math.max(0,Math.min(1,((x-p[0])*dx+(z-p[2])*dz)/length)):0;
          const distance=(x-p[0]-t*dx)**2+(z-p[2]-t*dz)**2;
          if(distance>=radius*radius)continue;
          const height=p[1]+t*(q[1]-p[1]);
          if(distance<nearestEdge-1e-10){nearestEdge=distance;edgeTop=height;}
          else if(Math.abs(distance-nearestEdge)<1e-10)edgeTop=Math.max(edgeTop,height);
        }
      }
      // Outside the roof projection, retain the original wall-clearance radius
      // using the nearest actual roof edge and its interpolated source height.
      // The footprint/hole distance checks below still decide wall proximity.
      if(top===-Infinity)top=edgeTop;
      if (top===-Infinity || y>ground+top+radius) return false;
    }
    const [west, north, east, south] = surroundingPolygonBounds(building);
    if (x + radius < west || x - radius > east || z + radius < north || z - radius > south) return false;
    if (surroundingPolygonContains(building, x, z)) return true;
    return radius > 0 && (ringDistanceSquared(building.ring, x, z) < radius * radius ||
      building.holes.some(ring => ringDistanceSquared(ring, x, z) < radius * radius));
  });
}
