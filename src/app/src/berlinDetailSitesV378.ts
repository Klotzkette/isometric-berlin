import estateFrontIds from "./data/estateFrontsIndexV416.json";
import estateIndex from "./data/estatesV416Index.json";
import type { HeritageBaseV411 } from "./heritageArrivalV411";
import { legendsHostsV411, attachLegendsV411 } from "./legendsIndexV411";
import { museumsHostsV411, attachMuseumsV411 } from "./museumsIndexV411";
import { wallsHostsV411, attachWallsV411 } from "./wallsIndexV411";
import { weddingHostsV411, attachWeddingV411 } from "./weddingIndexV411";
import { schoolHostsV411, attachSchoolV411 } from "./schoolIndexV411";
import { peopleHostsV411, attachPeopleV411 } from "./peopleIndexV411";
import { riverHostsV410, attachRiverV410 } from "./riverIndexV410";
import { westHostsV410, attachWestV410 } from "./westIndexV410";
import { mitteHostsV410, attachMitteV410 } from "./mitteIndexV410";
import { prenzHostsV410, attachPrenzV410 } from "./prenzIndexV410";
import { kreuzHostsV410, attachKreuzV410 } from "./kreuzIndexV410";
import { horizonHostsV409, attachHorizonV409 } from "./horizonIndexV409";
import { orbitalHostsV409, attachOrbitalV409 } from "./orbitalIndexV409";
import { potsdamBaseHostsV409, attachPotsdamBaseV409 } from "./potsdamBaseIndexV409";
import { palacesHostsV409, attachPalacesV409 } from "./palacesIndexV409";
import { scienceHostsV409, scienceExistingV409, attachScienceV409 } from "./scienceIndexV409";
import { boroughsHostsV409, attachBoroughsV409 } from "./boroughsIndexV409";
import { monumentHostsV406, attachMonumentV406 } from "./monumentIndexV406";
import { civicHostsV406, attachCivicV406 } from "./institutionsV406";
import { mobilityHostsV406, attachMobilityV406 } from "./mobilityV406";
import { tegelNatureHostsV406, attachTegelNatureV406 } from "./tegelNatureIndexV406";
import { wannseeHostsV405, attachWannseeV405 } from "./wannseeV405";
import { marzahnHousingHostsV405 } from "./marzahnHousingIndexV405";
import {attachKollwitzKiezV381, kollwitzKiezHostsV381, kollwitzKiezIdsV381} from "./kollwitzKiezSitesV381";
import {berlinRegionLoaderV380, berlinRegionsV380} from "./berlinRegionsV380";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import { zooWestIdsV379, zooWestHostsV379 } from "./zooWestIndexV379";
import { tierparkEastIdsV379 } from "./tierparkEastIndexV379";
import { retailHostsV378, retailHostV378 } from "./retailV378Index";
import { tegelHostsV378 } from "./tegelLandscapeIndexV378";
import { hasTransportV378, transportExteriorTilesV378 } from "./transportV378Index";
import waterwayIndex from "./data/waterwaysV378Hosts.json";
import streetIds from "./data/neukoellnStreetHostsV378.json";

type Host = { id: string; bounds: [number, number, number, number] };
const estateFronts = new Set(estateFrontIds);
const wannsee = new Set(wannseeHostsV405.map(site => site.id));
const streets = new Set(streetIds);
const landscape = new Set(tegelHostsV378.map(site => site.id));
const waterwayHosts = Object.entries(waterwayIndex).map(([id,bounds]) => ({id, bounds: bounds as Host["bounds"]}));
export const exteriorSitesV378: Host[] = [
  ...legendsHostsV411, ...museumsHostsV411, ...wallsHostsV411, ...weddingHostsV411, ...schoolHostsV411, ...peopleHostsV411,
  ...riverHostsV410, ...westHostsV410, ...mitteHostsV410, ...prenzHostsV410, ...kreuzHostsV410,
  ...horizonHostsV409, ...potsdamBaseHostsV409, ...orbitalHostsV409, ...palacesHostsV409,
  ...monumentHostsV406, ...mobilityHostsV406, ...tegelNatureHostsV406, ...civicHostsV406,
  ...wannseeHostsV405, ...marzahnHousingHostsV405,
  { id: "schulfarm-scharfenberg-v405", bounds: [-8712,-6559,-8148,-5557] },
  ...kollwitzKiezHostsV381, ...berlinRegionsV380, { id: "charlottenburger-tor-v379", bounds: [-2872,505,-2600,630] }, ...zooWestHostsV379, ...tegelHostsV378, ...retailHostsV378, ...transportExteriorTilesV378, ...waterwayHosts,
  ...scienceHostsV409, ...boroughsHostsV409,
  ...Object.entries(estateIndex).map(([id,bounds]) => ({id, bounds: bounds as Host["bounds"]})),
  { id: "schlange416", bounds: [-4580,4700,-4469,5345] },
];

export async function attachBerlinDetailsV378(entry: SurroundingChunkGeometry, id: string, native: boolean, signal: AbortSignal, ready?: (base: HeritageBaseV411) => boolean) {
  // These owners have no historical recipes. Avoid the legacy tile lookups
  // and do not enter a second builder after publishing the first.
  if (id === "schlange416") {
    signal.throwIfAborted();
    const { attachSchlangeV416 } = await import("./SchlangeV416");
    return attachSchlangeV416(entry, native, signal);
  }
  if (id.startsWith("legends411-")) return attachLegendsV411(entry, id, native, signal, ready);
  if (id.startsWith("museums411-")) {
    await attachMuseumsV411(entry, id, native, signal, ready);
    entry.root.userData.heritageV411 = true;
    return;
  }
  if (id.startsWith("walls411-")) {
    await attachWallsV411(entry, id, native, signal, ready);
    entry.root.userData.heritageV411 = true;
    return;
  }
  if (id.startsWith("wedding411-")) return attachWeddingV411(entry, id, native, signal);
  if (id.startsWith("school411-")) return attachSchoolV411(entry, id, native, signal);
  if (id.startsWith("people411-")) return attachPeopleV411(entry, id, native, signal, ready);
  if (id.startsWith("havel410-")) return attachRiverV410(entry, id, native, signal);
  if (id.startsWith("west410-")) return attachWestV410(entry, id, native, signal);
  if (id.startsWith("mitte410-")) return attachMitteV410(entry, id, native, signal);
  if (id.startsWith("prenz410-")) return attachPrenzV410(entry, id, native, signal);
  if (id.startsWith("kreuz410-")) return attachKreuzV410(entry, id, native, signal);
  if (id.startsWith("horizon409-")) return attachHorizonV409(entry,id,signal);
  if (id.startsWith("orbit409-")) return attachOrbitalV409(entry,id,native,signal);
  if (id.startsWith("pots409-")) return attachPotsdamBaseV409(entry,id,native,signal);
  if (id.startsWith("palace409-")) return attachPalacesV409(entry,id,native,signal);
  if (id.startsWith("science409-")) return attachScienceV409(entry,id,native,signal);
  if (id.startsWith("borough409-")) return attachBoroughsV409(entry,id,native,signal);
  if (scienceExistingV409.has(id)) await attachScienceV409(entry,id,native,signal);
  if (id.startsWith("monument406-")) await attachMonumentV406(entry,id,native,signal);
  if (id.startsWith("civic406-")) await attachCivicV406(entry,id,native,signal);
  if (id === "civic406--7_-11") {
    const { attachHumboldtGroundV407 } = await import("./HumboldtGroundV407");
    signal.throwIfAborted();
    attachHumboldtGroundV407(entry,native);
  }
  if (id === "buddhist347--9_-26" || (id.startsWith("publicInstitutions326-") && id !== "publicInstitutions326-27_14-p0")) {
    const { detailInstitutionWallsV406 } = await import("./civicFacadesV406");
    signal.throwIfAborted();
    detailInstitutionWallsV406(entry,id === "buddhist347--9_-26");
  }
  if (id.startsWith("mobility406-")) await attachMobilityV406(entry,id,native,signal);
  if (id.startsWith("tegel406-")) await attachTegelNatureV406(entry,id,native,signal);
  if (wannsee.has(id)) await attachWannseeV405(entry, id, native, signal);
  if (estateFronts.has(id)) {
    const [{ attachEstateFrontsV416 }, { default: catalog }] = await Promise.all([
      import("./MarzahnFacadesV405"), import("./data/estateFrontsV416.json"),
    ]);
    signal.throwIfAborted();
    attachEstateFrontsV416(entry, id, native, catalog);
  }
  if (id.startsWith("marzahn230-")) {
    const { attachMarzahnFacadesV405 } = await import("./MarzahnFacadesV405");
    signal.throwIfAborted();
    attachMarzahnFacadesV405(entry, id, native);
  }
  if (id.startsWith("marzahn405-") || Object.hasOwn(estateIndex, id)) {
    signal.throwIfAborted();
    const { attachMarzahnHousingV405 } = await import("./MarzahnHousingV405");
    signal.throwIfAborted();
    await attachMarzahnHousingV405(entry, id, native, signal);
  }
  if (id === "schulfarm-scharfenberg-v405") {
    const { attachScharfenbergV405 } = await import("./ScharfenbergV405");
    signal.throwIfAborted();
    attachScharfenbergV405(entry, native);
  }
  if (id === "charlottenburger-tor-v379") {
    const [{ loadCharlottenburgerTorV379 }, { attachWorldSpaceDetail }] = await Promise.all([
      import("./CharlottenburgerTorV379"), import("./attachWorldSpaceDetail"),
    ]);
    signal.throwIfAborted();
    const gate = await loadCharlottenburgerTorV379(native, signal);
    attachWorldSpaceDetail(entry, gate);
    signal.throwIfAborted();
  }
  if (zooWestIdsV379.has(id)) {
    const { attachZooWestV379 } = await import("./zooWestV379");
    await attachZooWestV379(entry, id, native, signal);
  }
  if (tierparkEastIdsV379.has(id)) {
    const { attachTierparkEastV379 } = await import("./tierparkEastV379");
    await attachTierparkEastV379(entry, id, native, signal);
  }
  if (streets.has(id)) {
    const {attachNeukoellnStreetV378} = await import("./neukoellnStreetV378");
    await attachNeukoellnStreetV378(entry,id,native,signal);
  }
  if (Object.hasOwn(waterwayIndex,id)) {
    const {attachWaterwaysV378} = await import("./waterwaysV378");
    await attachWaterwaysV378(entry,id,native,signal);
  }
  if (landscape.has(id)) {
    const {attachTegelLandscapeV378} = await import("./tegelLandscapeV378");
    await attachTegelLandscapeV378(entry,id,native,signal);
  }
  if (retailHostV378(id)) {
    const { attachRetailV378 } = await import("./retailV378");
    await attachRetailV378(entry, id, native, signal);
  }
  if (hasTransportV378(id)) {
    const {attachTransportV378} = await import("./transportV378");
    await attachTransportV378(entry,id,native,signal);
  }
  const regional = berlinRegionLoaderV380(id);
  if (regional) {
    const attach = await regional();
    signal.throwIfAborted();
    await attach(entry,id,native,signal);
  }
  if (kollwitzKiezIdsV381.has(id)) await attachKollwitzKiezV381(entry,id,native,signal);
}
