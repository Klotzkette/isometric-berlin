import { releaseScratchBuffer } from "./releaseScratchBuffer";
import type { VoxelBuildingColumn } from "./terrainPayload";

const RUNS_PER_BLOCK = 2048;
const STRIDE = 6;

/** Temporary, ordered columns after source checks and roof clipping. Retain
 * horizontal runs as doubles, including fractional fitted roof heights. */
export class VoxelColumnRuns {
  private blocks: Float64Array<ArrayBuffer>[] = [];
  private runCount = 0;
  length = 0;

  push(x: number, z: number, bottom: number, top: number, kind: number): void {
    this.length++;
    if (this.runCount) {
      const block = this.blocks[this.blocks.length - 1];
      const at = ((this.runCount - 1) % RUNS_PER_BLOCK) * STRIDE;
      if (Object.is(block[at] + block[at + 5], x) && Object.is(block[at + 1], z) &&
          Object.is(block[at + 2], bottom) && Object.is(block[at + 3], top) && Object.is(block[at + 4], kind)) {
        block[at + 5]++;
        return;
      }
    }
    const blockIndex = Math.floor(this.runCount / RUNS_PER_BLOCK);
    const block = this.blocks[blockIndex] ??= new Float64Array(RUNS_PER_BLOCK * STRIDE);
    const at = (this.runCount++ % RUNS_PER_BLOCK) * STRIDE;
    block[at] = x;
    block[at + 1] = z;
    block[at + 2] = bottom;
    block[at + 3] = top;
    block[at + 4] = kind;
    block[at + 5] = 1;
  }

  /** Each pass owns one reusable tuple. Callers consume or copy its numbers. */
  *rows(): Generator<VoxelBuildingColumn> {
    const row: VoxelBuildingColumn = [0, 0, 0, 0, 0];
    for (let run = 0; run < this.runCount; run++) {
      const block = this.blocks[Math.floor(run / RUNS_PER_BLOCK)];
      const at = (run % RUNS_PER_BLOCK) * STRIDE;
      const start = block[at], count = block[at + 5];
      row[1] = block[at + 1];
      row[2] = block[at + 2];
      row[3] = block[at + 3];
      row[4] = block[at + 4];
      for (let dx = 0; dx < count; dx++) {
        row[0] = dx === 0 ? start : start + dx;
        yield row;
      }
    }
  }

  clear(): void {
    for (const block of this.blocks) releaseScratchBuffer(block.buffer);
    this.blocks.length = 0;
    this.runCount = 0;
    this.length = 0;
  }
}
