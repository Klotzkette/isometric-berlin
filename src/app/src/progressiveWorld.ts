import type { RoadEntry } from "./binaryRoadBatchesV376";
export type { RoadEntry } from "./binaryRoadBatchesV376";
import type { SurfaceTerrain } from "./surfaceTerrain";
import type { NordbahnhofDrawnCuts } from "./NordbahnhofPublicAccess";
import {
  PLAZA_FACADE_DETAIL_ZONES,
  type PlazaFacadeDetailZone,
  type PrismBuilding,
  type PrismPayload,
  type SurfacePayload,
} from "./IsometricCityWorld";
import type { TunnelPortalCourseInput } from "./TunnelPortals";
import type { TransferObject3D } from "./transferableObject3D";
import type { VisualMode } from "./visualMode";
import { GROPIUS_BAU_PRISM_IDS } from "./gropiusBauProfile";
import { BUNDESRAT_IDS } from "./bundesratProfile";
import { ROHWEDDER_HAUS_IDS } from "./rohwedderHausProfile";
import { TOPOGRAPHY_TERROR_IDS } from "./topographyTerrorProfile";
import { HUMBOLDTHAFEN_BUILDING_IDS } from "./HumboldthafenBuildings";
import { ECONOMIC_MINISTRY_IDS } from "./EconomicMinistryDetails";

const REQUIRED_INITIAL_SOURCE_PARTS = new Set<string>([
  // Complete main-thread Paris-Moskau replacement and guarded legacy fallback.
  // One ordinary source moves into the unchanged Worker budget, none is lost.
  "K0002Tlk",
  ...GROPIUS_BAU_PRISM_IDS,
  ...BUNDESRAT_IDS,
  ...ROHWEDDER_HAUS_IDS,
  ...TOPOGRAPHY_TERROR_IDS,
  // These source-bound facade overlays require the actual courts and oblique
  // perimeter beneath them. A permanent far-field box fills the ministry's
  // eleven courts and projects the harbour blocks over the quay/water. Keep
  // their 72 source parts in the first exact batch on both device profiles.
  ...HUMBOLDTHAFEN_BUILDING_IDS,
  ...ECONOMIC_MINISTRY_IDS,
]);

export const DESKTOP_INITIAL_BUILDING_COUNT = 420;
export const MOBILE_INITIAL_BUILDING_COUNT = 160;
/**
 * Desktop retains a fixed exact-detail budget and complete source envelopes.
 * MOBILE_TOTAL_BUILDING_LIMIT remains a historical partition/test constant;
 * mobile production partitions the whole source and uses the moving resident
 * budget in buildingDetailStreaming instead of permanently omitting districts.
 */
export const DESKTOP_TOTAL_BUILDING_LIMIT = 9_000;
export const MOBILE_TOTAL_BUILDING_LIMIT = 3_600;
/**
 * The initial near field stays deliberately small, but retaining forty-two
 * 700-building meshes forever multiplied the LoD2 core from 11 draw calls to
 * more than 250. Five-thousand-building Worker batches remain cheap to
 * deserialize, cap the current payload at two follow-up groups and avoid a
 * single very large GPU upload.
 */
export const PROGRESSIVE_BUILDING_BATCH_SIZE = 5_000;
export const MAX_PROGRESSIVE_BUILDING_BATCHES = 2;
export const PARK_POLYGON_BATCH_SIZE = 320;
export const PAVING_POLYGON_BATCH_SIZE = 100;
export const PROGRESSIVE_WORLD_IDLE_TIMEOUT_MS = 360;
export const PROGRESSIVE_WORLD_FALLBACK_DELAY_MS = 30;
export const PROGRESSIVE_RETRY_DELAYS_MS = [1_000, 4_000, 16_000] as const;
export const PROGRESSIVE_ATTACHMENT_MIN_IDLE_BUDGET_MS = 4;
export const PROGRESSIVE_ATTACHMENT_MAX_DEFERRAL_MS = 900;

export type ProgressiveAttachmentReadiness = {
  critical: boolean;
  idleBudgetMs: number;
  inputPending: boolean;
  interactionActive: boolean;
  queuedForMs: number;
};

/**
 * Visibility previews attach immediately. Exact refinement uses available
 * idle time even while moving; pending input retains priority until deadline.
 */
export function progressiveAttachmentReady({
  critical,
  idleBudgetMs,
  inputPending,
  queuedForMs,
}: ProgressiveAttachmentReadiness): boolean {
  if (critical || queuedForMs >= PROGRESSIVE_ATTACHMENT_MAX_DEFERRAL_MS) {
    return true;
  }
  return (
    !inputPending &&
    idleBudgetMs >= PROGRESSIVE_ATTACHMENT_MIN_IDLE_BUDGET_MS
  );
}

/** A queued batch's deadline belongs to its arrival, never to a retry. */
export function progressiveAttachmentRemainingMs(queuedForMs: number): number {
  return Math.max(0, PROGRESSIVE_ATTACHMENT_MAX_DEFERRAL_MS - Math.max(0, queuedForMs));
}

/**
 * The owner-requested quarters and two long street corridors receive exact
 * desktop LoD2 geometry
 * before equally distant context. The 9,000-building cap is unchanged.
 */
export const DESKTOP_PLACE_DETAIL_ZONE_NAMES = [
  "Pariser Platz",
  "Leipziger Platz",
  "Potsdamer Platz",
  "Tilla-Durieux-Park",
  "Stresemannstraße",
  "Wilhelmstraße",
  "Hauptbahnhof-Umfeld",
] as const;

const DESKTOP_PLACE_DETAIL_ZONE_NAME_SET = new Set<string>(
  DESKTOP_PLACE_DETAIL_ZONE_NAMES,
);
const DESKTOP_PLACE_DETAIL_ZONES = PLAZA_FACADE_DETAIL_ZONES.filter((zone) =>
  DESKTOP_PLACE_DETAIL_ZONE_NAME_SET.has(zone.name),
);

/** Worker-verified source belonging to the retained drawn world. The prism
 * metadata has an empty buildings array. Only individual district JSON strings
 * survive a mobile Worker retirement, with their original ownership checks. */
export type MobileBuildingSource = {
  prisms: PrismPayload;
  packets: ReadonlyMap<string, string>;
  defaultWanted: string[];
  chancelleryCanopySourceV289: boolean;
  moabitMitteV300: boolean;
  westKiezV302: boolean;
  historicDomV288: boolean;
  potsdamerCorridorV288: boolean;
  stationPhotoAdmitted: boolean;
  northPavilionAdmitted: boolean;
};

type ProgressiveWorldWorkerInputBase = {
  /** Exact south-hall replacement committed with the retained main-thread city. */
  hbfCirculationV291?: boolean;
  parliamentInteriorsV295?: boolean;
  parliamentaryDiningV296?: boolean;
  nordbahnhofCuts?: NordbahnhofDrawnCuts;
  waterfrontV296?: boolean;
  potsdamerStationPhoto?: boolean;
  potsdamerNorthPavilion?: boolean;
  moabitMitteV300?: boolean; westKiezV302?: boolean; historicDomV288?: boolean; potsdamerCorridorV288?: boolean; chancelleryCanopySourceV289?: boolean;
  /** Attached scene batches survive suspension and must not be rebuilt. */
  completedBatchIds?: readonly string[];
  /** A settled receipt confirms all surfaces are attached to this retained world. */
  surfacesComplete?: boolean;
  invalidenGroundV371?: boolean;
  initialBuildingCount: number;
  groundUrl: string;
  surfacesUrl: string;
  requestedBatchIds?: readonly string[];
  viewRevision?: number;
  type: "build";
};

export type ProgressiveWorldWorkerInput =
  | (ProgressiveWorldWorkerInputBase & {
      detailProfile: "full";
      groundUrl: string;
      prismUrl: string;
      surfacesUrl: string;
      tunnel: TunnelPortalCourseInput | null;
    })
  | (ProgressiveWorldWorkerInputBase & {
      /** Mobile fetches source in-worker; no large decoded graph is cloned. */
      detailProfile: "mobile";
      surfaceTerrain?: SurfaceTerrain;
      externalRoadFrames?: boolean;
      surfacePreludeComplete?: boolean;
      mobileSource?: MobileBuildingSource;
      prismUrl: string;
      requestedBatchIds?: readonly string[];
      viewRevision?: number;
    });

export type ProgressiveWorldWorkerControl = {
  id: string;
  type: "batch-attached";
} | {
  type: "detail-view";
  requestedBatchIds: readonly string[];
  retainedBatchIds: readonly string[];
  /** Exact district strings newly needed by a resumed mobile worker. */
  buildingPackets?: ReadonlyMap<string, string>;
  viewRevision: number;
};

export type ProgressiveRoadFrameControl =
  | { type: "road-frame"; entry: RoadEntry; bytes: Uint8Array<ArrayBuffer> }
  | { type: "road-end" };

export type ProgressiveRoadStart = { type: "road-start"; terrain: SurfaceTerrain; invalidenGroundV371?: boolean };

export type ProgressiveWorldWorkerMessage =
  | ProgressiveWorldWorkerInput
  | ProgressiveWorldWorkerControl
  | ProgressiveRoadFrameControl;

export type ProgressiveWorldBatchKind = "buildings" | "surfaces";
export type ProgressiveWorldState = "complete" | "failed" | "idle" | "loading" | "waiting";
export type ProgressiveWorldTransition = "none" | "pause" | "resume";
export type ProgressiveWorldStopReason = "complete" | "error" | "pause";

/**
 * Exact road geometry is prepared offline and attached in bounded batches.
 * Raster startup coverage must never become the finished surface model.
 */
export function progressiveHeavyRoadPlatesEnabled(
  _detailProfile: ProgressiveWorldWorkerInput["detailProfile"],
): boolean {
  return true;
}

export type ProgressiveWorldWorkerOutput =
  | {
      build_ms: number;
      id: string;
      kind: ProgressiveWorldBatchKind;
      transferBytes?: number;
      object: TransferObject3D;
      replaces?: string;
      type: "batch";
    }
  | {
      batches: number;
      build_ms: number;
      pretriangulated: boolean;
      type: "complete";
    }
  | { type: "road-ready"; url: string }
  | { type: "roads-complete" }
  | { type: "buildings-settled"; viewRevision: number; mobileSource?: MobileBuildingSource }
  | { type: "settled"; viewRevision: number; mobileSource?: MobileBuildingSource }
  | { message: string; type: "error" };

/**
 * Do not spend several GiB refining a hidden Day world while Minecraft is
 * active. Drawn-mode changes keep the same Worker alive; every arriving batch
 * is materialised for the then-current mode by ThreeViewer.
 */
export function progressiveWorldTransition(
  mode: VisualMode,
  state: ProgressiveWorldState,
): ProgressiveWorldTransition {
  if (mode === "minecraft") {
    // A completed world has released its construction input. Its attached
    // batches must survive a warm desktop mode switch, otherwise returning
    // to Day leaves facade accessories around permanently missing bodies.
    // Mobile family changes dispose their entire viewer separately.
    return state === "loading" ? "pause" : "none";
  }
  return state === "idle" ? "resume" : "none";
}

/**
 * A background tab must not keep constructing transferable city geometry.
 * Pausing retains every attached batch. A visible-tab restart supplies their
 * IDs so the Worker constructs only the still-missing deterministic batches.
 */
export function progressiveWorldVisibilityTransition(
  hidden: boolean,
  state: ProgressiveWorldState,
): ProgressiveWorldTransition {
  if (hidden) return state === "loading" ? "pause" : "none";
  return state === "idle" ? "resume" : "none";
}

export function progressiveWorldStopPolicy(
  reason: ProgressiveWorldStopReason,
): { disposePartialBatches: boolean; nextState: ProgressiveWorldState } {
  switch (reason) {
    case "pause":
      return { disposePartialBatches: false, nextState: "idle" };
    case "error":
      // The bounded exact near field and every successfully received batch are
      // a usable fallback; never replace them with a synchronous rebuild.
      return { disposePartialBatches: false, nextState: "failed" };
    case "complete":
      return { disposePartialBatches: false, nextState: "complete" };
  }
}

/** Keep unavailable Worker APIs/CSP failures outside the preview promise. */
export function tryProgressiveWorkerOperation<T>(
  operation: () => T,
): { ok: true; value: T } | { error: unknown; ok: false } {
  try {
    return { ok: true, value: operation() };
  } catch (error: unknown) {
    return { error, ok: false };
  }
}

/** Release owned batches when their containing world is being disposed. */
export function releaseProgressiveWorldBatches<T>(
  batches: T[],
  dispose: (batch: T) => void,
): void {
  for (const batch of batches.splice(0)) dispose(batch);
}

function centroidDistanceSquared(
  building: PrismBuilding,
  centerX: number,
  centerZ: number,
): number {
  if (building.ring.length === 0) return Number.POSITIVE_INFINITY;
  let x = 0;
  let z = 0;
  for (const point of building.ring) {
    x += point[0] / 10;
    z += point[1] / 10;
  }
  x /= building.ring.length;
  z /= building.ring.length;
  return (x - centerX) ** 2 + (z - centerZ) ** 2;
}

/** Source-dependent landmark facades first, then stable near-to-far context. */
export function prioritizeBuildings(
  buildings: readonly PrismBuilding[],
  center: readonly [number, number] = [317.729, 40.477],
): PrismBuilding[] {
  return buildings
    .map((building, index) => ({
      building,
      required: REQUIRED_INITIAL_SOURCE_PARTS.has(building.id) ? 0 : 1,
      distance: centroidDistanceSquared(building, center[0], center[1]),
      index,
    }))
    .sort((left, right) => left.required - right.required || left.distance - right.distance || left.index - right.index)
    .map(({ building }) => building);
}

function distanceSquaredToZoneAnchor(
  x: number,
  z: number,
  zone: PlazaFacadeDetailZone,
): number {
  const line = zone.anchorLineWorldM;
  if (!line) {
    return (x - zone.centreWorldM[0]) ** 2 + (z - zone.centreWorldM[1]) ** 2;
  }
  const [[startX, startZ], [endX, endZ]] = line;
  const axisX = endX - startX;
  const axisZ = endZ - startZ;
  const lengthSquared = axisX * axisX + axisZ * axisZ;
  if (lengthSquared <= 1e-6) {
    return (x - zone.centreWorldM[0]) ** 2 + (z - zone.centreWorldM[1]) ** 2;
  }
  const amount = Math.min(
    1,
    Math.max(0, ((x - startX) * axisX + (z - startZ) * axisZ) / lengthSquared),
  );
  const anchorX = startX + axisX * amount;
  const anchorZ = startZ + axisZ * amount;
  return (x - anchorX) ** 2 + (z - anchorZ) ** 2;
}

export function isDesktopPlaceDetailBuilding(
  building: PrismBuilding,
): boolean {
  if (building.ring.length === 0) return false;
  let x = 0;
  let z = 0;
  for (const point of building.ring) {
    x += point[0] / 10;
    z += point[1] / 10;
  }
  x /= building.ring.length;
  z /= building.ring.length;
  return DESKTOP_PLACE_DETAIL_ZONES.some(
    (zone) => distanceSquaredToZoneAnchor(x, z, zone) <= zone.radiusM ** 2,
  );
}

type SpatialBuilding = {
  building: PrismBuilding;
  index: number;
  x: number;
  z: number;
};

function spatialBuilding(building: PrismBuilding, index: number): SpatialBuilding {
  if (building.ring.length === 0) {
    return { building, index, x: 0, z: 0 };
  }
  let x = 0;
  let z = 0;
  for (const point of building.ring) {
    x += point[0] / 10;
    z += point[1] / 10;
  }
  return {
    building,
    index,
    x: x / building.ring.length,
    z: z / building.ring.length,
  };
}

function splitSpatialEntries(
  entries: SpatialBuilding[],
  batchCount: number,
): SpatialBuilding[][] {
  if (batchCount <= 1 || entries.length <= 1) return [entries];
  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minZ = Number.POSITIVE_INFINITY;
  let maxZ = Number.NEGATIVE_INFINITY;
  for (const entry of entries) {
    minX = Math.min(minX, entry.x);
    maxX = Math.max(maxX, entry.x);
    minZ = Math.min(minZ, entry.z);
    maxZ = Math.max(maxZ, entry.z);
  }
  const axis: "x" | "z" = maxX - minX >= maxZ - minZ ? "x" : "z";
  entries.sort(
    (left, right) =>
      left[axis] - right[axis] ||
      left[axis === "x" ? "z" : "x"] -
        right[axis === "x" ? "z" : "x"] ||
      left.index - right.index,
  );
  const leftBatchCount = Math.floor(batchCount / 2);
  const leftSize = Math.round(
    (entries.length * leftBatchCount) / batchCount,
  );
  return [
    ...splitSpatialEntries(entries.slice(0, leftSize), leftBatchCount),
    ...splitSpatialEntries(
      entries.slice(leftSize),
      batchCount - leftBatchCount,
    ),
  ];
}

/** Compact exact batches let Three.js cull off-camera districts as a unit. */
export function spatialBuildingBatches(
  buildings: readonly PrismBuilding[],
  batchSize: number,
  center: readonly [number, number] = [317.729, 40.477],
): PrismBuilding[][] {
  if (buildings.length === 0) return [];
  const boundedBatch = Math.max(1, Math.floor(batchSize));
  const batchCount = Math.ceil(buildings.length / boundedBatch);
  return splitSpatialEntries(
    buildings.map(spatialBuilding),
    batchCount,
  )
    .sort((left, right) => {
      const nearest = (batch: SpatialBuilding[]): number =>
        batch.reduce(
          (distance, entry) =>
            Math.min(
              distance,
              (entry.x - center[0]) ** 2 + (entry.z - center[1]) ** 2,
            ),
          Number.POSITIVE_INFINITY,
        );
      return nearest(left) - nearest(right) || left[0].index - right[0].index;
    })
    .map((batch) => batch.map(({ building }) => building));
}

export function splitProgressiveBuildings(
  buildings: readonly PrismBuilding[],
  initialCount: number,
  batchSize = PROGRESSIVE_BUILDING_BATCH_SIZE,
  totalLimit = Number.POSITIVE_INFINITY,
  prioritizePlaceDetail = false,
): {
  initial: PrismBuilding[];
  omitted: PrismBuilding[];
  remaining: PrismBuilding[][];
} {
  const boundedTotal = Math.max(
    0,
    Math.min(buildings.length, Math.floor(totalLimit)),
  );
  const sourceCompleteOrder = prioritizeBuildings(buildings);
  const boundedInitial = Math.max(
    0,
    Math.min(boundedTotal, Math.floor(initialCount)),
  );
  const initial = sourceCompleteOrder.slice(0, boundedInitial);
  const candidates = sourceCompleteOrder.slice(boundedInitial);
  const requestedPlaceBuildings: PrismBuilding[] = [];
  const contextBuildings: PrismBuilding[] = [];
  if (prioritizePlaceDetail) {
    for (const building of candidates) {
      (isDesktopPlaceDetailBuilding(building)
        ? requestedPlaceBuildings
        : contextBuildings
      ).push(building);
    }
  }
  const detailFirst = prioritizePlaceDetail
    ? [...requestedPlaceBuildings, ...contextBuildings]
    : candidates;
  const selectedCount = boundedTotal - boundedInitial;
  const selected = detailFirst.slice(0, selectedCount);
  const omitted = detailFirst.slice(selectedCount);
  const boundedBatch = Math.max(1, Math.floor(batchSize));
  const remaining = spatialBuildingBatches(
    selected,
    boundedBatch,
  );
  return {
    initial,
    omitted,
    remaining,
  };
}

export function surfaceFamilyPayload(
  source: SurfacePayload,
  family:
    | "asphalt"
    | "earth"
    | "metal"
    | "parks"
    | "paving"
    | "sand"
    | "water"
    | "wood",
): SurfacePayload {
  const roadFamily = family !== "parks" && family !== "water";
  return {
    ...source,
    lane_markings: family === "asphalt" ? source.lane_markings : [],
    parks: family === "parks" ? source.parks : [],
    roads: roadFamily
      ? (source.roads ?? []).filter((road) => road.kind === family)
      : [],
    scrub_points: family === "parks" ? source.scrub_points : [],
    sunken_walls: family === "water" ? source.sunken_walls : [],
    water: family === "water" ? source.water : [],
  };
}

/**
 * Large park unions are the Worker's remaining transient-memory spike. Keep
 * the exact same source polygons and scrub samples, but stream the draped lawn
 * plates in smaller chunks so Earcut/Tessellate never own the whole Tiergarten
 * surface family at once. Scrub samples are independent of polygon batches and
 * are emitted exactly once with the first park batch.
 */
export function splitParkSurfaceFamily(
  source: SurfacePayload,
  batchSize = PARK_POLYGON_BATCH_SIZE,
): SurfacePayload[] {
  const isolated = surfaceFamilyPayload(source, "parks");
  const parks = isolated.parks ?? [];
  const boundedBatch = Math.max(1, Math.floor(batchSize));
  if (parks.length === 0) {
    return (isolated.scrub_points ?? []).length > 0
      ? [{ ...isolated, parks: [], scrub_points: isolated.scrub_points }]
      : [];
  }
  const batches: SurfacePayload[] = [];
  for (let offset = 0; offset < parks.length; offset += boundedBatch) {
    batches.push({
      ...isolated,
      parks: parks.slice(offset, offset + boundedBatch),
      scrub_points: offset === 0 ? isolated.scrub_points : [],
    });
  }
  return batches;
}

/**
 * Preserve every source polygon while bounding the transient tessellation of
 * an already partitioned road family. Paving has no kerb side effects, so its
 * source-order chunks are visually and geometrically identical to the former
 * one-shot plate, apart from harmless duplicated seam vertices.
 */
export function splitRoadSurfaceFamily(
  source: SurfacePayload,
  family: "paving",
  batchSize = PAVING_POLYGON_BATCH_SIZE,
): SurfacePayload[] {
  const isolated = surfaceFamilyPayload(source, family);
  const roads = isolated.roads ?? [];
  const boundedBatch = Math.max(1, Math.floor(batchSize));
  const batches: SurfacePayload[] = [];
  for (let offset = 0; offset < roads.length; offset += boundedBatch) {
    batches.push({
      ...isolated,
      roads: roads.slice(offset, offset + boundedBatch),
    });
  }
  return batches;
}
