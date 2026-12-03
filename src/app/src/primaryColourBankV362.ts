import { loadDistrictRecipes, type DistrictRecipes } from "./districtRecipeSource";
import surveyedOwners from "./data/surveyedPavingOwnersV368.json";
import type { SurveyedPavingPlan, SurveyedPavingBank } from "./surveyedPavingV368";
import crossingPavingOwners from "./data/crossingPavingOwnersV368.json";
import type { CrossingPavingPlan, CrossingPavingBank } from "./crossingPavingV368";
import kerbOwners from "./data/cityKerbCrossingOwnersV365.json";
import type { CrossingKerbPlan } from "./cityKerbCrossingsV365";
import index from "./data/primaryColoursV273Index.json";

const crossingPavingTiles: Readonly<Record<string, number>> = crossingPavingOwners;
const surveyedBanks: Readonly<Record<string, string>> = surveyedOwners;

const kerbTiles = new Set<string>(kerbOwners);

const locations: Readonly<Record<string, number>> = index;

export function primaryColourBankIndexV362(id: string, native: boolean): number | undefined {
  return locations[`${native ? "minecraft" : "drawn"}:${id}`];
}

/** Full source API used by unbundled tools. The running viewer requests one key. */
export async function loadPrimaryColourBankV362(bank: number) {
  const name = String(bank).padStart(2, "0");
  const module = await import(`./data/primaryColoursV273_${name}.json?colour-bank`);
  return module.default as import("./greyClusterColoursV263").GreyClusterColourSourceV263;
}

import type { MauerparkTerrainEvidenceV298 } from "./MauerparkTerrainV298Packets";
import type { SurroundingOwnershipOptions } from "./SurroundingCityGeometry";

export type SurroundingDetailSourcesV362 = DistrictRecipes & {
  crossingPaving?: CrossingPavingPlan;
  crossingKerbs?: CrossingKerbPlan;
  surveyedPaving?: SurveyedPavingPlan;
  mauerpark?: MauerparkTerrainEvidenceV298;
};

const mauerparkTiles = new Set(["3_-6", "3_-5", "4_-6", "4_-5"]);

export async function loadSurroundingDetailSourcesV362(id: string, native: boolean, ownership: SurroundingOwnershipOptions, signal?: AbortSignal): Promise<SurroundingDetailSourcesV362> {
  const crossingBank = native ? undefined : crossingPavingTiles[id];
  const surveyedBank = native ? undefined : surveyedBanks[id];
  const [paving, recipes, mauerpark, kerbs, surveyed] = await Promise.all([
    crossingBank === undefined ? undefined : import(`./data/crossingPavingV368_${crossingBank}.json`),
    loadDistrictRecipes(id, native, signal),
    ownership.wallGalleryV298 && mauerparkTiles.has(id) ? import("./mauerparkSourceV362") : undefined,
    kerbTiles.has(id) ? import("./cityKerbCrossingSourceV365") : undefined,
    surveyedBank === undefined ? undefined : import(`./data/surveyedPavingV368_${surveyedBank}.json`),
  ]);
  return {
    crossingPaving: (paving?.default as CrossingPavingBank | undefined)?.[id],
    ...recipes,
    surveyedPaving: (surveyed?.default as SurveyedPavingBank | undefined)?.[id],
    crossingKerbs: kerbs?.default[`${native ? "minecraft" : "drawn"}:${id}`],
    mauerpark: mauerpark?.default as unknown as MauerparkTerrainEvidenceV298 | undefined,
  };
}
