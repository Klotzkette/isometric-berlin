import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export const weddingHostsV411: {id:string; bounds:[number,number,number,number]}[] = [
  {id:"wedding411-brunnenplatz",bounds:[295,-3606,417,-3490]},
  {id:"wedding411-domfriedhof",bounds:[389,-2124,407,-2090]},
];

export async function attachWeddingV411(entry:SurroundingChunkGeometry,id:string,native:boolean,signal:AbortSignal){
  if (!weddingHostsV411.some(site=>site.id===id)) return;
  signal.throwIfAborted();
  const { buildWeddingV411 } = await import("./WeddingV411");
  signal.throwIfAborted();
  buildWeddingV411(entry,id,native);
}
