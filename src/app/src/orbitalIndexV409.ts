import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import tiles from "./data/orbitalTilesV409.json";

const rows = new Map<string, number[]>();
export const orbitalHostsV409: { id: string; bounds: [number, number, number, number] }[] =
  tiles.map(row => {
    const [x, z, size] = row;
    const id = "orbit409-" + x + "_" + z;
    rows.set(id, row);
    return { id, bounds: [x,z,x+size,z+size] };
  });

/** No coverage mesh, decoder, bank URLs or transfer during central Berlin startup. */
export async function attachOrbitalV409(entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal) {
  const row = rows.get(id);
  if (!row) return;
  signal.throwIfAborted();
  const { loadOrbitalV409 } = await import("./OrbitalV409");
  signal.throwIfAborted();
  await loadOrbitalV409(entry, row, native, signal);
}
