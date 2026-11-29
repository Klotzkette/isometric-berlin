import { expect, test } from "bun:test";
import { VoxelColumnRuns } from "../src/voxelColumnRuns";
import type { VoxelBuildingColumn } from "../src/terrainPayload";

test("replays clipped columns in insertion order with exact numbers across block boundaries", () => {
  const columns = new VoxelColumnRuns();
  const source: VoxelBuildingColumn[] = [[-0, -0, -0, .1234567890123, 0], [1, -0, -0, .1234567890123, 0], [2, -0, -0, .1234567890123, 0], [2, 0, 0, .1234567890124, 0]];
  for (let i = 0; i < 6200; i++) source.push([i % 3, Math.floor(i / 3), 4, (i % 3 ? 3 : 5) / 7, 2]);
  for (const row of source) columns.push(...row);
  expect(columns.length).toBe(source.length);
  const read = () => Array.from(columns.rows(), row => [...row]);
  expect(read()).toEqual(source);
  expect(read()).toEqual(source);
  columns.clear();
  expect(columns.length).toBe(0);
  expect(read()).toEqual([]);
  columns.push(...source[2]);
  expect(read()).toEqual([source[2]]);
});
