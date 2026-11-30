import { compactStaticGeometry } from "./compactStaticGeometry";
import type { ProgressiveRoadFrameControl, ProgressiveRoadStart, ProgressiveWorldWorkerControl, ProgressiveWorldWorkerOutput } from "./progressiveWorld";
import { ProgressiveRoadFrameWorker } from "./progressiveRoadFrameWorker";
import { binaryRestoredRoadUrl } from "./restoredRoadSurfaces";
import { serializeObject3DForTransfer } from "./transferableObject3D";
import type { Group } from "three";

const scope = self as unknown as {
  onmessage: (e: MessageEvent<ProgressiveRoadStart | ProgressiveRoadFrameControl | ProgressiveWorldWorkerControl>) => void;
  postMessage: (m: ProgressiveWorldWorkerOutput, transfers?: Transferable[]) => void;
};
const lane = new ProgressiveRoadFrameWorker();
let receipt: { id: string; resolve: () => void } | undefined;

function submit(root: Group, id: string, started: number): Promise<void> {
  root.traverse(compactStaticGeometry);
  const { object, transfers } = serializeObject3DForTransfer(root);
  const attached = new Promise<void>(resolve => { receipt = { id, resolve }; });
  scope.postMessage({ type: "batch", kind: "surfaces", id, object, build_ms: performance.now() - started,
    transferBytes: transfers.reduce((sum, buffer) => sum + buffer.byteLength, 0) }, transfers);
  root.clear();
  return attached;
}

scope.onmessage = ({data}) => {
  if (data.type === "road-start") {
    const url = binaryRestoredRoadUrl();
    if (!url) { scope.postMessage({ type: "error", message: "Binary street stream unavailable" }); return; }
    void lane.run(data.terrain, data.invalidenGroundV371, () => scope.postMessage({ type: "road-ready", url }), submit)
      .then(() => scope.postMessage({ type: "roads-complete" }))
      .catch(error => scope.postMessage({ type: "error", message: error instanceof Error ? error.message : String(error) }));
  } else if (data.type === "batch-attached" && receipt?.id === data.id) {
    receipt.resolve();
    receipt = undefined;
  } else if (data.type === "road-frame" || data.type === "road-end") {
    lane.accept(data);
  }
};
