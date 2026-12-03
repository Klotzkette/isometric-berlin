import type { ProgressiveRoadFrameSource } from "./progressiveRoadFrameSource";
import { setWorkerMessageErrorHandler, type PhysicalCityWorker } from "./resumedBuildingWorker";
import type {
  ProgressiveWorldWorkerInput, ProgressiveWorldWorkerMessage,
  ProgressiveWorldWorkerOutput,
} from "./progressiveWorld";

type MobileInput = Extract<ProgressiveWorldWorkerInput, {detailProfile: "mobile"}>;
export type CityWorkerOutput = Extract<ProgressiveWorldWorkerOutput, {type: "batch" | "complete" | "settled" | "error"}>;
export type CityWorker = {
  onmessage: ((event: MessageEvent<CityWorkerOutput>) => void) | null;
  onmessageerror: ((event: MessageEvent) => void) | null;
  onerror: ((event: ErrorEvent) => void) | null;
  postMessage(message: ProgressiveWorldWorkerMessage): void;
  terminate(): void;
  roadViewChanged?(): void;
};

type FrameSource = Pick<ProgressiveRoadFrameSource, "next" | "commit" | "close" | "hasDeferred" | "setWanted">;
export type MobileRoadSnapshot = {
  owner: MobileInput;
  reader?: FrameSource;
  url?: string;
  preludeComplete?: boolean;
  preferRoadWorker?: boolean;
  returnedToBuildings?: boolean;
  fallback?: boolean;
  viewReady?: boolean;
};

/** The renderer has one logical producer over its whole lifetime. At safe
 * boundaries we release a physical JS realm while keeping exact attached
 * geometry, compact district strings, and at most one uncommitted road frame. */
export function createMobileProgressiveWorker(
  snapshot: MobileRoadSnapshot,
  fullWorker: () => PhysicalCityWorker,
  roadWorker: () => Worker,
  openFrames: (url: string) => FrameSource,
  retained: () => string[],
  claimCompleted: () => string[],
  wantedRoads?: () => ReadonlySet<string> | undefined,
  viewReady: () => void = () => {},
): CityWorker {
  let worker: PhysicalCityWorker | undefined, role: "full" | "roads" | "direct" = "full";
  let stopped = false, generation = 0, latestRevision = 0, buildingsSettled: number | undefined;
  let wanted: readonly string[] = [], currentFrame: string | undefined, atRoadBoundary = false;
  let fallbackAfterAttachments = false, reading = false, waitingForView = false, parked = false;
  let roadDemand = wantedRoads?.(), lastBuildingViewAt = 0;

  const open = new Set<string>();
  const input = snapshot.owner;

  function publish(data: CityWorkerOutput) {
    if (!stopped) port.onmessage?.(new MessageEvent("message", {data}));
  }

  function retire() {
    generation++;
    if (worker) {
      worker.onmessage = null; setWorkerMessageErrorHandler(worker, null); worker.onerror = null;
      worker.terminate(); worker = undefined;
    }
    atRoadBoundary = false;
    reading = waitingForView = false;
    currentFrame = undefined;
  }

  function wantedAreResident() {
    const resident = new Set(retained());
    return wanted.every(id => resident.has(id));
  }

  function recover(error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    if (stopped) return;
    retire();
    if (snapshot.fallback) { publish({type:"error",message}); return; }
    snapshot.fallback = true;
    snapshot.viewReady = false;
    snapshot.preferRoadWorker = false;
    snapshot.reader?.close();
    snapshot.reader = undefined;
    // Outstanding transfers have already reached the viewer. Its ordinary
    // receipt commits those objects before fallback snapshots the resident IDs.
    if (open.size) fallbackAfterAttachments = true;
    else start("direct");
  }

  function start(next: typeof role, initialCompleted?: readonly string[]) {
    retire();
    parked = false;
    role = next;
    try {
      const nextWorker = next === "roads" ? roadWorker() : fullWorker();
      worker = nextWorker;
      nextWorker.onmessage = event => {
        if (stopped || worker !== nextWorker) return;
        const m = event.data as ProgressiveWorldWorkerOutput;
        if (m.type === "buildings-settled") {
          if (m.mobileSource) {
            input.mobileSource = m.mobileSource;
            if (!wanted.length) wanted = m.mobileSource.defaultWanted;
          }
          if (m.viewRevision === latestRevision) buildingsSettled = m.viewRevision;
          parkReadyView();
          return;
        }
        if (m.type === "road-ready") {
          snapshot.preludeComplete = true;
          try {
            if (snapshot.url && m.url !== snapshot.url) throw new Error("Restored road source changed");
            snapshot.url = m.url;
            snapshot.reader ??= openFrames(m.url);
            snapshot.reader.setWanted(roadDemand);
            atRoadBoundary = true;
            if (!switchAtBoundary()) void nextRoad(nextWorker);
          } catch (error) { recover(error); }
          return;
        }
        if (m.type === "roads-complete") {
          input.surfacesComplete = true;
          snapshot.reader?.close(); snapshot.reader = undefined;
          if (buildingsSettled === latestRevision && wantedAreResident()) {
            publish({type:"settled",viewRevision:latestRevision,mobileSource:input.mobileSource});
          } else start("full");
          return;
        }
        if (m.type === "error" && role !== "direct" && snapshot.preludeComplete && !snapshot.fallback) {
          recover(new Error(m.message)); return;
        }
        if (m.type === "batch") open.add(m.id);
        if (m.type === "settled" && m.mobileSource) input.mobileSource = m.mobileSource;
        if (m.type === "settled" || m.type === "complete") {
          snapshot.reader?.close(); snapshot.reader = undefined;
        }
        publish(m);
      };
      nextWorker.onerror = event => {
        if (stopped || worker !== nextWorker) return;
        if (role === "roads" || snapshot.preludeComplete && role !== "direct") recover(event.message);
        else port.onerror?.(event);
      };
      setWorkerMessageErrorHandler(nextWorker, event => {
        // A lost transfer has no batch ID to acknowledge. Waiting for open
        // receipts or switching immediately to another producer can deadlock.
        if (!stopped && worker === nextWorker) port.onmessageerror?.(event);
      });
      if (next === "roads") {
        nextWorker.postMessage({type:"road-start",terrain:input.surfaceTerrain!,invalidenGroundV371:input.invalidenGroundV371});
      } else {
        nextWorker.postMessage({...input, externalRoadFrames: next !== "direct" && !input.surfacesComplete,
          surfacePreludeComplete: snapshot.preludeComplete === true, completedBatchIds:initialCompleted ?? claimCompleted(),
          requestedBatchIds:wanted, viewRevision:latestRevision});
      }
    } catch (error) {
      if (next === "roads" || snapshot.preludeComplete && next !== "direct") recover(error);
      else publish({type:"error", message:error instanceof Error ? error.message : String(error)});
    }
  }

  function parkReadyView() {
    if (!waitingForView || reading || open.size || !input.mobileSource || buildingsSettled !== latestRevision || !wantedAreResident()) return;
    // Keep an actively changing building realm for a short grace, matching
    // the old settled-worker policy while completed content remains visible.
    if (role === "full" && snapshot.returnedToBuildings && performance.now() - lastBuildingViewAt < 4000) return;
    // The stream retains exact offscreen bytes. No constructor realm or GPU
    // allocation is needed while every detail in this view is attached.
    retire();
    parked = true;
    snapshot.preferRoadWorker = true;
    snapshot.viewReady = true;
    viewReady();
  }

  async function wakeParked() {
    const reader = snapshot.reader;
    if (!parked || !reader || reading || stopped) return;
    if (!wantedAreResident()) {
      snapshot.returnedToBuildings = true;
      buildingsSettled = undefined;
      start("full");
      return;
    }
    reading = true;
    const ticket = generation;
    try {
      const frame = await reader.next(new Set(claimCompleted()), roadDemand);
      if (stopped || !parked || ticket !== generation) return;
      reading = false;
      if (frame) {
        // The reader holds this exact encoded frame until its scene ACK. The
        // new realm requests it on road-ready; no refetch or decode occurs.
        start("roads");
      } else if (reader.hasDeferred) {
        snapshot.viewReady = true;
        viewReady();
      } else {
        input.surfacesComplete = true;
        reader.close(); snapshot.reader = undefined;
        publish({type:"settled",viewRevision:latestRevision,mobileSource:input.mobileSource});
      }
    } catch (error) {
      if (!stopped && parked && ticket === generation) recover(error);
    }
  }

  function switchAtBoundary(): boolean {
    if (!atRoadBoundary || open.size) return false;
    if (role === "full" && !snapshot.returnedToBuildings && input.mobileSource && buildingsSettled === latestRevision && wantedAreResident()) {
      snapshot.preferRoadWorker = true;
      start("roads"); return true;
    }
    if (role === "roads" && !wantedAreResident()) {
      // An actively moving camera may repeatedly change districts. Bring the
      // building realm back once and keep it for the remaining exact roads.
      snapshot.preferRoadWorker = false;
      snapshot.returnedToBuildings = true;
      buildingsSettled = undefined;
      start("full"); return true;
    }
    return false;
  }

  async function nextRoad(owner: PhysicalCityWorker) {
    const reader = snapshot.reader;
    if (!reader || !atRoadBoundary || reading) return;
    waitingForView = false;
    reading = true;
    try {
      const frame = await reader.next(new Set(claimCompleted()), roadDemand);
      if (stopped || worker !== owner) return;
      reading = false;
      if (!frame && reader.hasDeferred) {
        waitingForView = true;
        parkReadyView();
        return;
      }
      waitingForView = false;
      if (switchAtBoundary()) return;
      atRoadBoundary = false;
      if (!frame) { owner.postMessage({type:"road-end"}); return; }
      currentFrame = frame.entry[0];
      owner.postMessage({type:"road-frame",entry:frame.entry,bytes:frame.bytes},[frame.bytes.buffer]);
    } catch (error) {
      if (!stopped && worker === owner) recover(error);
    }
  }

  const port: CityWorker = {
    onmessage:null, onmessageerror:null, onerror:null,
    postMessage(message) {
      if (stopped) return;
      if (message.type === "build") {
        latestRevision = message.viewRevision ?? 0;
        wanted = message.requestedBatchIds?.length ? message.requestedBatchIds : input.mobileSource?.defaultWanted ?? [];
        if (snapshot.preferRoadWorker && !input.surfacesComplete && wantedAreResident()) buildingsSettled = latestRevision;
        if (!snapshot.fallback && snapshot.viewReady && snapshot.reader && buildingsSettled === latestRevision) {
          parked = true;
          void wakeParked();
        } else start(snapshot.fallback ? "direct" : snapshot.preferRoadWorker && buildingsSettled === latestRevision ? "roads" : "full", message.completedBatchIds);
      } else if (message.type === "detail-view") {
        if (message.viewRevision < latestRevision) return;
        lastBuildingViewAt = performance.now();
        wanted = message.requestedBatchIds; latestRevision = message.viewRevision;
        snapshot.viewReady = false;
        if (parked) {
          buildingsSettled = wantedAreResident() ? latestRevision : undefined;
          if (buildingsSettled === undefined) {
            snapshot.returnedToBuildings = true;
            start("full");
          } else void wakeParked();
        } else if (role === "roads") {
          buildingsSettled = wantedAreResident() ? latestRevision : undefined;
          switchAtBoundary();
        } else worker?.postMessage(message);
      } else if (message.type === "batch-attached") {
        if (!open.delete(message.id)) return;
        if (message.id === currentFrame) {
          snapshot.reader?.commit(message.id);
          currentFrame = undefined;
        }
        if (fallbackAfterAttachments) {
          if (!open.size) { fallbackAfterAttachments = false; start("direct"); }
        } else worker?.postMessage(message);
      }
    },
    roadViewChanged() {
      if (stopped || snapshot.fallback) return;
      const next = wantedRoads?.();
      if (roadDemand === next) {
        if (waitingForView && !parked) parkReadyView();
        return;
      }
      roadDemand = next;
      snapshot.viewReady = false;
      snapshot.reader?.setWanted(next);
      if (parked) void wakeParked();
      else if (worker && atRoadBoundary && waitingForView) void nextRoad(worker);
    },
    terminate() { stopped = true; retire(); open.clear(); },
  };
  return port;
}
