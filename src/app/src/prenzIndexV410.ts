import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export const prenzHostsV410: { id: string; bounds: [number, number, number, number] }[] = [
  { id: "prenz410-hagenauer", bounds: [3079, -2306, 3113, -2084] },
  { id: "prenz410-kesselhof", bounds: [2824, -2335, 3002, -2060] },
  { id: "prenz410-sredzki-west", bounds: [2816, -2125, 3302, -2036] },
  { id: "prenz410-sredzki-ost", bounds: [3260, -2102, 3543, -1941] },
];

export async function attachPrenzV410(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal?: AbortSignal,
) {
  if (!prenzHostsV410.some(host => host.id === id)) return;
  signal?.throwIfAborted();
  const { installPrenzV410 } = await import("./PrenzDetailV410");
  signal?.throwIfAborted();
  if (!entry.root.getObjectByName(id)) installPrenzV410(entry, id, native);
}
