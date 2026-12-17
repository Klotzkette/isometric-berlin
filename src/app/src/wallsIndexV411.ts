import type { HeritageBaseV411 } from "./heritageArrivalV411";
import index from "./data/wallsIndexV411.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export const wallsHostsV411 = Object.entries(index).map(([id,bounds]) =>
  ({id,bounds:bounds as [number,number,number,number]}));

export async function attachWallsV411(entry:SurroundingChunkGeometry,id:string,native:boolean,signal:AbortSignal,ready?:(owner:HeritageBaseV411)=>boolean) {
  if (!Object.hasOwn(index,id)) return;
  signal.throwIfAborted();
  const [{buildWallsV411},inn]=await Promise.all([
    import("./WallsV411"),
    id==="walls411-stadt"&&!ready?.(native?"justiceNative":"justiceDrawn")?import("./littenInstanzV257"):undefined,
  ]);
  signal.throwIfAborted();
  // Temporary subset of the existing three Waisenstraße facades only.
  const rows=inn?.littenInstanzV257Rows(native).filter(r=>r[0]>2859&&r[0]<2870&&r[2]>222&&r[2]<246);
  buildWallsV411(entry,id,native,rows,ready?.(native?"native":"drawn"));
}
