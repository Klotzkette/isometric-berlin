import index from "./data/westIndexV410.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export const westHostsV410 = Object.entries(index).map(([id, bounds]) =>
  ({id, bounds:bounds as [number,number,number,number]}));

// Only compressed strips survive a visit. The current pack owns all meshes.
export async function attachWestV410(entry:SurroundingChunkGeometry,id:string,native:boolean,signal:AbortSignal) {
  if (!Object.hasOwn(index,id)) return;
  signal.throwIfAborted();
  const [{buildWestV410}, school] = await Promise.all([
    import("./WestV410"),
    id === "west410--7_13" ? import("./data/westSchoolV410.json") : undefined,
  ]);
  signal.throwIfAborted();
  buildWestV410(entry,id,native,school?.default[native ? "native" : "drawn"]);
}
