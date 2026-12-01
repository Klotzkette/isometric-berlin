import type { NeighbourhoodSourceV300 } from "./NeighbourhoodPacketV300";
import { districtSourceDefaults } from "./districtSourceDefaults";
import { loadPrimaryColourBankV362, primaryColourBankIndexV362 } from "./primaryColourBankV362";
import type { GreyClusterColourSourceV263 } from "./greyClusterColoursV263";
import type { NamedSiteSourceV238 } from "./namedSiteReplacementsV238";
import type { RoofHouseSourceV233 } from "./roofHouseV233";
import type { StralauPacketSourceV299 } from "./StralauSisyphosV299Packets";

export type DistrictRecipes = {
  primaryColours?: GreyClusterColourSourceV263;
  namedSite?: NamedSiteSourceV238;
  roofHouse?: RoofHouseSourceV233;
  stralau?: StralauPacketSourceV299;
  clusterFacades?: NeighbourhoodSourceV300;
};

/** Original sources in development. The production plugin supplies the same
 * recipes selected by this tile and mode as one independently fetched asset. */
export async function loadDistrictRecipes(id: string, native: boolean, signal?: AbortSignal): Promise<DistrictRecipes> {
  signal?.throwIfAborted();
  const bank = primaryColourBankIndexV362(id, native);
  const primaryColours = bank === undefined ? undefined : await loadPrimaryColourBankV362(bank);
  signal?.throwIfAborted();
  return { ...districtSourceDefaults(id, native), primaryColours };
}
