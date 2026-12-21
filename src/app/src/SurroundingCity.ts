import type { HeritageBaseV411 } from "./heritageArrivalV411";
import { prepareSacrowTransferV409 } from "./palacesIndexV409";
import { loadSurroundingDetailSourcesV362, type SurroundingDetailSourcesV362 } from "./primaryColourBankV362";
import { createSurroundingViewPlanV379 } from "./surroundingViewPlanV379";
import { createDistrictFrameV410 } from "./districtFrameV410";
import { regionalPrefetchV409 } from "./regionalPrefetchV409";
import { createUpperMarginV410 } from "./upperMarginV410";
import { indexSurroundingFootprintV379 } from "./surroundingFootprintV379";
import { landwehrDeckFloorV378 } from "./waterwayFloorsV378";
import { attachBerlinDetailsV378, exteriorSitesV378 } from "./berlinDetailSitesV378";
import { hasDistrictFrontsV379 } from "./districtFrontsIndexV379";
import { loadTierparkEastShellsV379, tierparkEastIdsV379, streamedTierparkTiles } from "./tierparkEastIndexV379";
import { loadHistoricArchitectureV378 } from "./historicArchitectureV378";
import { completeCooperatively } from "./cooperativeWork";
import mitteWallTilesV412 from "./data/mitteWallsIndexV412.json";
import surveyedFacadeTilesV377 from "./data/surveyedFacadeTilesV377.json";
import bankIndexV370 from "./data/waterwayBankHostsV370.json";
import steelRailHostIdsV369 from "./data/steelRailHostIdsV369.json";
import steelRailExteriorV369 from "./data/steelRailExteriorV369.json";
import { tempelhoferFieldGroundAtV345 } from "./TempelhoferFieldV345";
import { gardenTerrainGroundAtV330 } from "./GardenTerrainV330";
import {hasUbahnGroundApproachSourceV326,ubahnGroundApproachAtV326} from "./UbahnGroundApproachesV326";
import {attachPacketUbahnAccessV326Steps,ubahnCandidatesV326,ubahnGroundMaskBytesV326,type UbahnGroundRuntimeV326} from "./UbahnGroundRuntimeV326";
import {createPublicMonumentsPacketV326Steps,type PublicMonumentsPacketV326} from "./PublicMonumentsPacketV326";
import {northEastPublicSiteGroundAtV326,northEastPublicSiteWaterAtV326,northEastPublicSiteSolidAtV326} from "./NorthEastPublicSitesV326";
import { disposeSurroundingCityRoot } from "./disposeSurroundingCityRootV323";
import { westKiezPacketCandidateV302 } from "./districtRecipeSource";
import { fetchSurroundingTransport, readSurroundingJson, SURROUNDING_TRANSPORT_IDLE_MS } from "./surroundingTransport";
import { fetchSurroundingManifest, type SurroundingManifestPreload } from "./surroundingManifestTransport";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import {
  allotmentExteriorTilesV360, createAllotmentExteriorChunkV360, hasAllotmentDetailPlanV360, loadAllotmentDetailPlanV360,
} from "./AllotmentDetailsV360";
import { restoreSurroundingPacketDelta } from "./SurroundingPacketDelta";
import { mierendorffFloorAtV269 } from "./MierendorffV269";
import { namedElevatedFloorAtV334 } from "./namedSiteReplacementsV238";
import { Frustum, Group, Matrix4, Vector3, type Camera, Mesh } from "three";
import {
  createSurroundingCityChunkCooperatively, groundOverlayKindsV329, surroundingBuildingSolidAt, surroundingPolygonContains, validSurroundingPolygon,
  type SurroundingCityChunk, type SurroundingChunkGeometry, type SurroundingNavigation, type SurroundingPolygon,
  type SurroundingChunkSchedule, type SurroundingOwnershipOptions,
} from "./SurroundingCityGeometry";
import type { VisualMode } from "./visualMode";
import { freezeStaticSceneTransform } from "./staticSceneTransforms";
import { terrainGroundAt } from "./weinbergTerrainV176";
import { dueppelVillageFloorV354 } from "./MuseumsSouthwestV354";
import { spreeBridgeFloorAtV242, spreeBridgeSolidAtV242 } from "./SpreeBridgesV242";
import { annotatePlaygroundPacketV255 } from "./playgroundsV255";
import { littenStadthausPacketCandidateV297 } from "./LittenStadthausV297Packets";
import { wallGalleryHillContainsV298 } from "./wallGalleryV298Profile";
import southFidelityReceiptsV294 from "./data/southFidelityV294Packets.json";
import surveyedIslandOwners from "./data/surveyedIslandOwnersV368.json";
const surveyedIslandTilesV368: ReadonlySet<string> = new Set(surveyedIslandOwners);
const SOUTH_RECEIPT_TILES_V294:ReadonlySet<string> = new Set(southFidelityReceiptsV294.keys);
const MAUERPARK_TILES_V298:ReadonlySet<string>=new Set(["3_-6","3_-5","4_-6","4_-5"]);
const mauerparkTileV298=(id:string)=>MAUERPARK_TILES_V298.has(id);
const ELEVATED_TILES_V334: ReadonlySet<string> = new Set(["5_-7", "6_-7", "9_4", "-2_4"]);
const KATZENGRABEN_TILES_V334: ReadonlySet<string> = new Set(["outer187-27_15", "outer187-27_16"]);

export const SURROUNDING_CITY_SCAN_MS = 180;
export const SURROUNDING_CITY_RETIRE_MS = 1_800;
export const SURROUNDING_CITY_RESIDENT_BUDGET_BYTES = 24 * 1024 * 1024;
export const SURROUNDING_CITY_MAX_CHUNK_BYTES = 12 * 1024 * 1024;
// V352 adds two surveyed industrial hosts and five mapped restaurant hosts.
// The finite descriptor allowance extends static metadata only.
// The resident geometry, transfer, decode and prefetch limits remain fixed.
export const SURROUNDING_CITY_MAX_DESCRIPTORS = 3_087;
export const SURROUNDING_CITY_MAX_FOOTPRINTS = 2_935;
export { SURROUNDING_CITY_MAX_MANIFEST_BYTES } from "./surroundingManifestTransport";
export const SURROUNDING_CITY_MANIFEST_RETRY_MS = [500, 1_500] as const;
// At most two upcoming packets overlap the one foreground fetch/decode. Reserve
// the decoded size too: HTTP Content-Encoding may already inflate a response.
export const SURROUNDING_CITY_PREFETCH_BYTES = 4 * 1024 * 1024;
export const SURROUNDING_CITY_PREFETCH_COUNT = 2;
// While the mobile core is still uploading, overlap only a small foreground
// view of complete source packets with it. The ordinary plan resumes afterwards.
const MOBILE_EARLY_TILES = 8;
const MOBILE_EARLY_RESIDENT_BYTES = 8 * 1024 * 1024;
const MOBILE_EARLY_PACKET_BYTES = 4 * 1024 * 1024;

type Asset = { url: string; bytes: number; encoding?: "gzip"; decodedBytes?: number; deltaDecodedBytes?: number; sha256?: string };
export type SurroundingChunkDescriptor = {
  id: string;
  /** Lossless geometry-only transfer split; navigation belongs to this primary. */
  detailCompanionOf?: string;
  bounds: [number, number, number, number];
  drawn: Asset;
  minecraft: Asset;
};
export type SurroundingCityManifest = {
  schemaVersion: 1;
  chunks: SurroundingChunkDescriptor[];
  /** World-metre source-clipped extension footprint; excludes the detailed core. */
  footprint: SurroundingPolygon[];
  groundY: number;
  gardenFootprintStartV330?: number;
};
const EXTERIOR_ALLOTMENT_ASSET: Asset = { url: "", bytes: 0 };
const allotmentExteriorDescriptorsV360: SurroundingChunkDescriptor[] = allotmentExteriorTilesV360.map(tile => ({
  ...tile, drawn: EXTERIOR_ALLOTMENT_ASSET, minecraft: EXTERIOR_ALLOTMENT_ASSET,
}));
const exteriorDescriptorsV360 = new WeakSet(allotmentExteriorDescriptorsV360);
const railHostIds = new Set(steelRailHostIdsV369 as string[]);
const skalitzerIds = new Set(["6_4", "7_4", "8_4", "9_4"]);
const steelDescriptors: SurroundingChunkDescriptor[] = steelRailExteriorV369.map(tile => ({
  id: tile.id, bounds: tile.bounds as [number, number, number, number],
  drawn: EXTERIOR_ALLOTMENT_ASSET, minecraft: EXTERIOR_ALLOTMENT_ASSET,
}));
const exteriorSteel = new Set(steelDescriptors);
const bankDescriptors: SurroundingChunkDescriptor[] = Object.entries(bankIndexV370.bounds).map(([id, bounds]) => ({
  id, bounds: bounds as [number, number, number, number], drawn: EXTERIOR_ALLOTMENT_ASSET, minecraft: EXTERIOR_ALLOTMENT_ASSET,
}));
// These detail-only packets attach to the existing core and lake shores; they own no terrain.
const bankExteriors = new Set(bankDescriptors);
const siteDescriptors = exteriorSitesV378.map((site): SurroundingChunkDescriptor => ({
  id: site.id, bounds: site.bounds, drawn: EXTERIOR_ALLOTMENT_ASSET, minecraft: EXTERIOR_ALLOTMENT_ASSET,
}));
const siteExteriors = new Set(siteDescriptors);
const detailOnlyDescriptors = new Set([...steelDescriptors, ...bankDescriptors, ...siteDescriptors]);
// Region packets use the same zero-transfer descriptors as small landmark
// refinements. Treat real terrain as ground during arrival and phone staging.
const mapSurface = (id: string) => id.startsWith("pots409-") || id.startsWith("orbit409-");
const baseViewTile = (tile: SurroundingChunkDescriptor): boolean =>
  mapSurface(tile.id) || tile.id.startsWith("horizon409-") ||
  !tile.detailCompanionOf && !detailOnlyDescriptors.has(tile) && !exteriorDescriptorsV360.has(tile);

const surveyedShellTileKeysV377 = new Set([
  "4_5", "5_5", "east200-20_13", "east200-20_14", "east200-21_13", "east200-21_14",
  "11_-2", "ring182-11_-2", "ring182-12_4", "ring182-12_5",
]);
const surveyedFacadeTileKeysV377 = new Set<string>(surveyedFacadeTilesV377);

type Resident = SurroundingChunkGeometry & { descriptor: SurroundingChunkDescriptor; lastWanted: number; southOwnersReadyV294: boolean; littenReadyV297:boolean; wallReadyV298:boolean;westReadyV302:boolean;neukoellnReadyV305:boolean;northCandidateV309:boolean;northReadyV309:boolean;treptowCandidateV317:boolean;treptowReadyV317:boolean;governmentCandidateV321:boolean;governmentReadyV321:boolean;universitiesCandidateV322:boolean;universitiesReadyV322:boolean;wilhelmCandidateV324:boolean;wilhelmReadyV324:boolean;wilhelmStreetCandidateV325:boolean;wilhelmStreetReadyV325:boolean;southwestCandidateV326:boolean;southwestReadyV326:boolean };
export type SurroundingNavigationTile = {
  origin: readonly [number, number, number];
  bounds: readonly [number, number, number, number];
  nav: SurroundingNavigation;
};
export type SurroundingCityOptions = {
  /** Optional render clock. Startup stays independent until the first city draw. */
  presentedFrame?: () => number | undefined;
  steelRailBridgesV369?: boolean;
  waterwayBanksV370?: boolean;
  allotmentDetailsV360?: boolean;
  groundFinishV348?: boolean;
  riverFinishV348?: SurroundingOwnershipOptions["riverFinishV348"];
  /** Enable only after required Schlossplatz bodies belong to the active city. */
  schlossplatzV239?: boolean;
  staatsoperV240?: boolean;
  architectureV241?: boolean;
  mitteEnsembleV281?: boolean;
  prenzlbergV264?: boolean;
  chariteBridgesV265?: boolean;
  operaTheatresV274?: boolean;
  northernSitesV266?: boolean;
  golgathaV270?: boolean;
  tachelesFrontsV270?: boolean;
  /** Defaults closed. Verify complete v294 owners of the requested family remain attached. */
  southFidelityV294?: (native: boolean) => boolean;
  littenStadthausV297?: (native:boolean)=>boolean;
  wallGalleryV298?: (native:boolean)=>boolean;
  stralauSisyphosV299?:boolean;
  neighbourhoodV300?:boolean;
  clusterFacadesV320?:SurroundingOwnershipOptions["clusterFacadesV320"];
  streamClusterFacadesV320?: boolean;
  streamBerlinSenateV321?: boolean;
  berlinSenateV321?:SurroundingOwnershipOptions["berlinSenateV321"];
  governmentOfficesV321?:(native:boolean)=>boolean;
  universitiesV322?:(native:boolean)=>boolean;
  wilhelmHousingV324?:(native:boolean)=>boolean;
  southWestSitesV326?:(native:boolean)=>boolean;
  wilhelmStreetFrontsV325?:(native:boolean)=>boolean;
  publicOfficesAdmissionV322?:(native:boolean)=>{government:boolean;universities:boolean};
  sourceQuartersV303?:boolean;
  sourceQuarterSourcesV303?:SurroundingOwnershipOptions["sourceQuarterSourcesV303"];
  /** Exact lazy recipes may load in parallel with the same tile's transport.
   * The complete result is required before geometry construction/admission. */
  loadSourceQuarterSourcesV309?:(id:string,native:boolean,signal?:AbortSignal)=>Promise<NonNullable<SurroundingOwnershipOptions["sourceQuarterSourcesV303"]>>;
  neukoellnLandmarksV305?:(native:boolean)=>boolean;
  northFidelityV309?:(native:boolean)=>boolean;
  treptowWaterfrontV317?:(native:boolean)=>boolean;
  onQuarterResidentsV303?:(keys:ReadonlySet<string>)=>void;
  westKiezV302?: (native:boolean)=>boolean;
  manifestUrl: URL;
  manifestPreload?: SurroundingManifestPreload;
  camera: Camera;
  mode?: VisualMode;
  signal?: AbortSignal;
  /** Pause requests during a renderer reset, retaining all resident packets. */
  isActive?: () => boolean;
  /** Camera-initiated mobile overlap ends when the initial core upload settles. */
  earlyMobileCamera?: () => boolean;
  /** Publish/release the exact base and its mapped overview in the same frame. */
  onSurfaceResident?: (id: string, resident: boolean) => void;
  /** Runs before first publication: register residency and apply current lighting. */
  onAttach?: (root: Group, mode: VisualMode) => void;
  /** Unregister residency and dispose geometry/materials; controller removes it first. */
  onRelease?: (root: Group) => void;
  /** Unregister attached children before their private owners detach them. */
  onBeforeRelease?:(root:Group)=>void;
  /** Optional V326 actual public-site adapters; original callers stay exact. */
  publicSitesV326?:boolean;
  transportDetailsV334?: boolean;
  berlinDetailsV378?: boolean;
  /** Reorder admitted ground packets on ascent, independently of model detail. */
  aerialCoverageV415?: boolean;
  heritageReadyV411?: (owner: HeritageBaseV411) => boolean;
  openingPlaceV378?: {
    x: number; z: number; required: readonly string[]; meshName?: string;
    /** Other districts can start as soon as the selected city view has painted. */
    beforeFirstFrame?: () => boolean;
    pending: () => boolean;
    onGeometry: (id: string) => void;
  };
  onChange?: () => void;
  onError?: (message: string) => void;
  fetch?: typeof fetch;
  now?: () => number;
  retireMs?: number;
  /** Drop departed districts on a large map jump before fetching the new view. */
  retireAfterJumpM?: number;
  /** Network inactivity only; injectable for deterministic liveness tests. */
  transportIdleMs?: number;
  residentBudgetBytes?: number;
};
export type SurroundingPlaceFocusV383 = { x: number; z: number; required: readonly string[] };
export type SurroundingCity = {
  root: Group;
  ready: Promise<void>;
  onFramePresented?: () => void;
  refresh: (now?: number, focus?: { x: number; z: number }, phase?: "idle") => void;
  setPlaceFocusV383: (place: SurroundingPlaceFocusV383) => void;
  /** Changes native/drawn family only; caller applies its normal lighting pass. */
  setMode: (mode: VisualMode) => void;
  updateAirportBeaconV378: (timestamp: number, reducedMotion: boolean) => boolean;
  siteGroundAtV378: (x: number, z: number) => number | null;
  interiorGroundAt:(x:number,z:number,currentY?:number)=>number|null;
  groundAt: (x: number, z: number) => number | null;
  hasResidentSurfaceAt: (x: number, z: number) => boolean;
  hasResidentChunk: (id: string, sha256: string) => boolean;
  gardenGroundAtV330: (x: number, z: number) => number | null;
  solidAt: (x: number, y: number, z: number, radius?: number) => boolean;
  waterAt: (x: number, z: number) => boolean;
  dispose: () => void;
  readonly residentGeometryBytes: number;
  readonly residentMaskBytesV326:number;
  readonly residentBufferCount: number;
  readonly residentChunkCount: number;
  readonly pending: boolean;
  readonly manifest: SurroundingCityManifest | null;
  /** References to existing decoded navigation only; no extra scene fetch/copy. */
  readonly navigationTiles: readonly SurroundingNavigationTile[];
};

function isRelativePacketPath(path: unknown): path is string {
  return typeof path === "string" && path.length < 256 &&
    /^[a-z0-9_.-]+(?:\/[a-z0-9_.-]+)*$/i.test(path) &&
    !path.split("/").some(part => part === "." || part === "..");
}

function assetValid(asset: Asset): boolean {
  return !!asset && isRelativePacketPath(asset.url) &&
    Number.isSafeInteger(asset.bytes) && asset.bytes > 0 && asset.bytes <= SURROUNDING_CITY_MAX_CHUNK_BYTES &&
    (asset.sha256 === undefined || /^[0-9a-f]{64}$/.test(asset.sha256)) &&
    (asset.encoding === undefined || (asset.encoding === "gzip" &&
      Number.isSafeInteger(asset.decodedBytes) && asset.decodedBytes! > 0 &&
      asset.decodedBytes! <= SURROUNDING_CITY_MAX_CHUNK_BYTES)) &&
    (asset.deltaDecodedBytes === undefined || (asset.encoding === "gzip" && !!asset.sha256 &&
      Number.isSafeInteger(asset.deltaDecodedBytes) && asset.deltaDecodedBytes > asset.decodedBytes! &&
      asset.deltaDecodedBytes <= SURROUNDING_CITY_MAX_CHUNK_BYTES));
}

export function validateSurroundingManifest(value: unknown): SurroundingCityManifest {
  const manifest = value as SurroundingCityManifest;
  if (manifest?.schemaVersion !== 1 || !Array.isArray(manifest.chunks) ||
      manifest.chunks.length > SURROUNDING_CITY_MAX_DESCRIPTORS || !Array.isArray(manifest.footprint) ||
      !Number.isFinite(manifest.groundY) || manifest.footprint.length > SURROUNDING_CITY_MAX_FOOTPRINTS ||
      Object.hasOwn(manifest, "packetMirrorCommit") ||
      (manifest.gardenFootprintStartV330 !== undefined && (
        !Number.isSafeInteger(manifest.gardenFootprintStartV330) || manifest.gardenFootprintStartV330 < 1 ||
        manifest.gardenFootprintStartV330 >= manifest.footprint.length)) ||
      !manifest.footprint.every(validSurroundingPolygon)) throw new Error("Invalid surrounding-city manifest");
  const ids = new Map<string, SurroundingChunkDescriptor>();
  for (const chunk of manifest.chunks) {
    if (!chunk || typeof chunk.id !== "string" || ids.has(chunk.id) ||
        !Array.isArray(chunk.bounds) || chunk.bounds.length !== 4 ||
        !chunk.bounds.every(Number.isFinite) || chunk.bounds[0] >= chunk.bounds[2] ||
        chunk.bounds[1] >= chunk.bounds[3] ||
        !assetValid(chunk.drawn) || !assetValid(chunk.minecraft)) {
      throw new Error("Invalid surrounding-city tile descriptor");
    }
    ids.set(chunk.id,chunk);
  }
  for (const chunk of manifest.chunks) {
    if (chunk.detailCompanionOf === undefined) continue;
    const primary = ids.get(chunk.detailCompanionOf);
    if (!primary || primary === chunk || primary.detailCompanionOf !== undefined ||
        !primary.bounds.every((value, index) => value === chunk.bounds[index])) {
      throw new Error("Invalid surrounding-city detail companion");
    }
  }
  return manifest;
}

// Only digest-addressed URLs are immutable. Revalidate the manifest and
// bypass any cached error or truncated body on the existing retry path.
function packetRequest(asset: Asset, retry: boolean): RequestInit {
  return retry ? { cache: "reload" } : asset.sha256 ? { cache: "force-cache" } : {};
}

async function fetchJsonBounded(
  fetcher: typeof fetch, url: URL, signal: AbortSignal, limit: number, asset: Asset,
  idleMs = SURROUNDING_TRANSPORT_IDLE_MS, retry = false,
): Promise<unknown> {
  const response = await fetchSurroundingTransport(fetcher, url, signal, packetRequest(asset, retry), idleMs);
  return readJsonBounded(response.body, response.headers, signal, limit, asset);
}

async function readJsonBounded(
  input: ReadableStream<Uint8Array>, headers: Headers, signal: AbortSignal, limit: number, asset?: Asset,
): Promise<unknown> {
  let source = input;
  const decodedLimit = asset?.encoding === "gzip" ? asset.decodedBytes! : limit;
  const restorePacket = (packet: unknown): unknown | Promise<unknown> => {
    return asset?.deltaDecodedBytes === undefined ? packet
      : restoreSurroundingPacketDelta(packet, asset.deltaDecodedBytes - decodedLimit, signal);
  };
  // Fetch already removes an HTTP Content-Encoding. Static hosts normally
  // serve .json.gz as an opaque file, but must not be decompressed twice.
  const transportDecoded = headers.get("content-encoding")?.toLowerCase()
    .split(",").some(value => value.trim() === "gzip");
  if (asset?.encoding === "gzip" && !transportDecoded) {
    let packedLength = 0;
    source = source.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, stream) {
        packedLength += chunk.byteLength;
        if (packedLength > asset.bytes) throw new Error("Surrounding-city compressed response exceeds its declared size");
        stream.enqueue(chunk);
      },
      flush() {
        if (packedLength !== asset.bytes) throw new Error("Surrounding-city compressed response is incomplete");
      },
    }));
    if (typeof DecompressionStream !== "undefined") {
      source = source.pipeThrough(new DecompressionStream("gzip") as ReadableWritablePair<Uint8Array, Uint8Array>);
    } else {
      // Older WebKit gets the same bytes through Three's already bundled
      // inflater. Preallocate only the validated single-tile output size.
      const packed = new Uint8Array(asset.bytes);
      const packedReader = source.getReader();
      let offset = 0;
      try {
        while (true) {
          if (signal.aborted) throw new DOMException("Aborted", "AbortError");
          const next = await packedReader.read();
          if (next.done) break;
          packed.set(next.value, offset); offset += next.value.byteLength;
        }
      } finally { await packedReader.cancel().catch(() => undefined); packedReader.releaseLock(); }
      if (packed.byteLength < 18 || new DataView(packed.buffer).getUint32(packed.byteLength - 4, true) !== decodedLimit) {
        throw new Error("Surrounding-city gzip decoded size differs from its bounded manifest");
      }
      const { gunzipSync } = await import("three/examples/jsm/libs/fflate.module.js");
      if (signal.aborted) throw new DOMException("Aborted", "AbortError");
      const decoded = gunzipSync(packed, { out: new Uint8Array(decodedLimit) });
      if (decoded.byteLength !== decodedLimit) throw new Error("Surrounding-city gzip output is incomplete");
      return restorePacket(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(decoded)));
    }
  }
  return restorePacket(await readSurroundingJson(source, signal, decodedLimit, asset?.encoding === "gzip"));
}

type BufferedPacket = { bytes: Uint8Array; headers: Headers };
type PrefetchResult = { packet: BufferedPacket; error?: never } | { packet?: never; error: unknown };
type Prefetch = { controller: AbortController; reservedBytes: number; result: Promise<PrefetchResult> | null };
/** Every packet is delivered beside the manifest, in hosted and offline builds. */
export function surroundingPacketUrl(
  descriptor: SurroundingChunkDescriptor, native: boolean, manifestUrl: URL,
): URL {
  const asset = native ? descriptor.minecraft : descriptor.drawn;
  if (!isRelativePacketPath(asset.url)) throw new Error("Invalid surrounding-city packet path");
  const url = new URL(asset.url, manifestUrl);
  if (asset.sha256) url.searchParams.set("v", asset.sha256);
  return url;
}
const prefetchReservation = (asset: Asset): number => Math.max(asset.bytes + 64,
  asset.encoding === "gzip" ? asset.deltaDecodedBytes ?? asset.decodedBytes! : 0);

/** Retain only bounded transport bytes. JSON and geometry are still decoded
 * one at a time, and no visited-city cache survives publication/eviction. */
async function bufferPacket(fetcher: typeof fetch, url: URL, signal: AbortSignal, asset: Asset,
  idleMs = SURROUNDING_TRANSPORT_IDLE_MS, retry = false): Promise<BufferedPacket> {
  const response = await fetchSurroundingTransport(fetcher, url, signal, packetRequest(asset, retry), idleMs);
  const transportDecoded = response.headers.get("content-encoding")?.toLowerCase()
    .split(",").some(value => value.trim() === "gzip");
  const limit = asset.encoding === "gzip"
    ? transportDecoded ? asset.decodedBytes! : asset.bytes : asset.bytes + 64;
  const bytes = new Uint8Array(limit);
  const reader = response.body.getReader();
  let length = 0;
  try {
    while (true) {
      if (signal.aborted) throw new DOMException("Aborted", "AbortError");
      const next = await reader.read();
      if (next.done) break;
      if (length + next.value.byteLength > limit) throw new Error("Surrounding-city response exceeds its declared bounded size");
      bytes.set(next.value, length); length += next.value.byteLength;
    }
    if (signal.aborted) throw new DOMException("Aborted", "AbortError");
    if (asset.encoding === "gzip" && length !== limit) throw new Error("Surrounding-city compressed response is incomplete");
    return { bytes: bytes.subarray(0, length), headers: response.headers };
  } finally { await reader.cancel().catch(() => undefined); reader.releaseLock(); }
}

async function consumePrefetch(job: Prefetch, signal: AbortSignal, asset: Asset): Promise<unknown> {
  const result = await job.result!;
  job.result = null;
  if (signal.aborted) throw new DOMException("Aborted", "AbortError");
  if (!result.packet) throw result.error;
  const { bytes, headers } = result.packet;
  // A stream view avoids Response(arrayBuffer)'s extra copy. The existing
  // decompression/validation path consumes these exact source bytes.
  const source = new ReadableStream<Uint8Array>({ start(stream) { stream.enqueue(bytes); stream.close(); } });
  return readJsonBounded(source, headers, signal, asset.bytes + 64, asset);
}

function awaitPacketAndRecipesV309<T>(
  loading: Promise<unknown>,
  recipes: Promise<T>,
  signal: AbortSignal,
): Promise<[unknown, T]> {
  let acceptPacket!: (value: unknown) => void;
  let acceptSources!: (value: T) => void;
  let fail!: (error: unknown) => void;
  const result = new Promise<[unknown, T]>((resolve, reject) => {
    let packet: unknown;
    let sources: T | undefined;
    let remaining = 2;
    const clear = (): void => {
      remaining = 0;
      packet = undefined;
      sources = undefined;
      signal.removeEventListener("abort", onAbort);
    };
    fail = (error: unknown): void => {
      if (!remaining) return;
      clear();
      reject(error);
    };
    const onAbort = (): void => fail(new DOMException("Aborted", "AbortError"));
    const ready = (): void => {
      if (--remaining) return;
      const result: [unknown, T] = [packet, sources!];
      clear();
      resolve(result);
    };
    // A canceled view releases its parsed tile immediately, even while the
    // module import continues. Both inputs still observe late rejections.
    if (signal.aborted) onAbort();
    else signal.addEventListener("abort", onAbort, { once: true });
    acceptPacket = value => {
      if (!remaining) return;
      packet = value;
      ready();
    };
    acceptSources = value => {
      if (!remaining) return;
      sources = value;
      ready();
    };
  });
  // Keep input promises outside the completion closures. A fulfilled promise
  // can itself own the parsed value after the explicit packet slot is cleared.
  void loading.then(acceptPacket, fail);
  void recipes.then(acceptSources, fail);
  return result;
}

/** Default for unit/standalone use; the viewer supplies its residency-aware disposer. */
export { disposeSurroundingCityRoot };

function distanceSquared(bounds: readonly number[], x: number, z: number): number {
  const dx = Math.max(bounds[0] - x, 0, x - bounds[2]);
  const dz = Math.max(bounds[1] - z, 0, z - bounds[3]);
  return dx * dx + dz * dz;
}

function retryDelay(milliseconds: number, signal: AbortSignal): Promise<boolean> {
  return new Promise(resolve => {
    if (signal.aborted) { resolve(false); return; }
    const aborted = (): void => { clearTimeout(timer); resolve(false); };
    const timer = setTimeout(() => { signal.removeEventListener("abort", aborted); resolve(true); }, milliseconds);
    signal.addEventListener("abort", aborted, { once: true });
  });
}

/**
 * One compact outline family, one decode with bounded transport prefetch, no visited-city
 * JSON cache. Visible tiles are never dropped to meet a quota: only offscreen
 * tiles expire, with an expanded frustum and short reversal grace. The small
 * coarse source has no fine LoD work and remains eligible at any zoom distance.
 */
/** Stream-only additions keep the shared resident-core decoder unchanged.
 * Preparation allocates no render objects; normal cooperative decoding owns
 * cancellation/disposal, and metadata is applied before publication. */
export async function createStreamedSurroundingCityChunkV255(
  chunk: SurroundingCityChunk, id: string, minecraft = false,
  schedule: SurroundingChunkSchedule = {},
  ownership: SurroundingOwnershipOptions = {},
  sources?: { tierpark?: typeof import("./streamedTierpark"); geometry?: SurroundingDetailSourcesV362 },
): Promise<SurroundingChunkGeometry> {
  const checkAbort = (): void => {
    if (schedule.signal?.aborted) throw new DOMException("Aborted", "AbortError");
  };
  checkAbort();
  // Overlap this local recipe with the host's normal admission. No catalogue
  // or facade module is requested for unrelated packets or the initial scene.
  const mitteWalls = mitteWallTilesV412.includes(id) ? import("./mitteWallsV412").catch(() => undefined) : undefined;
  const tierpark = streamedTierparkTiles.has(id) ? sources?.tierpark ?? await import("./streamedTierpark") : undefined;
  checkAbort();
  const animals = tierpark && await tierpark.prepareTierparkPacket(chunk, id, minecraft, schedule);
  if (animals) chunk = animals.chunk;
  if (ownership.transportDetailsV334) {
    const load = ELEVATED_TILES_V334.has(id) ? import("./data/namedElevatedStationsV334.json")
      : KATZENGRABEN_TILES_V334.has(id) ? import("./data/katzengrabenV334.json") : null;
    if (load) {
      const data = await load.catch(() => null);
      checkAbort();
      if (data) ownership = { ...ownership, namedTransportSourceV334: data.default as NonNullable<SurroundingOwnershipOptions["namedTransportSourceV334"]> };
    }
  }
  if (ownership.sourceQuartersV303 === true && ["ring182-8_8", "ring182-8_10", "ring182-9_8"].includes(id)) {
    const data = await import("./data/neukoellnBuildingsV342Packets.json").catch(() => null);
    checkAbort();
    if (data) ownership = { ...ownership, neukoellnBuildingsV342: data.default as NonNullable<SurroundingOwnershipOptions["neukoellnBuildingsV342"]> };
  }
  if (!minecraft && surveyedShellTileKeysV377.has(id)) {
    const pair = await Promise.all([import("./data/surveyedBuildingShellsV377.json"),
      import("./data/surveyedShellRetirementsV377.json")]).catch(() => undefined);
    checkAbort();
    if (pair) ownership = { ...ownership, surveyedShellsV377: { shells: pair[0].default,
      retirements: pair[1].default } as NonNullable<SurroundingOwnershipOptions["surveyedShellsV377"]> };
  }
  const historic = await loadHistoricArchitectureV378(id, minecraft);
  checkAbort();
  if (historic?.shells && historic.retirements) {
    ownership = { ...ownership, surveyedNativeShellsV378: minecraft, surveyedShellsV377: { shells: historic.shells, retirements: historic.retirements } };
  }
  if (id === "-3_4" || id === "-3_5") {
    const { loadMatthiaskircheV383 } = await import("./matthiaskircheV383");
    checkAbort();
    const church = await loadMatthiaskircheV383(id, minecraft, ownership.surveyedShellsV377);
    checkAbort();
    ownership = { ...ownership, surveyedNativeShellsV378: minecraft, surveyedShellsV377: church };
  }
  if (tierparkEastIdsV379.has(id)) {
    const zoo = await loadTierparkEastShellsV379(id, minecraft);
    checkAbort();
    if (zoo) ownership = { ...ownership, surveyedNativeShellsV378: minecraft, surveyedShellsV377: zoo };
  }
  const sacrow = id === "outer187--37_19" || id === "outer187--38_19"
    ? await prepareSacrowTransferV409(chunk,id,minecraft,schedule.signal) : undefined;
  checkAbort();
  const entry = await createSurroundingCityChunkCooperatively(sacrow?.chunk ?? chunk, id, minecraft, schedule, ownership, sources?.geometry);
  try {
    checkAbort();
    const attachFacade = (facade: Mesh) => {
      entry.root.add(facade);
      for (const attr of Object.values(facade.geometry.attributes)) {
        entry.geometryBytes += attr.array.byteLength;
        entry.bufferCount++;
      }
      if (facade.geometry.index) {
        entry.geometryBytes += facade.geometry.index.array.byteLength;
        entry.bufferCount++;
      }
    };
    if (mitteWalls) {
      const walls = await mitteWalls;
      checkAbort();
      if (walls) {
        const mesh = await completeCooperatively(walls.mitteWallsV412(id, minecraft, chunk, entry.nav), {
          yieldTask: schedule.yield ?? yieldSurroundingTask,
          isCancelled: () => schedule.signal?.aborted === true,
        });
        if (mesh) attachFacade(mesh);
        checkAbort();
      }
    }
    if (hasDistrictFrontsV379(id)) {
      const { loadDistrictFrontsV379 } = await import("./districtFrontsV379");
      checkAbort();
      const front = await loadDistrictFrontsV379(id, minecraft, entry);
      if (front) attachFacade(front);
      checkAbort();
    }
    const facadeKey = (minecraft ? "minecraft:" : "drawn:") + id;
    if (surveyedFacadeTileKeysV377.has(facadeKey) || historic) {
      const facades = await import("./surveyedBuildingFacadesV377").catch(() => undefined);
      checkAbort();
      const owners = new Set(entry.nav.buildings.map(building => building.sourceId));
      for (const id of entry.root.userData.surveyedShellOwnersV377 ?? []) owners.add("surveyed-shell:" + id);
      // Old and new owners may share a district; retain each catalogue's own proof.
      const catalogues = [];
      if (surveyedFacadeTileKeysV377.has(facadeKey)) catalogues.push(undefined);
      if (historic) catalogues.push(historic.facades);
      for (const catalogue of catalogues) {
        const physicalSource = facades && await completeCooperatively(facades.verifiedSplitFacadePacketV377(facadeKey, chunk, catalogue), {
          yieldTask: schedule.yield ?? (() => new Promise<void>(resolve => setTimeout(resolve, 0))),
          isCancelled: () => schedule.signal?.aborted === true,
        });
        checkAbort();
        const facade = facades?.createSurveyedBuildingFacadesV377(id, minecraft, entry.origin, owners, catalogue, physicalSource);
        if (facade) attachFacade(facade);
      }
    }
    if (tierpark && animals) tierpark.attachTierparkFiguresAndHouse(entry, chunk, id, minecraft, animals.animals);
    checkAbort();
    sacrow?.attach(entry);
    annotatePlaygroundPacketV255(entry.root, id);
    return entry;
  } catch (error) {
    disposeSurroundingCityRoot(entry.root);
    throw error;
  }
}

export function createSurroundingCity(options: SurroundingCityOptions): SurroundingCity {
  const root = new Group();
  root.name = "Mapped surrounding Berlin outline districts";
  root.userData.surroundingCity = true;
  // This container never moves. Re-composing its identity each render would
  // force matrixWorld multiplication across every frozen resident district.
  freezeStaticSceneTransform(root);
  const fetcher = options.fetch ?? fetch;
  const now = options.now ?? (() => performance.now());
  const retireMs = options.retireMs ?? SURROUNDING_CITY_RETIRE_MS;
  const jumpDistanceSquared = (options.retireAfterJumpM ?? Infinity) ** 2;
  const transportIdleMs = options.transportIdleMs ?? SURROUNDING_TRANSPORT_IDLE_MS;
  const budget = options.residentBudgetBytes ?? SURROUNDING_CITY_RESIDENT_BUDGET_BYTES;
  const earlyBudget = Math.min(budget, MOBILE_EARLY_RESIDENT_BYTES);
  let earlyCamera = options.earlyMobileCamera?.() === true;
  const deferredBytes = new Map<string, number>();
  const publicAccessV326=new WeakMap<Group,UbahnGroundRuntimeV326>(),monumentsV326=new WeakMap<Group,PublicMonumentsPacketV326>();
  const baseRelease=options.onRelease??disposeSurroundingCityRoot;
  const release=(group:Group)=>{options.onBeforeRelease?.(group);baseRelease(group);publicAccessV326.get(group)?.dispose();publicAccessV326.delete(group);monumentsV326.get(group)?.dispose();monumentsV326.delete(group);};
  async function finishV326<T>(steps: Generator<void,T>, signal: AbortSignal): Promise<T> {
    // Many public-access and monument generators immediately return null.
    // Only relinquish the main thread after accumulating real construction.
    let started = performance.now();
    try {
      for (;;) {
        signal.throwIfAborted();
        const next = steps.next();
        if (next.done) return next.value;
        if (performance.now() - started >= 3) {
          await yieldSurroundingTask();
          started = performance.now();
        }
      }
    } finally { steps.return(undefined as never); }
  }
  const controller = new AbortController();
  const residents = new Map<string, Resident>();
  // Only these finite families can lose admission after publication.
  const gatedResidents = new Map<string, Resident>();
  const residentAccess = new Map<string, UbahnGroundRuntimeV326>();
  const quarterKeys = new Map<string,string>();
  let quartersAnnounced = false;
  let airportBeacon: Group | undefined;
  const landscapeFloors = new Map<string, Resident>();
  const landscapeFloorAt = (x: number, z: number): number | null => {
    const deck = landwehrDeckFloorV378(x,z,mode === "minecraft");
    if (deck !== null) return deck;
    for (const floor of landscapeFloors.values()) {
      const [x0,z0,x1,z1] = floor.descriptor.bounds;
      if (x<x0 || x>x1 || z<z0 || z>z1) continue;
      const y = floor.root.userData.tegelLandscapeFloorV378?.(x,z) ?? floor.root.userData.zooWestFloorV379?.(x,z) ?? floor.root.userData.kreuzbergPlaetzeFloorV380?.(x,z)
        ?? floor.root.userData.wasserturmParkFloorV381?.(x,z) ?? floor.root.userData.kollwitzplatzFloorV381?.(x,z)
        ?? floor.root.userData.schoolFloorV411?.(x,z);
      if (y != null) return y;
      if (floor.nav.ground.some(poly => surroundingPolygonContains(poly,x-floor.origin[0],z-floor.origin[2]))) return floor.nav.groundY;
    }
    return null;
  };
  const failedAt = new Map<string, number>();
  // Only a camera scan can make a resident unwanted. New packets must pass
  // the desired check before admission. Keep the retiring IDs in Map order.
  const retiring = new Set<string>();
  let desired = new Set<string>();
  let previousDesired: Set<string> | null = null;
  let confirmedView = false;
  let interrupted = false;
  let hasScanned = false;
  let selectedPlace: SurroundingPlaceFocusV383 | undefined = options.openingPlaceV378;
  let tilesById: Map<string, SurroundingChunkDescriptor> | undefined;
  const missingOwners = new Set<string>();
  const prefetches = new Map<string, Prefetch>();
  let prefetchedBytes = 0;
  let resumePrefetchAt = -Infinity;
  const projection = new Matrix4(), matrix = new Matrix4(), frustum = new Frustum();
  const cameraPosition = new Vector3();
  const settledProjection = new Matrix4(), settledView = new Matrix4();
  const upperMargin = createUpperMarginV410();
  const frameBudget = options.presentedFrame && createDistrictFrameV410(options.presentedFrame);
  let selectView: ReturnType<typeof createSurroundingViewPlanV379> | undefined;
  let footprintAt: ReturnType<typeof indexSurroundingFootprintV379> | undefined;
  let manifest: SurroundingCityManifest | null = null;
  let mode: VisualMode = options.mode ?? "day";
  let southAdmissionV294 = options.southFidelityV294?.(mode === "minecraft") === true;
  let littenAdmissionV297=options.littenStadthausV297?.(mode==="minecraft")===true;
  let wallAdmissionV298=options.wallGalleryV298?.(mode==="minecraft")===true;
  let westAdmissionV302=options.westKiezV302?.(mode==="minecraft")===true;
  let disposed = false, processing = false, revision = 0;
  let active: { id: string; controller: AbortController } | null = null;
  // Publication and speculation share the same cursor. Never shift every
  // remaining descriptor to the left when one foreground packet is claimed.
  let queue: SurroundingChunkDescriptor[] = [], head = 0;
  let ownerEnd = 0;
  let geometryBytes = 0, bufferCount = 0, lastScan = -Infinity;
  let openingParcelOnly = false;
  let focus: { x: number; z: number } | undefined;
  let lastFocusX = NaN, lastFocusZ = NaN;
  let navigationTiles: SurroundingNavigationTile[] | undefined;
  let manifestAttempt: AbortController | null = null;
  let pageHidden = false;
  const activityWaiters = new Set<() => void>();
  const activeView = (): boolean => !pageHidden && root.visible && options.isActive?.() !== false &&
    (typeof document === "undefined" || document.visibilityState !== "hidden");
  const notifyActivity = (): void => {
    for (const notify of activityWaiters) notify();
    activityWaiters.clear();
  };
  const awaitActiveView = async (): Promise<boolean> => {
    while (!disposed && !activeView()) await new Promise<void>(resolve => activityWaiters.add(resolve));
    return !disposed;
  };
  const updateNavigation = (id: string): void => {
    navigationTiles = undefined;
    if (!options.onQuarterResidentsV303) return;
    // Opening and release hooks may synchronously evict a just-published
    // packet. Derive the new key from the current active map.
    const root = residents.get(id)?.root;
    const key = root?.userData.sourceQuarterOwnersV303?.length
      ? (root.userData.sourceQuarterNativeV303 ? "minecraft:" : "drawn:") + id : undefined;
    const changed = key !== quarterKeys.get(id);
    if (key) quarterKeys.set(id, key);
    else quarterKeys.delete(id);
    if (!quartersAnnounced || changed) {
      quartersAnnounced = true;
      options.onQuarterResidentsV303(new Set(quarterKeys.values()));
    }
  };

  const evict = (id: string): void => {
    const entry = residents.get(id);
    if (!entry) return;
    residents.delete(id);
    retiring.delete(id);
    gatedResidents.delete(id);
    residentAccess.delete(id);
    landscapeFloors.delete(id);
    if (airportBeacon === entry.root) airportBeacon = undefined;
    root.remove(entry.root);
    options.onSurfaceResident?.(id, false);
    geometryBytes -= entry.geometryBytes;
    bufferCount -= entry.bufferCount;
    release(entry.root);
    updateNavigation(id);
  };
  const report = (error: unknown): void => {
    options.onError?.(error instanceof Error ? error.message : String(error));
  };
  const takePrefetch = (id: string): Prefetch | undefined => {
    const job = prefetches.get(id);
    if (job) { prefetches.delete(id); prefetchedBytes -= job.reservedBytes; }
    return job;
  };
  const cancelPrefetches = (all = false): void => {
    for (const [id, job] of prefetches) if (all || !desired.has(id) || (missingOwners.size > 0 && !missingOwners.has(id))) {
      job.controller.abort(); takePrefetch(id); job.result = null;
    }
  };
  const confirmed = (id: string) => !previousDesired || confirmedView ||
    previousDesired.has(id) || missingOwners.has(id);
  const fillPrefetches = (): void => {
    if (disposed || earlyCamera || !activeView()) return;
    if (resumePrefetchAt !== -Infinity) {
      if (now() < resumePrefetchAt) return;
      resumePrefetchAt = -Infinity;
    }
    const minecraft = mode === "minecraft";
    // Explicit owners form a prefix. A blocked owner must not cause a
    // speculative scan of hundreds of ineligible distant districts.
    const end = missingOwners.size ? ownerEnd : queue.length;
    for (let i = head; i < end; i++) {
      const descriptor = queue[i];
      if (prefetches.size >= SURROUNDING_CITY_PREFETCH_COUNT) break;
      if (missingOwners.size && !missingOwners.has(descriptor.id)) continue;
      if (exteriorDescriptorsV360.has(descriptor) || descriptor.id === active?.id || residents.has(descriptor.id) || prefetches.has(descriptor.id) ||
          !confirmed(descriptor.id) ||
          !desired.has(descriptor.id) || now() - (failedAt.get(descriptor.id) ?? -Infinity) < 30_000) continue;
      // Regional terrain uses its own binary member files instead of the
      // manifest JSON transport. Share the same two speculative slots, the
      // same byte budget and the exact signal of the later foreground job.
      const local = detailOnlyDescriptors.has(descriptor);
      // On an empty or entirely new view keep bandwidth for the first arrival.
      const region = local && !openingParcelOnly && residents.size > retiring.size
        ? regionalPrefetchV409(descriptor.id) : undefined;
      if (local && !region) continue;
      const asset = minecraft ? descriptor.minecraft : descriptor.drawn;
      const reservedBytes = region?.reservedBytes ?? prefetchReservation(asset);
      if (prefetchedBytes + reservedBytes > SURROUNDING_CITY_PREFETCH_BYTES) continue;
      const task = new AbortController();
      const job: Prefetch = { controller: task, reservedBytes, result: null };
      // Handle rejection immediately, even if a camera turn discards this job
      // before it is promoted to the foreground. Aborted bytes are never cached.
      if (region) region.start(task.signal);
      else job.result = bufferPacket(fetcher, surroundingPacketUrl(descriptor, minecraft, options.manifestUrl), task.signal, asset, transportIdleMs, failedAt.has(descriptor.id))
        .then(packet => ({ packet }), error => ({ error }));
      prefetches.set(descriptor.id, job); prefetchedBytes += reservedBytes;
    }
  };
  const pump = async (): Promise<void> => {
    if (disposed || processing || !manifest || !activeView()) return;
    processing = true;
    try {
      while (!disposed && activeView() && head < queue.length) {
        // Slow GPU or suspended animation. Keep the queue live and avoid
        // capturing a descriptor across the wait. Disposal cancels the timer.
        if (frameBudget) {
          const wait = frameBudget.delay(missingOwners.has(queue[head].id));
          if (wait) {
            await frameBudget.wait(wait);
            continue;
          }
        }
        const descriptor = queue[head++];
        if (residents.has(descriptor.id) || !desired.has(descriptor.id)) continue;
        if (now() - (failedAt.get(descriptor.id) ?? -Infinity) < 30_000) continue;
        const familyRevision = revision;
        const minecraft = mode === "minecraft";
        const allotmentExterior = exteriorDescriptorsV360.has(descriptor);
        const steelExterior = exteriorSteel.has(descriptor);
        const detailOnly = detailOnlyDescriptors.has(descriptor);
        const localOnly = allotmentExterior || detailOnly;
        const asset = minecraft ? descriptor.minecraft : descriptor.drawn;
        const prefetched = takePrefetch(descriptor.id);
        const task = prefetched?.controller ?? new AbortController();
        active = { id: descriptor.id, controller: task };
        let unpublished: Group | null = null;
        try {
          const loading = localOnly ? Promise.resolve(undefined) : prefetched ? consumePrefetch(prefetched, task.signal, asset)
            : fetchJsonBounded(fetcher, surroundingPacketUrl(descriptor, minecraft, options.manifestUrl), task.signal, asset.bytes + 64, asset, transportIdleMs, failedAt.has(descriptor.id));
          const recipes=!localOnly&&options.sourceQuartersV303===true&&options.loadSourceQuarterSourcesV309
            ?Promise.resolve().then(()=>options.loadSourceQuarterSourcesV309!(descriptor.id,minecraft,task.signal))
            :Promise.resolve(options.sourceQuarterSourcesV303);
          fillPrefetches();
          const tierparkSource = streamedTierparkTiles.has(descriptor.id) ? import("./streamedTierpark") : undefined;
          // These pure source banks depend on the tile and family. Start them only
          // for the confirmed foreground. Mauerpark has a live ownership gate
          // which must be sampled after the packet arrives.
          const geometrySource = !localOnly && !earlyCamera && confirmed(descriptor.id) && !mauerparkTileV298(descriptor.id)
            ? loadSurroundingDetailSourcesV362(descriptor.id, minecraft, { neighbourhoodV300: options.neighbourhoodV300 }, task.signal)
            : undefined;
          const prepared = Promise.all([recipes, tierparkSource, geometrySource]);
          const [data, [sourceQuarterSourcesV303, tierpark, geometry]] = await awaitPacketAndRecipesV309(loading, prepared, task.signal);
          if (disposed || !activeView() || task.signal.aborted || familyRevision !== revision || !desired.has(descriptor.id)) continue;
          // Reuse the foreground slot once the ordinary tile has finished transferring.
          const hasAllotmentPlan = !detailOnly && options.allotmentDetailsV360 === true && !descriptor.detailCompanionOf &&
            hasAllotmentDetailPlanV360(descriptor.id) &&
            descriptor.id !== "3_-3" && descriptor.id !== "4_-3" &&
            (options.publicSitesV326 !== true || ubahnCandidatesV326(descriptor.bounds).length === 0);
          const allotmentDetailsV360 = allotmentExterior || hasAllotmentPlan
            ? await loadAllotmentDetailPlanV360(descriptor.id, minecraft, task.signal, fetcher, transportIdleMs).catch(error => {
              if (allotmentExterior) throw error;
              return undefined;
            })
            : undefined;
          if (disposed || !activeView() || task.signal.aborted || familyRevision !== revision || !desired.has(descriptor.id)) continue;
          const packet = allotmentExterior
            ? await finishV326(createAllotmentExteriorChunkV360(allotmentDetailsV360, descriptor.bounds, minecraft), task.signal)
            : data as SurroundingCityChunk;
          if (!packet && !detailOnly) throw Error("Invalid exterior allotment tile");
          const littenReadyV297=options.littenStadthausV297?.(minecraft)===true,wallReadyV298=options.wallGalleryV298?.(minecraft)===true;
          const wilhelmCandidateV324=sourceQuarterSourcesV303?.some(entry=>entry.admission==="wilhelm-v324")===true;
          const wilhelmReadyV324=wilhelmCandidateV324&&options.wilhelmHousingV324?.(minecraft)===true;
          const wilhelmChangedV324=()=>wilhelmCandidateV324&&wilhelmReadyV324!==(options.wilhelmHousingV324?.(minecraft)===true);
          // The old replacement catalogue covers only island tiles with
          // buildings. The full island path network also owns four path-only tiles.
          const southwestCandidateV326 = (!minecraft && surveyedIslandTilesV368.has(descriptor.id)) ||
            sourceQuarterSourcesV303?.some(e => e.admission === "southwest-sites-v326") === true;
          const southwestReadyV326=southwestCandidateV326&&options.southWestSitesV326?.(minecraft)===true;
          const southwestChangedV326=()=>southwestCandidateV326&&southwestReadyV326!==(options.southWestSitesV326?.(minecraft)===true);
          const wilhelmStreetCandidateV325=sourceQuarterSourcesV303?.some(entry=>entry.admission==="wilhelm-street-v325")===true;
          const wilhelmStreetReadyV325=wilhelmStreetCandidateV325&&options.wilhelmStreetFrontsV325?.(minecraft)===true;
          const wilhelmStreetChangedV325=()=>wilhelmStreetCandidateV325&&wilhelmStreetReadyV325!==(options.wilhelmStreetFrontsV325?.(minecraft)===true);
          const universitiesCandidateV322=sourceQuarterSourcesV303?.some(entry=>entry.admission==="universities-v322")===true;
          const governmentCandidateV321=sourceQuarterSourcesV303?.some(entry=>entry.admission==="government-v321")===true;
          const officeAdmissionV322 = (governmentCandidateV321 || universitiesCandidateV322)
            ? options.publicOfficesAdmissionV322?.(minecraft) : undefined;
          const universitiesReadyV322=universitiesCandidateV322 && (officeAdmissionV322?officeAdmissionV322.universities===true:options.universitiesV322?.(minecraft)===true);
          const governmentReadyV321=governmentCandidateV321 && (officeAdmissionV322?officeAdmissionV322.government===true:options.governmentOfficesV321?.(minecraft)===true);
          const officesChangedV322=()=>{if(!governmentCandidateV321&&!universitiesCandidateV322)return false;const now=options.publicOfficesAdmissionV322?.(minecraft);return governmentCandidateV321&&governmentReadyV321!==(now?now.government===true:options.governmentOfficesV321?.(minecraft)===true)||universitiesCandidateV322&&universitiesReadyV322!==(now?now.universities===true:options.universitiesV322?.(minecraft)===true);};
          const neukoellnReadyV305=options.neukoellnLandmarksV305?.(minecraft)===true;
          const northCandidateV309=sourceQuarterSourcesV303?.some(entry=>entry.admission==="north-v309")===true;
          const northReadyV309=northCandidateV309 && options.northFidelityV309?.(minecraft)===true;
          const northChangedV309=()=>northCandidateV309&&northReadyV309!==(options.northFidelityV309?.(minecraft)===true);
          const treptowCandidateV317=sourceQuarterSourcesV303?.some(entry=>entry.admission==="treptow-v317")===true;
          const treptowReadyV317=treptowCandidateV317 && options.treptowWaterfrontV317?.(minecraft)===true;
          const treptowChangedV317=()=>treptowCandidateV317&&treptowReadyV317!==(options.treptowWaterfrontV317?.(minecraft)===true);
          const neukoellnChangedV305=()=>["ring182-7_8","ring182-8_8"].includes(descriptor.id)&&neukoellnReadyV305!==(options.neukoellnLandmarksV305?.(minecraft)===true);
          const westReadyV302=options.westKiezV302?.(minecraft)===true;
          const westAdmissionChangedV302=()=>westKiezPacketCandidateV302(descriptor.id,minecraft)&&westReadyV302!==(options.westKiezV302?.(minecraft)===true);
          const admissionChangedV298=()=>littenStadthausPacketCandidateV297(descriptor.id,minecraft)&&littenReadyV297!==(options.littenStadthausV297?.(minecraft)===true)||mauerparkTileV298(descriptor.id)&&wallReadyV298!==(options.wallGalleryV298?.(minecraft)===true);
          const southOwnersReady = options.southFidelityV294?.(minecraft) === true;
          const southReceiptTile = (options.steelRailBridgesV369 && skalitzerIds.has(descriptor.id)) || SOUTH_RECEIPT_TILES_V294.has(`${minecraft ? "minecraft" : "drawn"}:${descriptor.id}`);
          const southAdmissionChanged = (): boolean => southReceiptTile && southOwnersReady !== (options.southFidelityV294?.(minecraft) === true);
          // Aperture hosts require one authenticated material for their full lifetime.
          const groundOverlaysV329 = options.publicSitesV326 !== true || !!descriptor.detailCompanionOf ||
            !sourceQuarterSourcesV303?.some(({kind}) => groundOverlayKindsV329.has(kind)) ||
            ubahnCandidatesV326(descriptor.bounds).length === 0;
          const entry: SurroundingChunkGeometry = detailOnly ? {
            root: new Group(), origin: [0, 0, 0], geometryBytes: 0, bufferCount: 0,
            nav: { groundY: 0, ground: [], buildings: [], water: [] },
          } : await createStreamedSurroundingCityChunkV255(
            packet!, descriptor.id, minecraft, { signal: task.signal },
            {
              cullPackedSurroundingDraws: true,
              groundFinishV348:options.groundFinishV348, riverFinishV348:options.riverFinishV348, operaTheatresV274: options.operaTheatresV274 === true, schlossplatzV239: options.schlossplatzV239 === true, staatsoperV240: options.staatsoperV240 === true, architectureV241: options.architectureV241 === true, mitteEnsembleV281: options.mitteEnsembleV281 === true, prenzlbergV264: options.prenzlbergV264 === true, chariteBridgesV265: options.chariteBridgesV265 === true, northernSitesV266: options.northernSitesV266 === true, golgathaV270: options.golgathaV270 === true, tachelesFrontsV270: options.tachelesFrontsV270 === true, southFidelityV294: southOwnersReady, littenStadthausV297:littenReadyV297, wallGalleryV298:wallReadyV298,stralauSisyphosV299:options.stralauSisyphosV299===true,neighbourhoodV300:options.neighbourhoodV300===true,clusterFacadesV320:options.clusterFacadesV320,streamClusterFacadesV320:options.streamClusterFacadesV320,berlinSenateV321:options.berlinSenateV321,streamBerlinSenateV321:options.streamBerlinSenateV321,governmentOfficesV321:governmentReadyV321,universitiesV322:universitiesReadyV322,wilhelmHousingV324:wilhelmReadyV324,wilhelmStreetFrontsV325:wilhelmStreetReadyV325,southWestSitesV326:southwestReadyV326,westKiezV302:westReadyV302,sourceQuartersV303:options.sourceQuartersV303===true,sourceQuarterSourcesV303,groundOverlaysV329,separateParkPathAccessV373:!groundOverlaysV329,transportDetailsV334:options.transportDetailsV334,neukoellnLandmarksV305:neukoellnReadyV305,northFidelityV309:northReadyV309,treptowWaterfrontV317:treptowReadyV317,allotmentDetailsV360
            },
            { tierpark, geometry },
          );
          if (detailOnly) entry.root.name = `Surrounding Berlin outline ${descriptor.id}${minecraft ? " native Minecraft" : ""}`;
          unpublished = entry.root;
          if (options.berlinDetailsV378) {
            await attachBerlinDetailsV378(entry, descriptor.id, minecraft, task.signal, options.heritageReadyV411);
            task.signal.throwIfAborted();
          }
          if (options.steelRailBridgesV369 && (railHostIds.has(descriptor.id) ||
              (southOwnersReady && skalitzerIds.has(descriptor.id)) || steelExterior)) {
            const { attachRailSteelV369 } = await import("./RailSteelPacketV369");
            await attachRailSteelV369(entry, descriptor.id, minecraft, task.signal,
              railHostIds.has(descriptor.id) || steelExterior, southOwnersReady && skalitzerIds.has(descriptor.id),
              steelExterior ? undefined : packet ?? undefined, asset.sha256);
          }
          if (options.waterwayBanksV370 && Object.hasOwn(bankIndexV370.sections, descriptor.id)) {
            const { attachWaterwayBanksV370 } = await import("./WaterwayBankPacketV370");
            await attachWaterwayBanksV370(entry, descriptor.id, minecraft, task.signal);
          }
          if(options.publicSitesV326===true&&!localOnly&&!descriptor.detailCompanionOf&&!entry.gardenTerrainV330){
            const originalHostsV326=entry.root.children.filter((o):o is Mesh=>o instanceof Mesh);
            const access=await finishV326(attachPacketUbahnAccessV326Steps(entry,minecraft,hasUbahnGroundApproachSourceV326(descriptor.id,minecraft,descriptor[minecraft?"minecraft":"drawn"])?(x,z)=>ubahnGroundApproachAtV326(x,z,minecraft):undefined,hasUbahnGroundApproachSourceV326(descriptor.id,minecraft,descriptor[minecraft?"minecraft":"drawn"])),task.signal);
            if(access){publicAccessV326.set(entry.root,access);entry.geometryBytes+=access.geometryBytes;entry.bufferCount+=access.bufferCount;}
            const stones=await finishV326(createPublicMonumentsPacketV326Steps(entry.root,descriptor.id,minecraft,entry.nav,entry.origin,{hosts:originalHostsV326,openings:access?.openings??[]}),task.signal);
            if(stones.root){entry.nav=stones.navigation??entry.nav;monumentsV326.set(entry.root,stones);entry.geometryBytes+=stones.geometryBytes;entry.bufferCount+=stones.bufferCount;}
          }
          if(!earlyCamera&&options.publicSitesV326===true&&entry.geometryBytes>budget){release(entry.root);unpublished=null;throw Error("Complete public detail packet exceeds resident budget");}
          // New resources use the existing measured resident counter. Only
          // no-longer-visible packets retire; visible source detail is retained.
          const limit = earlyCamera ? earlyBudget : budget;
          if (retiring.size && (geometryBytes + entry.geometryBytes > limit ||
              (earlyCamera && residents.size >= MOBILE_EARLY_TILES))) {
            // Release hooks may synchronously change the view. Snapshot only
            // under pressure and protect any tiles that have come back in view.
            for (const id of Array.from(retiring)) {
              if (geometryBytes + entry.geometryBytes <= limit &&
                  (!earlyCamera || residents.size < MOBILE_EARLY_TILES)) break;
              if (!desired.has(id)) evict(id);
            }
          }
          if (earlyCamera && geometryBytes + entry.geometryBytes > earlyBudget) {
            // Keep observable terrain intact. Remember only the measured size
            // while this tile is wanted, so every scan need not build it again.
            deferredBytes.set(descriptor.id, entry.geometryBytes);
            release(entry.root); unpublished = null; continue;
          }
          // onAttach can synchronously dispose this controller during error recovery.
          if (disposed || !activeView() || task.signal.aborted || familyRevision !== revision || !desired.has(descriptor.id) ||
              (southAdmissionChanged()||admissionChangedV298()||westAdmissionChangedV302()||neukoellnChangedV305()||northChangedV309()||treptowChangedV317()||officesChangedV322()||wilhelmChangedV324()||wilhelmStreetChangedV325()||southwestChangedV326())) {
            release(entry.root); unpublished = null; continue;
          }
          options.onAttach?.(entry.root, mode);
          if (disposed || !activeView() || task.signal.aborted || familyRevision !== revision || !desired.has(descriptor.id) || (southAdmissionChanged()||admissionChangedV298()||westAdmissionChangedV302()||neukoellnChangedV305()||northChangedV309()||treptowChangedV317()||officesChangedV322()||wilhelmChangedV324()||wilhelmStreetChangedV325()||southwestChangedV326())) { release(entry.root); unpublished = null; continue; }
          residents.set(descriptor.id, { ...entry, descriptor, lastWanted: now(), southOwnersReadyV294:southOwnersReady,littenReadyV297,wallReadyV298,westReadyV302,neukoellnReadyV305,northCandidateV309,northReadyV309,treptowCandidateV317,treptowReadyV317,governmentCandidateV321,governmentReadyV321,universitiesCandidateV322,universitiesReadyV322,wilhelmCandidateV324,wilhelmReadyV324,wilhelmStreetCandidateV325,wilhelmStreetReadyV325,southwestCandidateV326,southwestReadyV326 });
          const published = residents.get(descriptor.id)!;
          frameBudget?.add(entry.geometryBytes);
          if (northCandidateV309 || treptowCandidateV317 || southwestCandidateV326 || governmentCandidateV321 ||
              universitiesCandidateV322 || wilhelmCandidateV324 || wilhelmStreetCandidateV325 ||
              descriptor.id === "ring182-7_8" || descriptor.id === "ring182-8_8") {
            gatedResidents.set(descriptor.id, published);
          }
          const access = publicAccessV326.get(entry.root);
          if (access) residentAccess.set(descriptor.id, access);
          if (siteExteriors.has(descriptor) && (entry.root.userData.tegelLandscapeFloorV378 || entry.root.userData.zooWestFloorV379 || entry.root.userData.kreuzbergPlaetzeFloorV380 || entry.root.userData.wasserturmParkFloorV381 || entry.root.userData.kollwitzplatzFloorV381 || entry.root.userData.schoolFloorV411 || entry.nav.ground.length)) landscapeFloors.set(descriptor.id, residents.get(descriptor.id)!);
          if (entry.root.userData.updateTransportV378) airportBeacon = entry.root;
          geometryBytes += entry.geometryBytes;
          bufferCount += entry.bufferCount;
          root.add(entry.root);
          options.onSurfaceResident?.(descriptor.id, true);
          missingOwners.delete(descriptor.id);
          unpublished = null;
          const opening = options.openingPlaceV378;
          if (opening?.pending() && entry.geometryBytes > 0 && (opening.required.length
            ? opening.required.includes(descriptor.id)
            : distanceSquared(descriptor.bounds,opening.x,opening.z) <= 20 ** 2)) {
            entry.root.updateWorldMatrix(true,true);
            let visible = false;
            entry.root.traverseVisible(object => {
              if (visible || !(object instanceof Mesh) || (opening.meshName && object.name !== opening.meshName)) return;
              const position = object.geometry.getAttribute("position");
              if (position?.count && object.geometry.drawRange.count > 0 && frustum.intersectsObject(object)) visible = true;
            });
            if (visible) opening.onGeometry(descriptor.id);
          }
          updateNavigation(descriptor.id);
          failedAt.delete(descriptor.id);
          options.onChange?.();
          // A single bounded decode/publication per task keeps input paintable.
          await yieldSurroundingTask();
        } catch (error) {
          if (unpublished) release(unpublished);
          if (!disposed && !task.signal.aborted && familyRevision === revision) {
            failedAt.set(descriptor.id, now());
            report(error);
          }
          task.abort();
        } finally {
          // A gate can close while construction yields. Such a packet needs
          // a fresh plan even when the camera is still completely stationary.
          if (!residents.has(descriptor.id)) {
            if (desired.has(descriptor.id)) interrupted = true;
            if (prefetched && detailOnly) task.abort();
          }
          if (active?.controller === task) active = null;
        }
      }
    } finally { processing = false; }
  };

  const refresh = (timestamp = now(), nextFocus?: { x: number; z: number }, phase?: "idle"): void => {
    if (nextFocus) focus = nextFocus;
    if (disposed) return;
    if (!activeView()) {
      frameBudget?.cancel();
      manifestAttempt?.abort(); active?.controller.abort(); cancelPrefetches(true);
      queue = []; head = 0; lastScan = -Infinity; return;
    }
    frameBudget?.onFramePresented();
    notifyActivity();
    const beforeFirstFrame = options.openingPlaceV378?.beforeFirstFrame?.() === true;
    if (beforeFirstFrame !== openingParcelOnly) {
      openingParcelOnly = beforeFirstFrame;
      lastScan = -Infinity;
    }
    // The viewer has decided to return without drawing or moving the camera.
    // A repeated idle tick can use the same deadline as district selection.
    // Actual frames, explicit ownership changes, visibility and packet
    // publication still check their live source gates synchronously.
    if (phase === "idle" && manifest && timestamp - lastScan < SURROUNDING_CITY_SCAN_MS &&
        focus?.x === lastFocusX && focus.z === lastFocusZ &&
        (!earlyCamera || options.earlyMobileCamera?.())) return;
    // A native world can finish after this controller has already loaded its
    // closed source tile. Re-admit only the immutable affected receipts on the
    // existing refresh; no timer, global family reset or unbounded retry loop.
    const southReadyNow = options.southFidelityV294?.(mode === "minecraft") === true;
    if (southReadyNow !== southAdmissionV294) {
      southAdmissionV294 = southReadyNow;
      const family = mode === "minecraft" ? "minecraft" : "drawn";
      let changed = false;
      for (const [id, entry] of residents) if ((SOUTH_RECEIPT_TILES_V294.has(`${family}:${id}`) || (options.steelRailBridgesV369 && skalitzerIds.has(id))) && entry.southOwnersReadyV294 !== southReadyNow) {
        evict(id); failedAt.delete(id); changed = true;
      }
      if (active && (SOUTH_RECEIPT_TILES_V294.has(`${family}:${active.id}`) || (options.steelRailBridgesV369 && skalitzerIds.has(active.id)))) active.controller.abort();
      lastScan = -Infinity;
      if (changed) options.onChange?.();
    }
    const littenNow=options.littenStadthausV297?.(mode==="minecraft")===true,wallNow=options.wallGalleryV298?.(mode==="minecraft")===true;
    if(littenNow!==littenAdmissionV297||wallNow!==wallAdmissionV298){
      littenAdmissionV297=littenNow;wallAdmissionV298=wallNow;
      const native=mode==="minecraft";let changed=false;
      for(const [id,entry] of residents)if(littenStadthausPacketCandidateV297(id,native)&&entry.littenReadyV297!==littenNow||mauerparkTileV298(id)&&entry.wallReadyV298!==wallNow){evict(id);failedAt.delete(id);changed=true;}
      if(active&&(littenStadthausPacketCandidateV297(active.id,native)||mauerparkTileV298(active.id)))active.controller.abort();
      lastScan=-Infinity;if(changed)options.onChange?.();
    }
    const westNowV302=options.westKiezV302?.(mode==="minecraft")===true;
    if(westNowV302!==westAdmissionV302){
      westAdmissionV302=westNowV302;const native=mode==="minecraft";let changed=false;
      for(const [id,entry] of residents)if(westKiezPacketCandidateV302(id,native)&&entry.westReadyV302!==westNowV302){evict(id);failedAt.delete(id);changed=true;}
      if(active&&westKiezPacketCandidateV302(active.id,native))active.controller.abort();
      lastScan=-Infinity;if(changed)options.onChange?.();
    }
    if (gatedResidents.size) {
      let north = false, treptow = false, government = false, universities = false;
      let housingCandidateV325 = false, streetCandidateV325 = false;
      for (const entry of gatedResidents.values()) {
        north ||= entry.northCandidateV309;
        treptow ||= entry.treptowCandidateV317;
        government ||= entry.governmentCandidateV321;
        universities ||= entry.universitiesCandidateV322;
        housingCandidateV325 ||= entry.wilhelmCandidateV324;
        streetCandidateV325 ||= entry.wilhelmStreetCandidateV325;
      }
      const neukoellnNowV305=options.neukoellnLandmarksV305?.(mode==="minecraft")===true;
      for(const[id,entry]of gatedResidents)if(["ring182-7_8","ring182-8_8"].includes(id)&&entry.neukoellnReadyV305!==neukoellnNowV305){evict(id);failedAt.delete(id);lastScan=-Infinity;}
      const northNowV309=north && options.northFidelityV309?.(mode==="minecraft")===true;
      for(const[id,entry]of gatedResidents)if(entry.northCandidateV309&&entry.northReadyV309!==northNowV309){evict(id);failedAt.delete(id);lastScan=-Infinity;}
      const treptowNowV317=treptow && options.treptowWaterfrontV317?.(mode==="minecraft")===true;
      for(const[id,entry]of gatedResidents)if(entry.treptowCandidateV317&&entry.treptowReadyV317!==treptowNowV317){evict(id);failedAt.delete(id);lastScan=-Infinity;}
      for(const[id,e]of gatedResidents)if(e.southwestCandidateV326&&e.southwestReadyV326!==(options.southWestSitesV326?.(mode==="minecraft")===true)){evict(id);failedAt.delete(id);lastScan=-Infinity;}
      // Recheck both relevant Wilhelm families after each real release. A
      // release hook can change either source gate during this synchronous pass.
      if(housingCandidateV325||streetCandidateV325){
        const read=()=>({housing:housingCandidateV325&&options.wilhelmHousingV324?.(mode==="minecraft")===true,
          street:streetCandidateV325&&options.wilhelmStreetFrontsV325?.(mode==="minecraft")===true});
        let ready=read();
        for(;;){let removed=false;
          for(const[id,e]of gatedResidents)if(e.wilhelmCandidateV324&&e.wilhelmReadyV324!==ready.housing||
            e.wilhelmStreetCandidateV325&&e.wilhelmStreetReadyV325!==ready.street){
            evict(id);failedAt.delete(id);lastScan=-Infinity;removed=true;
            if(disposed)return;ready=read();break;
          }
          if(!removed)break;
        }
      }
      if(options.publicOfficesAdmissionV322){
        if(government || universities){
          let status=options.publicOfficesAdmissionV322(mode==="minecraft");
          // Every actual release may synchronously change source ownership. A
          // restart always removes one resident, so this loop remains finite.
          for(;;){let removed=false;
            for(const[id,entry]of gatedResidents)if(entry.governmentCandidateV321&&entry.governmentReadyV321!==(status.government===true)||entry.universitiesCandidateV322&&entry.universitiesReadyV322!==(status.universities===true)){
              evict(id);failedAt.delete(id);lastScan=-Infinity;removed=true;
              if(disposed)return;
              status=options.publicOfficesAdmissionV322(mode==="minecraft");break;
            }
            if(!removed)break;
          }
        }
      }else{
        const governmentNowV321=government && options.governmentOfficesV321?.(mode==="minecraft")===true;
        for(const[id,entry]of gatedResidents)if(entry.governmentCandidateV321&&entry.governmentReadyV321!==governmentNowV321){evict(id);failedAt.delete(id);lastScan=-Infinity;}
        const universitiesNowV322=universities && options.universitiesV322?.(mode==="minecraft")===true;
        for(const[id,entry]of gatedResidents)if(entry.universitiesCandidateV322&&entry.universitiesReadyV322!==universitiesNowV322){evict(id);failedAt.delete(id);lastScan=-Infinity;}
      }
    }
    if (!manifest) return;
    if (earlyCamera && !options.earlyMobileCamera?.()) {
      earlyCamera = false;
      deferredBytes.clear();
      lastScan = -Infinity;
    }
    if (timestamp - lastScan < SURROUNDING_CITY_SCAN_MS) return;
    const rescan = lastScan === -Infinity;
    lastScan = timestamp;
    options.camera.updateMatrixWorld();
    // Live source gates above can evict synchronously. A stable camera can
    // keep the pending queue and cursor after those gates have run. Movement,
    // retirement, interrupted work, retries and new destinations still rescan.
    const pivot = focus ?? (openingParcelOnly ? selectedPlace : undefined);
    if (!rescan && !retiring.size && !earlyCamera && !failedAt.size && !interrupted &&
        (processing || desired.size === residents.size) &&
        (pivot?.x ?? cameraPosition.x) === lastFocusX && (pivot?.z ?? cameraPosition.z) === lastFocusZ &&
        settledProjection.equals(options.camera.projectionMatrix) &&
        settledView.equals(options.camera.matrixWorldInverse)) {
      if (processing) {
        // This is the second sighting after a camera move. Retain the same
        // grace period and allow speculation just as a full scan would.
        confirmedView = true;
        for (const entry of residents.values()) entry.lastWanted = timestamp;
        fillPrefetches();
      }
      return;
    }
    interrupted = confirmedView = false;
    settledProjection.copy(options.camera.projectionMatrix);
    settledView.copy(options.camera.matrixWorldInverse);
    options.camera.getWorldPosition(cameraPosition);
    projection.copy(options.camera.projectionMatrix);
    projection.elements[0] /= 1.18;
    projection.elements[5] /= 1.18;
    matrix.multiplyMatrices(projection, options.camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(matrix);
    // The foreground follows new views immediately. Speculation after a camera
    // move waits one scan for continuing visibility, avoiding packets glimpsed
    // only during a fast turn. The initial view can prefetch immediately.
    if (hasScanned) {
      const reuse = previousDesired ?? new Set<string>();
      previousDesired = desired;
      desired = reuse;
    }
    hasScanned = true;
    desired.clear();
    queue.length = 0; head = 0;
    const focusPoint = pivot ?? cameraPosition;
    const jumped = (focusPoint.x - lastFocusX) ** 2 + (focusPoint.z - lastFocusZ) ** 2 >= jumpDistanceSquared;
    lastFocusX = focusPoint.x;
    lastFocusZ = focusPoint.z;
    // A named view can straddle districts. Submit its exact owners first even
    // when a tile's bounds sit just outside the lens. Ordinary pan/flight
    // resumes the view plan as soon as the camera leaves the destination.
    missingOwners.clear();
    const want = (descriptor: SurroundingChunkDescriptor, owner = false): void => {
      if (desired.has(descriptor.id)) return;
      if (earlyCamera) {
        if (desired.size >= MOBILE_EARLY_TILES || (!owner && !baseViewTile(descriptor))) return;
        const asset = descriptor[mode === "minecraft" ? "minecraft" : "drawn"];
        if (Math.max(asset.bytes, asset.decodedBytes ?? 0, asset.deltaDecodedBytes ?? 0) > MOBILE_EARLY_PACKET_BYTES) return;
      }
      desired.add(descriptor.id);
      const entry = residents.get(descriptor.id);
      if (entry) { entry.lastWanted = timestamp; return; }
      if (owner && timestamp - (failedAt.get(descriptor.id) ?? -Infinity) < 30_000) return;
      const size = deferredBytes.get(descriptor.id);
      if (size !== undefined && geometryBytes + size > earlyBudget) return;
      if (owner) missingOwners.add(descriptor.id);
      queue.push(descriptor);
    };
    if (selectedPlace && Math.hypot(focusPoint.x - selectedPlace.x, focusPoint.z - selectedPlace.z) <= 180) {
      for (const id of selectedPlace.required) {
        const descriptor = tilesById?.get(id);
        if (descriptor) want(descriptor, true);
      }
    }
    ownerEnd = queue.length;
    const planned = selectView!(options.camera, frustum, cameraPosition, focusPoint, !earlyCamera && !openingParcelOnly);
    const above = !earlyCamera && !openingParcelOnly
      ? upperMargin(options.camera, cameraPosition, focusPoint, planned.length) : undefined;
    for (const descriptor of planned) {
      if (earlyCamera && desired.size >= MOBILE_EARLY_TILES) break;
      // A linked arrival needs its requested owners and every overlapping local
      // parcel, including split meshes at the existing 20 m opening boundary.
      // Building the rest of the frustum here competes with the first draw.
      if (openingParcelOnly && distanceSquared(descriptor.bounds, focusPoint.x, focusPoint.z) > 20 ** 2) continue;
      if (above?.(descriptor.bounds)) continue;
      want(descriptor);
    }
    for (const id of deferredBytes.keys()) if (!desired.has(id)) deferredBytes.delete(id);
    if (active && (!desired.has(active.id) || (missingOwners.size > 0 && !missingOwners.has(active.id)))) active.controller.abort();
    cancelPrefetches();
    let changed = false;
    retiring.clear();
    for (const [id, entry] of residents) {
      if (desired.has(id)) continue;
      if (jumped || timestamp - entry.lastWanted >= retireMs || geometryBytes > budget) {
        evict(id); changed = true;
      } else retiring.add(id);
    }
    if (changed) options.onChange?.();
    if (missingOwners.size || !queue.length) frameBudget?.interrupt();
    if (processing) fillPrefetches();
    void pump();
  };

  const dispose = (): void => {
    if (disposed) return;
    disposed = true;
    frameBudget?.cancel();
    controller.abort();
    manifestAttempt?.abort();
    notifyActivity();
    active?.controller.abort();
    cancelPrefetches(true);
    queue = []; head = 0;
    desired.clear(); previousDesired = null; failedAt.clear();
    for (const id of residents.keys()) evict(id);
    manifest = null; tilesById = undefined; selectView = undefined; footprintAt = undefined;
    options.signal?.removeEventListener("abort", dispose);
    if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisibilityChange);
    if (typeof window !== "undefined") {
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
    }
  };
  const onVisibilityChange = (): void => refresh();
  const onPageHide = (): void => { pageHidden = true; refresh(); };
  const onPageShow = (): void => { pageHidden = false; refresh(); };
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisibilityChange);
  if (typeof window !== "undefined") {
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);
  }
  options.signal?.addEventListener("abort", dispose, { once: true });
  if (options.signal?.aborted) dispose();
  const loadManifest = async (): Promise<void> => {
    for (let attempt = 0; attempt <= SURROUNDING_CITY_MANIFEST_RETRY_MS.length;) {
      if (!await awaitActiveView() || disposed) return;
      const task = new AbortController();
      manifestAttempt = task;
      try {
        const value = await (options.manifestPreload?.take(task.signal) ??
          fetchSurroundingManifest(fetcher, options.manifestUrl, task.signal, transportIdleMs));
        if (!disposed) {
          const source = validateSurroundingManifest(value);
          manifest = options.allotmentDetailsV360 === true && allotmentExteriorDescriptorsV360.length
            ? { ...source, chunks: [...source.chunks, ...allotmentExteriorDescriptorsV360] }
            : source;
          if (options.steelRailBridgesV369 && steelDescriptors.length) {
            manifest = { ...manifest, chunks: [...manifest.chunks, ...steelDescriptors] };
          }
          if (options.waterwayBanksV370) {
            manifest = { ...manifest, chunks: [...manifest.chunks, ...bankDescriptors] };
          }
          if (options.berlinDetailsV378) {
            manifest = { ...manifest, chunks: [...manifest.chunks, ...siteDescriptors] };
          }
          tilesById = new Map(manifest.chunks.map(tile => [tile.id, tile]));
          selectView = createSurroundingViewPlanV379(manifest.chunks,
            tile => tile.id.startsWith("horizon409-") ? 3 : tile.id.startsWith("orbit409-") ? 40 :
              bankExteriors.has(tile) ? 24 : exteriorDescriptorsV360.has(tile) ? 7 : 410,
            tile => siteExteriors.has(tile),
            baseViewTile, options.aerialCoverageV415 === true);
          refresh();
        }
        return;
      } catch (error) {
        if (disposed || controller.signal.aborted) return;
        if (task.signal.aborted) continue;
        if (attempt === SURROUNDING_CITY_MANIFEST_RETRY_MS.length) { report(error); return; }
        if (!await retryDelay(SURROUNDING_CITY_MANIFEST_RETRY_MS[attempt], controller.signal)) return;
        attempt++;
      } finally { if (manifestAttempt === task) manifestAttempt = null; }
    }
  };
  const ready = disposed ? Promise.resolve() : loadManifest();

  const at = (x: number, z: number): Resident | undefined => {
    for (const entry of residents.values()) {
      // A detail companion can finish before a failed primary retries. Its
      // intentionally empty navigation must never mask the later ground/water.
      if (entry.descriptor.detailCompanionOf || (detailOnlyDescriptors.has(entry.descriptor) && !siteExteriors.has(entry.descriptor))) continue;
      const b = entry.descriptor.bounds;
      if (x < b[0] || z < b[1] || x >= b[2] || z >= b[3]) continue;
      // Additive scopes can share a tile rectangle while owning disjoint land.
      // A retained partial tile must not mask the new tile's ground or water.
      const lx = x - entry.origin[0], lz = z - entry.origin[2];
      if (entry.descriptor.id === "outer187--19_20" && dueppelVillageFloorV354(entry.root.userData.sourceQuarterOwnersV303, x, z, mode === "minecraft") !== null) return entry;
      if (entry.nav.ground.some(p => surroundingPolygonContains(p, lx, lz)) || entry.nav.water.some(p=>surroundingPolygonContains(p,lx,lz))) return entry;
    }
    return undefined;
  };
  return {
    root, ready, refresh, dispose, onFramePresented: frameBudget?.onFramePresented,
    setPlaceFocusV383(place) {
      if (disposed) return;
      const same = selectedPlace?.x === place.x && selectedPlace.z === place.z &&
        selectedPlace.required.length === place.required.length && selectedPlace.required.every((id,i) => id === place.required[i]);
      if (same && focus?.x === place.x && focus?.z === place.z) return;
      selectedPlace = place;
      if (!same) for (const id of place.required) failedAt.delete(id);
      // Only touch clients opt into jump retirement. The foreground keeps its
      // full plan, including every explicit owner. Temporarily avoid two extra
      // packet buffers while the old view retires and the new one uploads.
      if ((place.x - lastFocusX) ** 2 + (place.z - lastFocusZ) ** 2 >= jumpDistanceSquared) {
        resumePrefetchAt = now() + 3 * SURROUNDING_CITY_SCAN_MS;
        cancelPrefetches(true);
      }
      lastScan = -Infinity;
      refresh(now(), place);
    },
    siteGroundAtV378: landscapeFloorAt,
    updateAirportBeaconV378: (timestamp, reducedMotion) => airportBeacon?.userData.updateTransportV378(timestamp, options.camera, reducedMotion) ?? false,
    hasResidentSurfaceAt: (x, z) => landscapeFloorAt(x,z) !== null || at(x, z) !== undefined,
    hasResidentChunk: (id, sha256) =>
      residents.get(id)?.descriptor[mode === "minecraft" ? "minecraft" : "drawn"].sha256 === sha256,
    setMode(nextMode) {
      if (disposed || nextMode === mode) return;
      const changedFamily = (nextMode === "minecraft") !== (mode === "minecraft");
      mode = nextMode;
      if (!changedFamily) return;
      revision++;
      active?.controller.abort();
      cancelPrefetches(true);
      for (const id of residents.keys()) evict(id);
      failedAt.clear();
      deferredBytes.clear();
      lastScan = -Infinity;
      refresh();
      options.onChange?.();
    },
    interiorGroundAt(x, z, currentY) {
      const parkRoof = landscapeFloors.get("wasserturm381-park")?.root.userData.wasserturmParkRoofV381?.(x,z,currentY);
      if (parkRoof != null) return parkRoof;
      const entry = at(x, z);
      if (!entry) return null;
      const underground = publicAccessV326.get(entry.root)?.groundAt(x, z, currentY);
      if (underground != null) return underground;
      return entry.descriptor.id === "5_-7"
        ? namedElevatedFloorAtV334(entry.nav, x - entry.origin[0], z - entry.origin[2], currentY)
        : null;
    },
    gardenGroundAtV330(x, z) {
      const floor = landscapeFloorAt(x,z);
      if (floor !== null) return floor;
      const entry = at(x, z);
      if (entry && exteriorDescriptorsV360.has(entry.descriptor)) return entry.nav.groundY;
      if (!entry?.gardenTerrainV330) return null;
      const lx = x - entry.origin[0], lz = z - entry.origin[2];
      if (!entry.nav.ground.some(p => surroundingPolygonContains(p, lx, lz))) return null;
      return spreeBridgeFloorAtV242(entry.nav, lx, lz) ??
        gardenTerrainGroundAtV330(entry.gardenTerrainV330, lx, lz, mode === "minecraft");
    },
    groundAt(x, z) {
      const floor = landscapeFloorAt(x,z);
      if (floor !== null) return floor;
      const entry = at(x, z);
      if (entry && exteriorDescriptorsV360.has(entry.descriptor)) return entry.nav.groundY;
      if (entry?.descriptor.id === "outer187--19_20") {
        const villageFloor = dueppelVillageFloorV354(entry.root.userData.sourceQuarterOwnersV303, x, z, mode === "minecraft");
        if (villageFloor !== null) return villageFloor;
      }
      // A resident tile already verified exact source-ground membership. Avoid
      // walking the full larger city's shoreline inventory for every step.
      if (!entry) {
        if (!manifest) return null;
        footprintAt ??= indexSurroundingFootprintV379(manifest.footprint, manifest.gardenFootprintStartV330);
        if (!footprintAt(x,z)) return null;
        return terrainGroundAt(x, z, manifest.groundY, mode === "minecraft");
      }
      const lx = x - entry.origin[0], lz = z - entry.origin[2];
      if (!entry.nav.ground.some(p => surroundingPolygonContains(p, lx, lz))) return null;
      const stairFloor = mierendorffFloorAtV269(entry.nav, lx, lz);
      if (stairFloor !== null) return stairFloor;
      const bridgeFloor = spreeBridgeFloorAtV242(entry.nav, lx, lz);
      if (bridgeFloor !== null) return bridgeFloor;
      if (entry.gardenTerrainV330) return gardenTerrainGroundAtV330(entry.gardenTerrainV330, lx, lz, mode === "minecraft");
      const feldFloor = tempelhoferFieldGroundAtV345(entry.root,x,z);
      if(feldFloor !== null)return feldFloor;
      const road = entry.nav.roads?.some(p => surroundingPolygonContains(p, lx, lz));
      if(entry.descriptor.id.startsWith("northEast326-")){const top=northEastPublicSiteGroundAtV326(x,z,mode==="minecraft",road===true);if(top!==null)return top;}
      if(hasUbahnGroundApproachSourceV326(entry.descriptor.id,mode==="minecraft",entry.descriptor[mode==="minecraft"?"minecraft":"drawn"])){const top=ubahnGroundApproachAtV326(x,z,mode==="minecraft");if(top!==null)return top;}
      // A failed or changed source receipt retains its old ground and floor.
      if(wallGalleryHillContainsV298(x,z)&&entry.root.userData.mauerparkTerrainV298!==true)return entry.nav.groundY+(road?.09:0);
      return terrainGroundAt(x, z, entry.nav.groundY, mode === "minecraft") + (road ? 0.09 : 0);
    },
    solidAt(x, y, z, radius = 0) {
      for (const entry of residents.values()) {
        const b = entry.descriptor.bounds;
        if (x + radius < b[0] || z + radius < b[1] || x - radius > b[2] || z - radius > b[3]) continue;
        if(publicAccessV326.get(entry.root)?.solidAt(x,y,z,radius))return true;
        if(entry.descriptor.id.startsWith("northEast326-")&&entry.nav.ground.some(p=>surroundingPolygonContains(p,x-entry.origin[0],z-entry.origin[2]))&&northEastPublicSiteSolidAtV326(x,y,z,radius,mode==="minecraft"))return true;
        if (entry.root.userData.wasserturmParkSolidV381?.(x,y,z,radius)) return true;
        if (entry.root.userData.brehmTropicalHallSolidAt?.(x, y, z, radius)) return true;
        if (spreeBridgeSolidAtV242(entry.nav, x - entry.origin[0], y, z - entry.origin[2], radius)) return true;
        if (surroundingBuildingSolidAt(entry.nav, x - entry.origin[0], y, z - entry.origin[2], radius)) return true;
      }
      return false;
    },
    waterAt(x, z) {
      if (landwehrDeckFloorV378(x,z,mode === "minecraft") !== null) return false;
      const entry = at(x, z);
      if (!entry) return false;
      const lx = x - entry.origin[0], lz = z - entry.origin[2];
      if(entry.descriptor.id.startsWith("northEast326-")&&northEastPublicSiteWaterAtV326(x,z)!==null)return true;
      return spreeBridgeFloorAtV242(entry.nav, lx, lz) === null &&
        !entry.nav.bridges?.some(p => surroundingPolygonContains(p, lx, lz)) &&
        entry.nav.water.some(p => surroundingPolygonContains(p, lx, lz));
    },
    get residentGeometryBytes() { return geometryBytes; },
    get residentMaskBytesV326() {
      let bytes = 0;
      for (const access of residentAccess.values()) bytes += ubahnGroundMaskBytesV326(access);
      return bytes;
    },
    get residentBufferCount() { return bufferCount; },
    get residentChunkCount() { return residents.size; },
    get pending() { return processing || head < queue.length; },
    get manifest() { return manifest; },
    get navigationTiles() {
      return navigationTiles ??= Array.from(residents.values()).filter(entry => !entry.descriptor.detailCompanionOf &&
        (!detailOnlyDescriptors.has(entry.descriptor) || (siteExteriors.has(entry.descriptor) && (entry.nav.ground.length || entry.nav.buildings.length)))).map(entry => ({
        origin: entry.origin, bounds: entry.descriptor.bounds, nav: entry.nav,
      }));
    },
  };
}
