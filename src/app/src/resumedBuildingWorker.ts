import type {
  MobileBuildingSource, ProgressiveRoadStart, ProgressiveWorldWorkerMessage,
} from "./progressiveWorld";

export type PhysicalCityWorker = Pick<Worker, "onmessage" | "onmessageerror" | "onerror" | "terminate"> & {
  postMessage(message: ProgressiveWorldWorkerMessage | ProgressiveRoadStart, transfer?: Transferable[]): void;
};

/** The retained city owns every exact packet. A resumed worker only needs
 * missing districts for its current view, including changes while building. */
export function resumedBuildingWorker(worker: Worker, source: MobileBuildingSource): PhysicalCityWorker {
  let sent = new Set<string>();
  let revision = -1;
  return {
    get onmessage() { return worker.onmessage; },
    set onmessage(handler) { worker.onmessage = handler; },
    get onmessageerror() { return worker.onmessageerror; },
    set onmessageerror(handler) { worker.onmessageerror = handler; },
    get onerror() { return worker.onerror; },
    set onerror(handler) { worker.onerror = handler; },
    terminate() { worker.terminate(); },
    postMessage(message, transfer = []) {
      if (message.type !== "detail-view" && !(message.type === "build" && message.detailProfile === "mobile")) {
        worker.postMessage(message, transfer);
        return;
      }
      const nextRevision = message.viewRevision ?? 0;
      if (nextRevision < revision) return;
      revision = nextRevision;
      const initial = message.type === "build";
      const wanted = initial && !message.requestedBatchIds?.length
        ? source.defaultWanted : message.requestedBatchIds!;
      const attached = new Set(initial ? message.completedBatchIds : message.retainedBatchIds);
      const next = new Set(wanted.filter(id => !attached.has(id)));
      const packets = new Map<string, string>();
      for (const id of next) {
        if (!initial && sent.has(id)) continue;
        const packet = source.packets.get(id);
        if (packet !== undefined) packets.set(id, packet);
      }
      sent = next;
      worker.postMessage(initial
        ? { ...message, mobileSource: { ...source, packets } }
        : { ...message, buildingPackets: packets }, transfer);
    },
  };
}
