import index from "./data/boroughsIndexV409.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

const hosts: Record<string, number[]> = index;
export const boroughsHostsV409 = Object.entries(hosts).map(([id,[x,z,east,south]]) =>
  ({id,bounds:[x,z,east,south] as [number,number,number,number]}));

// Hold only compressed recipes. A streamed owner gets one decoded tile,
// and attachment owns all buffers for the lifetime of that same entry.
const banks = [
  () => import("./data/boroughsV409Bank0.json"),
  () => import("./data/boroughsV409Bank1.json"),
  () => import("./data/boroughsV409Bank2.json"),
  () => import("./data/boroughsV409Bank3.json"),
];

export async function attachBoroughsV409(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
): Promise<void> {
  if (!Object.hasOwn(hosts,id)) return;
  signal.throwIfAborted();
  const [{ buildBoroughsV409 }, bank] = await Promise.all([
    import("./BoroughsV409"), banks[hosts[id][4]](),
  ]);
  signal.throwIfAborted();
  buildBoroughsV409(entry,id,native,(bank.default as Record<string,string>)[id]);
}
