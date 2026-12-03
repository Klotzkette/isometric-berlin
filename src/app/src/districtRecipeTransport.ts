import type { DistrictRecipes } from "./districtRecipeSource";
import { readGzipPacket, type GzipPacketLocation } from "./readGzipPacket";

export async function readDistrictRecipes(
  location: GzipPacketLocation | undefined, key: string, signal = new AbortController().signal,
): Promise<DistrictRecipes> {
  signal.throwIfAborted();
  if (!location) return {};
  return readGzipPacket(location, signal, text => {
    const recipes: DistrictRecipes = JSON.parse(text);
    if (!recipes || typeof recipes !== "object" || Array.isArray(recipes) || Object.keys(recipes).length === 0) {
      throw new Error("Missing district detail for " + key);
    }
    for (const [kind, source] of Object.entries(recipes)) {
      if (!["primaryColours", "namedSite", "roofHouse", "stralau", "clusterFacades", "moabit", "eastHousing", "westKiez", "berlinSenate"].includes(kind) || !source || ("schema" in source ? source.schema : source.schemaVersion) !== 1 ||
          !source.keys || source.keys.length !== 1 || source.keys[0] !== key ||
          !source.packets || Object.keys(source.packets).length !== 1 || !Object.hasOwn(source.packets, key)) {
        throw new Error("Incomplete district detail for " + key);
      }
    }
    return recipes;
  });
}
