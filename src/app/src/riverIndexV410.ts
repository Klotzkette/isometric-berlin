import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export const riverHostsV410: { id: string; bounds: [number,number,number,number] }[] = [
  { id: "havel410-ufer", bounds: [-21560,13090,-21010,13575] },
  { id: "havel410-luisen", bounds: [-22408,12660,-22243,12804] },
];

export async function attachRiverV410(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
) {
  if (!riverHostsV410.some(host => host.id === id)) return;
  signal.throwIfAborted();
  const { buildRiverV410 } = await import("./RiverV410");
  signal.throwIfAborted();
  buildRiverV410(entry, id, native);
}
