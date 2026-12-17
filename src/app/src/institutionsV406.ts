import hosts from "./data/civicHostsV406.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

const banks = new Map<string,number>();
export const civicHostsV406 = (hosts as number[][]).map(([i,j,a,b,c,d,bank]) => {
  const id = "civic406-" + i + "_" + j;
  banks.set(id,bank);
  return {id,bounds:[a,b,c,d] as [number,number,number,number]};
});

export async function attachCivicV406(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
) {
  const bank = banks.get(id);
  if (bank === undefined) return;
  signal.throwIfAborted();
  const { buildInstitutionsV406 } = await import("./CivicBuildingsV406");
  signal.throwIfAborted();
  await buildInstitutionsV406(entry,id,bank,native,signal);
}
