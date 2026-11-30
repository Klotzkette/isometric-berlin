import { expect, test } from "bun:test";
import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { Group, Mesh } from "three";
import { packBinaryRoads } from "../losslessRestoredRoadSurfacesV346";
import { claimAttachedArrivalRoads, createArrivalRoadViewV376 } from "../src/arrivalRoadViewV376";
import { ProgressiveRoadFrameSource } from "../src/progressiveRoadFrameSource";
import { createRestoredRoadBatch, roadTerrainAt, type RestoredRoadBatch } from "../src/restoredRoadSurfaces";
import { packSurfaceTerrain } from "../src/surfaceTerrain";

test("a streamed courthouse claimed at the cursor boundary survives departure and return with its original triangles", async () => {
  const court = "restored-asphalt--3--2", west = "restored-asphalt--7-1";
  const input = createReadStream(new URL("../src/data/restoredRoadSurfaces.ndjson.txt", import.meta.url));
  const lines = createInterface({ input, crlfDelay: Infinity });
  const rows = new Map<string, RestoredRoadBatch>();
  try {
    for await (const line of lines) {
      if (line.startsWith('{"id":"' + court + '"') || line.startsWith('{"id":"' + west + '"')) {
        const row = JSON.parse(line) as RestoredRoadBatch;
        rows.set(row.id, row);
      }
      if (rows.size === 2) break;
    }
  } finally { lines.close(); input.destroy(); }
  expect(rows.size).toBe(2);
  const header = {format:"bounded-source-road-surfaces", version:1, batch_count:2, encoding:"ndjson-base64-float32"};
  const packet = await packBinaryRoads([header, ...rows.values()].map(row => JSON.stringify(row)).join("\n"));
  const ground = packSurfaceTerrain(await Bun.file(new URL("../public/mesh/regierungsviertel/ground-context.json", import.meta.url)).json())!;
  const terrain = roadTerrainAt(ground);
  const city = new Group(), removed: string[] = [], loads: string[] = [], adopted: string[] = [];
  const owned = () => city.children.map(node => node.userData.progressiveWorldBatchId as string);
  const view = createArrivalRoadViewV376({
    signal: new AbortController().signal, active: () => true, attached: () => new Set(owned()),
    async *load(_x, _z, done, _signal, wanted) {
      for (const id of wanted) {
        const row = rows.get(id);
        if (!row || done.has(id)) continue;
        loads.push(id);
        yield { id, root: createRestoredRoadBatch(row, terrain, true) };
      }
    },
    async attach({id,root}) { root.userData.progressiveWorldBatchId = id; city.add(root); },
    remove(root) { removed.push(root.userData.progressiveWorldBatchId); root.removeFromParent(); },
    adopt(id) { adopted.push(id); },
  });
  let reads = 0;
  const cursor = new ProgressiveRoadFrameSource("roads", async () => { reads++; return new Response(packet.bytes); }, () => true);
  try {
    view.activate();
    view.update(-1179,-865,100);
    await view.opening();
    const original = city.children.find(node => node.userData.progressiveWorldBatchId === court)!;
    const road = original.children.find(node => node instanceof Mesh) as Mesh;
    expect(road.geometry.index!.count / 3).toBe(2969);
    const geometry = road.geometry;
    const completed = new Set(claimAttachedArrivalRoads(owned(), view));
    expect(await cursor.next(completed, new Set([court]))).toBeUndefined();
    expect(cursor.hasDeferred).toBeTrue();
    view.update(-3306,726,500);
    await view.opening();
    // The newly arrived west road has never entered a producer's ownership
    // snapshot. Leaving it should still release its transient geometry.
    view.update(-1179,-865,1100);
    await view.opening();
    expect(original.parent === city).toBeTrue();
    expect(adopted).toEqual([court]);
    expect(removed).toEqual([west]);
    expect(loads).toEqual([court,west]);
    expect(city.children).toEqual([original]);
    expect(road.geometry).toBe(geometry);
    const remaining = (await cursor.next(new Set(owned()), new Set([west])))!;
    expect(remaining.entry[0]).toBe(west);
    cursor.commit(west);
    expect(await cursor.next(new Set(owned()))).toBeUndefined();
    expect(cursor.hasDeferred).toBeFalse();
    expect(reads).toBe(1);
  } finally { view.stop(); cursor.close(); }
});
