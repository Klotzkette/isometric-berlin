import hosts from "./data/wannseeV405-hosts.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export interface WannseePacket {
  origin: number[];
  owners: number[];
  verts: string;
  triangles: string;
  walk: string;
  piles: string;
  seats: string;
  plants: string;
}

const regions: Record<string, () => Promise<{ default: Record<string, WannseePacket> }>> = {
  pfaueninsel: () => import("./data/wannseeV405-pfaueninsel.json"),
  schwanenwerder: () => import("./data/wannseeV405-schwanenwerder.json"),
  west: () => import("./data/wannseeV405-west.json"),
  ost: () => import("./data/wannseeV405-ost.json"),
};

export const wannseeHostsV405 = hosts as {id: string; bounds: [number, number, number, number]; zone: string}[];

/** Keep private gardens, the opposite shore and the ferries out of startup. */
export async function attachWannseeV405(entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal) {
  const host = wannseeHostsV405.find(site => site.id === id);
  if (!host) return;
  signal.throwIfAborted();
  const [{ addWannseeShore }, region] = await Promise.all([
    import("./wannseeDetailsV405"),
    regions[host.zone](),
  ]);
  signal.throwIfAborted();
  addWannseeShore(entry, region.default[id], native);
}
