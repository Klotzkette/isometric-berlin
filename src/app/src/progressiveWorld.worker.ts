import { applyMittePathLawnV375, loadMittePathLawnsV375 } from "./MittePathLawnV375";
import { admitsSimsonGroundV375 } from "./simsonGroundGuardV375";
import { applySimsonCutsV375 } from "./simsonSurfaceCutsV375";
import { correctGardenPrismsV358 } from "./LehrterGardenPayloadV358";
import { canReplacePotsdamerNorthPavilion } from "./PotsdamerPavilionOwnership";
import { admitsChancelleryCanopySourceV289 } from "./ChancelleryCanopySourceV289Ownership";
import { matchesBerlinHistoricDomOwnersV288 } from "./BerlinHistoricCoreV288Ownership";
import { admitsPotsdamerCorridorCoreV288 } from "./PotsdamerCorridorV288Ownership";
import { Group } from "three";
import { canReplacePotsdamerSouthStationPhoto } from "./potsdamerStationPhotoOwnership";
import { compactStaticGeometry } from "./compactStaticGeometry";
import { ProgressiveRoadFrameWorker } from "./progressiveRoadFrameWorker";
import { decodeRoadFrame, visitBinaryRoadFrames } from "./binaryRoadBatchesV376";
import { binaryRestoredRoadUrl, createRestoredRoadBatch, createRestoredRoadSurfaceBatches, roadTerrainAt } from "./restoredRoadSurfaces";

import {
  createProgressiveCityBuildings,
  createSmoothSurfaces,
  isInvalidenParkBasinV371,
  type PrismPayload,
  type SurfacePayload,
} from "./IsometricCityWorld";
import { smoothGroundTopSampler, WATER_TOP_Y } from "./terrainPayload";
import type { VoxelPayload } from "./MinecraftVoxelWorld";
import type { SurfaceTerrain } from "./surfaceTerrain";
import {
  splitProgressiveBuildings,
  splitParkSurfaceFamily,
  surfaceFamilyPayload,
  type MobileBuildingSource,
  type ProgressiveWorldWorkerInput,
  type ProgressiveWorldWorkerMessage,
  type ProgressiveWorldWorkerOutput,
} from "./progressiveWorld";
import { BuildingDetailWorker } from "./buildingDetailWorker";
import { PackedBuildingDistrictStore } from "./packedBuildingDistrictStore";
import {
  buildingDetailProfile, buildingDetailDistricts, selectBuildingDetailDistricts,
} from "./buildingDetailStreaming";
import { serializeObject3DForTransfer } from "./transferableObject3D";

type WorkerScope = {
  onmessage: ((event: MessageEvent<ProgressiveWorldWorkerMessage>) => void) | null;
  postMessage: (message: ProgressiveWorldWorkerOutput, transfer?: Transferable[]) => void;
};

const workerScope = self as unknown as WorkerScope;
const attachedBatchResolvers = new Map<string, () => void>();
const attachedBatchPromises = new Map<string, Promise<void>>();
let mobileDetailWorker: BuildingDetailWorker | undefined;
let resumedPackets: Map<string, string> | undefined;
let activeRoadFrames: ProgressiveRoadFrameWorker | undefined;
let latestMobileView: Extract<ProgressiveWorldWorkerMessage, { type: "detail-view" }> | undefined;

function removeEmptyGroups(root: Group): void {
  for (const child of [...root.children]) {
    if (child instanceof Group) {
      removeEmptyGroups(child);
      if (child.children.length === 0) root.remove(child);
    }
  }
}

function postBatch(
  root: Group,
  kind: "buildings" | "surfaces",
  id: string,
  startedAt: number,
  replaces?: string,
): Promise<void> {
  removeEmptyGroups(root);
  root.traverse(compactStaticGeometry);
  const { object, transfers } = serializeObject3DForTransfer(root);
  const attached = new Promise<void>((resolve) => {
    attachedBatchResolvers.set(id, () => {
      attachedBatchPromises.delete(id);
      resolve();
    });
  });
  attachedBatchPromises.set(id, attached);
  workerScope.postMessage(
    {
      build_ms: performance.now() - startedAt,
      id,
      kind,
      object,
      transferBytes: transfers.reduce((size, buffer) => size + buffer.byteLength, 0),
      replaces,
      type: "batch",
    },
    transfers,
  );
  // The transferred ArrayBuffers are detached now. Drop the Worker-side scene
  // graph immediately instead of retaining thousands of empty BufferAttribute
  // wrappers until a later pressure-triggered GC cycle.
  root.clear();
  // Each of the two serial producers waits only for its own attachment. A
  // delayed surface ACK must not stall the building lane (or vice versa).
  // This bounds transfers to one packet per lane and two packets in total.
  // Return the receipt directly. The serialized descriptor graph and detached
  // views leave this stack even when a slow GPU keeps the producer paused.
  return attached;
}

async function waitForAttachedBatches(): Promise<void> {
  await Promise.all(attachedBatchPromises.values());
}

/** Give message delivery and garbage collection a turn between large batches. */
function yieldWorker(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function loadPrismPayload(url: string): Promise<PrismPayload> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`LoD2 prism payload failed with HTTP ${response.status}`);
  }
  const payload = (await response.json()) as PrismPayload;
  if (
    !payload ||
    !Array.isArray(payload.buildings) ||
    !Array.isArray(payload.classes)
  ) {
    throw new Error("LoD2 prism payload is incomplete");
  }
  return correctGardenPrismsV358(payload);
}

async function loadJsonResponse(url: string, label: string): Promise<Response> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${label} payload failed with HTTP ${response.status}`);
  }
  return response;
}

async function loadSurfaceTerrain(url: string): Promise<SurfaceTerrain> {
  const response = await loadJsonResponse(url, "Ground context");
  const source = await response.json() as VoxelPayload;
  source.ground_rows = [];
  const { cell_m, grid, ground_height, water_top_y_m } = source;
  return { cell_m, grid, ground_height, water_top_y_m };
}

function externalRoadUrl(input: ProgressiveWorldWorkerInput): string | undefined {
  return input.detailProfile === "mobile" && input.surfaceTerrain && input.externalRoadFrames ? binaryRestoredRoadUrl() : undefined;
}

async function buildSurfacePrelude(
  input: ProgressiveWorldWorkerInput, completedBatchIds: ReadonlySet<string>,
  ground: SurfaceTerrain, surfacesResponse: Response, simson: boolean,
): Promise<void> {
  const surfaces = (await surfacesResponse.json()) as SurfacePayload;
  const terrainSample = smoothGroundTopSampler(ground);
  const terrainAt = (x: number, z: number): number =>
    terrainSample(
      x / ground.cell_m - ground.grid.min_x_idx,
      z / ground.cell_m - ground.grid.min_z_idx,
    );
  const waterTop = ground.water_top_y_m ?? WATER_TOP_Y;
  const bankY = waterTop + 5.35;
  const streamedRoadKinds = new Set(["sand", "earth", "wood", "metal"]);
  const roadsByKind = new Map<
    string,
    NonNullable<SurfacePayload["roads"]>
  >();
  for (const road of surfaces.roads ?? []) {
    const kind = road.kind;
    if (!kind || !streamedRoadKinds.has(kind)) continue;
    const family = roadsByKind.get(kind);
    if (family) family.push(road);
    else roadsByKind.set(kind, [road]);
  }
  surfaces.roads = [];
  const postSurfacePayload = async (
    payload: SurfacePayload,
    id: string,
  ): Promise<void> => {
    if (completedBatchIds.has(id)) return;
    const startedAt = performance.now();
    const root = createSmoothSurfaces(
      payload,
      waterTop,
      bankY,
      terrainAt,
      { excludeDistrictMarkings: true, invalidenGroundV371: input.invalidenGroundV371, parliamentaryDiningV296:input.parliamentaryDiningV296, waterfrontV296:input.waterfrontV296 },
    );
    if (simson && id.startsWith("surface-parks-")) {
      applyMittePathLawnV375(root, await loadMittePathLawnsV375());
    }
    if (simson) applySimsonCutsV375(root,id);
    await postBatch(root, "surfaces", id, startedAt);
  };
  const postSurface = async (
    family: Parameters<typeof surfaceFamilyPayload>[1],
  ): Promise<void> => {
    const payload = surfaceFamilyPayload(surfaces, family);
    if (family === "water" && input.invalidenGroundV371) {
      payload.water = payload.water.filter(surface => !isInvalidenParkBasinV371(surface));
      payload.sunken_walls = payload.sunken_walls?.filter(wall => wall.name !== "Sinkende Mauer");
    }
    const roadBatch = roadsByKind.get(family);
    if (roadBatch) payload.roads = roadBatch;
    await postSurfacePayload(payload, `surface-${family}`);
    if (roadBatch) roadBatch.length = 0;
    if (family === "water") {
      surfaces.water = [];
      surfaces.sunken_walls = [];
    }
  };

  // Mobile installs the exact whole water family before opening its curtain.
  // Desktop retains the same globally aware family in this worker.
  if (input.detailProfile === "full") await postSurface("water");
  surfaces.water = [];
  surfaces.sunken_walls = [];
  for (const [index, payload] of splitParkSurfaceFamily(
    surfaces,
  ).entries()) {
    await postSurfacePayload(payload, `surface-parks-${index + 1}`);
    await yieldWorker();
  }
  surfaces.parks = [];
  surfaces.scrub_points = [];
  await postSurface("sand");
  await postSurface("earth");
  await postSurface("wood");
  await postSurface("metal");
  const markingPayload = surfaceFamilyPayload(surfaces, "asphalt");
  markingPayload.roads = [];
  await postSurfacePayload(markingPayload, "surface-lane-markings");
  surfaces.lane_markings = [];
  await yieldWorker();
}

/** The heavyweight worker can resume past completed parks and markings, or fall
 * back to its direct street reader without repeating any attached geometry. */
async function buildSurfaceFamilies(
  input: ProgressiveWorldWorkerInput,
  completedBatchIds: ReadonlySet<string>,
): Promise<void> {
  const mobile = input.detailProfile === "mobile" ? input : undefined;
  const [ground, surfacesResponse] = await Promise.all([
    mobile?.surfaceTerrain ?? loadSurfaceTerrain(input.groundUrl),
    mobile?.surfacePreludeComplete ? undefined : loadJsonResponse(input.surfacesUrl, "Surface polygon"),
  ]);
  const simson = admitsSimsonGroundV375(ground);
  if (surfacesResponse) await buildSurfacePrelude(input, completedBatchIds, ground, surfacesResponse, simson);
  const url = externalRoadUrl(input);
  if (url) {
    activeRoadFrames = new ProgressiveRoadFrameWorker();
    try {
      await activeRoadFrames.run(ground, input.invalidenGroundV371,
        () => workerScope.postMessage({ type: "road-ready", url }),
        (root, id, started) => postBatch(root, "surfaces", id, started));
    } finally {
      activeRoadFrames = undefined;
    }
    await waitForAttachedBatches();
    return;
  }
  let roadStartedAt = performance.now();
  const emit = async (id: string, root: Group) => {
    if (simson) applySimsonCutsV375(root, id);
    await postBatch(root, "surfaces", id, roadStartedAt);
    await yieldWorker();
    roadStartedAt = performance.now();
  };
  const fullRoadUrl = !mobile && binaryRestoredRoadUrl();
  if (fullRoadUrl) {
    const response = await fetch(fullRoadUrl);
    if (!response.ok) throw new Error(`Exact street data failed with HTTP ${response.status}`);
    if (!response.body) throw new Error("Exact street data has no readable body");
    const terrainAt = roadTerrainAt(ground);
    await visitBinaryRoadFrames(response.body, completedBatchIds, async (entry, frame) => {
      const batch = await decodeRoadFrame(entry, frame);
      await emit(batch.id, createRestoredRoadBatch(batch, terrainAt, input.invalidenGroundV371));
    });
  } else {
    for await (const { id, root } of createRestoredRoadSurfaceBatches(ground, completedBatchIds, input.invalidenGroundV371)) {
      await emit(id, root);
    }
  }
  await waitForAttachedBatches();
}

import { admitsMoabitMitteV300Core } from "./MoabitMitteV300Ownership";
import { admitsWestKiezV302Core } from "./WestKiezV302CoreOwnership";

async function readBuildingSource(input: ProgressiveWorldWorkerInput): Promise<MobileBuildingSource> {
  const prisms = await loadPrismPayload(input.prismUrl);
  const chancelleryCanopySourceV289 = input.chancelleryCanopySourceV289 === true && admitsChancelleryCanopySourceV289(prisms);
  const moabitMitteV300=input.moabitMitteV300===true&&admitsMoabitMitteV300Core(prisms);
  const westKiezV302=input.westKiezV302===true&&admitsWestKiezV302Core(prisms);
  const historicDomV288 = input.historicDomV288 === true && matchesBerlinHistoricDomOwnersV288(prisms.buildings);
  const potsdamerCorridorV288 = input.potsdamerCorridorV288 === true && admitsPotsdamerCorridorCoreV288(prisms);
  const stationPhotoAdmitted = input.potsdamerStationPhoto === true &&
    canReplacePotsdamerSouthStationPhoto(prisms.buildings);
  const northPavilionAdmitted = input.potsdamerNorthPavilion === true &&
    canReplacePotsdamerNorthPavilion(prisms.buildings);
  const profile = buildingDetailProfile(input.detailProfile);
  const partition = splitProgressiveBuildings(
    prisms.buildings, input.initialBuildingCount, profile.batchSize, Number.POSITIVE_INFINITY,
  );
  prisms.buildings = [];
  partition.initial.length = 0;
  const defaultWanted = selectBuildingDetailDistricts(
    buildingDetailDistricts(partition.remaining), [317.729, 40.477], undefined,
    { profile: input.detailProfile },
  );
  const batches = new PackedBuildingDistrictStore(partition.remaining);
  return { prisms, packets: batches.packets, defaultWanted, chancelleryCanopySourceV289,
    moabitMitteV300, westKiezV302, historicDomV288, potsdamerCorridorV288, stationPhotoAdmitted, northPavilionAdmitted };
}

async function build(input: ProgressiveWorldWorkerInput): Promise<void> {
  const completedBatchIds = new Set(input.completedBatchIds ?? []);
  const initialView = {
    type: "detail-view" as const,
    requestedBatchIds: input.requestedBatchIds ?? [],
    retainedBatchIds: [...completedBatchIds],
    viewRevision: input.viewRevision ?? 0,
  };
  latestMobileView = initialView;
  const restored = input.detailProfile === "mobile" ? input.mobileSource : undefined;
  // Structured clone gave this realm its own packet map. Keep that same
  // instance for builds, dropping strings as the camera leaves districts.
  resumedPackets = restored?.packets instanceof Map ? restored.packets : undefined;
  const source = restored ?? await readBuildingSource(input);
  const { prisms, packets, defaultWanted, chancelleryCanopySourceV289, moabitMitteV300, westKiezV302,
    historicDomV288, potsdamerCorridorV288, stationPhotoAdmitted, northPavilionAdmitted } = source;
  let sendSource = input.detailProfile === "mobile" && !restored;
  const reportsBuildingLane = !input.surfacesComplete && !!externalRoadUrl(input);
  await yieldWorker();
  let surfacesReady = false;
  let failed = false;
  let settledRevision: number | undefined;
  let publishedRevision: number | undefined;
  const publishSettled = (): void => {
    if (failed || !surfacesReady || settledRevision === undefined ||
        settledRevision !== latestMobileView?.viewRevision ||
        settledRevision === publishedRevision) return;
    publishedRevision = settledRevision;
    workerScope.postMessage(sendSource
      ? { type: "settled", viewRevision: settledRevision, mobileSource: source }
      : { type: "settled", viewRevision: settledRevision });
    sendSource = false;
  };
  mobileDetailWorker = new BuildingDetailWorker({
    build: async (id) => {
      const startedAt = performance.now();
      const buildings = PackedBuildingDistrictStore.read(packets, id);
      const root = createProgressiveCityBuildings(prisms, {
        buildings, includeContext: false, smoothSurfaces: null,
        // Never retire this source when its main-thread replacement was rejected.
        hbfCirculationV291: input.hbfCirculationV291 === true,
        parliamentInteriorsV295: input.parliamentInteriorsV295 === true,
        parliamentaryDiningV296: input.parliamentaryDiningV296,
        waterfrontV296: input.waterfrontV296,
        nordbahnhofCuts: input.nordbahnhofCuts,
        potsdamerNorthPavilion: northPavilionAdmitted,
        moabitMitteV300, westKiezV302, potsdamerStationPhoto: stationPhotoAdmitted, historicDomV288, potsdamerCorridorV288, chancelleryCanopySourceV289,
        architectureV241: true, northernSitesV266: true, chariteBridgesV265: true, golgathaV270: true, tachelesFrontsV270: true, technikmuseumV272: true, tiergartenWerkhofV275: true, steppengartenShelterV283: true, bayerCampusV277: true, lehrterV277: true, rkiMoabitV277: true, verkehrskanzelV276: true, zooWestV276: true, zooHousesV282: true, operaTheatresV274: true, moabitLandmarksV269: true, tempodromAnhalterV266: true,
        includeLegacyChariteFacade: false,
        includeLegacyHungarianEnvelope: false,
        includeLegacyTownhallEnvelopes: false,
        includeLegacyDistrictCourtEnvelopes: false,
        includeLegacySchlossplatzEnvelopes: false,
        includeLegacyColonnadesEnvelopes: false,
        includeLegacyWeddingStationRoof: false,
      });
      buildings.length = 0;
      await postBatch(root, "buildings", id, startedAt,
        id.replace("buildings-", "buildings-preview-"));
      await yieldWorker();
    },
    settled: (viewRevision) => {
      settledRevision = viewRevision;
      if (reportsBuildingLane && viewRevision === latestMobileView?.viewRevision) {
        workerScope.postMessage(sendSource
          ? { type: "buildings-settled", viewRevision, mobileSource: source }
          : { type: "buildings-settled", viewRevision });
        sendSource = false;
      }
      publishSettled();
    },
    failed: (error) => {
      failed = true;
      workerScope.postMessage({ type: "error", message: error instanceof Error ? error.message : String(error) });
    },
  });
  const view = latestMobileView;
  mobileDetailWorker.update(
    view === initialView && !view.requestedBatchIds.length ? defaultWanted : view.requestedBatchIds,
    view.retainedBatchIds, view.viewRevision,
  );
  try {
    // Retained surface geometry never expires with camera-selected buildings.
    // A settled world needs no repeated JSON/road decoding after suspension.
    if (!input.surfacesComplete) await buildSurfaceFamilies(input, completedBatchIds);
    surfacesReady = true;
    publishSettled();
  } catch (error) {
    failed = true;
    mobileDetailWorker.stop();
    throw error;
  }
}

workerScope.onmessage = (event): void => {
  if (event.data.type === "road-frame" || event.data.type === "road-end") {
    activeRoadFrames?.accept(event.data);
    return;
  }
  if (event.data.type === "detail-view") {
    if (latestMobileView && event.data.viewRevision < latestMobileView.viewRevision) return;
    if (resumedPackets && event.data.buildingPackets) {
      const wanted = new Set(event.data.requestedBatchIds);
      for (const id of event.data.retainedBatchIds) wanted.delete(id);
      for (const id of resumedPackets.keys()) {
        if (!wanted.has(id)) resumedPackets.delete(id);
      }
      for (const [id, packet] of event.data.buildingPackets) resumedPackets.set(id, packet);
    }
    latestMobileView = event.data;
    mobileDetailWorker?.update(event.data.requestedBatchIds,
      event.data.retainedBatchIds, event.data.viewRevision);
    return;
  }
  if (event.data.type === "batch-attached") {
    const resolve = attachedBatchResolvers.get(event.data.id);
    if (resolve) {
      attachedBatchResolvers.delete(event.data.id);
      resolve();
    }
    return;
  }
  if (event.data.type !== "build") return;
  void build(event.data).catch((error: unknown) => {
    workerScope.postMessage({
      message: error instanceof Error ? error.message : String(error),
      type: "error",
    });
  });
};
