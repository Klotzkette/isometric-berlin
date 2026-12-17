import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type Host = { id: string; bounds: [number, number, number, number] };
export const schoolHostsV411: Host[] = [
  { id: "school411-blue", bounds: [2139, -1556, 2229, -1476] },
];

export async function attachSchoolV411(
  entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal,
): Promise<void> {
  if (id !== schoolHostsV411[0].id) return;
  signal.throwIfAborted();
  const { buildSchoolV411 } = await import("./SchoolV411");
  signal.throwIfAborted();
  buildSchoolV411(entry, native);
}
