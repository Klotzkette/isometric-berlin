import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import rows from "./data/horizonHostsV409.json";

export const horizonHostsV409 = rows.map(([x,z,,,west,north,east,south]) => ({
  id: "horizon409-" + x + "_" + z,
  bounds: [west,north,east,south] as [number,number,number,number],
}));

export async function attachHorizonV409(entry: SurroundingChunkGeometry, id: string, signal: AbortSignal) {
  const tile = horizonHostsV409.findIndex(host => host.id === id);
  if (tile < 0) return;
  signal.throwIfAborted();
  const { buildHorizonV409 } = await import("./RegionalHorizonV409");
  signal.throwIfAborted();
  await buildHorizonV409(entry, rows[tile], signal);
}
