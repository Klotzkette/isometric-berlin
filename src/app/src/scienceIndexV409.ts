import index from "./data/scienceIndexV409.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export const scienceHostsV409 = Object.entries(index.new).map(([id,bounds]) =>
  ({id,bounds:bounds as [number,number,number,number]}));
export const scienceExistingV409 = new Set<string>(index.old);

/** Only the existing host list and finite new extents are needed during unrelated visits. */
export async function attachScienceV409(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
) {
  const existing = scienceExistingV409.has(id);
  if (!existing && !Object.hasOwn(index.new, id)) return;
  signal.throwIfAborted();
  const {loadScienceV409} = await import("./ScienceV409");
  signal.throwIfAborted();
  await loadScienceV409(entry,id,native,existing,signal);
}
