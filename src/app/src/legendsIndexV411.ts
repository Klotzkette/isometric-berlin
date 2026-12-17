import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import type { HeritageBaseV411 } from "./heritageArrivalV411";

export const legendsHostsV411: {id:string; bounds:[number,number,number,number]}[] = [
  { id: "legends411-goethe", bounds:[316,569,327,580] },
  { id: "legends411-lessing", bounds:[217,763,225,771] },
  { id: "legends411-brecht", bounds:[1022,-354,1031,-345] },
];

export async function attachLegendsV411(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
  ready?: (base: HeritageBaseV411) => boolean,
) {
  if (entry.root.userData.heritageV411 || !legendsHostsV411.some(site => site.id === id)) return;
  signal.throwIfAborted();
  const { buildLiteraryReliefV411 } = await import("./LiteraryReliefV411");
  signal.throwIfAborted();
  const site = id.slice("legends411-".length) as "brecht" | "goethe" | "lessing";
  const owner = native ? "native" : site === "brecht" ? "ensemble" : "literature";
  buildLiteraryReliefV411(entry, site, native, ready?.(owner) ? undefined : owner);
  entry.root.userData.heritageV411 = true;
}
