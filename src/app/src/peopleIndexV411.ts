import boundsByHost from "./data/peopleHostsV411.json";
import keys from "./data/peopleKeysV411.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import type { HeritageBaseV411 } from "./heritageArrivalV411";

/** Only generic Drawn markers with an exact replacement here. */
export const peopleSourceKeysV411: readonly string[] = keys;
export const peopleHostsV411 = Object.entries(boundsByHost)
  .map(([id,bounds]) => ({id, bounds: bounds as [number, number, number, number]}));

export async function attachPeopleV411(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
  ready?: (base: HeritageBaseV411) => boolean,
) {
  if (!Object.hasOwn(boundsByHost,id) || entry.root.userData.peopleV411) return;
  signal.throwIfAborted();
  const { buildPeopleV411, attachEarlyMoltkeV411 } = await import("./PeopleV411");
  signal.throwIfAborted();
  // Only a cold link into this packet needs the existing statue before the
  // core world arrives. The permanent layer contains just the carving.
  const base=native ? "native" : "drawn";
  if (id==="people411--3_0" && !ready?.(base)) {
    const models=await import("./BismarckMoltkeMonuments");
    signal.throwIfAborted();
    if (!ready?.(base)) {
      const make=native ? models.createMinecraftBismarckMoltkeMonuments : models.createBismarckMoltkeMonuments;
      attachEarlyMoltkeV411(entry,make({onlyMoltke:true}),base);
    }
  }
  buildPeopleV411(entry,id,native);
  entry.root.userData.peopleV411=true;
}
