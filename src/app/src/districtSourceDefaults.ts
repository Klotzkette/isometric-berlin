import { clusterFacadePacketCandidateV320, clusterFacadesSourceV320 } from "./ClusterFacadesV320";
import { berlinSenatePacketCandidateV321, berlinSenateSourceV321 } from "./BerlinSenateV321";
import type { NeighbourhoodSourceV300 } from "./NeighbourhoodPacketV300";
import moabit from "./data/moabitMitteV300.json";
import west from "./data/westKiezV302.json";
import roofHouses from "./data/roofHouseV233.json";
import stralau from "./data/stralauSisyphosV299Packets.json";
import { namedSiteSourceV238 } from "./namedSiteReplacementsV238";
import type { RoofHouseSourceV233 } from "./roofHouseV233";
import type { StralauPacketSourceV299 } from "./StralauSisyphosV299Packets";

/** Original synchronous sources for audit tools and standalone constructors. */
export function districtSourceDefaults(id: string, native: boolean) {
  const key = `${native ? "minecraft" : "drawn"}:${id}`;
  return {
    moabit: moabit.keys.includes(key) ? moabit as unknown as NeighbourhoodSourceV300 : undefined,
    westKiez: west.keys.includes(key) ? west as unknown as NeighbourhoodSourceV300 : undefined,
    berlinSenate: berlinSenatePacketCandidateV321(id, native) ? berlinSenateSourceV321 : undefined,
    clusterFacades: clusterFacadePacketCandidateV320(id, native) ? clusterFacadesSourceV320 : undefined,
    namedSite: namedSiteSourceV238(key),
    roofHouse: roofHouses.keys.includes(key) ? roofHouses as RoofHouseSourceV233 : undefined,
    stralau: stralau.keys.includes(key) ? stralau as unknown as StralauPacketSourceV299 : undefined,
  };
}
