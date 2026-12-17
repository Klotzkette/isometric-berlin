import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type Host = { id: string; bounds: [number, number, number, number] };
export const mitteHostsV410: Host[] = [
  { id: "mitte410-bms", bounds: [1208, -956, 1358, -800] },
  { id: "mitte410-school", bounds: [2042, -932, 2144, -789] },
  { id: "mitte410-gips", bounds: [1888, -982, 2058, -818] },
  { id: "mitte410-soap", bounds: [1908, -1168, 2006, -1040] },
  { id: "mitte410-courts", bounds: [2228, -1374, 2410, -1170] },
];

export async function attachMitteV410(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
): Promise<void> {
  if (!mitteHostsV410.some(host => host.id === id)) return;
  signal.throwIfAborted();
  const { buildMitteV410 } = await import("./MitteV410");
  signal.throwIfAborted();
  buildMitteV410(entry, id, native);
}
