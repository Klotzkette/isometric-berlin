import index from "./data/potsdamBaseTilesV409.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

/** The metadata is shared, but neither a bank nor its renderer is needed on
 * ordinary Berlin starts. Smaller dense tiles have the same appearance. */
export const potsdamBaseHostsV409 = index.map(([x,z,size]) => ({
  id: "pots409-" + x + "_" + z + "_" + size,
  bounds: [x,z,x+size,z+size] as [number,number,number,number],
}));

export async function attachPotsdamBaseV409(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
): Promise<void> {
  if (!id.startsWith("pots409-")) return;
  const tile = potsdamBaseHostsV409.findIndex(row => row.id === id);
  if (tile < 0) return;
  signal.throwIfAborted();
  const { buildPotsdamBaseV409 } = await import("./PotsdamBaseV409");
  signal.throwIfAborted();
  await buildPotsdamBaseV409(entry,index[tile],native,signal);
}
