import index from "./data/palacesHostsV409.json";
import type { SurroundingChunkGeometry, SurroundingCityChunk } from "./SurroundingCityGeometry";

export const palacesHostsV409 = index as {
  id:string; bounds:[number,number,number,number];
}[];

/** Neither the plans nor the modelling code are needed at the Berlin start. */
export async function attachPalacesV409(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
) {
  if (!palacesHostsV409.some(host=>host.id===id)) return;
  signal.throwIfAborted();
  const { buildPalacesV409 } = await import("./PalacesV409");
  signal.throwIfAborted();
  buildPalacesV409(entry,id,native);
}


/** Sacrow already spans two Wannsee source tiles. Each owns its replacement
 * for exactly as long as it displays the remaining historical geometry. */
export async function prepareSacrowTransferV409(
  chunk: SurroundingCityChunk, id:string, native:boolean, signal?:AbortSignal,
) {
  if(id!=="outer187--37_19" && id!=="outer187--38_19") return;
  signal?.throwIfAborted();
  const module=await import("./palacesTransferV409").catch(()=>undefined);
  signal?.throwIfAborted();
  return module?.replaceSacrowV409(chunk,id,native,signal);
}
