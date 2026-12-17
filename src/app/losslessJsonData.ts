import { requiredSitePacketFamily, resolveRequiredSiteImport, type RequiredSiteFamily } from "./requiredSiteFamilies";
import type { Plugin } from "vite";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { encodeSurveyFieldV383, surveyLayoutsV383 } from "./losslessSurveyFieldsV383";
import { packNavigationRings } from "./packNavigationRings";
import { packCityMeshField } from "./packCityMeshField";
import { packSurveyMeshes } from "./packSurveyMeshes";
import { packStreetKerbs, packStreetSurfaces } from "./packStreetSurfaces";
import { encodeLosslessBase85 } from "./src/losslessGzipBase85";
import { LOSSLESS_BASE85_SOURCES_V263 } from "./losslessBase85SourcesV263";
import { LOSSLESS_EAGER_FIELDS_V270 } from "./losslessEagerFieldsV270";
import { LOSSLESS_EAGER_FIELDS_V274 } from "./losslessEagerFieldsV274";
import { LOSSLESS_EAGER_FIELDS_V282 } from "./losslessEagerFieldsV282";
import { createLosslessZopfliPreparation, type LosslessZopfliField } from "./losslessZopfliV274";
import { LOSSLESS_ZOPFLI_FIELDS_V274 } from "./losslessZopfliFieldsV274";
import { transformNeighbourhoodPlansV300 } from "./losslessNeighbourhoodPlansV300";
import { LOSSLESS_NORTHERN_EAGER_FIELDS_V309 } from "./losslessNorthernSourcesV309";
import { LOSSLESS_EAGER_FIELDS_V318 } from "./losslessEagerFieldsV318";
import { exactEagerFieldsV319, assertEagerFieldV319 } from "./losslessEagerFieldsV319";
import { exactEagerFieldsV320, assertEagerFieldV320 } from "./losslessEagerFieldsV320";
import { exactEagerFieldsV321, assertEagerFieldV321 } from "./losslessEagerFieldsV321";
import { exactEagerFieldsV322, assertEagerFieldV322 } from "./losslessEagerFieldsV322";
import { exactEagerFieldsV325, assertEagerFieldV325 } from "./losslessEagerFieldsV325";
import { exactPackedFieldsV347, assertPackedFieldV347 } from "./losslessPackedFieldsV347";
import civicFacilitiesIndexV350 from "./src/data/civicFacilitiesV350Index.json";

// These new compact modules retain the same ordinary source object as their
// JSON imports. Geometry still expands weakly, only for the requested host.
const CIVIC_COMPACT_SOURCES_V350 = new Set(civicFacilitiesIndexV350.sources.map(({ file }) => file));

export const STREAMED_TILE_DATA_V362 = /\/(?:primaryColoursV273_\d{2}|northElevatedV238Replacement|venuesV238Replacement|roofHouseV233|stralauSisyphosV299Packets|clusterFacadesV320|berlinSenateV321|moabitMitteV300|westKiezV302|ostHousingV301|mauerparkTerrainV298)\.json$/;

export const LOSSLESS_JSON_FIELD_BYTES = 64 * 1024;

const PACKED_PACKET_JSON = /\/data\/altMitteV169(?:Drawn|Native)\/packet-\d+\.json$/;
const DATA_JSON = /\/src\/app\/src\/data\/.+\.json$/;
// These finite legacy source objects are retained by navigation profile modules.
// Keep one eager, strongly owned module object; weak constructor getters would
// not match their lifetime. Only their source encoding changes.
export const EAGER_RETAINED_SOURCE_NAMES = [
  "leipzigerPlatzSource.json",
  "buildingAttributeSource.json",
  "economicMinistrySource.json",
  "gendarmenmarktSource.json",
  "gripsHansaplatzSource.json",
  "friedrichstrasseArchitectureSource.json",
  "europacityArchitectureSource.json",
  "museumTriadSource.json",
  "musicMuseumSource.json",
  "domAltesMuseumSource.json",
  "bellevueSource.json",
  "luisenCorridorSource.json",
  "chariteHistoricNativeRoofProfile.json",
  "chariteTheatreSource.json",
  "schlossNaturkundeSource.json",
  "behren42Source.json",
  "dbTowerSource.json",
  "potsdamerMinistryOwnership.json",
  "neueWacheSource.json",
  "gymnasiumTiergartenSource.json",
  "gorkiBuildingSource.json",
  "chariteHistoricFacadeSource.json",
  "topographyTerrorSource.json",
  "rosengartenSource.json",
  "fiftyHertzSource.json",
  "humboldthafenBuildingProfile.json",
  "rohwedderHausPrisms.json",
  "museumLennePrisms.json",
  "chariteHistoricFacadeRoofFit.json",
  "deutschesTheaterPrisms.json",
  "tipiSiteSource.json",
  "czechEmbassyFacadeSource.json",
  "bundesratPrisms.json",
  "bismarckMoltkeSource.json",
  "boellStiftungPrisms.json",
] as const;
const EXPORT_NAME = /^[$_\p{ID_Start}][$_\u200c\u200d\p{ID_Continue}]*$/u;

/** Audited constructor inputs, never mutated or retained by their render roots.
 * Do not extend by filename pattern: navigation and mutable source caches have
 * different ownership contracts. See docs/source-cache-lifetime-v181.md. */
export const READONLY_CONSTRUCTION_JSON_FIELDS: Readonly<Record<string, readonly string[]>> = {
  "pfaueninselDetailsV346.json": ["drawn", "native"],
  "openSitesV346.json": ["sites"],
  "airportExteriorsV345.json": ["boxes", "blocks"],
  "tempelhoferFieldV345.json": ["plans"],
  "potsdamerPavilionRoutes.json": ["drawn", "native"],
  "wilhelmStreetFrontsV325.json": ["drawn", "native"],
  "wilhelmStreetFrontsV325Core.json": ["drawn", "drawnV8", "nativeFull", "nativeMobile"],
  "wilhelmStreetFrontsV325Previous.json": ["previous"],
  "wilhelmHousingV324.json": ["drawn", "native"],
  "wilhelmHousingV324Core.json": ["drawn", "nativeFull", "nativeMobile"],
  "wilhelmHousingV324Previous.json": ["previous", "legacy"],
  "universitiesArchitectureV322.json": ["models"],
  "youthTheatresV322.json": ["models"],
  "federalMinistriesV321.json": ["models", "justiceColonnade"],
  "federalMinistriesV321Previous.json": ["plans"],
  "federalMinistryPressQuarterV321.json": ["plans"],
  "berlinSenateBuildingsV321.json": ["models"],
  "berlinSenatePreviousV321.json": ["drawn", "nativeFull", "nativeMobile", "preview"],
  "bndArtCourtsV314.json": ["packets"],
  "treptowWaterfrontV317Core.json": ["models", "facades"],
  "northSitesV306.json": ["sites"],
  "railTerrainContactV307.json": ["meshes"],
  "railTerrainContactApproachV309.json": ["meshes"],
  "coreTerrainContactV307.json": ["meshes"],
  "gesundbrunnenRoadBridgesV309.json": ["models"],
  "railBridgeUnderdeckV307.json": ["models"],
  "railBridgeUnderdeckApproachV309.json": ["models"],
  "railBridgeApproachV307Pavement.json": ["models"],
  "railBridgeApproachV307Bodies.json": ["models"],
  "railBridgeApproachV307Ground.json": ["meshes"],
  "railSseArchitectureV307.json": ["models"],
  "hospitalArchitectureV308Core.json": ["sites"],
  "neukoellnLandmarksV305Core.json": ["drawn", "fittings", "nativeBoxes"],
  "moabitMitteV300Core.json": ["drawn", "native"],
  "westKiezV302Core.json": ["sites"],
  "littenStadthausV297.json": ["faces", "nativeRows"],
  "littenStadthausV297Packets.json": ["packets"],
  "mauerparkTerrainV298.json": ["packets"],
  "stralauSisyphosV299Packets.json": ["packets"],
  "berlinHistoricCoreV288.json": ["profiles", "domLegacyRemainderParts", "nativeOuterRows", "nativeRuinRows"],
  "potsdamerCorridorCoreV288.json": ["sites"],
  "potsdamerCorridorV288Owners.json": ["nativeRows"],
  "potsdamerCorridorV288.json": ["chunks"],
  "schoolsCourtsV274.json": ["sites"],
  "centralTheatresV274.json": ["native"],
  "augustFrontsV274.json": ["chunks"],
  "alexanderNorthV272.json": ["panels"],
  // Prepared v268 generators own one immutable receipt until decode completes;
  // published roots retain typed geometry and small navigation, not these maps.
  "koepenickerStreetsV268.json": ["chunks"],
  "koepenickerLandmarksV268.json": ["packets"],
  "kraftwerkBerlinV268.json": ["packets"],
  "moabitHousesV269.json": ["chunks"],
  "mierendorffV269.json": ["packets"],
  // Church constructors synchronously copy these encoded source meshes into
  // owned typed arrays. The separate small navigation profile stays strong.
  "moabitLandmarksV269.json": ["sites"],
  // New photo-based constructors synchronously consume these fields;
  // navigation retains separate small profiles, never construction arrays.
  "tachelesFrontsV270.json": ["sites"],
  "auguststrasseMuralV270.json": ["drawn", "native"],
  "golgathaV270.json": ["drawn", "native"],
  "allotmentsV264.json": ["chunks"],
  "prenzlbergV264.json": ["sites"],
  "prenzlbergV264Envelopes.json": ["sites"],
  "prenzlbergV264Native.json": ["sites"],
  "columbiahalleV257.json": ["drawn", "minecraft"],
  "leipzigerMuenzeV257.json": ["cells"],
  "tierparkV255.json": ["packets"],
  "tierparkV276.json": ["packets"],
  "streetCurvesV276.json": ["chunks"],
  // The hospital constructor consumes these rows synchronously into its own
  // instance buffers. Navigation retains only the separate small helipad data.
  "bundeswehrHospitalV214.json": ["boxes", "blocks", "padTriangles"],
  // Independent navigation data stays strongly owned; these constructor rows
  // are copied into render buffers and reconstruct exactly after collection.
  "tachelesV167Source.json": ["surfaces", "facadeBoxes", "nativeRows", "nativeDetailRows"],
  "mainStreetEdgesV254.json": ["packets"],
  "westShopfrontsV254.json": ["packets"],
  "northShopfrontsV254.json": ["drawn", "native"],
  // Read-only appearance receipts are used only during yielded packet decode;
  // roots retain final colours, never the receipt map. Compress without loss.
  "altMitteAppearanceV213.json": ["packets"],
  "northMitteColoursV271.json": ["packets"],
  "weinbergLegacyMaterialsV271.json": ["packets"],
  "kollwitzMaterialsV271.json": ["packets"],
  // Exact ordinary-house colour receipts live only through yielded decoding.
  "greyClusterColoursV263.json": ["packets"],
  "legacyHouseMaterialsV273.json": ["packets"],
  "remainingAltMitteColoursV273.json": ["packets"],
  "primaryColoursV273_00.json": ["packets"],
  "primaryColoursV273_01.json": ["packets"],
  "primaryColoursV273_02.json": ["packets"],
  "primaryColoursV273_03.json": ["packets"],
  "primaryColoursV273_04.json": ["packets"],
  "primaryColoursV273_05.json": ["packets"],
  "primaryColoursV273_06.json": ["packets"],
  "primaryColoursV273_07.json": ["packets"],
  "primaryColoursV273_08.json": ["packets"],
  "primaryColoursV273_09.json": ["packets"],
  "primaryColoursV273_10.json": ["packets"],
  "primaryColoursV273_11.json": ["packets"],
  "primaryColoursV273_12.json": ["packets"],
  "primaryColoursV273_13.json": ["packets"],
  "primaryColoursV273_14.json": ["packets"],
  "primaryColoursV273_15.json": ["packets"],
  "primaryColoursV273_16.json": ["packets"],
  "primaryColoursV273_17.json": ["packets"],
  "primaryColoursV273_18.json": ["packets"],
  "primaryColoursV273_19.json": ["packets"],
  "primaryColoursV273_20.json": ["packets"],
  "primaryColoursV273_21.json": ["packets"],
  "primaryColoursV273_22.json": ["packets"],
  "primaryColoursV273_23.json": ["packets"],
  "primaryColoursV273_24.json": ["packets"],
  "primaryColoursV273_25.json": ["packets"],
  "primaryColoursV273_26.json": ["packets"],
  "primaryColoursV273_27.json": ["packets"],
  "primaryColoursV273_28.json": ["packets"],
  "primaryColoursV273_29.json": ["packets"],
  "primaryColoursV273_30.json": ["packets"],
  "primaryColoursV273_31.json": ["packets"],

  // Decoders keep one packet only during construction; roots own decoded buffers.
  "outerRoofsV262.json": ["packets"],
  "gipsKoppenV252.json": ["boxes", "rods", "nativeRows"],
  "kulturbrauereiV252.json": ["drawn", "native"],
  "lennonV250.json": ["boxes", "rods", "nativeRows"],
  "steglitzSchoolV250.json": ["boxes", "rods", "nativeRows"],
  "steglitzCourtyardV251.json": ["boxes", "rods", "nativeRows"],
  "steglitzWindowsV273.json": ["boxes", "rods", "nativeRows"],
  "steglitzCourtGroundV251.json": ["boxes", "rods", "nativeRows"],
  "chorinerV250.json": ["faces"],
  // Finite mapped bridge constructor packets; roots retain only decoded
  // geometry and their small navigation, never packed mesh/source objects.
  "spreeBridgesV242.json": ["core"],
  "museumBridgesV243.json": ["core"],
  "ihzV241.json": ["drawn", "minecraft"],
  "ihzV241Previous.json": ["records"],
  "aegCampusV241.json": ["drawn", "minecraft"],
  "quartier207V241.json": ["drawn", "minecraft"],
  "quartier207V241Previous.json": ["records"],
  "staatsbibliothekV241.json": ["drawn", "minecraft"],
  "staatsbibliothekV241Previous.json": ["records", "lineRecords", "boxes", "blocks", "surfaces"],
  "staatsoperV240.json": ["drawn", "minecraft"],
  "staatsoperV240Previous.json": ["records", "boxes", "segments"],
  // Atomic named-site packets are immutable construction inputs. Prepared
  // generators retain one receipt only until decoding; roots keep no payload.
  "requiredMitteV239.json": ["drawn", "minecraft"],
  "schlossplatzV239AltMittePrevious.json": ["records"],
  "northElevatedV238Replacement.json": ["packets"],
  "southElevatedV238Replacement.json": ["packets", "core"],
  "venuesV238Replacement.json": ["packets"],
  "namedElevatedStationsV334.json": ["packets"],
  "katzengrabenV334.json": ["packets"],
  "houseDoorsV233.json": ["chunks"],
  "roofHouseV233.json": ["packets"],
  "houseCurbsV233.json": ["packets"],
  "boulevardArchitectureV235.json": ["packets"],
  "citywestStreetsV235.json": ["packets"],
  "cityStreetsV249.json": ["packets"],
  "ringStationsV232.json": ["sites"],
  "spreeFacadesV231.json": ["sites"],
  "colonnadesV231.json": ["sites"],
  "monbijouV231.json": ["sites"],
  "monbijouV231Native.json": ["sites"],
  "monbijouV231Navigation.json": ["bridges"],
  "westIndustrialV230Envelopes.json": ["sites"],
  "westIndustrialV230Native.json": ["sites"],
  "centralNamedV230.json": ["sites"],
  "centralNamedV230Envelopes.json": ["sites"],
  "centralNamedV230Native.json": ["sites"],
  "spandauBotanicalV230.json": ["sites"],
  "pankeBanksV229.json": ["banks"],
  "pankeNativeBanksV229.json": ["banks"],
  "parkTerrainV229Changes.json": ["cells"],
  "fritzRodelbahnV229.json": ["models"],
  "districtCourtsV229.json": ["sites"],
  "districtCourtsV229Envelopes.json": ["sites"],
  "districtCourtsV229Native.json": ["sites"],
  "schoolCultureV228.json": ["sites"],
  "rosenthalerV228.json": ["facades"],
  "hospitalV228Profile.json": ["sites"],
  "hospitalV228Envelopes.json": ["sites"],
  "hospitalV228Native.json": ["sites"],
  "arenaStationV225Envelopes.json": ["surfaces", "blocks"],
  "townhallV227Profile.json": ["sites"],
  "townhallV227Envelopes.json": ["sites"],
  "townhallV227Native.json": ["sites"],
  "boulevardTransportV210.json": ["cells"],
  "boulevardCurbsV210.json": ["segments", "nativeRuns"],
  "weddingSitesV210.json": ["boxes", "blocks"],
  "weddingSitesV210Envelopes.json": ["surfaces", "blocks"],
  "westCivicV210.json": ["groups"],
  "neukoellnPlacesV210.json": ["surfaces", "shellBlocks", "boxes", "blocks"],
  "districtStreets.json": ["curbs_m", "markings_m"],
  "schlossEastStreets.json": ["curbs_m"],
  "bndHeadquartersV174Source.json": ["surfaces", "boxes", "nativeBoxes"],
  "moabitJusticeV166Source.json": ["surfaces", "facadeBoxes", "nativeRuns", "nativeBarWindows"],
  "tuWaterV168Source.json": ["surfaces", "facadeBoxes", "nativeRows", "nativeDetailRows"],
  "alexanderNorthV166Source.json": ["surfaces", "facadeBoxes", "nativeRuns"],
  "mitteHeritageV166Source.json": ["surfaces", "facadeBoxes", "nativeRows", "groundSurfaces", "groundRuns"],
  "zooGroundsV165Source.json": ["surfaces", "facadeBoxes", "nativeRows", "groundSurfaces", "groundRuns"],
  "hackescherMarktV163Source.json": ["surfaces", "facadeBoxes", "nativeBlocks"],
  "cityWestCinemasV166Source.json": ["surfaces", "facadeBoxes", "nativeBlocks"],
  "neueSynagogeV167Source.json": ["detailRods", "authoredSurfaces", "nativeBlocks"],
  "zooStationV165Source.json": ["surfaces", "beams", "boxes", "nativeBlocks"],
  "zionskircheV174Drawn.json": ["surfaces", "detailRods"],
  "breitscheidTowersSource.json": ["facadeBoxes", "nativeBlocks"],
  "kranzlerV165Source.json": ["facadeBoxes"],
  "outerThinOutlines.json": ["positions"],
  "steglitzV182Source.json": ["surfaces", "boxes", "rods"],
  "steglitzV182Native.json": ["boxes"],
  "cityRecognitionV182.json": ["segments", "boxes"],
  "justicePalaceV183.json": ["segments", "boxes", "roofTriangles"],
  "justicePalaceV183Native.json": ["nativeRows"],
  "scheunenFacadesV183.json": ["boxes"],
  "scheunenFacadesV183Native.json": ["nativeRows"],
  "alexanderStationsV183Source.json": ["profiles"],
  "westLandmarksV187.json": ["groups"],
  "olympicGroundsV201.json": ["groups", "gatewayOffsets"],
  "eastLandmarksV187.json": ["cells"],
  "eastLandmarksV187Native.json": ["cells"],
  "southWestLandmarksV187.json": ["sites"],
  "southWestLandmarksV187Native.json": ["sites"],
  "northSitesV190.json": ["cells"],
  "northSitesV190Native.json": ["cells"],
  "airportsV194.json": ["surfaces", "boxes"],
  "teufelsbergStationV195.json": ["surfaces", "lines"],
  "westLakesV194.json": ["sites"],
  "lindenCorridorV197.json": ["surfaces", "boxes", "blocks"],
  "tegelSpandauV198.json": ["sites"],
  "tegelSpandauV198Native.json": ["sites"],
  "northParksV198Drawn0.json": ["cells"],
  "northParksV198Drawn1.json": ["cells"],
  "northParksV198Native0.json": ["cells"],
  "northParksV198Native1.json": ["cells"],
  "eastParksV198.json": ["grounds", "trees", "paths", "facades", "buildings"],
  "librariesV202.json": ["surfaces", "boxes", "blocks"],
  "bendlerblockV202.json": ["surfaces", "boxes", "blocks"],
  "centralSitesV200.json": ["surfaces", "boxes", "blocks"],
  "charlottenburgerTorV201.json": ["boxes"],
  "wuhlheideV201.json": ["sites"],
  "wuhlheideV201Native.json": ["sites"],
  "waldbuehneV201.json": ["sites"],
  "waldbuehneV201Native.json": ["sites"],
  "berlinBoundariesV200.json": ["stateXz", "stateSegments", "wallXz", "wallSegments"],
  "regionOutlinesV200.json": ["groups"],
  "regionOutlinesV200Native.json": ["groups"],
  "westernMotorwaysV205.json": ["groups"],
  "steglitzMotorwayV226.json": ["positions", "colors", "rails", "nativeRows"],
  "schoolsPlacesV205.json": ["schools", "places"],
  "religiousSitesV205.json": ["sites"],
  // Constructor-only v206 paint/model arrays; signal and terrain metadata remain stable.
  "altMitteTransportV206.json": ["cells"],
  "altMitteSidewalksV226.json": ["cells"],
  "uraniaArcV206.json": ["sites"],
  "chariteBettenhausV207.json": ["boxes", "nativeBlocks", "nightBoxes", "nightNativeBlocks"],
  "ministrySpreeV207.json": ["surfaces", "boxes", "blocks"],
  "northCorridorV208.json": ["surfaces", "boxes", "blocks", "nightBoxes", "nightBlocks"],
  "embassiesV208.json": ["boxes", "blocks", "cylinders"],
  "labourQuartierV208.json": ["surfaces", "boxes", "blocks"],
  "prisonsMemorialsV209.json": ["boxes", "blocks"],
  "prisonsMemorialsV209Envelopes.json": ["surfaces", "ground", "envelopeBlocks"],
  "volksbuehneEnvelopeV209.json": ["drawn", "native"],
  "kiezFacadesV209.json": ["surfaces", "shellBlocks", "boxes", "blocks"],
  "orankeseeV209.json": ["shoreline", "sand", "features"],
  "iccV199.json": ["sites"],
  "iccV199Native.json": ["sites"],
  "funkturmV199.json": ["groups"],
  "funkturmV199Native.json": ["groups"],
  "cemeteryGrunewaldV199Drawn.json": ["positions", "colors", "boxes"],
  "cemeteryGrunewaldV199Native.json": ["boxes"],
};

// These arrays contain only a few records of already-packed base64 strings.
// Direct literals avoid a second retained copy inside a JSON.parse literal.
const PACKED_SOURCE_JSON_FIELDS: Readonly<Record<string, readonly string[]>> = {
  "wilhelmStreetFrontsV325.json": ["runs"],
  "wilhelmStreetFrontsV325Sources.json": ["nativeVoxels"],
  // New source-bound housing metadata is read through ordinary own-data
  // descriptors. Only its separate constructor rows use weak decoding.
  "wilhelmHousingV324.json": ["runs"],
  "wilhelmHousingV324Sources.json": ["nativeVoxels"],
  "districtStreets.json": ["surfaces"],
  "schlossEastStreets.json": ["surfaces"],
  // Already-packed ground complements: share each base64 literal once.
  "altMitteGroundSeamsV206.json": ["cells_u32", "spans_u32", "tops_f32", "triangles_f32", "edges_f32"],
};

// Audited immutable packed strings. Keep one strong decoded primitive per field;
// no WeakRef, numeric conversion or geometry transformation. These sources occur
// in the current worker/main graphs, so lossless source packing avoids duplicated
// uncompressed base64 literals while preserving the existing source lifetime.
export const LOSSLESS_PACKED_STRING_FIELDS: Readonly<Record<string, readonly string[]>> = {
  "roadGroundV343.json": Object.keys(surveyLayoutsV383["roadGroundV343.json"]),
  "mittePlazaEdgesV367.json": Object.keys(surveyLayoutsV383["mittePlazaEdgesV367.json"]),
  "bayerCampusV277.json": ["drawnPositions", "drawnColors", "drawnDetails", "nativeDetails"],
  "bayerCampusV277Legacy.json": ["drawn", "native"],
  "lehrterV277.json": ["sourcePositions", "sourceColors", "facadeBoxes", "nativeBoxes"],
  "rkiMoabitV277.json": ["drawnPositions", "drawnColors", "drawnDetails", "nativeDetails", "nativeBodies"],
  "tiergartenWerkhofV275.json": ["drawnPositions", "drawnColors", "drawnDetails", "nativeDetails"],
  "operaTheatresV274.json": ["sourcePositions", "nativeBoxes"],
  "drawnWaterBoundary.json": ["cells_u32", "triangles_f32", "edges_f32"],
  "altMitteGroundSeamsV206.json": ["cells_u32", "triangles_f32", "edges_f32"],
  "westVenuesV260.json": ["sourcePositions", "facadeBoxes", "nativeBoxes"],
  "pressQuarterV272.json": ["sourcePositions", "facadeBoxes", "nativeBoxes"],
  "theatresV272.json": ["sourcePositions", "facadeBoxes", "nativeBoxes"],
};

// Encode existing lazy fields only. Their cache/ownership policy is independent
// of compression; packed base64 fields above keep their direct-literal path.
const GZIP_DECODER = fileURLToPath(new URL("./src/losslessGzipJson.ts", import.meta.url));
const STREET_FIELD_DECODER = fileURLToPath(new URL("./src/losslessSurveyFieldV383.ts", import.meta.url));
const BASE85_DECODER = fileURLToPath(new URL("./src/losslessGzipBase85.ts", import.meta.url));

/**
 * The northern builders read a tiny catalogue, select one variant, then
 * construct a single mesh at a time. Never inflate the other variant or
 * its triangle provenance while enumerating keys. Retain the outer weak
 * array identity. The inner payloads are immutable primitive strings, so
 * recomputing one on a later read preserves observable value identity.
 */
function northernAttributePlan(
  sourcePath: string,
  field: string,
  value: unknown,
  pack: (json: string) => { encoded: string },
): string | undefined {
  const catalogue = sourcePath === "data/railSseArchitectureV307.json" && field === "models";
  const contacts = field === "meshes" && (
    sourcePath === "data/coreTerrainContactV307.json" ||
    sourcePath === "data/railTerrainContactApproachV309.json" ||
    sourcePath === "data/railTerrainContactV307.json"
  );
  if ((!catalogue && !contacts) || !Array.isArray(value) || !value.length ||
    !value.every(row => row && typeof row === "object" && typeof row.native === "boolean" &&
      typeof row.key === "string" && typeof row.positions === "string" &&
      typeof row.colors === "string" && typeof row.indices === "string")) return;
  const attributes = new Set(["positions", "colors", "indices", "normals", "sourceTriangleOrdinals"]);
  // A single index attribute is up to 12 MB. Bound each inflater and JSON
  // parser invocation even for that mesh. Only one attribute is joined.
  const limit = 512 * 1024;
  const rows = value.map(row => {
    const properties = Object.entries(row).map(([key, data]) => {
      const property = JSON.stringify(key);
      if (!attributes.has(key) || typeof data !== "string" || !data.length) {
        return `[${property}]:${exactJson(data)}`;
      }
      const parts: string[] = [];
      for (let start=0; start<data.length; start+=limit) {
        const { encoded } = pack(JSON.stringify(data.slice(start, start+limit)));
        parts.push(`__decodeLosslessGzip(${JSON.stringify(encoded)})`);
      }
      const decode = parts.length === 1 ? parts[0] : `[${parts.join(",")}].join("")`;
      return `get [${property}](){return ${decode}},` +
        `set [${property}](v){Object.defineProperty(this,${property},{value:v,enumerable:true,writable:true,configurable:true})}`;
    });
    return `{${properties.join(",")}}`;
  });
  return `[${rows.join(",") }]`;
}

/** JSON.stringify normally changes -0 and non-finite parsed JSON numbers. */
function exactJson(value: unknown): string {
  const ordinary = JSON.stringify(value);
  let token = "\u0000isometric-json-number\u0000";
  while (ordinary.includes(JSON.stringify(token).slice(1, -1))) token += "_";
  const replacements: Array<[string, string]> = [];
  const encoded = JSON.stringify(value, (_key, item: unknown) => {
    if (typeof item !== "number" || (Number.isFinite(item) && !Object.is(item, -0))) {
      return item;
    }
    const marker = `${token}${replacements.length}`;
    replacements.push([
      JSON.stringify(marker),
      Object.is(item, -0) ? "-0" : item > 0 ? "1e400" : "-1e400",
    ]);
    return marker;
  });
  return replacements.reduce(
    (text, [marker, number]) => text.replaceAll(marker, number),
    encoded,
  );
}

/** Object-literal __proto__ is special syntax; JSON.parse keeps an own key. */
function hasProtoKey(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  if (Object.hasOwn(value, "__proto__")) return true;
  return Object.values(value).some(hasProtoKey);
}

export type LosslessJsonTransform = {
  code: string;
  map: null;
  moduleType: "js";
};

/**
 * Preserve the complete source values, but decode large top-level arrays only
 * when a consumer reads that field. Day does not need to instantiate the
 * separate native-block rows; a Worker reading metadata does not need to
 * instantiate the main thread's render arrays. Strong caches retain identity
 * and mutations after the first read. No coordinate is quantized or omitted.
 *
 * Named exports use pure initializers so the bundler can remove unused ones;
 * an actually imported named array and its default-object field share one
 * cached value. Audited, read-only construction fields use weak caches so their
 * consumed object graphs can be collected; their exact encoded values remain
 * available for reconstruction. Unsupported WeakRef uses the strong cache.
 * This plugin is scoped to the application's source payloads:
 * their consumers read fields and mutate returned arrays, but do not inspect
 * property descriptors or replace sealed/frozen fields. Lazy fields expose
 * accessors, so descriptor-sensitive objects are outside this contract.
 */
export function transformLosslessJsonData(
  source: string,
  id: string,
  thresholdBytes = LOSSLESS_JSON_FIELD_BYTES,
  preparedGzip?: ReadonlyMap<string, Uint8Array>,
  requiredFamily?: RequiredSiteFamily,
): LosslessJsonTransform | undefined {
  const normalizedId = id.replaceAll("\\", "/");
  const retainedName = normalizedId.match(/\/src\/app\/src\/([^/]+)$/)?.[1];
  const eagerRetainedSource = EAGER_RETAINED_SOURCE_NAMES.some(name => name === retainedName)
    || CIVIC_COMPACT_SOURCES_V350.has(normalizedId.match(/\/src\/app\/src\/data\/([^/]+)$/)?.[1] ?? "");
  const sourcePath = normalizedId.match(/\/src\/app\/src\/(.+)$/)?.[1] ?? "";
  const eagerV274 = LOSSLESS_EAGER_FIELDS_V274[sourcePath] ?? [];
  const eagerV282 = LOSSLESS_EAGER_FIELDS_V282[sourcePath] ?? [];
  const eagerV309 = LOSSLESS_NORTHERN_EAGER_FIELDS_V309[sourcePath] ?? [];
  const eagerV318 = LOSSLESS_EAGER_FIELDS_V318[sourcePath] ?? [];
  const eagerV319 = exactEagerFieldsV319(sourcePath, source);
  const eagerV320 = exactEagerFieldsV320(sourcePath, source);
  const eagerV321 = exactEagerFieldsV321(sourcePath, source);
  const eagerV322 = exactEagerFieldsV322(sourcePath, source);
  const eagerV325 = exactEagerFieldsV325(sourcePath, source);
  const eagerV347 = exactPackedFieldsV347(sourcePath, source);
  const authoredEagerV322 = sourcePath === "data/memorialPreviousV322.json" ? ["families"]
    : sourcePath === "data/youthTheatresV322.json" ? ["navigation"]
    : sourcePath === "data/universitiesPreviousV322.json" ? ["plans"] : [];
  const governmentEagerV321 = sourcePath === "data/federalMinistriesV321.json" || sourcePath === "data/berlinSenateBuildingsV321.json" || sourcePath === "data/universitiesArchitectureV322.json"
    ? ["sites", "navigation", "oldBodies", "sourcePrisms"]
    : sourcePath === "data/berlinSenatePreviousV321.json" ? ["drawn", "nativeFull", "nativeMobile", "preview"] : [];
  const eagerFields = [...(eagerV282.length ? eagerV282 : eagerV274.length ? eagerV274 : LOSSLESS_EAGER_FIELDS_V270[sourcePath] ?? []), ...eagerV309, ...eagerV318, ...eagerV319, ...eagerV320, ...eagerV321, ...eagerV322, ...eagerV325, ...eagerV347, ...governmentEagerV321, ...authoredEagerV322];
  if ((!DATA_JSON.test(normalizedId) && !eagerRetainedSource && !eagerFields.length) ||
      (!eagerRetainedSource && !eagerFields.length && source.length < thresholdBytes)) {
    return undefined;
  }
  const base85 = LOSSLESS_BASE85_SOURCES_V263.has(sourcePath) || eagerV347.length > 0;
  const gzipDecoder = base85 ? BASE85_DECODER : GZIP_DECODER;
  // Keep the old base64 admission test exactly; encoding never changes whether
  // a field is eager/lazy, compressed or retained strongly/weakly.
  const pack = (json: string) => {
    const original = gzipSync(json, { level: 9 });
    // Preserve the v181 gzip OS marker across macOS/Linux builds. Only this
    // metadata byte changes; compressed data, admission and prepared bytes do not.
    original[9] = 0x13;
    const bytes = preparedGzip?.get(json) ?? original;
    return { encoded: base85 ? encodeLosslessBase85(bytes) : Buffer.from(bytes).toString("base64"),
      admissionLength: Math.ceil(original.length / 3) * 4 };
  };
  const data: unknown = JSON.parse(source.replace(/^\uFEFF/, ""));
  const neighbourhood = transformNeighbourhoodPlansV300(data, sourcePath, gzipDecoder, exactJson, pack);
  if (neighbourhood) return neighbourhood;
  if (eagerRetainedSource) {
    if (!data || typeof data !== "object") return undefined;
    const { encoded: packed, admissionLength } = pack(source.replace(/^\uFEFF/, ""));
    if (admissionLength >= source.length * .8) return undefined;
    if (Array.isArray(data)) return {
      code: `import { decodeLosslessGzipJson as __decodeLosslessGzip } from ${JSON.stringify(gzipDecoder)};\nexport default /* @__PURE__ */ __decodeLosslessGzip(${JSON.stringify(packed)});`,
      map: null, moduleType: "js",
    };
    const declarations: string[] = [];
    const exports: string[] = [];
    for (const [index, key] of Object.keys(data).entries()) {
      if (key === "default" || !EXPORT_NAME.test(key)) continue;
      declarations.push(`const __field${index} = __source[${JSON.stringify(key)}];`);
      exports.push(`__field${index} as ${key}`);
    }
    return {
      code: `import { decodeLosslessGzipJson as __decodeLosslessGzip } from ${JSON.stringify(gzipDecoder)};\nconst __source = /* @__PURE__ */ __decodeLosslessGzip(${JSON.stringify(packed)});\n${declarations.join("\n")}\nexport { ${exports.join(", ")} };\nexport default __source;`,
      map: null,
      moduleType: "js",
    };
  }
  // These packets contain a handful of objects and already-packed base64
  // strings, not huge numeric arrays. Wrapping them in JSON.parse would retain
  // both the encoded JSON text and another copy of every base64 string after
  // the first read. Direct literals share the original string constants.
  // Four separately source/field-pinned V322 native mesh fields and the one
  // exact V325 packet-062 mesh field instead use
  // eager gzip/Base64 below. Their complete string values and strong ownership
  // stay exact; every other packed packet keeps the direct literal rule.
  const packedPacket = PACKED_PACKET_JSON.test(normalizedId);
  // Require the direct data directory as well as the complete audited filename.
  const sourceName = normalizedId.match(/\/src\/app\/src\/data\/([^/]+)$/)?.[1] ?? "";
  const weakFields = READONLY_CONSTRUCTION_JSON_FIELDS[sourceName] ?? [];
  const packedFields = PACKED_SOURCE_JSON_FIELDS[sourceName] ?? [];
  const packedStrings = LOSSLESS_PACKED_STRING_FIELDS[sourceName] ?? [];
  if (Array.isArray(data)) {
    const rings = packNavigationRings(sourcePath, source, data, exactJson);
    if (rings) {
      const decoder = fileURLToPath(new URL("./src/packedNavigationRings.ts", import.meta.url));
      return {
        code: `import { restoreNavigationRings } from ${JSON.stringify(decoder)};\nexport default /* @__PURE__ */ restoreNavigationRings(${JSON.stringify(rings)});`,
        map: null, moduleType: "js",
      };
    }
    const original = source.replace(/^\uFEFF/, "");
    const { encoded: packed, admissionLength } = pack(original);
    // Root-array navigation packets retain their normal eager import/identity.
    // Compress only their source literal, never their live mutable values.
    if (admissionLength < original.length * 0.8) return {
      code: `import { decodeLosslessGzipJson as __decodeLosslessGzip } from ${JSON.stringify(gzipDecoder)};\nexport default /* @__PURE__ */ __decodeLosslessGzip(${JSON.stringify(packed)});`,
      map: null,
      moduleType: "js",
    };
    return {
      code: `export default /* @__PURE__ */ JSON.parse(${JSON.stringify(original)});`,
      map: null,
      moduleType: "js",
    };
  }
  if (!data || typeof data !== "object") return undefined;
  const declarations: string[] = [];
  const exports: string[] = [];
  const properties: string[] = [];
  let lazyFields = 0;
  let gzipUsed = false;
  let surveyUsed = false;
  for (const [index, [key, value]] of Object.entries(data).entries()) {
    if (requiredFamily && (key === "drawn" || key === "minecraft") && key !== requiredFamily) continue;
    const json = exactJson(value);
    const surveyMeshes = key === "meshes" ? packSurveyMeshes(sourcePath, source, value) : undefined;
    const field = `__field${index}`;
    const property = `[${JSON.stringify(key)}]`;
    // Explicitly audited construction objects (for example separate drawn/native
    // packed models) own arrays too. Keep only those opted-in objects weak;
    // ordinary object and navigation identity remains eager and unchanged.
    const constructionObject = weakFields.includes(key) && value !== null && typeof value === "object";
    const packedString = typeof value === "string" && packedStrings.includes(key);
    if (DATA_JSON.test(normalizedId) && !packedPacket && !eagerV274.includes(key) && !eagerV282.includes(key) && !eagerV309.includes(key) && !eagerV318.includes(key) && !eagerV319.includes(key) && !eagerV320.includes(key) && !eagerV321.includes(key) && !eagerV322.includes(key) && !eagerV347.includes(key) && !governmentEagerV321.includes(key) && !authoredEagerV322.includes(key) && (!packedFields.includes(key) || packedString) && (Array.isArray(value) || constructionObject || packedString) && json.length >= thresholdBytes) {
      lazyFields += 1;
      const cache = `__cache${index}`;
      const loaded = `__loaded${index}`;
      const read = `__read${index}`;
      let decode = `JSON.parse(${JSON.stringify(json)})`;
      const layout = surveyLayoutsV383[sourceName]?.[key];
      const survey = layout && typeof value === "string" ? encodeSurveyFieldV383(value, layout) : undefined;
      const cityMesh = constructionObject && packCityMeshField(sourceName, key, value, exactJson, pack);
      const kerbs = key === "curbs_m" && sourcePath === "data/districtStreets.json" && eagerV320.length
        ? packStreetKerbs(value) : undefined;
      const northern = constructionObject && northernAttributePlan(sourcePath, key, value, pack);
      if (northern) {
        decode = northern;
        gzipUsed = true;
      } else if (surveyMeshes || kerbs) {
        decode = `__decodeLosslessGzip(${exactJson(surveyMeshes ?? kerbs)})`;
        gzipUsed = true;
        surveyUsed = !base85;
      } else if (cityMesh) {
        decode = cityMesh;
        gzipUsed = true;
        surveyUsed = !base85;
      } else if (survey) {
        decode = `__decodeLosslessGzip(${JSON.stringify(survey)})`;
        gzipUsed = true;
        surveyUsed = !base85;
      } else {
        const { encoded: packed, admissionLength } = pack(json);
        // Avoid decode work for poorly compressible data. No values change.
        if (admissionLength < json.length * 0.8) {
          decode = `__decodeLosslessGzip(${JSON.stringify(packed)})`;
          gzipUsed = true;
        }
      }
      if (weakFields.includes(key)) {
        const weak = `__weak${index}`;
        declarations.push(
          `let ${cache}, ${weak}, ${loaded} = false;`,
          `function ${read}() {`,
          // A setter is an explicit ownership transfer and always stays strong.
          `  if (${loaded}) return ${cache};`,
          `  let value = ${weak}?.deref();`,
          "  if (value === undefined) {",
          `    value = ${decode};`,
          `    if (typeof WeakRef === "function") ${weak} = new WeakRef(value);`,
          `    else { ${cache} = value; ${loaded} = true; }`,
          "  }",
          "  return value;",
          "}",
          // Only a genuinely imported named export should retain this value.
          // Production tree shaking removes this initializer for default reads.
          `const ${field} = /* @__PURE__ */ ${read}();`,
        );
      } else {
        declarations.push(
          `let ${cache}, ${loaded} = false;`,
          `function ${read}() {`,
          `  if (!${loaded}) {`,
          `    ${cache} = ${decode};`,
          `    ${loaded} = true;`,
          "  }",
          `  return ${cache};`,
          "}",
          `const ${field} = /* @__PURE__ */ ${read}();`,
        );
      }
      properties.push(
        `get ${property}() { return ${read}(); }`,
        [
          `set ${property}(value) {`,
          '  if (Object.isFrozen(this)) throw new TypeError("Cannot assign a frozen source field");',
          `  ${cache} = value; ${loaded} = true;`,
          "}",
        ].join("\n"),
      );
    } else {
      let literal = hasProtoKey(value)
        ? `/* @__PURE__ */ JSON.parse(${JSON.stringify(json)})`
        : json;
      // These exact fields were eager literals before v270. Keep a direct,
      // strongly owned value (including named-export identity); only encode
      // its immutable source more compactly. Do not introduce a getter/cache.
      if (surveyMeshes) {
        literal = `/* @__PURE__ */ __decodeLosslessGzip(${exactJson(surveyMeshes)})`;
        gzipUsed = true;
        surveyUsed = !base85;
      } else if (eagerFields.includes(key)) {
        if (eagerV319.includes(key)) assertEagerFieldV319(sourcePath, key, json);
        if (eagerV320.includes(key)) assertEagerFieldV320(sourcePath, key, json);
        if (eagerV321.includes(key)) assertEagerFieldV321(sourcePath, key, json);
        if (eagerV322.includes(key)) assertEagerFieldV322(sourcePath, key, json);
        if (eagerV325.includes(key)) assertEagerFieldV325(sourcePath, key, json);
        if (eagerV347.includes(key)) assertPackedFieldV347(sourcePath, key, json);
        if (base85 && key === "surfaces" && eagerV320.includes(key) &&
            (sourcePath === "data/districtStreets.json" || sourcePath === "data/schlossEastStreets.json")) {
          literal = `/* @__PURE__ */ __decodeLosslessGzip(${exactJson(packStreetSurfaces(value))})`;
          gzipUsed = true;
        } else {
          const { encoded: packed, admissionLength } = pack(json);
          if (admissionLength < json.length * .8) {
            literal = `/* @__PURE__ */ __decodeLosslessGzip(${JSON.stringify(packed)})`;
            gzipUsed = true;
          }
        }
      }
      declarations.push(`const ${field} = ${literal};`);
      properties.push(`${property}: ${field}`);
    }
    // Export aliases may be reserved words, but bindings above never are.
    if (key !== "default" && EXPORT_NAME.test(key)) exports.push(`${field} as ${key}`);
  }
  if (lazyFields === 0 && !packedPacket && !packedFields.length && !gzipUsed) return undefined;
  const moduleDecoder = surveyUsed ? STREET_FIELD_DECODER : gzipDecoder;
  return {
    code: `${gzipUsed ? `import { decodeLosslessGzipJson as __decodeLosslessGzip } from ${JSON.stringify(moduleDecoder)};\n` : ""}${declarations.join("\n")}\nexport { ${exports.join(", ")} };\nexport default {\n${properties.join(",\n")}\n};`,
    map: null,
    moduleType: "js",
  };
}

/** Install separately in the application and Worker build plugin lists. */
export function losslessJsonData(
  zopfliFields: readonly LosslessZopfliField[] = LOSSLESS_ZOPFLI_FIELDS_V274,
): Plugin {
  const preparation = createLosslessZopfliPreparation(zopfliFields, exactJson);
  let productionBuild = false;
  return {
    name: "isometric-berlin-lossless-json-data",
    enforce: "pre",
    configResolved(config) {
      productionBuild = config.command === "build";
    },
    resolveId: resolveRequiredSiteImport,
    async transform(source, id) {
      // A dynamic module namespace retains every named export. Limit this
      // streamed entry to the default object so its weak packet getter is
      // decoded only for the active tile and remains collectible afterwards.
      if (/\/primaryColoursV273_\d{2}\.json\?colour-bank$/.test(id)) {
        return {
          code: `export { default } from ${JSON.stringify(id.split("?")[0])};`,
          map: null,
          moduleType: "js" as const,
        };
      }
      const family = requiredSitePacketFamily(id);
      const canonicalId = family ? id.split("?")[0] : id;
      const prepared = productionBuild ? await preparation.prepare(source, canonicalId) : undefined;
      const result = transformLosslessJsonData(source, canonicalId, LOSSLESS_JSON_FIELD_BYTES, prepared, family);
      // These tile banks build private data objects. Their standalone synchronous
      // re-exports must not turn unused imports into eager browser requests.
      if (result && STREAMED_TILE_DATA_V362.test(id)) {
        return { ...result, moduleSideEffects: false };
      }
      return result;
    },
    buildEnd() {
      preparation.clear();
    },
  };
}
