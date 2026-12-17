import index from "./data/tegelNatureHostsV406.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export const tegelNatureHostsV406 = index as {
  id: string;
  bounds: [number, number, number, number];
  marsh: boolean;
}[];

/** Neither landscape packet is necessary during an unrelated city start. */
export async function attachTegelNatureV406(entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal) {
  const host = tegelNatureHostsV406.find(tile => tile.id === id);
  if (!host) return;
  signal.throwIfAborted();
  const [{buildTegelNatureV406}, bank] = await Promise.all([
    import("./TegelNatureV406"),
    host.marsh ? import("./data/tegelMarshV406.json") : import("./data/tegelForestV406.json"),
  ]);
  signal.throwIfAborted();
  const packets: Record<string, Parameters<typeof buildTegelNatureV406>[1]> = bank.default;
  buildTegelNatureV406(entry, packets[id], host, native);
}
