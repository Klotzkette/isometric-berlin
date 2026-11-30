import type { Group } from "three";
import { decodeRoadFrame } from "./binaryRoadBatchesV376";
import type { ProgressiveRoadFrameControl } from "./progressiveWorld";
import { createRestoredRoadBatch, roadTerrainAt } from "./restoredRoadSurfaces";
import { admitsSimsonGroundV375 } from "./simsonGroundGuardV375";
import { applySimsonCutsV375 } from "./simsonSurfaceCutsV375";
import type { SurfaceTerrain } from "./surfaceTerrain";

/** The active worker takes one encoded frame only after its predecessor's GPU receipt. */
export class ProgressiveRoadFrameWorker {
  private receive?: (message: ProgressiveRoadFrameControl) => void;

  accept(message: ProgressiveRoadFrameControl): void {
    this.receive?.(message);
  }

  async run(ground: SurfaceTerrain, invaliden: boolean | undefined, ready: () => void,
    submit: (root: Group, id: string, started: number) => Promise<void>): Promise<void> {
    const sample = roadTerrainAt(ground);
    const simson = admitsSimsonGroundV375(ground);
    for (;;) {
      const request = new Promise<ProgressiveRoadFrameControl>(resolve => { this.receive = resolve; });
      ready();
      const frame = await request;
      this.receive = undefined;
      if (frame.type === "road-end") return;
      const started = performance.now();
      const data = await decodeRoadFrame(frame.entry, frame.bytes);
      const root = createRestoredRoadBatch(data, sample, invaliden);
      if (simson) applySimsonCutsV375(root, data.id);
      await submit(root, data.id, started);
      await new Promise<void>(resolve => setTimeout(resolve, 0));
    }
  }
}
