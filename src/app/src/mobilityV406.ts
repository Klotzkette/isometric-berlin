import hosts from "./data/mobilityV406Index.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export const mobilityHostsV406 = Object.entries(hosts).map(([id,bounds]) =>
  ({id, bounds:bounds as [number,number,number,number]}));

const loaders = {
  yard: () => import("./data/mobilityV406Yards.json"),
  west: () => import("./data/mobilityV406West.json"),
  east: () => import("./data/mobilityV406East.json"),
};

/** The first import of a district shares its recipe with subsequent visits.
 * No mesh or material is retained by the module after that district retires. */
export async function attachMobilityV406(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
) {
  if (!Object.hasOwn(hosts,id)) return;
  signal.throwIfAborted();
  const region = id.startsWith("mobility406-yard-") ? "yard" :
    id.startsWith("mobility406-west-") ? "west" : "east";
  const [{addMobilityDetailsV406},data] = await Promise.all([
    import("./mobilityDetailsV406"), loaders[region](),
  ]);
  signal.throwIfAborted();
  addMobilityDetailsV406(entry,id,(data.default as Record<string,unknown>)[id],native);
}
