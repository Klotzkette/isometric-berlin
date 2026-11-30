import { InstancedMesh, Mesh, type BufferGeometry } from "three";
import type { SurroundingChunkGeometry, SurroundingCityChunk, SurroundingChunkSchedule } from "./SurroundingCityGeometry";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import { prepareTierparkV255 } from "./TierparkV255";
import { prepareTierparkV276 } from "./TierparkV276";
import { transferTierparkAnimalsV282 } from "./tierparkAnimalTransferV282";
import { createZooAnimalsV282, type RetainedZooAnimalV282, type ZooAnimalHandleV282 } from "./ZooAnimalsV282";
import { createTierparkHouseV282 } from "./ZooHousesV282";

export async function prepareTierparkPacket(
  chunk: SurroundingCityChunk, id: string, minecraft: boolean, schedule: SurroundingChunkSchedule,
) {
  for (const prepare of [prepareTierparkV255, prepareTierparkV276]) {
    const iterator = prepare(chunk, id, minecraft);
    try {
      while (true) {
        schedule.signal?.throwIfAborted();
        const next = iterator.next();
        if (next.done) { chunk = next.value; break; }
        await (schedule.yield ?? yieldSurroundingTask)();
      }
    } finally { iterator.return(undefined as never); }
  }
  schedule.signal?.throwIfAborted();
  return transferTierparkAnimalsV282(chunk, id, minecraft);
}

export function attachTierparkFiguresAndHouse(
  entry: SurroundingChunkGeometry, chunk: SurroundingCityChunk, id: string, minecraft: boolean,
  animals: readonly RetainedZooAnimalV282[],
): void {
  // Figure construction is bounded by this tile and retained owners. Attach
  // before publication so ordinary cancellation/disposal owns every buffer.
  const figures = createZooAnimalsV282('tierpark', minecraft, animals, id);
  const handle = figures.userData.zooAnimalsV282 as ZooAnimalHandleV282 | undefined;
  if (handle) {
    figures.position.set(-chunk.origin[0], -chunk.origin[1], -chunk.origin[2]);
    entry.root.add(figures);
    entry.geometryBytes += handle.geometryBytes;
    entry.bufferCount += handle.bufferCount;
  }
  const house = createTierparkHouseV282(id, minecraft, chunk);
  if (house) {
    house.position.set(-chunk.origin[0], -chunk.origin[1], -chunk.origin[2]);
    house.updateMatrix();
    entry.root.add(house);
    // The collision callback is published atomically with this packet's
    // guarded roof. Eviction/abort/family switches remove both together.
    if (house.userData.brehmTropicalHallSolidAt)
      entry.root.userData.brehmTropicalHallSolidAt = house.userData.brehmTropicalHallSolidAt;
    house.traverse(object => {
      if (!(object instanceof Mesh)) return;
      const geometry: BufferGeometry = object.geometry;
      const arrays = Object.values(geometry.attributes).map(attribute => attribute.array);
      if (object.geometry.index) arrays.push(object.geometry.index.array);
      if (object instanceof InstancedMesh) {
        arrays.push(object.instanceMatrix.array);
        if (object.instanceColor) arrays.push(object.instanceColor.array);
      }
      for (const array of arrays) { entry.geometryBytes += array.byteLength; entry.bufferCount++; }
    });
  }
}
