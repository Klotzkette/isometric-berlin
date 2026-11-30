import type { VoxelPayload } from "./terrainPayload";

/** The surface worker samples heights only. The ground-cover runs and voxel
 * columns belong to the city that has already been built on the main thread. */
export type SurfaceTerrain = Pick<VoxelPayload, "cell_m" | "grid" | "water_top_y_m"> & {
  ground_height: Omit<VoxelPayload["ground_height"], "y_dm"> & {
    y_dm: readonly number[] | Int16Array;
  };
};

export function packSurfaceTerrain(ground: VoxelPayload): SurfaceTerrain | undefined {
  const { cols, rows, stride_cells, y_dm } = ground.ground_height;
  if (y_dm.length !== cols * rows) return undefined;
  const samples = new Int16Array(y_dm.length);
  for (let i = 0; i < y_dm.length; i++) {
    samples[i] = y_dm[i];
    if (!Object.is(samples[i], y_dm[i])) return undefined;
  }
  return {
    cell_m: ground.cell_m,
    grid: { ...ground.grid },
    water_top_y_m: ground.water_top_y_m,
    ground_height: { cols, rows, stride_cells, y_dm: samples },
  };
}
