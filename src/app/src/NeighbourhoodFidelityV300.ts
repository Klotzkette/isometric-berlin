import moabit from "./data/moabitMitteV300.json";
import east from "./data/ostHousingV301.json";
import west from "./data/westKiezV302.json";
import { captureNeighbourhoodPacketV300, prepareNeighbourhoodPacketV300, neighbourhoodPacketCandidateV300, type NeighbourhoodSourceV300, type NeighbourhoodTicketV300 } from "./NeighbourhoodPacketV300";
import type { DistrictRecipes } from "./districtRecipeSource";
import type { SurroundingCityChunk } from "./SurroundingCityGeometry";

export function* captureNeighbourhoodFidelityV300(chunk: SurroundingCityChunk, id: string, native: boolean, enabled = false, westCoreReady = false): Generator<void, NeighbourhoodTicketV300[]> {
  return yield* captureNeighbourhoodFromSourcesV362(chunk, id, native, enabled, westCoreReady, east as unknown as NeighbourhoodSourceV300);
}

export function* captureNeighbourhoodFromSourcesV362(chunk: SurroundingCityChunk, id: string, native: boolean, enabled: boolean, westCoreReady: boolean, eastHousing?: NeighbourhoodSourceV300): Generator<void, NeighbourhoodTicketV300[]> {
  return yield* captureDistrictNeighbourhoods(chunk, id, native, enabled, westCoreReady, {
    moabit: moabit as unknown as NeighbourhoodSourceV300, eastHousing, westKiez: west as unknown as NeighbourhoodSourceV300,
  });
}

export function* captureDistrictNeighbourhoods(
  chunk: SurroundingCityChunk, id: string, native: boolean, enabled: boolean, westCoreReady: boolean,
  sources: Pick<DistrictRecipes, "moabit" | "eastHousing" | "westKiez">,
): Generator<void, NeighbourhoodTicketV300[]> {
  const tickets: NeighbourhoodTicketV300[] = [];
  if (!enabled) return tickets;
  const regions: readonly [NeighbourhoodSourceV300 | undefined, string][] = [
    [sources.moabit, "moabit-mitte-v300"],
    [sources.eastHousing, "ost-housing-v301"],
    [westCoreReady ? sources.westKiez : undefined, "west-kiez-v302"],
  ];
  for (const [source, kind] of regions) {
    if (!source) continue;
    const ticket = yield* captureNeighbourhoodPacketV300(chunk, id, native, true, source, kind);
    if (ticket) tickets.push(ticket);
  }
  return tickets;
}
export function* prepareNeighbourhoodFidelityV300(chunk: SurroundingCityChunk, tickets: readonly NeighbourhoodTicketV300[]): Generator<void, SurroundingCityChunk> {
  for (const ticket of tickets) chunk = yield* prepareNeighbourhoodPacketV300(chunk, ticket);
  return chunk;
}

export const westKiezPacketCandidateV302 = (id:string,native=false):boolean => neighbourhoodPacketCandidateV300(west as unknown as NeighbourhoodSourceV300,id,native);
