import boundsByHost from "./data/monumentHostsV406.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export const monumentHostsV406 = Object.entries(boundsByHost)
  .map(([id,bounds]) => ({id, bounds: bounds as [number, number, number, number]}));

/** Keep the artwork and its address table out of unrelated starts. */
export async function attachMonumentV406(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
) {
  if (!Object.hasOwn(boundsByHost,id)) return;
  signal.throwIfAborted();
  const { buildMonumentsV406 } = await import("./MonumentsV406");
  signal.throwIfAborted();
  buildMonumentsV406(entry,id,native);
}
