import { claimAttachedArrivalRoads } from "../../src/arrivalRoadViewV376";
import { bindHbfForecourtFinishV354 } from "../../src/HbfForecourtFinishV354";
import { bindGroundFinishV348 } from "../../src/GroundFinishV348";
import { createWaterRipplesV348 } from "../../src/WaterRipplesV348";
import { showArrivalPavingPreviewV376, takeMittePathPreviewV375 } from "../../src/mittePathArrivalV375";
import { compactStaticGeometry } from "../../src/compactStaticGeometry";
import type { ArrivalRoadV376, createArrivalRoadViewV376 } from "../../src/arrivalRoadViewV376";
import { createMobileProgressiveWorker } from "../../src/mobileProgressiveWorker";
import { resumedBuildingWorker, setWorkerMessageErrorHandler } from "../../src/resumedBuildingWorker";
import { createMobileRoadDemand } from "../../src/mobileRoadDemand";
import { ProgressiveRoadFrameSource } from "../../src/progressiveRoadFrameSource";
import { createVisibleArrivalRoads } from "../../src/visibleArrivalRoads";
import { interleaveStaticGeometry } from "../../src/interleaveStaticGeometry";
import { retainedBuildingDetailIds } from "../../src/buildingDetailResidency";
import { cutRosenthalerPresentationV228 } from "../../src/RosenthalerSurfaceAperturesV228";
import { cutUbahnPresentationV261 } from "../../src/UbahnSurfaceAperturesV261";
import { cutUbahnPresentationV281 } from "../../src/UbahnSurfaceAperturesV281";
import ts from "typescript";
import {
  Group, InstancedMesh, Line, LineSegments, Material, Matrix4, Mesh, Points, Texture,
  type Object3D,
} from "three";
import { setIsoNightPresentation } from "../../src/IsometricCityWorld";
import {
  hideReplacedBuildingPreview, restoreBuildingPreview,
} from "../../src/progressiveBuildingCoverage";
import {
  progressiveWorldStopPolicy,
  PROGRESSIVE_RETRY_DELAYS_MS,
  tryProgressiveWorkerOperation, type ProgressiveWorldWorkerOutput,
  type ProgressiveWorldState, type ProgressiveWorldWorkerInput,
} from "../../src/progressiveWorld";
import {
  deserializeTransferredObject3D, objectMaterialsIncludingTransferredAlternates,
} from "../../src/transferableObject3D";
import {
  createMinecraftMaterialState, disposeMinecraftMaterialState,
  releaseMinecraftMaterialBindings,
} from "../../src/visual-modes/minecraft/materialMode";
import { selectBuildingDetailDistricts, type BuildingDetailDistrict } from "../../src/buildingDetailStreaming";
import type { VisualMode } from "../../src/visualMode";

type AttachMessage = Exclude<ProgressiveWorldWorkerOutput, { type: "error" }>;
type ArrivalHooks = Parameters<typeof createArrivalRoadViewV376>[0];
type ArrivalMessage = ArrivalRoadV376 & { type: "arrival"; kind: "surfaces" };

/**
 * Execute the actual viewer attachment/pause/failure functions. Only unrelated
 * UI invalidation, sign registration and environmental presentation are inert;
 * transfer decoding, relighting, preview visibility and resource disposal run
 * their production implementations without a browser/GPU.
 */
export function progressiveCoverageHost(
  source: string,
  isoWorld: Group,
  coarsePointer = true,
  deferBacking = false,
) {
  const names = [
    "cancelScheduledProgressiveAttachment", "clearProgressiveAttachmentQueue",
    "cancelScheduledProgressiveWorld", "cancelIdleWorkerRetirement", "retireSettledMobileWorker", "failProgressiveWorld",
    "scheduleProgressiveRetry", "cancelProgressiveRetry", "resumeProgressiveRetry",
    "markProgressiveWorldUnavailable", "stopProgressiveWorld", "terminateProgressiveWorker",
    "startProgressiveWorld", "prepareArrivalRoadViewV376",
    "attachProgressiveWorldMessage", "acknowledgeParkedBatch", "releaseBuiltWorldPayloads",
    "disposeObject3D", "updateMobileBuildingDetails", "invalidateScenePresentation",
  ];
  const parsed = ts.createSourceFile("ThreeViewer.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const declarations = names.map((name) => {
    const node = parsed.statements.find((entry) => ts.isFunctionDeclaration(entry) && entry.name?.text === name);
    if (!node) throw new Error(`Missing production function ${name}`);
    return node.getText(parsed).replace(/^export\s+/, "")
      .replaceAll("import.meta.url", JSON.stringify("https://fixture.invalid/ThreeViewer.tsx"));
  });
  const compiled = ts.transpileModule(declarations.join("\n"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const warnings: string[] = [];
  const acknowledged: string[] = [];
  const builds: ProgressiveWorldWorkerInput[] = [];
  const views: unknown[] = [];
  let terminated = 0, scheduled = 0;
  let failAcknowledgement = false;
  const createWorker = () => Object.assign(new EventTarget(), {
    terminate: () => { terminated += 1; },
    postMessage: (message: ProgressiveWorldWorkerInput | { id: string; type: "batch-attached" }) => {
      if (message.type === "build") {
        builds.push(message);
        return;
      }
      if ((message as { type: string }).type === "detail-view") { views.push(message); return; }
      if (failAcknowledgement) throw new Error("Worker already closed");
      acknowledged.push(message.id);
    },
  });
  let worker = createWorker();
  const document = { hidden: false };
  const timers = new Map<number, { run: () => void; delay: number }>();
  let nextTimer = 0;
  const pendingBacking: Array<() => void> = [];
  const bindings = {
    claimAttachedArrivalRoads, createMobileProgressiveWorker, resumedBuildingWorker, setWorkerMessageErrorHandler, createMobileRoadDemand, ProgressiveRoadFrameSource, Matrix4,
    createArrivalRoadViewV376: (hooks: ArrivalHooks) => hooks, createVisibleArrivalRoads,
    parkCompletedGeometry: () => ({ then: (ready: () => void) => { if (deferBacking) pendingBacking.push(ready); else ready(); } }),
    interleaveStaticGeometry, compactStaticGeometry, takeMittePathPreviewV375, showArrivalPavingPreviewV376,
    bindHbfForecourtFinishV354, bindGroundFinishV348, createWaterRipplesV348,
    potsdamerRoutesByWorld: new WeakMap(), currentNordbahnhofPlan: () => undefined,
    cutRosenthalerPresentationV228, cutUbahnPresentationV261, cutUbahnPresentationV281,
    Group, InstancedMesh, Line, LineSegments, Material, Mesh, Points, Texture,
    setIsoNightPresentation, hideReplacedBuildingPreview, restoreBuildingPreview, selectBuildingDetailDistricts, retainedBuildingDetailIds,
    buildingDetailViewPoints: () => [],
    progressiveWorldStopPolicy,
    tryProgressiveWorkerOperation, deserializeTransferredObject3D,
    objectMaterialsIncludingTransferredAlternates, releaseMinecraftMaterialBindings,
    collectFarZoomAntiFlickerTargets: () => {},
    appendFarZoomAntiFlickerTargets: () => {},
    forgetFarZoomAntiFlickerTargets: () => {},
    assignStableInkRenderOrder: () => {},
    updateBerlinerEnsembleRoofSign: () => {},
    registerBerlinerEnsembleRoofSignTargets: () => {},
    setEnvironmentalPresentation: () => {},
    scheduleProgressiveAttachment: () => {}, scheduleProgressiveWorld: () => { scheduled++; },
    isoWorldIntentActive: (state: { lightingMode: VisualMode }) => state.lightingMode !== "minecraft",
    Worker: function () { worker = createWorker(); return worker; },
    URL, document,
    PROGRESSIVE_WORLD_WARNING: "coverage worker unavailable",
    PROGRESSIVE_RETRY_DELAYS_MS,
    setTimeout: (run: () => void, delay: number) => {
      timers.set(++nextTimer, { run, delay });
      return nextTimer;
    },
    clearTimeout: (id: number) => timers.delete(id),
    performance: { clearMarks: () => {}, mark: () => {}, now: () => performance.now() },
  };
  const functions = new Function(...Object.keys(bindings), `${compiled}; return { ${names.join(", ")} };`)(
    ...Object.values(bindings),
  ) as {
    prepareArrivalRoadViewV376: (runtime: unknown, source: object, invaliden: boolean, warn: (message: string) => void) => ArrivalHooks;
    attachProgressiveWorldMessage: (runtime: unknown, worker: unknown, message: AttachMessage | ArrivalMessage, warn: (message: string) => void) => Promise<void>;
    stopProgressiveWorld: (runtime: unknown) => void;
    startProgressiveWorld: (runtime: unknown, warn: (message: string) => void) => void;
    failProgressiveWorld: (runtime: unknown, worker: unknown, warn: (message: string) => void) => void;
    markProgressiveWorldUnavailable: (runtime: unknown, warn: (message: string) => void) => void;
    cancelProgressiveRetry: (runtime: unknown) => void;
    resumeProgressiveRetry: (runtime: unknown, warn: (message: string) => void) => void;
    disposeObject3D: (runtime: unknown, root: Object3D) => void;
    updateMobileBuildingDetails: (runtime: unknown, time: number, warn: (message: string) => void) => void;
  };
  let deferredStarts = 0;
  const runtime = {
    disposed: false, loadSignal: new AbortController().signal,
    camera: { position: { x: 0, z: 0 } },
    controls: { target: { x: 0, z: 0 } },
    pedestrian: { enabled: false },
    mobileBuildingDistricts: undefined as readonly BuildingDetailDistrict[] | undefined,
    mobileBuildingWanted: undefined as readonly string[] | undefined,
    mobileBuildingLastUsed: undefined as Map<string, number> | undefined,
    mobileBuildingViewRevision: undefined as number | undefined,
    mobileBuildingLastView: undefined as {x: number; z: number; at: number} | undefined,
    isoWorld, voxelWorld: null,
    coarsePointer,
    lightingMode: "day" as VisualMode,
    nightLightsOn: true,
    progressiveWorldWorker: worker as typeof worker | undefined,
    progressiveWorldState: "loading" as ProgressiveWorldState,
    progressiveWorldBatches: [] as Group[],
    arrivalRoadViewV376: undefined as ReturnType<typeof createArrivalRoadViewV376> | undefined,
    progressiveWorldMessages: [] as unknown[],
    progressiveWorldInput: {
      type: "build", detailProfile: coarsePointer ? "mobile" : "full",
      initialBuildingCount: 0, prismUrl: "https://fixture.invalid/prisms.json",
      groundUrl: "https://fixture.invalid/ground.json",
      surfacesUrl: "https://fixture.invalid/surfaces.json", tunnel: null,
    } as ProgressiveWorldWorkerInput,
    progressiveWorldAttachCancel: undefined as undefined | (() => void),
    progressiveWorldStartCancel: undefined as undefined | (() => void),
    renderInvalidated: false,
    shadowInvalidated: false,
    minecraftMaterialState: createMinecraftMaterialState(),
    startDeferredDetails: () => { deferredStarts += 1; },
  };
  const warn = (message: string) => { warnings.push(message); };
  return {
    runtime, warnings, acknowledged, builds, views, document, timers,
    nextTimeout: () => {
      const [id, job] = timers.entries().next().value!;
      timers.delete(id);
      job.run();
      return job.delay;
    },
    recover: () => functions.resumeProgressiveRetry(runtime, warn),
    finishBacking: () => { for (const ready of pendingBacking.splice(0)) ready(); },
    get worker() { return worker; },
    get terminated() { return terminated; },
    get scheduled() { return scheduled; },
    get deferredStarts() { return deferredStarts; },
    arrivalHooks: () => functions.prepareArrivalRoadViewV376(runtime, {}, false, warn),
    arrival: (road: ArrivalRoadV376) => functions.attachProgressiveWorldMessage(runtime, undefined, { ...road, type: "arrival", kind: "surfaces" }, warn),
    attach: (message: AttachMessage) => functions.attachProgressiveWorldMessage(runtime, worker, message, warn),
    view: (x: number, z: number, time: number) => {
      runtime.controls.target = { x, z };
      functions.updateMobileBuildingDetails(runtime, time, warn);
    },
    pause: () => functions.stopProgressiveWorld(runtime),
    fail: () => functions.failProgressiveWorld(runtime, worker, warn),
    unavailable: () => functions.markProgressiveWorldUnavailable(runtime, warn),
    failAcknowledgement: () => { failAcknowledgement = true; },
    restart: () => functions.startProgressiveWorld(runtime, warn),
    dispose: () => {
      runtime.disposed = true;
      functions.cancelProgressiveRetry(runtime);
      functions.disposeObject3D(runtime, isoWorld);
      disposeMinecraftMaterialState(runtime.minecraftMaterialState);
    },
  };
}
