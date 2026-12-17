import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type Host = {id:string; bounds:[number,number,number,number]};
export const kreuzHostsV410: Host[] = [
  {id:"kreuz410-forster", bounds:[3680,2260,4310,3010]},
  {id:"kreuz410-west", bounds:[3720,2230,4380,2690]},
  {id:"kreuz410-platz", bounds:[4190,2340,4890,2870]},
  {id:"kreuz410-ost", bounds:[4460,2480,4970,2960]},
];

// Import only the compressed recipes of the requested tile and mode family.
const packets = [
  () => import("./data/kreuzV410-drawn-forster.json"),
  () => import("./data/kreuzV410-drawn-west.json"),
  () => import("./data/kreuzV410-drawn-platz.json"),
  () => import("./data/kreuzV410-drawn-ost.json"),
  () => import("./data/kreuzV410-minecraft-forster.json"),
  () => import("./data/kreuzV410-minecraft-west.json"),
  () => import("./data/kreuzV410-minecraft-platz.json"),
  () => import("./data/kreuzV410-minecraft-ost.json"),
];

export async function attachKreuzV410(
  entry:SurroundingChunkGeometry, id:string, native:boolean, signal:AbortSignal,
) {
  const index = kreuzHostsV410.findIndex(host=>host.id===id);
  if (index < 0) return;
  signal.throwIfAborted();
  const [{buildKreuzV410}, packet] = await Promise.all([
    import("./KreuzbergV410"), packets[index + (native ? 4 : 0)](),
  ]);
  signal.throwIfAborted();
  buildKreuzV410(entry, id, native, packet.default.blob);
}
