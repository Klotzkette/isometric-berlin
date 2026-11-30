import { isFritzArenaPrismV390, fritzNorthTerraceTopV390 } from "./fritzArenaOwnershipV390";
import type { CorePrismChecksV383 } from "./corePrismChecksV383";
import { isLeopoldplatzFountainPad } from "./leopoldplatzFountainV367";
import {treptowWaterfrontV317Solids} from "./treptowWaterfrontV317Navigation";
import {neukoellnLandmarksV305Solids} from "./NeukoellnLandmarksV305Navigation";
import { admitsMoabitMitteV300Core, isMoabitMitteV300OldCore } from "./MoabitMitteV300Ownership";
import { admitsWestKiezV302Core, isWestKiezV302OldCore } from "./WestKiezV302CoreOwnership";
import { moabitMitteV300Solids } from "./MoabitMitteV300Navigation";
import { westKiezV302Solids } from "./WestKiezV302CoreNavigation";
import { admitsChancelleryCanopySourceV289, isChancelleryCanopyOldPrismV289 } from "./ChancelleryCanopySourceV289Ownership";
import { chancelleryCanopySolidsV289 } from "./ChancelleryCanopyV289Navigation";
import { isPotsdamerSouthStationPhotoSource, isPotsdamerStationPhotoStripSource,
  POTSDAMER_STATION_PHOTO_STRIP_RECEIPT as stationStrip } from "./potsdamerStationPhotoOwnership";
import { potsdamerStationStripPhotoSolids } from "./potsdamerStationPhotoStrip";
import { UBAHN_BARRIERS_V281 } from "./ubahnEntrancesV281Profile";
import { isWeltkugelSourceV281 } from "./weltkugelV281Ownership";
import { weltkugelBodyBlockedV281 } from "./WeltkugelBrunnenV281";
import { bmfForecourtFloorV281 } from "./BmfForecourtV281";
import { moabitCoalBodyBlockedV281, moabitCoalFloorV281At } from "./moabitCoalV281Profile";
import { prisonEnclosuresV281SolidAt } from "./PrisonEnclosuresV281";
import { pekingerPlatzFloorV281At, pekingerTablesBlockedV281 } from "./PekingerPlatzV281";
import { isBayerCampusSourceV277 } from "./bayerCampusV277Ownership";
import { bayerCampusSolidsV277 } from "./bayerCampusV277Profile";
import { isLehrterSourceV277 } from "./lehrterV277Ownership";
import { lehrterSolidsV277 } from "./lehrterV277Profile";
import { isRkiMoabitSourceV277 } from "./rkiMoabitV277Ownership";
import { rkiMoabitSolidsV277 } from "./rkiMoabitV277Profile";
import {zooWestReliefHeightV379} from "./zooWestReliefV379";
import {isZooWestSourceV379} from "./zooWestOwnersV379";
import { isZooWestSourceV276 } from "./zooWestV276Ownership";
import { zooWestSolidsV276 } from "./zooWestV276Profile";
import { isZooHouseSourceV282 } from "./zooHousesV282Ownership";
import { zooAviarySolidsV282, zooHouseSolidsV282 } from "./zooHousesV282Profile";
import { isCharlottenburgerCandelabrumV379 } from "./charlottenburgerTorOwnershipV379";
import { isVerkehrskanzelSourceV276 } from "./verkehrskanzelV276Ownership";
import { verkehrskanzelSolidsV276 } from "./verkehrskanzelV276Profile";
import { isSteppengartenShelterSourceV283 } from "./steppengartenShelterV283Ownership";
import { steppengartenShelterSolidsV283 } from "./steppengartenShelterV283Profile";
import { isTiergartenWerkhofSourceV275 } from "./tiergartenWerkhofV275Ownership";
import { tiergartenWerkhofSolidsV275 } from "./tiergartenWerkhofV275Profile";
import { herzJesuV274Solids } from "./herzJesuV274Profile";
import { isOperaTheatrePreviousPrismV274 } from "./operaTheatresV274Ownership";
import { SCHOOLS_COURTS_V274_BASE_PRISM_ID, SCHOOLS_COURTS_V274_UPPER_PARTS, SCHOOLS_COURTS_V274_NATIVE_UPPER_PART, schoolsCourtsV274RoofAt } from "./schoolsCourtsV274Navigation";
import { OPERA_THEATRES_V274_PARTS, operaTheatresV274RoofAt } from "./operaTheatresV274Profile";
import { isTechnikmuseumSourceV272, technikmuseumSolidsV272 } from "./TechnikmuseumV272Profile";
import { THEATRES_V272_PRISM_IDS, THEATRES_V272_PARTS, theatresV272RoofAt } from "./theatresV272Profile";
import { PRESS_QUARTER_V272_PRISM_IDS, PRESS_QUARTER_V272_PARTS, pressQuarterV272RoofAt } from "./pressQuarterV272Profile";
import { auguststrasseUpperSolidsV270 } from "./AuguststrasseMuralV270Profile";
import { golgathaSolidsV270 } from "./golgathaV270Profile";
import { isGolgathaPreviousPartV270 } from "./golgathaV270Ownership";
import { isTachelesFrontSourceV270, tachelesFrontSolidsV270 } from "./TachelesFrontsV270Profile";
import { isMoabitLandmarkSourceV269, moabitLandmarkSolidsV269 } from "./MoabitLandmarksV269Profile";
import { schlesischesTorSolidsV267 } from "./SchlesischesTorV267Profile";
import { isCampusCanopySourceV266, campusCanopySolidsV266, isCampusCanopyPreviousPartV266 } from "./CampusNordV266Profile";
import { isAnhalterSourceV266, anhalterSolidsForV266, isTempodromSourceV266, tempodromRoofAtV266 } from "./TempodromAnhalterV266Profile";
import { isChariteBridgePreviousPartV265 } from "./chariteBridgesV265Ownership";
import { isChariteBridgeSourceV265, chariteBridgeSolidsForV265 } from "./ChariteBridgesV265Profile";
import { WEST_VENUES_V260_PRISM_IDS, WEST_VENUES_V260_PARTS, westVenuesV260RoofAt } from "./westVenuesV260Profile";
import { isAEGCampusCorePrismV241 } from "./aegCampusV241CorePrevious";
import { isSchlossplatzPreviousPartV239, isSchlossplatzCorePrismV239, SCHLOSSPLATZ_SOLIDS_V239 } from "./schlossplatzV239Profile";
import { ELEVATED_STATION_PRISM_IDS_V238, ELEVATED_STATION_SOLIDS_V238 } from "./elevatedStationV238Profile";
import { isColonnadesCorePrismV231 } from "./colonnadesCorePreviousV231";
import { isWeddingRoofCoreV229, weddingRoofV229, WEDDING_ROOF_BOTTOM_Y_V229, WEDDING_ROOF_TOP_Y_V229 } from "./weddingMoabitV229Profile";
import { URANIA_ARC_V206_PRISM_ID, URANIA_ARC_V206_NAVIGATION_PARTS } from "./uraniaArcV206Navigation";
import { isTownhallCorePrismV227 } from "./townhallCorePreviousV227";
import { isDistrictCourtCorePrismV229 } from "./districtCourtCorePreviousV229";
import { PERGAMON_PANORAMA_V202_IDS, PERGAMON_PANORAMA_V202_SOURCE, pergamonPanoramaV202RoofAt } from "./pergamonPanoramaV202Profile";
import { BENDLERBLOCK_V202_PRISM_IDS, BENDLERBLOCK_V202_PARTS, bendlerblockV202RoofAt } from "./bendlerblockV202Profile";
import { centralSitesV200NavigationForPrism, centralSitesV200RoofAt } from "./centralSitesV200Navigation";
import { CENTRAL_SITES_V200_REPLACED_PRISM_IDS } from "./centralSitesV200ReplacementProfile";
import { CENTRAL_SITES_V200_FALSE_PRISM_IDS } from "./centralSitesV200Profile";
import { BERLIN_WALL_MEMORIAL_V174_PRISM_IDS, BERLIN_WALL_MEMORIAL_V174_BUILDINGS, BERLIN_WALL_MEMORIAL_V174_SOLIDS, BERLIN_WALL_MEMORIAL_V174_POSTS, berlinWallMemorialV174RoofAt } from "./berlinWallMemorialV174Profile";
import { ZIONSKIRCHE_V174_TOWER_RING, ZIONSKIRCHE_V174_TOWER_CENTER, zionskircheV174RoofAt } from "./zionskircheV174Profile";
import { buildingTerrainOffset } from "./weinbergTerrainV176";
import { STEGLITZ_V182_PARTS, steglitzV182RoofAt } from "./steglitzV182Profile";
import { steglitzGroundV247At } from "./steglitzGroundV247";
import { steglitzCourtGroundV251Height } from "./steglitzCourtGroundV251Floor";
import { fountainBodyBlockedV248, fountainFloorV248At } from "./fountainNavigationV248";
import { BND_HEADQUARTERS_V174_PARTS, bndHeadquartersV174RoofAt } from "./bndHeadquartersV174Profile";
import { ALT_MITTE_V169_PRISM_IDS, ALT_MITTE_V169_PARTS, altMitteV169RoofAt, prepareAltMitteV169Navigation } from "./altMitteV169Profile";
import { TU_WATER_V168_PRISM_IDS, TU_WATER_V168_PARTS, TU_WATER_V168_STRUCTURE, tuWaterV168StructureSolidAt, tuWaterV168RoofAt } from "./tuWaterV168Profile";
import { TEEHAUS_RUIN_V168_PRISM_IDS, TEEHAUS_RUIN_V168_WALLS } from "./teehausRuinV168Profile";
import { NEUE_SYNAGOGE_V167_PRISM_IDS, NEUE_SYNAGOGE_V167_SOURCE_BOUNDS, neueSynagogeV167RoofAt } from "./neueSynagogeV167Profile";
import { TACHELES_V167_PRISM_IDS, TACHELES_V167_PARTS, tachelesV167RoofAt } from "./tachelesV167Profile";
import { monbijouBathV167WaterAt } from "./monbijouBathV167Profile";
import { KOSMOS_V166_PARTS, kosmosV166RoofAt } from "./kosmosV166Profile";
import { ALEXANDER_NORTH_V166_PRISM_IDS, ALEXANDER_NORTH_V166_PARTS, alexanderNorthV166RoofAt } from "./alexanderNorthV166Profile";
import { ALEXANDER_STATIONS_V183_BUILDING_PARTS, ALEXANDER_STATIONS_V183_HALL_PART_IDS, ALEXANDER_STATIONS_V183_HALL_SOLIDS } from "./alexanderStationsV183Profile";
import { CITYWEST_CINEMAS_V166_PRISM_IDS, CITYWEST_CINEMAS_V166_PARTS, cityWestCinemasV166RoofAt } from "./cityWestCinemasV166Profile";
import { MOABIT_JUSTICE_V166_PRISM_IDS, MOABIT_JUSTICE_V166_PARTS, moabitJusticeV166RoofAt } from "./moabitJusticeV166Profile";
import { MITTE_HERITAGE_V166_PRISM_IDS, MITTE_HERITAGE_V166_PARTS, mitteHeritageV166RoofAt } from "./mitteHeritageV166Profile";
import { ZOO_GROUNDS_V165_PRISM_IDS, ZOO_GROUNDS_V165_PARTS, zooGroundsV165RoofAt } from "./zooGroundsV165Profile";
import { KRANZLER_V165_PRISM_IDS, KRANZLER_V165_PARTS, kranzlerV165RoofAt } from "./kranzlerV165Profile";
import { ZOO_STATION_V165_PRISM_IDS, ZOO_STATION_V165_PARTS, zooStationV165RoofAt } from "./zooStationV165Profile";
import { HUTHMACHER_PRISM_IDS, HUTHMACHER_SOURCE_BOUNDS, huthmacherRoofAt } from "./huthmacherProfile";
import { CAFE_NEUER_SEE_V164_PRISM_IDS, CAFE_NEUER_SEE_V164_PARTS, cafeNeuerSeeRoofAt } from "./cafeNeuerSeeV164Profile";
import { SPANISH_EMBASSY_V164_PRISM_IDS, SPANISH_EMBASSY_V164_SOURCE_BOUNDS, spanishEmbassyV164RoofAt } from "./spanishEmbassyV164Profile";
import { GROSSER_STERN_GATEHOUSES_V164_PRISM_IDS, GROSSER_STERN_GATEHOUSES_V164_PARTS, grosserSternGatehouseRoofAt, grosserSternGatehouseFloorAt } from "./grosserSternGatehousesV164Profile";
import { HACKESCHER_MARKT_V163_PRISM_IDS, HACKESCHER_MARKT_V163_PARTS, hackescherMarktRoofAt } from "./hackescherMarktV163Profile";
import { WEST_SQUARES_V163_PRISM_IDS, WEST_SQUARES_V163_SOURCE_BOUNDS, westSquaresV163RoofAt } from "./westSquaresV163Profile";
import { BREITSCHEID_TOWER_PRISM_IDS, BREITSCHEID_TOWER_SOURCE_BOUNDS, breitscheidTowerRoofAt } from "./breitscheidTowersProfile";
import { CITY_WEST_PROFILE } from "./CityWestDetails";
import { gedaechtniskircheRuinSolidAt } from "./MinecraftGedaechtniskirche";
import { GEDAECHTNISKIRCHE_RETAINED_WINGS } from "./gedaechtniskircheSourceParts";
import { CHARITE_THEATRE_PROFILE, chariteTheatreSourceForPrism, chariteTheatreRoofAt } from "./chariteTheatreProfile";
import { SCHLOSS_EAST_NAVIGATION_BOUNDS, schlossEastNavigationGroundAt } from "./schlossEastNavigation";
import { DHM_PARTS, DHM_PRISM_IDS, dhmPartBaseAt, dhmPartRoofAt } from "./dhmProfile";
import { eastCivicSourceForPrism, eastCivicPartBaseAt, eastCivicPartRoofAt, EAST_CIVIC_LOGGIA_POSTS } from "./eastCivicProfile";
import { RUSSIAN_EMBASSY_SOURCE_IDS, RUSSIAN_EMBASSY_SOURCE_PARTS, RUSSIAN_EMBASSY_SOURCE_DY, russianEmbassyRoofAt } from "./RussianEmbassySourceGeometry";
import { SCHLOSS_EAST_PARTS, FERNSEHTURM_PROFILE, fernsehturmOutlineSolidAt } from "./schlossEastProfile";
import { ALEXANDER_CIVIC_PARTS, ALEXANDER_CIVIC_PRISM_IDS, MARIEN_TOWER, MARIEN_TOWER_PART_IDS,
  RATHAUS_TOWER_ID, RATHAUS_TOWER_PLATFORM, RATHAUS_TERMINAL, rathausTerminalSolidAt,
  alexanderCivicPartBaseAt, alexanderCivicPartRoofAt, alexanderCivicTowerSolidAt } from "./alexanderCivicProfile";
import { gendarmenmarktSourceForPrism, gendarmenmarktPartRoofAt } from "./gendarmenmarktProfile";
import { ritzRoofNavigationV385 } from "./ritzRoofsV385";
import { isRitzCanopyV385, nativeRitzCanopyRingsV385, ritzCanopyRingV385, ritzCanopyTopV385, ritzCanopySoffitV385 } from "./ritzCanopyProfileV385";
import { ebertstrasseTerracePrismV385, ebertstrasseObstaclesV385 } from "./ebertstrasseOfficeOwnersV385";
import { replacesStelePrism } from "./stelenfeldSiteV385";
import { stelenfeldGroundAtV385 } from "./holocaustField";
import { isMehringplatzPrismV383 } from "./mehringplatzOwnersV383";
import { mehringplatzSolidsV383 } from "./mehringplatzNavigationV383";
import { gendarmenmarktPerimeterSourceForPrism } from "./gendarmenmarktPerimeterProfile";
import { LEIPZIGER_SOURCE_PARTS, MALL_PIAZZA_BRIDGE_PRISMS, MALL_PIAZZA_DECK_Y, mallPiazzaCrossingRingV385, mallPiazzaFootwayV385, mallPiazzaPavingHeightV385, leipzigerSourceRoofAt, leipzigerPartSolidBase } from "./leipzigerPlatzSourceProfile";
import { POTSDAMER_MINISTRY_BUILDINGS } from "./potsdamerMinistrySourceProfile";
import { BIKINI_DISPLAY_PARTS, BIKINI_REPLACEMENT_IDS, BIKINI_SOURCE } from "./bikiniProfile";
import { GORKI_BUILDING_PRISM_IDS, GORKI_BUILDING_SOURCE, gorkiPartRoofAt } from "./gorkiBuildingProfile";
import { gripsHansaplatzPartForPrism, gripsHansaplatzRoofAt } from "./gripsHansaplatzProfile";
import { hansaLibraryPartForPrismV237, hansaLibraryRoofAtV237 } from "./hansaLibraryV237Profile";
import { gymnasiumNeubauPartForPrism, gymnasiumNeubauRoofAt } from "./gymnasiumTiergartenProfile";
import { NEUE_WACHE_PRISM_IDS, NEUE_WACHE_PROFILE, NEUE_WACHE_ROOF_INDEX_RING, neueWacheRoofAt } from "./neueWacheProfile";
import { BEHREN42_PRISM_IDS, BEHREN42_SOURCE } from "./Behren42Profile";
import { KOMISCHE_OPER_SOURCE_IDS, KOMISCHE_OPER_SOURCE_PART, KOMISCHE_OPER_GROUND_Y, komischeOperRoofTopAt } from "./KomischeOperSourceGeometry";
import { UNTER_DEN_LINDEN_ENTRANCE_BARRIERS, UNTER_DEN_LINDEN_ENTRANCE_SURFACE_Y, UNTER_DEN_LINDEN_ENTRANCE_DESCENT_M } from "./unterDenLindenEntrancesProfile";
import { PALACES_UDL_SOURCES, PALACES_UDL_PRISM_IDS, palacesUdlPartRoofAt } from "./palacesUdlProfile";
import { JAMES_SIMON_SOURCE, JAMES_SIMON_PRISM_IDS, jamesSimonRoofAt } from "./jamesSimonProfile";
import { schlossNaturkundeSourceForPrism, schlossNaturkundePartRoofAt } from "./schlossNaturkundeProfile";
import { spreebogenTerrainYAt } from "./spreebogenBankProfile";
import { BERLIN_JUNCTION_PRISM_IDS } from "./BerlinJunction";
import { MOABIT_PRISON_PORTAL_PRISM_IDS } from "./MoabitPrisonMemorialPark";
import { DB_TOWER_PRISM_IDS, DB_TOWER_SOURCE, dbTowerDisplayY, dbTowerRoofAt } from "./dbTowerProfile";
import { DOM_ALTES_SOURCE, DOM_PROFILE, museumDisplayY, domRoofAt, altesRoofAt } from "./domAltesMuseumProfile";
import { DOM_ALTES_PRISM_IDS } from "./domAltesMuseumIds";
import { museumTriadSourceForPrism, museumTriadPartRoofAt } from "./museumTriadProfile";
import { ADMIRALSPALAST_IDS, admiralspalastRoofAt } from "./friedrichstrasseArchitectureProfile";
import { FIFTY_HERTZ_IDS, FIFTY_HERTZ_SOURCE, fiftyHertzRoofAt } from "./fiftyHertzProfile";
import { BELLEVUE_IDS, BELLEVUE_OFFICE_ID, BELLEVUE_PROFILE, bellevueRoofTopAt } from "./bellevueProfile";
import { BISMARCK_MOLTKE_PRISM_IDS } from "./bismarckMoltkeProfiles";
import { BUNDESRAT_MAIN_ID, BUNDESRAT_TOP, BUNDESRAT_PROFILE, bundesratRoofTopAt } from "./bundesratProfile";
import { TOPOGRAPHY_TERROR_IDS, TOPOGRAPHY_TERROR_SITE_IDS, TOPOGRAPHY_TERROR_MUSEUM_ID, topographySiteSurfaceAt } from "./topographyTerrorProfile";
import { topographyAuthoredSolids } from "./TopographyTerrorArchitecture";
import { ROHWEDDER_HAUS_IDS, ROHWEDDER_HAUS_SOURCE } from "./rohwedderHausProfile";
import { BOELL_STIFTUNG_LOW_ID, BOELL_STIFTUNG_UNDERSIDE } from "./boellStiftungProfile";
import { FRIEDRICHSTADT_PALAST_PRISM_ID, FRIEDRICHSTADT_PALAST_PROFILE, friedrichstadtPalastTopAt } from "./FriedrichstadtPalastDetails";
import { SOVIET_MEMORIAL_PRISM_IDS } from "./SovietMemorialSource";
import { ROSENGARTEN_PERGOLA_PRISM_ID } from "./rosengartenProfile";
import { musicMuseumPart, musicMuseumPartRoofHeightAt, musicMuseumDisplayTop } from "./museumLenneProfile";
import { CONCERT_HALL_PRISM_IDS, CONCERT_HALL_SOURCE_BOUNDS, concertHallRoofAt } from "./concertHallsProfile";
import { KULTURFORUM_MUSEUM_IDS, kulturforumMuseumRoofHeightAt } from "./kulturforumMuseumsProfile";
import { KULTURFORUM_PIAZZETTA_PRISM_ID } from "./kulturforumPiazzettaV246Profile";
import { hbfNorthRailGroundAt } from "./HbfNorthApproachProfile";
import { invalidenEntryFloorV257At } from "./invalidenCivicV257Navigation";
import { JAKOB_KAISER_EAST_UPPER_PROFILE } from "./parliamentArchitectureProfile";
import { isChancelleryExtensionConstructionPoint } from "./chancelleryExtensionProfile";
import type { PrismPayload, SurfacePayload } from "./IsometricCityWorld";
import { resolveHumboldthafenPrism } from "./humboldthafenCourtyardProfile";
import { ECONOMIC_MINISTRY_SOURCE_IDS, economicMinistryRoofTopAt } from "./EconomicMinistrySourceGeometry";
import {
  minecraftVoxelTreeRetained,
  nativeChestnutTrunkHeight,
  type MinecraftVoxelDetailProfile,
  type VoxelPayload,
  smoothGroundTopSampler,
} from "./terrainPayload";
import { isLenneOakTree } from "./LenneOak";
import {
  decodeTrees,
  parkHedgeSegments,
  parkShrubClusters,
  type ParkDetailsPayload,
  type ParkTree,
  type PlaygroundEquipment,
} from "./ParkDetails";
import {
  createTunnelPortalApproachTester,
  type TunnelPortalCourseInput,
  tunnelWalkCourses,
} from "./TunnelPortals";
import type { PedestrianInput } from "./navigationInput";
import { MAX_MOTION_FRAME_DELTA_SECONDS } from "./renderQuality";
import { SONY_CENTER_ROOF_PRISM_IDS } from "./sonyCenterRoofSource";
import { BODE_SOURCE, GRILL_SOURCE, SPREE_RECOGNITION_PRISM_IDS } from "./spreeRecognitionProfile";
import { bebelplatzSourceForPrism, bebelplatzPartRoofAt } from "./bebelplatzBuildingProfile";
import { hedwigRoofTopAt } from "./HedwigCathedral";
import { ABGEORDNETENHAUS_PROFILE, abgeordnetenhausDisplayTopAt } from "./abgeordnetenhausProfile";
import { NATIONALGALERIE_V183_IDS } from "./neueNationalgalerieV183Profile";
import { createPedestrianBridgeGround } from "./PedestrianBridgeGround";
import type { VisualMode } from "./visualMode";
import { GUSTAV_BRIDGE_SUPPORT_FALLBACK } from "./gustavBridgeSupportSource";
import { ZOLLPACKHOF_PARTS, zollpackhofDisplayTopAt } from "./zollpackhofProfile";
import { isBerlinHistoricDomOldCoreV288, matchesBerlinHistoricDomOwnersV288 } from "./BerlinHistoricCoreV288Ownership";
import { berlinHistoricDomSolidsV288 } from "./BerlinHistoricCoreV288Navigation";
import { admitsPotsdamerCorridorCoreV288, isPotsdamerCorridorOldCoreV288 } from "./PotsdamerCorridorV288Ownership";
import { potsdamerCorridorSolidsV288 } from "./PotsdamerCorridorV288Navigation";
import { berlinKlosterruineSolidsV288 } from "./BerlinKlosterruineV288Navigation";

export {
  heldPedestrianInput,
  isPedestrianHighJumpDoubleActivation,
  isPedestrianSprintDoubleActivation,
  pedestrianMovementActivation,
  PEDESTRIAN_HIGH_JUMP_DOUBLE_ACTIVATION_MS,
  PEDESTRIAN_SPRINT_DOUBLE_ACTIVATION_MS,
  type PedestrianInput,
} from "./navigationInput";

export const PEDESTRIAN_EYE_HEIGHT_M = 1.8;
// A slightly taller, softer presentation jump makes stairs and low urban
// obstacles easy to clear. A bounded double-Space boost reaches the higher
// apex below without allowing repeated airborne stacking.
export const PEDESTRIAN_JUMP_APEX_M = 6.2;
export const PEDESTRIAN_HIGH_JUMP_APEX_M = 10.5;
export const PEDESTRIAN_WALK_SPEED_MPS = 13;
export const PEDESTRIAN_SPRINT_MULTIPLIER = 4;
export const PEDESTRIAN_FAST_RUN_MULTIPLIER = 8;
export const PEDESTRIAN_TURN_SPEED_RAD_S = Math.PI * 0.9;
export const PEDESTRIAN_LOOK_SPEED_RAD_S = Math.PI * 0.7;
export const PEDESTRIAN_GRAVITY_MPS2 = 26;
export const PEDESTRIAN_MAX_PITCH_RAD = (Math.PI * 80) / 180;
export const PEDESTRIAN_FOV_DEGREES = 66;
export const PEDESTRIAN_VIEW_DISTANCE_M = 7;
export const PEDESTRIAN_BODY_RADIUS_M = 0.42;
export const PEDESTRIAN_COLLISION_CELL_M = 24;
export const PEDESTRIAN_COLLISION_STEP_M = 0.22;
export const PEDESTRIAN_FLIGHT_DESCENT_GRAVITY_MPS2 = 6;
export const PEDESTRIAN_FLIGHT_DESCENT_SPEED_MPS = 18;

/** Pariser Platz, east of the Brandenburg Gate, in the viewer's metric frame. */
export const PEDESTRIAN_RESPAWN = {
  x: 497.0499028667109,
  z: 292.8503072652966,
  // West, toward the Brandenburg Gate.
  yaw: -Math.PI / 2,
} as const;

export type PedestrianState = {
  /** A flight-to-walk handover keeps its initial eye position and eases down. */
  descentFromFlight?: boolean;
  grounded: boolean;
  groundLayer: "surface" | "tunnel";
  groundY: number;
  insideTunnel: boolean;
  jumpOffset: number;
  /** Takeoff altitude keeps a double jump's apex stable across changed support. */
  jumpOriginY?: number;
  pitch: number;
  verticalVelocity: number;
  x: number;
  yaw: number;
  z: number;
};

export type PedestrianSpawn = {
  groundYHint?: number;
  pitch?: number;
  /** Direct flight-to-walk transitions retain X/Z and only descend. */
  preserveHorizontalPosition?: boolean;
  x: number;
  yaw: number;
  z: number;
};

export type PedestrianViewPoint = {
  x: number;
  y: number;
  z: number;
};

export type PedestrianBounds = {
  maxX: number;
  maxZ: number;
  minX: number;
  minZ: number;
};

export type PedestrianWaterRegion = {
  holes: Array<Array<readonly [number, number]>>;
  maxX: number;
  maxZ: number;
  minX: number;
  minZ: number;
  ring: Array<readonly [number, number]>;
};

type PedestrianObstacleBase = {
  maxX: number;
  maxY: number;
  maxZ: number;
  minX: number;
  minY: number;
  minZ: number;
  /** Stable source feature used to open only the matching authored interior. */
  sourceId?: string;
};

type PedestrianRing = ReadonlyArray<readonly number[]>;

export type PedestrianCircleObstacle = PedestrianObstacleBase & {
  kind: "circle";
  /** Only decoded source trees follow Minecraft's reversible density filter. */
  parkTree?: "ordinary" | "lenne-oak" | "drawn-only" | "native-only";
  /** A bounded authored radial shape may vary with height instead of filling a cylinder. */
  solidAt?: (x: number, y: number, z: number, radius?: number) => boolean;
  radius: number;
  x: number;
  z: number;
};

export type PedestrianPolygonObstacle = PedestrianObstacleBase & {
  /** Source-coordinate metres per stored ring unit (LoD2 rings use 0.1). */
  coordinateScale: number;
  holes: ReadonlyArray<PedestrianRing>;
  kind: "polygon";
  ring: PedestrianRing;
  /** Source-bound display roof when a documented source height is unusable. */
  topAt?: (x: number, z: number) => number | null;
  /** Open canopy undersides can differ between drawn sheets and native slabs. */
  bottomAt?: (x: number, z: number) => number;
};

export type PedestrianSegmentObstacle = PedestrianObstacleBase & {
  from: readonly [number, number];
  kind: "segment";
  radius: number;
  to: readonly [number, number];
};

export type PedestrianObstacle =
  | PedestrianCircleObstacle
  | PedestrianPolygonObstacle
  | PedestrianSegmentObstacle;

export type PedestrianObstacleIndex = {
  buildingCount: number;
  cellSizeM: number;
  cells: Map<number | string, PedestrianObstacle[]>;
  /** Exact gallery owners, captured once before insertion into several spatial cells. */
  nationalgaleriePolygons?: PedestrianPolygonObstacle[];
  hedgeAreaCount: number;
  hedgeSegmentCount: number;
  obstacleCount: number;
  parkDetailsAdded: boolean;
  firstParkTreeIds?: Set<string>;
  playgroundEquipmentCount: number;
  shrubClusterCount: number;
  streetLightCount: number;
  treeCount: number;
  wallSegmentCount: number;
};

export type PedestrianEnvironment = {
  bounds: PedestrianBounds;
  /** Enabled only after the complete required v281 models belong to this world. */
  requiredSitesV281?: boolean;
  /** Independently streamed, source-clipped outer districts; never replace core terrain. */
  extension?: PedestrianExtension;
  /** Source-bound represented bridge decks override water only within their span. */
  bridgeGroundAt?: (x: number, z: number) => number | null;
  groundAt: (x: number, z: number) => number | null;
  /** A live getter keeps bridge support consistent across a mode change. */
  visualMode?: () => VisualMode;
  obstacles?: PedestrianObstacleIndex;
  /** Mode-aware visibility of indexed source trees; other solids stay active. */
  parkTreeSolidAt?: (x: number, z: number, landmarkOak: boolean, family?: "drawn-only" | "native-only") => boolean;
  /**
   * A tightly bounded authored doorway, ramp, stair or interior may locally
   * replace its matching closed LoD2 footprint. The optional source id lets a
   * tester reject every other overlapping building. Street furniture, walls
   * and trees are never bypassed by this hook.
   */
  walkableInteriorAt?: (
    x: number,
    y: number,
    z: number,
    sourceId?: string,
  ) => boolean;
  /**
   * Immutable memorial and commemoration volumes always win over an interior
   * opening. Testers should describe the protected volume, not its appearance.
   */
  protectedVolumeAt?: (x: number, y: number, z: number) => boolean;
  /** Mode-authored walls, jambs, gates, ceilings and fixed furnishings. */
  interiorSolidAt?: (
    x: number,
    y: number,
    z: number,
    radius?: number,
  ) => boolean;
  /** Optional mode-authored stairs, ramps and interior floor elevations. */
  /** Site-specific terrain below a verified public camera opening. */
  flightGroundAt?: (x: number, y: number, z: number) => number | null;
  interiorGroundAt?: (
    x: number,
    z: number,
    currentGroundY?: number,
  ) => number | null;
  resolveGround?: (
    x: number,
    z: number,
    currentLayer: PedestrianState["groundLayer"],
    groundYHint?: number,
  ) => PedestrianGround | null;
  water: PedestrianWaterRegion[];
};

export type PedestrianExtension = {
  bounds: PedestrianBounds;
  groundAt: (x: number, z: number) => number | null;
  solidAt: (x: number, y: number, z: number, radius?: number) => boolean;
  waterAt: (x: number, z: number) => boolean;
};

export type PedestrianGround = {
  insideTunnel: boolean;
  layer: PedestrianState["groundLayer"];
  y: number;
};

export type PedestrianStep = {
  changed: boolean;
  respawned: boolean;
  state: PedestrianState;
};

/** A small trail of actual walk positions, not a second navigation graph. */
export type PedestrianRecoveryHistory = {
  checkpoints: PedestrianState[];
  lastRecorded: PedestrianState | null;
};

export type PedestrianRecoveryResult = {
  recovered: boolean;
  source: "checkpoint" | "nearby" | "none";
  state: PedestrianState;
};

export const PEDESTRIAN_RECOVERY_CHECKPOINT_LIMIT = 48;
export const PEDESTRIAN_RECOVERY_RADIUS_M = 96;

/**
 * Convert the live camera rig into a walking spawn without changing place.
 * The camera's projected ground point is the visible viewer location; the
 * orbit target is only a fallback when that eye lies outside the map.
 */
export function pedestrianSpawnFromView(
  environment: PedestrianEnvironment,
  focusPoint: PedestrianViewPoint,
  cameraPosition: PedestrianViewPoint,
  viewDirection: PedestrianViewPoint,
): PedestrianSpawn | undefined {
  const candidates = [
    {
      groundYHint: cameraPosition.y - PEDESTRIAN_EYE_HEIGHT_M,
      point: cameraPosition,
      preserveHorizontalPosition: true,
    },
    {
      groundYHint: focusPoint.y,
      point: focusPoint,
      preserveHorizontalPosition: false,
    },
  ];
  const selected = candidates.find(({ point }) => {
    return (
      Number.isFinite(point.x) &&
      Number.isFinite(point.z) &&
      point.x >= environment.bounds.minX &&
      point.x <= environment.bounds.maxX &&
      point.z >= environment.bounds.minZ &&
      point.z <= environment.bounds.maxZ &&
      environment.groundAt(point.x, point.z) !== null
    );
  });
  if (!selected) return undefined;

  const horizontalLength = Math.hypot(viewDirection.x, viewDirection.z);
  return {
    groundYHint: Number.isFinite(selected.groundYHint)
      ? selected.groundYHint
      : undefined,
    pitch: Math.asin(clamp(viewDirection.y, -1, 1)),
    ...(selected.preserveHorizontalPosition
      ? { preserveHorizontalPosition: true }
      : {}),
    x: selected.point.x,
    yaw:
      horizontalLength > 1e-6
        ? Math.atan2(viewDirection.x, -viewDirection.z)
        : 0,
    z: selected.point.z,
  };
}

export const PEDESTRIAN_IDLE_INPUT: Readonly<PedestrianInput> = {
  forward: 0,
  look: 0,
  sprint: false,
  strafe: 0,
  turn: 0,
};

function clamp(value: number, minimum: number, maximum: number): number {
  return Math.max(minimum, Math.min(maximum, value));
}

function wrapRadians(value: number): number {
  const wrapped = ((value + Math.PI) % (Math.PI * 2)) - Math.PI;
  return wrapped < -Math.PI ? wrapped + Math.PI * 2 : wrapped;
}

function pointOnSegment(
  x: number,
  z: number,
  left: readonly number[],
  right: readonly number[],
): boolean {
  const lengthSquared = (right[0] - left[0]) ** 2 + (right[1] - left[1]) ** 2;
  if (lengthSquared < 1e-12) {
    return Math.hypot(x - left[0], z - left[1]) < 1e-7;
  }
  const cross =
    (x - left[0]) * (right[1] - left[1]) - (z - left[1]) * (right[0] - left[0]);
  if (Math.abs(cross) > 1e-7) {
    return false;
  }
  const dot =
    (x - left[0]) * (right[0] - left[0]) + (z - left[1]) * (right[1] - left[1]);
  if (dot < 0) {
    return false;
  }
  return dot <= lengthSquared;
}

export function pointInPedestrianRing(
  x: number,
  z: number,
  ring: PedestrianRing,
): boolean {
  if (ring.length < 3) {
    return false;
  }
  let inside = false;
  for (
    let index = 0, previous = ring.length - 1;
    index < ring.length;
    index += 1
  ) {
    const left = ring[previous];
    const right = ring[index];
    if (pointOnSegment(x, z, left, right)) {
      return true;
    }
    if (
      right[1] > z !== left[1] > z &&
      x <
        ((left[0] - right[0]) * (z - right[1])) / (left[1] - right[1]) +
          right[0]
    ) {
      inside = !inside;
    }
    previous = index;
  }
  return inside;
}

function metricRing(ring: number[][]): Array<readonly [number, number]> {
  return ring
    .filter((point) => point.length >= 2)
    .map((point) => [point[0] / 10, point[1] / 10] as const);
}

export function pedestrianObstacleCellKey(
  xIndex: number,
  zIndex: number,
): number | string {
  // The production map stays well inside signed 16-bit cell coordinates.
  // Packing the pair avoids tens of thousands of short-lived template
  // strings during compilation and on every walking collision query.
  if (
    xIndex >= -32_768 &&
    xIndex <= 32_767 &&
    zIndex >= -32_768 &&
    zIndex <= 32_767
  ) {
    return (xIndex + 32_768) * 65_536 + zIndex + 32_768;
  }
  return `${xIndex}:${zIndex}`;
}

function emptyPedestrianObstacleIndex(): PedestrianObstacleIndex {
  return {
    buildingCount: 0,
    cellSizeM: PEDESTRIAN_COLLISION_CELL_M,
    cells: new Map(),
    nationalgaleriePolygons: [],
    hedgeAreaCount: 0,
    hedgeSegmentCount: 0,
    obstacleCount: 0,
    parkDetailsAdded: false,
    playgroundEquipmentCount: 0,
    shrubClusterCount: 0,
    streetLightCount: 0,
    treeCount: 0,
    wallSegmentCount: 0,
  };
}

function addObstacle(
  index: PedestrianObstacleIndex,
  obstacle: PedestrianObstacle,
): void {
  const padding = PEDESTRIAN_BODY_RADIUS_M;
  const minXIndex = Math.floor((obstacle.minX - padding) / index.cellSizeM);
  const maxXIndex = Math.floor((obstacle.maxX + padding) / index.cellSizeM);
  const minZIndex = Math.floor((obstacle.minZ - padding) / index.cellSizeM);
  const maxZIndex = Math.floor((obstacle.maxZ + padding) / index.cellSizeM);
  for (let zIndex = minZIndex; zIndex <= maxZIndex; zIndex += 1) {
    for (let xIndex = minXIndex; xIndex <= maxXIndex; xIndex += 1) {
      const key = pedestrianObstacleCellKey(xIndex, zIndex);
      const cell = index.cells.get(key);
      if (cell) {
        cell.push(obstacle);
      } else {
        index.cells.set(key, [obstacle]);
      }
    }
  }
  index.obstacleCount += 1;
}

function addCircleObstacle(
  index: PedestrianObstacleIndex,
  x: number,
  z: number,
  radius: number,
  minY: number,
  maxY: number,
  parkTree?: PedestrianCircleObstacle["parkTree"],
): void {
  if (
    !Number.isFinite(x) ||
    !Number.isFinite(z) ||
    !Number.isFinite(radius) ||
    !Number.isFinite(minY) ||
    !Number.isFinite(maxY) ||
    radius <= 0 ||
    maxY <= minY
  ) {
    return;
  }
  addObstacle(index, {
    kind: "circle",
    parkTree,
    maxX: x + radius,
    maxY,
    maxZ: z + radius,
    minX: x - radius,
    minY,
    minZ: z - radius,
    radius,
    x,
    z,
  });
}

function addPolygonObstacle(
  index: PedestrianObstacleIndex,
  ring: PedestrianRing,
  holes: ReadonlyArray<PedestrianRing>,
  minY: number,
  maxY: number,
  sourceId?: string,
  coordinateScale = 1,
  topAt?: PedestrianPolygonObstacle["topAt"],
  bottomAt?: PedestrianPolygonObstacle["bottomAt"],
): void {
  if (
    ring.length < 3 ||
    maxY <= minY ||
    !Number.isFinite(coordinateScale) ||
    coordinateScale <= 0
  ) {
    return;
  }
  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minZ = Number.POSITIVE_INFINITY;
  let maxZ = Number.NEGATIVE_INFINITY;
  for (const point of ring) {
    if (point.length < 2) continue;
    const x = point[0] * coordinateScale;
    const z = point[1] * coordinateScale;
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minZ = Math.min(minZ, z);
    maxZ = Math.max(maxZ, z);
  }
  if (![minX, maxX, minZ, maxZ].every(Number.isFinite)) return;
  const polygon: PedestrianPolygonObstacle = {
    coordinateScale,
    holes,
    kind: "polygon",
    maxX,
    maxY,
    maxZ,
    minX,
    minY,
    minZ,
    ring,
    sourceId,
    topAt,
    bottomAt,
  };
  addObstacle(index, polygon);
  if (sourceId && NATIONALGALERIE_V183_IDS.has(sourceId)) index.nationalgaleriePolygons?.push(polygon);
}

function addSegmentObstacle(
  index: PedestrianObstacleIndex,
  from: readonly [number, number],
  to: readonly [number, number],
  radius: number,
  minY: number,
  maxY: number,
): void {
  if (
    !from.every(Number.isFinite) ||
    !to.every(Number.isFinite) ||
    !Number.isFinite(radius) ||
    !Number.isFinite(minY) ||
    !Number.isFinite(maxY) ||
    radius <= 0 ||
    maxY <= minY
  ) {
    return;
  }
  addObstacle(index, {
    from,
    kind: "segment",
    maxX: Math.max(from[0], to[0]) + radius,
    maxY,
    maxZ: Math.max(from[1], to[1]) + radius,
    minX: Math.min(from[0], to[0]) - radius,
    minY,
    minZ: Math.min(from[1], to[1]) - radius,
    radius,
    to,
  });
}

/** Compile exact LoD2 building footprints into a constant-time local index. */
export function compilePedestrianObstacles(
  prisms: Pick<PrismPayload, "buildings">,
  visualMode: () => VisualMode = () => "day",
  options: { corePrismChecks?: CorePrismChecksV383; universitiesPreviousV322?:(prism:PrismPayload["buildings"][number])=>boolean; universitiesReadyV322?:()=>boolean; governmentPreviousV321?:(prism:PrismPayload["buildings"][number])=>boolean; governmentReadyV321?:()=>boolean; treptowWaterfrontV317?:boolean|(()=>boolean); neukoellnLandmarksV305?:boolean|(()=>boolean); moabitMitteV300?: boolean | (() => boolean); westKiezV302?: boolean | (() => boolean); chancelleryCanopySourceV289?: boolean | (() => boolean); klosterruineV288?: boolean | (() => boolean); historicDomV288?: boolean | (() => boolean); potsdamerCorridorV288?: boolean | (() => boolean); potsdamerStationPhoto?: boolean | (() => boolean); requiredSitesV281?: boolean; tiergartenWerkhofV275?: boolean; steppengartenShelterV283?: boolean; bayerCampusV277?: boolean; lehrterV277?: boolean; rkiMoabitV277?: boolean; verkehrskanzelV276?: boolean; charlottenburgerTorV379?: boolean; zooWestV276?: boolean; zooHousesV282?: boolean; northCultureV274?: boolean; operaTheatresV274?: boolean; includeAuguststrasseMuralV270?: boolean; golgathaV270?: boolean; includeSchlesischesTorV267?: boolean; replaceCampusCanopy?: boolean; replaceTachelesFrontPrisms?: boolean; replaceTechnikmuseumPrisms?: boolean; replaceMoabitLandmarkPrisms?: boolean; replaceAnhalterPrism?: boolean; replaceChariteBridges?: boolean; replaceAEGCampusPrisms?: boolean; replaceTownhallPrisms?: boolean; replaceDistrictCourtPrisms?: boolean; replaceColonnadesPrisms?: boolean; replaceSchlossplatzPrisms?: boolean } = {},
): PedestrianObstacleIndex {
  const index = emptyPedestrianObstacleIndex();
  if (options.includeAuguststrasseMuralV270) {
    for (const native of [false, true]) for (const solid of auguststrasseUpperSolidsV270(native)) {
      addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY, solid.sourceId, 1,
        (x, z) => (visualMode() === "minecraft") === native
          ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY);
      index.buildingCount += 1;
    }
  }
  if (options.includeSchlesischesTorV267) {
    for (const native of [false, true]) for (const solid of schlesischesTorSolidsV267(native)) {
      addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY, solid.sourceId, 1,
        (x, z) => (visualMode() === "minecraft") === native
          ? solid.topAt(x, z) : Number.NEGATIVE_INFINITY);
      index.buildingCount += 1;
    }
  }
  const replacedParents = new Set<string>();
  const replacedChariteBridges = new Set<string>();
  let campusCanopyReplaced = false;
  const leipzigerParts = new Map(LEIPZIGER_SOURCE_PARTS.map(part => [part.id.slice(-8), part]));
  const potsdamerParts = new Map(POTSDAMER_MINISTRY_BUILDINGS.flatMap(family =>
    family.officialParts.map(part => [part.id.slice(-8), { part, shift: family.displayYTranslationM }] as const)));
  let werkhofSolids: { native: boolean; solid: ReturnType<typeof tiergartenWerkhofSolidsV275>[number] }[] | undefined;
  let kanzelSolids: { native: boolean; solid: ReturnType<typeof verkehrskanzelSolidsV276>[number] }[] | undefined;
  let zooWestSolids: { native: boolean; solid: ReturnType<typeof zooWestSolidsV276>[number] }[] | undefined;
  let zooHouseSolids: { native: boolean; solid: ReturnType<typeof zooHouseSolidsV282>[number] }[] | undefined;
  let bayerCampusSolids: { native: boolean; solid: ReturnType<typeof bayerCampusSolidsV277>[number] }[] | undefined;
  let lehrterSolids: { native: boolean; solid: ReturnType<typeof lehrterSolidsV277>[number] }[] | undefined;
  let rkiMoabitSolids: { native: boolean; solid: ReturnType<typeof rkiMoabitSolidsV277>[number] }[] | undefined;
  // Admission follows the complete required models. Live callbacks keep an
  // environment created before attachment, or switched between modes, honest.
  // Full old owner receipts are checked once; a changed/partial source keeps
  // all its original obstacles even if a foreign caller supplies `true`.
  const checked = options.corePrismChecks?.forSource(prisms);
  const moabitAdmission = options.moabitMitteV300 && (checked?.moabitMitte ?? admitsMoabitMitteV300Core(prisms)) ? options.moabitMitteV300 : false;
  const westAdmission = options.westKiezV302 && (checked?.westKiez ?? admitsWestKiezV302Core(prisms)) ? options.westKiezV302 : false;
  const canopyAdmission = options.chancelleryCanopySourceV289 && (checked?.chancelleryCanopy ?? admitsChancelleryCanopySourceV289(prisms)) ? options.chancelleryCanopySourceV289 : false;
  const historicAdmission = options.historicDomV288 && (checked?.historicDom ?? matchesBerlinHistoricDomOwnersV288(prisms.buildings))
    ? options.historicDomV288 : false;
  const corridorAdmission = options.potsdamerCorridorV288 && (checked?.potsdamerCorridor ?? admitsPotsdamerCorridorCoreV288(prisms))
    ? options.potsdamerCorridorV288 : false;
  const active = (admission: boolean | (() => boolean)) => typeof admission === "function" ? admission() : admission;
  for (const [admission, solids] of [[moabitAdmission, moabitMitteV300Solids], [westAdmission, westKiezV302Solids], [options.neukoellnLandmarksV305??false,neukoellnLandmarksV305Solids], [options.treptowWaterfrontV317??false,treptowWaterfrontV317Solids]] as const) if (admission) for (const native of [false,true]) for (const solid of solids(native)) {
    addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY, solid.sourceId, 1,
      (x,z) => active(admission) && (visualMode() === "minecraft") === native ? solid.topAt(x,z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY);
    index.buildingCount += 1;
  }
  if (canopyAdmission) for (const native of [false,true]) for (const solid of chancelleryCanopySolidsV289(native)) {
    addPolygonObstacle(index, solid.ring, [], solid.minY, solid.maxY, solid.sourceId, 1,
      (x,z) => active(canopyAdmission) && (visualMode() === "minecraft") === native ? solid.topAt?.(x,z) ?? solid.maxY : Number.NEGATIVE_INFINITY,
      (x,z) => solid.bottomAt?.(x,z) ?? solid.minY);
    index.buildingCount += 1;
  }
  if (historicAdmission) for (const solid of berlinHistoricDomSolidsV288()) {
    addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY, solid.sourceId, 1,
      (x, z) => active(historicAdmission) ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY);
    index.buildingCount += 1;
  }
  if (corridorAdmission) for (const solid of potsdamerCorridorSolidsV288()) {
    addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY, solid.sourceId, 1,
      (x, z) => active(corridorAdmission) ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY);
    index.buildingCount += 1;
  }
  // This additive v169 source parent has no legacy prism to retire. Only the
  // live presence of its complete required justice model admits new masonry.
  // Keep the old source obstacles and actual portals/arcades untouched. The
  // lightweight profile supplies rings and scalar heights, never model recipes.
  const ruinAdmission = options.klosterruineV288;
  if (ruinAdmission) for (const native of [false, true]) for (const solid of berlinKlosterruineSolidsV288(native)) {
    const maxY = solid.maxY;
    addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, maxY, solid.sourceId, 1,
      () => active(ruinAdmission) && (visualMode() === "minecraft") === native ? maxY : Number.NEGATIVE_INFINITY);
    index.buildingCount += 1;
  }
  // This source-bound aviary was absent from the old prism inventory. Add it
  // once only after the required-site transaction installs its complete cage.
  if (options.zooHousesV282) for (const solid of zooAviarySolidsV282()) {
    addPolygonObstacle(index, solid.ring, solid.holes ?? [], solid.minY, solid.maxY,
      solid.sourceId, 1, (x, z) => solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY);
    index.buildingCount += 1;
  }
  for (const sourceBuilding of prisms.buildings) {
    if (MALL_PIAZZA_BRIDGE_PRISMS.has(sourceBuilding.id)) {
      const ring = mallPiazzaCrossingRingV385(sourceBuilding.id);
      for (const deck of MALL_PIAZZA_DECK_Y)
        addPolygonObstacle(index, ring, [], deck - .165, deck + .165, sourceBuilding.id);
      index.buildingCount += 1;
      continue;
    }
    const fidelityAdmission = options.universitiesPreviousV322?.(sourceBuilding)===true&&options.universitiesReadyV322 ? options.universitiesReadyV322 : options.governmentPreviousV321?.(sourceBuilding)===true&&options.governmentReadyV321 ? options.governmentReadyV321 : moabitAdmission && isMoabitMitteV300OldCore(sourceBuilding) ? moabitAdmission :
      westAdmission && isWestKiezV302OldCore(sourceBuilding) ? westAdmission : canopyAdmission && isChancelleryCanopyOldPrismV289(sourceBuilding) ? canopyAdmission :
      historicAdmission && isBerlinHistoricDomOldCoreV288(sourceBuilding) ? historicAdmission :
      corridorAdmission && isPotsdamerCorridorOldCoreV288(sourceBuilding) ? corridorAdmission : false;
    if (fidelityAdmission) {
      const priorTop = (sourceBuilding.y0_dm + sourceBuilding.h_dm) / 10;
      addPolygonObstacle(index, sourceBuilding.ring, sourceBuilding.holes ?? [],
        sourceBuilding.y0_dm / 10, priorTop, sourceBuilding.id, .1,
        () => active(fidelityAdmission) ? Number.NEGATIVE_INFINITY : priorTop);
      index.buildingCount += 1;
      continue;
    }
    if (options.potsdamerStationPhoto && isPotsdamerStationPhotoStripSource(sourceBuilding)) {
      const admitted = options.potsdamerStationPhoto;
      const active = () => typeof admitted === "function" ? admitted() : admitted;
      const priorTop = (sourceBuilding.y0_dm + sourceBuilding.h_dm) / 10;
      addPolygonObstacle(index, sourceBuilding.ring, sourceBuilding.holes ?? [],
        sourceBuilding.y0_dm / 10, priorTop, sourceBuilding.id, .1,
        () => active() ? Number.NEGATIVE_INFINITY : priorTop);
      for (const native of [false, true]) for (const solid of potsdamerStationStripPhotoSolids(native)) {
        addPolygonObstacle(index, solid.ring, [], solid.minY, solid.maxY,
          sourceBuilding.id, 1, () => active() && (visualMode() === "minecraft") === native
            ? solid.maxY : Number.NEGATIVE_INFINITY);
      }
      addPolygonObstacle(index, stationStrip.fullSourceRingWorldM, [],
        stationStrip.alignedRoofYM - .04, stationStrip.alignedRoofYM,
        sourceBuilding.id, 1, () => active() && visualMode() !== "minecraft"
          ? stationStrip.alignedRoofYM : Number.NEGATIVE_INFINITY);
      index.buildingCount += 1;
      continue;
    }
    if (options.potsdamerStationPhoto && isPotsdamerSouthStationPhotoSource(sourceBuilding)) {
      // The total LoD2 H starts below this street. Keep its original plan,
      // source identity and existing stair override, but cap physical roof
      // support at the measured absolute source roof, matching both families.
      const admitted = options.potsdamerStationPhoto;
      const priorTop = (sourceBuilding.y0_dm + sourceBuilding.h_dm) / 10;
      addPolygonObstacle(index, sourceBuilding.ring, sourceBuilding.holes ?? [],
        sourceBuilding.y0_dm / 10, Math.max(priorTop, 14.178), sourceBuilding.id, .1,
        () => (typeof admitted === "function" ? admitted() : admitted) ? 14.178 : priorTop);
      index.buildingCount += 1;
      continue;
    }
    if (options.requiredSitesV281 && isWeltkugelSourceV281(sourceBuilding)) continue;
    if (options.bayerCampusV277 && isBayerCampusSourceV277(sourceBuilding)) {
      bayerCampusSolids ??= [false, true].flatMap(native =>
        bayerCampusSolidsV277(native).map(solid => ({ native, solid })));
      for (const { native, solid } of bayerCampusSolids) {
        if (solid.sourceId !== sourceBuilding.id) continue;
        addPolygonObstacle(index, solid.ring, solid.holes ?? [], solid.minY, solid.maxY,
          solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
            ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY,
          (x, z) => solid.bottomAt?.(x, z) ?? solid.minY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (options.lehrterV277 && isLehrterSourceV277(sourceBuilding)) {
      lehrterSolids ??= [false, true].flatMap(native =>
        lehrterSolidsV277(native).map(solid => ({ native, solid })));
      for (const { native, solid } of lehrterSolids) {
        if (solid.sourceId !== sourceBuilding.id) continue;
        addPolygonObstacle(index, solid.ring, solid.holes ?? [], solid.minY, solid.maxY,
          solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
            ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY,
          (x, z) => solid.bottomAt?.(x, z) ?? solid.minY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (options.rkiMoabitV277 && isRkiMoabitSourceV277(sourceBuilding)) {
      rkiMoabitSolids ??= [false, true].flatMap(native =>
        rkiMoabitSolidsV277(native).map(solid => ({ native, solid })));
      for (const { native, solid } of rkiMoabitSolids) {
        if (solid.sourceId !== sourceBuilding.id) continue;
        addPolygonObstacle(index, solid.ring, solid.holes ?? [], solid.minY, solid.maxY,
          solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
            ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY,
          (x, z) => solid.bottomAt?.(x, z) ?? solid.minY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (options.zooHousesV282 && isZooHouseSourceV282(sourceBuilding)) {
      zooHouseSolids ??= [false, true].flatMap(native =>
        zooHouseSolidsV282(native).map(solid => ({ native, solid })));
      for (const { native, solid } of zooHouseSolids) {
        if (solid.sourceId !== sourceBuilding.id) continue;
        addPolygonObstacle(index, solid.ring, solid.holes ?? [], solid.minY, solid.maxY,
          solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
            ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (options.zooWestV276 && isZooWestSourceV379(sourceBuilding)) continue; // Exact roofs from the resident survey packet.
    if (options.zooWestV276 && isZooWestSourceV276(sourceBuilding)) {
      zooWestSolids ??= [false, true].flatMap(native =>
        zooWestSolidsV276(native).map(solid => ({ native, solid })));
      for (const { native, solid } of zooWestSolids) {
        if (solid.sourceId !== sourceBuilding.id) continue;
        addPolygonObstacle(index, solid.ring, solid.holes ?? [], solid.minY, solid.maxY,
          solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
            ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY,
          (x, z) => solid.bottomAt?.(x, z) ?? solid.minY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (options.charlottenburgerTorV379 && isCharlottenburgerCandelabrumV379(sourceBuilding)) continue;
    if (options.verkehrskanzelV276 && isVerkehrskanzelSourceV276(sourceBuilding)) {
      kanzelSolids ??= [false, true].flatMap(native =>
        verkehrskanzelSolidsV276(native).map(solid => ({ native, solid })));
      for (const { native, solid } of kanzelSolids) {
        if (solid.sourceId !== sourceBuilding.id) continue;
        addPolygonObstacle(index, solid.ring, solid.holes ?? [], solid.minY, solid.maxY,
          solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
            ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY,
          (x, z) => solid.bottomAt?.(x, z) ?? solid.minY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (options.steppengartenShelterV283 && isSteppengartenShelterSourceV283(sourceBuilding)) {
      for (const native of [false, true]) for (const solid of steppengartenShelterSolidsV283(native)) {
        addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY,
          solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
            ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY,
          (x, z) => solid.bottomAt?.(x, z) ?? solid.minY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (options.tiergartenWerkhofV275 && isTiergartenWerkhofSourceV275(sourceBuilding)) {
      werkhofSolids ??= [false, true].flatMap(native =>
        tiergartenWerkhofSolidsV275(native).map(solid => ({ native, solid })));
      for (const { native, solid } of werkhofSolids) {
        if (solid.sourceId !== sourceBuilding.id) continue;
        addPolygonObstacle(index, solid.ring, solid.holes ?? [], solid.minY, solid.maxY,
          solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
            ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY,
          (x, z) => solid.bottomAt?.(x, z) ?? solid.minY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (options.replaceCampusCanopy && isCampusCanopySourceV266(sourceBuilding)) {
      campusCanopyReplaced = true;
      for (const native of [false, true]) {
        for (const solid of campusCanopySolidsV266(native)) {
          addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY,
            solid.sourceId, 1, () => (visualMode() === "minecraft") === native
              ? solid.maxY : Number.NEGATIVE_INFINITY);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (options.replaceTachelesFrontPrisms && isTachelesFrontSourceV270(sourceBuilding)) {
      for (const native of [false, true]) {
        for (const solid of tachelesFrontSolidsV270(native)) {
          if (solid.sourceId !== sourceBuilding.id) continue;
          addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY,
            solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
              ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (options.replaceTechnikmuseumPrisms && isTechnikmuseumSourceV272(sourceBuilding)) {
      for (const native of [false, true]) {
        for (const solid of technikmuseumSolidsV272(native)) {
          if (solid.sourceId !== sourceBuilding.id) continue;
          addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY,
            solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
              ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (options.replaceMoabitLandmarkPrisms && isMoabitLandmarkSourceV269(sourceBuilding)) {
      for (const native of [false, true]) {
        for (const solid of moabitLandmarkSolidsV269(native)) {
          if (solid.sourceId !== sourceBuilding.id) continue;
          addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY,
            solid.sourceId, 1, (x, z) => (visualMode() === "minecraft") === native
              ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (options.replaceAnhalterPrism && isTempodromSourceV266(sourceBuilding)) {
      const ring = sourceBuilding.ring.map(p => [p[0] / 10, p[1] / 10]);
      const holes = (sourceBuilding.holes ?? []).map(hole => hole.map(p => [p[0] / 10, p[1] / 10]));
      const bottom = sourceBuilding.y0_dm / 10;
      const podiumTop = bottom + sourceBuilding.h_dm / 10;
      addPolygonObstacle(index, ring, holes, bottom, 42.5, sourceBuilding.id, 1,
        (x, z) => Math.max(podiumTop, tempodromRoofAtV266(x, z, visualMode() === "minecraft") ?? podiumTop));
      index.buildingCount += 1;
      continue;
    }
    if (options.replaceAnhalterPrism && isAnhalterSourceV266(sourceBuilding)) {
      for (const native of [false, true]) {
        for (const solid of anhalterSolidsForV266(native)) {
          addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY,
            solid.sourceId, 1, () => (visualMode() === "minecraft") === native
              ? solid.maxY : Number.NEGATIVE_INFINITY);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (options.replaceChariteBridges && isChariteBridgeSourceV265(sourceBuilding)) {
      replacedChariteBridges.add(sourceBuilding.id);
      for (const solid of chariteBridgeSolidsForV265(sourceBuilding.id)) {
        addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY,
          solid.sourceId, 1, () => solid.maxY);
        index.buildingCount += 1;
      }
      continue;
    }
    // This parking footprint is a supported public square, not a closed 3m wall.
    if (sourceBuilding.id === KULTURFORUM_PIAZZETTA_PRISM_ID) continue;
    if (options.replaceSchlossplatzPrisms && isSchlossplatzCorePrismV239(sourceBuilding)) {
      if (!replacedParents.has("schlossplatz-v239")) {
        replacedParents.add("schlossplatz-v239");
        for (const solid of SCHLOSSPLATZ_SOLIDS_V239) {
          addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY,
            solid.sourceId, 1, () => solid.maxY);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (ELEVATED_STATION_PRISM_IDS_V238.has(sourceBuilding.id)) {
      if (!replacedParents.has("gleisdreieck-v238")) {
        replacedParents.add("gleisdreieck-v238");
        for (const [i, solid] of ELEVATED_STATION_SOLIDS_V238.entries()) {
          addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY,
            `gleisdreieck-v238-${i}`, 1, () => solid.maxY);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (isFritzArenaPrismV390(sourceBuilding)) {
      if(sourceBuilding.id==="j50000ZC"){
        addPolygonObstacle(index,sourceBuilding.ring,[],4,20,sourceBuilding.id,.1,
          (x,z)=>fritzNorthTerraceTopV390(x,z,visualMode()==="minecraft"));
        index.buildingCount++;
      }
      continue;
    }
    if (isWeddingRoofCoreV229(sourceBuilding)) {
      // Two ascending access roofs use their exact spatial thin-volume
      // callbacks; a flat min/max obstacle would close the stairs again.
      if (sourceBuilding.id !== "26556185") continue;
      // This mapped building=roof was a generic street-to-8.2m prism. Its
      // exact source canopy now stands above the elevated Wedding platform.
      const rings=weddingRoofV229();
      addPolygonObstacle(index,rings[0],rings.slice(1),WEDDING_ROOF_BOTTOM_Y_V229,WEDDING_ROOF_TOP_Y_V229,sourceBuilding.id,1,()=>WEDDING_ROOF_TOP_Y_V229);
      index.buildingCount += 1;
      continue;
    }
    if (options.replaceAEGCampusPrisms && isAEGCampusCorePrismV241(sourceBuilding)) continue;
    if (options.replaceTownhallPrisms && isTownhallCorePrismV227(sourceBuilding)) continue;
    if (options.replaceDistrictCourtPrisms && isDistrictCourtCorePrismV229(sourceBuilding)) continue;
    if (options.replaceColonnadesPrisms && isColonnadesCorePrismV231(sourceBuilding)) continue;
    const building = resolveHumboldthafenPrism(sourceBuilding);
    if (CENTRAL_SITES_V200_FALSE_PRISM_IDS.has(building.id)) continue;
    if (building.id === URANIA_ARC_V206_PRISM_ID) {
      for (const part of URANIA_ARC_V206_NAVIGATION_PARTS) {
        addPolygonObstacle(index, part.ring, part.holes, part.groundY, part.topY,
          part.id, 1, () => part.topY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (PERGAMON_PANORAMA_V202_IDS.has(building.id)) {
      addPolygonObstacle(index, PERGAMON_PANORAMA_V202_SOURCE.ring, [], 4.9, 37.4,
        building.id, 1, pergamonPanoramaV202RoofAt);
      index.buildingCount += 1;
      continue;
    }
    if (BENDLERBLOCK_V202_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("bendlerblock-v202")) {
        replacedParents.add("bendlerblock-v202");
        for (const part of BENDLERBLOCK_V202_PARTS) {
          addPolygonObstacle(index, part.ring, part.holes, part.groundY, Math.ceil(part.topY) + .02,
            part.id, 1, (x,z) => bendlerblockV202RoofAt(x,z,visualMode() === "minecraft"));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    for (const part of centralSitesV200NavigationForPrism(building.id)) {
      const key = `central-v200-${part.id}`;
      if (replacedParents.has(key)) continue;
      replacedParents.add(key);
      for (const polygon of part.polygons) {
        addPolygonObstacle(index, polygon.ring, polygon.holes,
          part.groundY + part.lift, part.topY + part.lift + 2, part.id, 1,
          centralSitesV200RoofAt);
        index.buildingCount += 1;
      }
    }
    if (CENTRAL_SITES_V200_REPLACED_PRISM_IDS.has(building.id)) continue;
    if (ALT_MITTE_V169_PRISM_IDS.has(building.id) || BERLIN_WALL_MEMORIAL_V174_PRISM_IDS.has(building.id)) continue;
    if (TEEHAUS_RUIN_V168_PRISM_IDS.has(building.id) || TU_WATER_V168_PRISM_IDS.has(building.id)) continue;
    if (NEUE_SYNAGOGE_V167_PRISM_IDS.has(building.id) || TACHELES_V167_PRISM_IDS.has(building.id)) continue;
    if (isOperaTheatrePreviousPrismV274(options.operaTheatresV274 === true, building)) continue;
    if (THEATRES_V272_PRISM_IDS.has(building.id)) continue;
    if (PRESS_QUARTER_V272_PRISM_IDS.has(building.id)) continue;
    if (WEST_VENUES_V260_PRISM_IDS.has(building.id)) continue;
    if (ALEXANDER_NORTH_V166_PRISM_IDS.has(building.id) || CITYWEST_CINEMAS_V166_PRISM_IDS.has(building.id) || MOABIT_JUSTICE_V166_PRISM_IDS.has(building.id) || MITTE_HERITAGE_V166_PRISM_IDS.has(building.id)) continue;
    if (building.id === "15218373") {
      // The former solid nine-metre OSM prism closed the photographed arch.
      // Index its represented central piers/upper core, plus every retained
      // source-wing polygon at its own physical height (including the lintel).
      if (!replacedParents.has("gedaechtniskirche-ruin")) {
        replacedParents.add("gedaechtniskirche-ruin");
        const ruin = CITY_WEST_PROFILE.gedaechtniskirche.oldTower;
        const [x, z] = ruin.centerWorldM;
        const radius = Math.hypot(ruin.footprintM[0] / 2, ruin.footprintM[1] / 2) + 1;
        addObstacle(index, {
          kind: "circle", sourceId: "15218373-authored-open-ruin", x, z, radius,
          minX: x - radius, maxX: x + radius, minZ: z - radius, maxZ: z + radius,
          minY: CITY_WEST_PROFILE.groundY,
          maxY: CITY_WEST_PROFILE.groundY + ruin.heightM,
          solidAt: gedaechtniskircheRuinSolidAt,
        });
        index.buildingCount += 1;
        for (const wing of GEDAECHTNISKIRCHE_RETAINED_WINGS) {
          addPolygonObstacle(index, wing.ring, [], wing.baseY, wing.topY, wing.id, 1);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (ZOO_GROUNDS_V165_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("ZOO_GROUNDS_V165")) {
        replacedParents.add("ZOO_GROUNDS_V165");
        for (const part of ZOO_GROUNDS_V165_PARTS) {
          addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m, part.top_y_m + 2, part.id, 1,
            (x,z) => (part.id === "DEBE01YYK0002NM4" ? zooWestReliefHeightV379(x,z,visualMode() === "minecraft",true) : null) ?? zooGroundsV165RoofAt(x,z,visualMode() === "minecraft"));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (KRANZLER_V165_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("KRANZLER_V165")) {
        replacedParents.add("KRANZLER_V165");
        for (const part of KRANZLER_V165_PARTS) {
          addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m, part.top_y_m + 2, part.id, 1,
            (x,z) => kranzlerV165RoofAt(x,z,visualMode() === "minecraft"));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (ZOO_STATION_V165_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("ZOO_STATION_V165")) {
        replacedParents.add("ZOO_STATION_V165");
        for (const part of ZOO_STATION_V165_PARTS) {
          part.rings.forEach((ring, i) => {
            addPolygonObstacle(index, ring, part.holes[i], part.groundY, part.topY + 2, part.id, 1,
              (x,z) => zooStationV165RoofAt(x,z,visualMode() === "minecraft"));
            index.buildingCount += 1;
          });
        }
      }
      continue;
    }
    if (HUTHMACHER_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("HUTHMACHER")) {
        replacedParents.add("HUTHMACHER");
        for (const part of HUTHMACHER_SOURCE_BOUNDS.map(b=>b.part)) {
          part.rings.forEach(ring => {
            addPolygonObstacle(index, ring, [], part.groundY, part.topY + 2, part.id, 1,
              (x,z) => huthmacherRoofAt(x,z,visualMode() === "minecraft"));
            index.buildingCount += 1;
          });
        }
      }
      continue;
    }
    if (CAFE_NEUER_SEE_V164_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("cafe-neuer-see-v164")) {
        replacedParents.add("cafe-neuer-see-v164");
        for (const part of CAFE_NEUER_SEE_V164_PARTS) {
          addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m,
            part.top_y_m + 2, part.id, 1,
            (x, z) => cafeNeuerSeeRoofAt(x, z, visualMode() === "minecraft"));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (SPANISH_EMBASSY_V164_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("spanish-embassy-v164")) {
        replacedParents.add("spanish-embassy-v164");
        for (const { part, topY } of SPANISH_EMBASSY_V164_SOURCE_BOUNDS) {
          part.rings.forEach((ring, ringIndex) => {
            addPolygonObstacle(index, ring, part.holes[ringIndex], part.groundY,
              topY + 2, part.id, 1,
              (x, z) => spanishEmbassyV164RoofAt(x, z, visualMode() === "minecraft"));
            index.buildingCount += 1;
          });
        }
      }
      continue;
    }
    if (GROSSER_STERN_GATEHOUSES_V164_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("grosser-stern-gatehouses-v164")) {
        replacedParents.add("grosser-stern-gatehouses-v164");
        for (const part of GROSSER_STERN_GATEHOUSES_V164_PARTS) {
          // The source-bound envelope includes the stair well. ThreeViewer's
          // matching passage and solid callbacks retain the actual open hall.
          addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m - 3.1,
            part.top_y_m + .3, part.id, 1,
            (x, z) => grosserSternGatehouseRoofAt(x, z, visualMode() === "minecraft"));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (HACKESCHER_MARKT_V163_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("hackescher-markt-v163")) {
        replacedParents.add("hackescher-markt-v163");
        for (const part of HACKESCHER_MARKT_V163_PARTS) {
          addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m, part.top_y_m + 2, part.id, 1,
            (x,z) => hackescherMarktRoofAt(x,z,visualMode() === "minecraft"));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (WEST_SQUARES_V163_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("west-squares-v163")) {
        replacedParents.add("west-squares-v163");
        for (const { part, topY } of WEST_SQUARES_V163_SOURCE_BOUNDS) for (const ring of part.rings) {
          addPolygonObstacle(index, ring, [], part.groundY, topY + 2, part.id, 1,
            (x,z) => westSquaresV163RoofAt(x,z,visualMode() === "minecraft"));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (BREITSCHEID_TOWER_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("breitscheid-towers")) {
        replacedParents.add("breitscheid-towers");
        for (const { part, topY } of BREITSCHEID_TOWER_SOURCE_BOUNDS) {
          for (const ring of part.rings) {
            addPolygonObstacle(index, ring, [], part.groundY, topY + 2, part.id, 1,
              (x, z) => breitscheidTowerRoofAt(x, z, visualMode() === "minecraft"));
            index.buildingCount += 1;
          }
        }
      }
      continue;
    }
    if (BIKINI_REPLACEMENT_IDS.has(building.id)) {
      if (!replacedParents.has("bikini")) {
        replacedParents.add("bikini");
        for (const part of BIKINI_DISPLAY_PARTS) {
          if (part.kind === "steps") {
            for (const step of part.steps) addPolygonObstacle(index, step.ring, [],
              BIKINI_SOURCE.groundY + step.bottom, BIKINI_SOURCE.groundY + step.top,
              part.id, 1);
          } else {
            const bottom = part.kind === "roof" ? Math.max(part.bottom, part.top - .12) : part.bottom;
            addPolygonObstacle(index, part.ring, part.holes,
              BIKINI_SOURCE.groundY + bottom, BIKINI_SOURCE.groundY + part.top,
              part.id, 1);
          }
          index.buildingCount += 1;
        }
      }
      continue;
    }
    const leipzigerPart = leipzigerParts.get(building.id);
    if (leipzigerPart) {
      // Roof-only canopies stay open underneath; a thin roof is not a solid
      // building from street level. Original measured courtyards stay holes.
      const base = leipzigerPartSolidBase(leipzigerPart);
      addPolygonObstacle(index, leipzigerPart.ring, leipzigerPart.holes, base,
        leipzigerPart.top_y_m, leipzigerPart.id, 1,
        (x, z) => leipzigerSourceRoofAt(leipzigerPart, x, z));
      index.buildingCount += 1;
      continue;
    }
    const potsdamerPart = potsdamerParts.get(building.id);
    if (potsdamerPart) {
      const { part, shift } = potsdamerPart;
      const base = part.surfaces.some(surface => surface.kind === "WallSurface")
        ? part.ground_y_m : Math.min(...part.surfaces.flatMap(surface =>
          surface.rings.flatMap(ring => ring.map(point => point[1])))) - .2;
      addPolygonObstacle(index, part.ring, part.holes, base + shift,
        part.top_y_m + shift, part.id, 1, (x, z) => {
          const y = bebelplatzPartRoofAt(part, x, z);
          return y === null ? null : y + shift;
        });
      index.buildingCount += 1;
      continue;
    }
    if (BERLIN_JUNCTION_PRISM_IDS.has(building.id)) continue;
    if (MOABIT_PRISON_PORTAL_PRISM_IDS.has(building.id)) continue;
    if (SONY_CENTER_ROOF_PRISM_IDS.has(building.id)) continue;
    if (BISMARCK_MOLTKE_PRISM_IDS.has(building.id)) continue;
    if (SOVIET_MEMORIAL_PRISM_IDS.has(building.id)) continue;
    if (building.id === ROSENGARTEN_PERGOLA_PRISM_ID) continue;
    if (building.id === GUSTAV_BRIDGE_SUPPORT_FALLBACK.prismId) continue;
    // These complete parts are installed exactly once with the eastern family.
    if (ALEXANDER_CIVIC_PRISM_IDS.has(building.id)) continue;
    const grips = gripsHansaplatzPartForPrism(building.id);
    const library = hansaLibraryPartForPrismV237(building.id);
    if (library) {
      addPolygonObstacle(index, library.ring, library.holes, library.groundY,
        library.topY, building.id, 1, (x, z) => hansaLibraryRoofAtV237(library, x, z));
      index.buildingCount += 1;
      continue;
    }
    const school = gymnasiumNeubauPartForPrism(building.id);
    if (school) {
      addPolygonObstacle(index, school.ring, school.holes, school.ground_y_m,
        school.top_y_m, building.id, 1, (x,z) => gymnasiumNeubauRoofAt(school,x,z));
      index.buildingCount += 1;
      continue;
    }
    if (grips) {
      addPolygonObstacle(index, grips.ring, grips.holes, grips.ground_y_m,
        grips.top_y_m, building.id, 1, (x,z) => gripsHansaplatzRoofAt(grips,x,z));
      index.buildingCount += 1;
      continue;
    }
    if (NEUE_WACHE_PRISM_IDS.has(building.id)) {
      // Retain the raw OSM prism as provenance, but its former six-metre
      // fallback slab is not a floor inside the authored hollow memorial.
      addPolygonObstacle(index, NEUE_WACHE_ROOF_INDEX_RING, [],
        NEUE_WACHE_PROFILE.streetY, NEUE_WACHE_PROFILE.pedimentTopY,
        building.id, 1, (x, z) => neueWacheRoofAt(x, z, visualMode() === "minecraft"));
      index.buildingCount += 1;
      continue;
    }
    if (ECONOMIC_MINISTRY_SOURCE_IDS.has(building.id)) {
      const sourceTop = (building.y0_dm + building.h_dm) / 10;
      addPolygonObstacle(index, building.ring, building.holes ?? [],
        building.y0_dm / 10, sourceTop + 0.2, building.id, 0.1,
        (x, z) => economicMinistryRoofTopAt(x, z, building.id));
      index.buildingCount += 1;
      continue;
    }
    const zollpackhof = ZOLLPACKHOF_PARTS.find(({ id }) => id === building.id);
    if (zollpackhof) {
      addPolygonObstacle(index, building.ring, building.holes ?? [],
        zollpackhof.groundY,
        zollpackhof.groundY + zollpackhof.wallHeightM + zollpackhof.roofRiseM + 0.55,
        building.id, 0.1,
        (x, z) => zollpackhofDisplayTopAt(x, z, visualMode() === "minecraft"));
      index.buildingCount += 1;
      continue;
    }
    const ritzRoof = ritzRoofNavigationV385(building);
    if (ritzRoof) {
      addPolygonObstacle(index,building.ring,building.holes ?? [],building.y0_dm/10,
        (building.y0_dm+building.h_dm)/10+.05,building.id,.1,
        (x,z)=>ritzRoof(x,z,visualMode()==="minecraft"));
      index.buildingCount += 1;
      continue;
    }
    if (isRitzCanopyV385(building)) {
      for (const native of [false,true]) {
        const rings = native ? nativeRitzCanopyRingsV385() : [ritzCanopyRingV385];
        for (const ring of rings) addPolygonObstacle(index,ring,[],ritzCanopySoffitV385,ritzCanopyTopV385,
          building.id,1,()=>(visualMode()==="minecraft")===native ? ritzCanopyTopV385 : Number.NEGATIVE_INFINITY);
      }
      index.buildingCount += 1;
      continue;
    }
    if (ebertstrasseTerracePrismV385(building) !== building) {
      for (const solid of ebertstrasseObstaclesV385(building.id)) {
        addPolygonObstacle(index, solid.ring, [], solid.bottom, solid.top, building.id, 1,
          () => (visualMode() === "minecraft") === solid.native ? solid.top : Number.NEGATIVE_INFINITY);
        index.buildingCount += 1;
      }
      continue;
    }
    if (replacesStelePrism(building)) continue;
    if (isMehringplatzPrismV383(building)) {
      for (const native of [false, true]) {
        for (const [, source, bottom, top, [ring, ...holes]] of mehringplatzSolidsV383(building.id, native) ?? []) {
          addPolygonObstacle(index, ring, holes, bottom, top, source, 1,
            () => (visualMode() === "minecraft") === native ? top : Number.NEGATIVE_INFINITY);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    const perimeter = gendarmenmarktPerimeterSourceForPrism(building.id);
    if (perimeter) {
      const key = `gendarmenmarkt-perimeter-${perimeter.key}`;
      if (!replacedParents.has(key)) {
        replacedParents.add(key);
        const shift = perimeter.displayYTranslationM;
        for (const part of perimeter.officialParts) {
          const solidBase = part.surfaces.some(surface => surface.kind === "WallSurface")
            ? part.ground_y_m : Math.min(...part.surfaces.flatMap(surface =>
              surface.rings.flatMap(ring => ring.map(point => point[1])))) - .2;
          addPolygonObstacle(index, part.ring, part.holes, solidBase + shift,
            part.top_y_m + shift, part.id, 1, (x, z) => {
              const top = bebelplatzPartRoofAt(part, x, z);
              return top === null ? null : top + shift;
            });
          index.buildingCount += 1;
        }
      }
      continue;
    }
    const gendarmenmarkt = gendarmenmarktSourceForPrism(building.id);
    if (gendarmenmarkt) {
      if (!replacedParents.has(gendarmenmarkt.parent_id)) {
        replacedParents.add(gendarmenmarkt.parent_id);
        for (const part of gendarmenmarkt.parts) {
          addPolygonObstacle(index, part.ring, part.holes,
            part.ground_y_m + gendarmenmarkt.display_y_translation_m,
            part.top_y_m + gendarmenmarkt.display_y_translation_m, part.id, 1,
            (x,z) => gendarmenmarktPartRoofAt(part,x,z));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    const civicEast = eastCivicSourceForPrism(building.id);
    if (civicEast) {
      const key = `east-civic-${civicEast.key}`;
      if (!replacedParents.has(key)) {
        replacedParents.add(key);
        for (const part of civicEast.parts) {
          // The specific pitched glass atrium replaces the overlapping coarse
          // parent roof. A real hole also prevents padded-edge roof fallback
          // from creating an invisible support above the glass. Source is intact.
          const atrium = part.id === "DEBE3DYaStnJ2Nlk"
            ? civicEast.parts.find(p => p.id === "DEBE3DJrlFgy3FFk") : undefined;
          const holes = atrium ? [...part.holes, atrium.ring] : part.holes;
          addPolygonObstacle(index, part.ring, holes, eastCivicPartBaseAt(part), part.top_y_m, part.id, 1,
            (x,z) => eastCivicPartRoofAt(part,x,z));
          index.buildingCount += 1;
        }
        if (civicEast.key === "foreignOfficeNew") {
          for (const [post, [x, z]] of EAST_CIVIC_LOGGIA_POSTS.entries()) {
            addPolygonObstacle(index, [[x-.55,z-.55],[x+.55,z-.55],[x+.55,z+.55],[x-.55,z+.55]],
              [], 5.2, 27.5, `aa-loggia-post-${post}`, 1);
          }
        }
      }
      continue;
    }
    if (DHM_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has("dhm-v148")) {
        replacedParents.add("dhm-v148");
        for (const part of DHM_PARTS) {
          addPolygonObstacle(index,part.ring,part.holes,dhmPartBaseAt(part),part.top_y_m,part.id,1,
            (x,z) => dhmPartRoofAt(part,x,z));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (RUSSIAN_EMBASSY_SOURCE_IDS.has(building.id)) {
      if (!replacedParents.has("embassy-v148")) {
        replacedParents.add("embassy-v148");
        for (const part of RUSSIAN_EMBASSY_SOURCE_PARTS) {
          addPolygonObstacle(index,part.ring,part.holes,part.ground_y_m+RUSSIAN_EMBASSY_SOURCE_DY,
            part.top_y_m+RUSSIAN_EMBASSY_SOURCE_DY,part.id,1,(x,z)=>russianEmbassyRoofAt(x,z,part.id));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    const mitteSource = GORKI_BUILDING_PRISM_IDS.has(building.id) ? GORKI_BUILDING_SOURCE :
      BEHREN42_PRISM_IDS.has(building.id) ? BEHREN42_SOURCE : null;
    if (mitteSource) {
      if (!replacedParents.has(mitteSource.parent_id)) {
        replacedParents.add(mitteSource.parent_id);
        const shift = "display_y_translation_m" in mitteSource ? mitteSource.display_y_translation_m : 0;
        for (const part of mitteSource.parts) {
          addPolygonObstacle(index, part.ring, part.holes,
            part.ground_y_m + shift, part.top_y_m + shift, part.id, 1,
            (x, z) => {
              const y = GORKI_BUILDING_PRISM_IDS.has(building.id)
                ? gorkiPartRoofAt(part, x, z) : bebelplatzPartRoofAt(part, x, z);
              return y === null ? null : y + shift;
            });
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (KOMISCHE_OPER_SOURCE_IDS.has(building.id)) {
      const p = KOMISCHE_OPER_SOURCE_PART;
      addPolygonObstacle(index,p.ring,p.holes,KOMISCHE_OPER_GROUND_Y,p.top_y_m+KOMISCHE_OPER_GROUND_Y-p.ground_y_m,p.id,1,komischeOperRoofTopAt);
      index.buildingCount += 1;
      continue;
    }
    if (PALACES_UDL_PRISM_IDS.has(building.id)) {
      for (const source of PALACES_UDL_SOURCES) {
        if (replacedParents.has(source.parent_id)) continue;
        replacedParents.add(source.parent_id);
        for (const part of source.parts) {
          addPolygonObstacle(index, part.ring, part.holes,
            part.ground_y_m + source.display_y_translation_m,
            part.top_y_m + source.display_y_translation_m, part.id, 1,
            (x,z) => palacesUdlPartRoofAt(part,x,z));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (JAMES_SIMON_PRISM_IDS.has(building.id)) {
      if (!replacedParents.has(JAMES_SIMON_SOURCE.parent_id)) {
        replacedParents.add(JAMES_SIMON_SOURCE.parent_id);
        for (const part of JAMES_SIMON_SOURCE.parts) {
          addPolygonObstacle(index, part.ring, part.holes,
            part.ground_y_m, part.top_y_m, part.id, 1,
            (x,z) => jamesSimonRoofAt(x,z,part.id));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    const schlossNaturkunde = schlossNaturkundeSourceForPrism(building.id);
    if (schlossNaturkunde) {
      if (!replacedParents.has(schlossNaturkunde.parent_id)) {
        replacedParents.add(schlossNaturkunde.parent_id);
        const translation = schlossNaturkunde.display_y_translation_m;
        for (const part of schlossNaturkunde.parts) {
          addPolygonObstacle(index, part.ring, part.holes,
            part.ground_y_m + translation, part.top_y_m + translation, part.id, 1,
            (x, z) => schlossNaturkundePartRoofAt(part, x, z));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    const bebelplatz = bebelplatzSourceForPrism(building.id);
    if (bebelplatz) {
      if (!replacedParents.has(bebelplatz.parent_id)) {
        replacedParents.add(bebelplatz.parent_id);
        for (const part of bebelplatz.parts) {
          addPolygonObstacle(index, part.ring, part.holes,
            part.ground_y_m, part.top_y_m, part.id, 1,
            (x, z) => bebelplatz.parent_id === "DEBE01YYK00000AQ"
              ? hedwigRoofTopAt(x, z) : bebelplatzPartRoofAt(part, x, z));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (SPREE_RECOGNITION_PRISM_IDS.has(building.id)) {
      const source = building.id === "-4211594" ? BODE_SOURCE : GRILL_SOURCE;
      if (!replacedParents.has(source.parent_id)) {
        replacedParents.add(source.parent_id);
        for (const part of source.parts) {
          addPolygonObstacle(index, part.ring, part.holes,
            part.ground_y_m, part.top_y_m, part.id);
          index.buildingCount += 1;
        }
      }
      continue;
    }
    const museum = museumTriadSourceForPrism(building.id);
    if (museum) {
      if (!replacedParents.has(museum.parent_id)) {
        replacedParents.add(museum.parent_id);
        for (const part of museum.parts) {
          addPolygonObstacle(index, part.ring, part.holes,
            part.ground_y_m, part.top_y_m, part.id, 1,
            (x, z) => museumTriadPartRoofAt(part, x, z));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (DOM_ALTES_PRISM_IDS.has(building.id)) {
      const isDom = building.id === "13670734";
      const source = isDom ? DOM_ALTES_SOURCE.dom : DOM_ALTES_SOURCE.altes;
      if (!replacedParents.has(source.parent_id)) {
        replacedParents.add(source.parent_id);
        for (const part of source.parts) {
          addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m,
            isDom ? DOM_PROFILE.top : museumDisplayY(part, part.top_y_m), part.id, 1,
            (x, z) => isDom ? domRoofAt(x, z) : altesRoofAt(x, z, part.id));
          index.buildingCount += 1;
        }
      }
      continue;
    }
    if (FIFTY_HERTZ_IDS.has(building.id)) {
      const sourceTop = building.id === FIFTY_HERTZ_SOURCE.extension.id
        ? (FIFTY_HERTZ_SOURCE.extension.y0_dm + FIFTY_HERTZ_SOURCE.extension.h_dm) / 10
        : (building.y0_dm + building.h_dm) / 10;
      addPolygonObstacle(index, building.ring, building.holes ?? [], building.y0_dm / 10, sourceTop + 0.1, building.id, 0.1, (x, z) => fiftyHertzRoofAt(x, z, building.id) ?? sourceTop);
      index.buildingCount += 1;
      continue;
    }
    if (ADMIRALSPALAST_IDS.has(building.id)) {
      const sourceTop = (building.y0_dm + building.h_dm) / 10;
      addPolygonObstacle(index, building.ring, building.holes ?? [], building.y0_dm / 10,
        sourceTop + 0.2, building.id, 0.1,
        (x, z) => admiralspalastRoofAt(x, z, building.id) ?? sourceTop);
      index.buildingCount += 1;
      continue;
    }
    if (BELLEVUE_IDS.has(building.id)) {
      const sourceTop = (building.y0_dm + building.h_dm) / 10;
      addPolygonObstacle(index, building.ring, building.holes ?? [], building.y0_dm / 10,
        building.id === BELLEVUE_OFFICE_ID ? BELLEVUE_PROFILE.office.top + 0.5 : sourceTop + 0.2,
        building.id, 0.1, (x, z) => bellevueRoofTopAt(x, z, building.id) ?? sourceTop);
      index.buildingCount += 1;
      continue;
    }
    if (KULTURFORUM_MUSEUM_IDS.has(building.id)) {
      addPolygonObstacle(index, building.ring, building.holes ?? [],
        building.y0_dm / 10, (building.y0_dm + building.h_dm) / 10, building.id, 0.1,
        (x, z) => kulturforumMuseumRoofHeightAt(building.id, x, z, visualMode() === "minecraft"));
      index.buildingCount += 1;
      continue;
    }
    if (CONCERT_HALL_PRISM_IDS.has(building.id)) {
      // Use the actual tent/folded roof planes instead of the former flat cap.
      const sourcePart = CONCERT_HALL_SOURCE_BOUNDS.find(({ part }) => part.shortId === building.id)!;
      const part = sourcePart.part;
      const nativeBase = part.solidBaseY > part.groundY
        ? Math.floor((part.solidBaseY - part.groundY) / 2) * 2 + part.groundY
        : part.solidBaseY;
      addPolygonObstacle(index, building.ring, building.holes ?? [],
        Math.min(nativeBase, part.solidBaseY), sourcePart.topY + 2, building.id, 0.1,
        (x, z) => concertHallRoofAt(x, z, visualMode() === "minecraft"),
        () => visualMode() === "minecraft" ? nativeBase : part.solidBaseY);
      index.buildingCount += 1;
      continue;
    }
    const musicPart = musicMuseumPart(building.id);
    if (musicPart) {
      // The source height begins at the basement. Keep the street-level base,
      // but use the absolute official roof instead of adding height twice.
      addPolygonObstacle(index, building.ring, building.holes ?? [],
        musicPart.street_ground_y_m, musicMuseumDisplayTop(building.id), building.id, 0.1,
        (x,z) => musicMuseumPartRoofHeightAt(building.id,x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
      continue;
    }
    if (DB_TOWER_PRISM_IDS.has(building.id)) {
      const part = DB_TOWER_SOURCE.parts.find(p => p.id.endsWith(building.id))!;
      addPolygonObstacle(index, building.ring, building.holes ?? [], building.y0_dm / 10,
        dbTowerDisplayY(part.top_y_m), building.id, 0.1,
        (x,z) => dbTowerRoofAt(x,z,building.id));
      index.buildingCount += 1;
      continue;
    }
    // Site platforms are walkable surfaces, not occupied building volumes.
    if (TOPOGRAPHY_TERROR_SITE_IDS.has(building.id)) continue;
    const theatrePart = chariteTheatreSourceForPrism(building.id);
    if (theatrePart) {
      // The low body was a default extrusion; the central roof is a dome,
      // not the old flat 22.4m source-prism top. Keep the complete exact plan.
      if (!replacedParents.has(theatrePart.id)) {
        replacedParents.add(theatrePart.id);
        addPolygonObstacle(index, theatrePart.ring, theatrePart.holes,
          CHARITE_THEATRE_PROFILE.groundY,
          building.id === "uBD055gq" ? CHARITE_THEATRE_PROFILE.bodyTopY : CHARITE_THEATRE_PROFILE.rooflightTopY,
          building.id, 1,
          (x, z) => chariteTheatreRoofAt(x, z, building.id, visualMode() === "minecraft"));
        index.buildingCount += 1;
      }
      continue;
    }
    const before = index.obstacleCount;
    const parliamentDisplay = building.id === ABGEORDNETENHAUS_PROFILE.mainPrismId;
    addPolygonObstacle(
      index,
      building.ring,
      building.holes ?? [],
      parliamentDisplay ? ABGEORDNETENHAUS_PROFILE.groundY : building.id === BOELL_STIFTUNG_LOW_ID ? BOELL_STIFTUNG_UNDERSIDE : building.y0_dm / 10,
      parliamentDisplay ? ABGEORDNETENHAUS_PROFILE.roofTopY : building.id === BUNDESRAT_MAIN_ID ? BUNDESRAT_TOP + 0.15 + BUNDESRAT_PROFILE.roof.rise : building.id === FRIEDRICHSTADT_PALAST_PRISM_ID ? FRIEDRICHSTADT_PALAST_PROFILE.baseY + 32.24 : (building.y0_dm + building.h_dm) / 10,
      building.id,
      0.1,
      parliamentDisplay ? abgeordnetenhausDisplayTopAt : building.id === BUNDESRAT_MAIN_ID ? (x, z) => bundesratRoofTopAt(x, z) ?? BUNDESRAT_TOP : building.id === FRIEDRICHSTADT_PALAST_PRISM_ID ? friedrichstadtPalastTopAt : undefined,
    );
    if (index.obstacleCount > before) {
      index.buildingCount += 1;
    }
  }
  // A documented display supplement resolves the official LoD2 gap only
  // when the source wing is in this payload. Keep its source record intact.
  const upper = JAKOB_KAISER_EAST_UPPER_PROFILE;
  if (prisms.buildings.some(b => b.id === upper.sourcePrismId)) {
    addPolygonObstacle(index, upper.footprintWorld, [upper.courtyardWorld],
      upper.bottomY, upper.topY, upper.displayPrismId, 1,
      () => visualMode() === "minecraft" ? Number.NEGATIVE_INFINITY : upper.topY);
    for (let x = 536; x < 598; x += 4) for (let z = 20; z < 104; z += 4) {
      if (!pointInPedestrianRing(x, z, upper.footprintWorld) || pointInPedestrianRing(x, z, upper.courtyardWorld)) continue;
      addPolygonObstacle(index, [[x-2,z-2],[x+2,z-2],[x+2,z+2],[x-2,z+2]], [],
        upper.bottomY, upper.topY, upper.displayPrismId, 1,
        () => visualMode() === "minecraft" ? upper.topY : Number.NEGATIVE_INFINITY);
    }
    index.buildingCount += 1;
  }
  if (prisms.buildings.some(b => DHM_PRISM_IDS.has(b.id))) {
    for (const part of SCHLOSS_EAST_PARTS) {
      if (ALEXANDER_STATIONS_V183_HALL_PART_IDS.has(part.id)) continue;
      if (FERNSEHTURM_PROFILE.sourcePartIds.includes(part.id) ||
          ALEXANDER_CIVIC_PARTS.some(p => p.id === part.id)) continue;
      addPolygonObstacle(index,part.ring,part.holes,part.ground_y_m,part.top_y_m,part.id,1,
        (x,z)=>bebelplatzPartRoofAt(part,x,z));
      index.buildingCount += 1;
    }
    for (const part of ALEXANDER_CIVIC_PARTS) {
      if (MARIEN_TOWER_PART_IDS.has(part.id)) continue;
      addPolygonObstacle(index, part.ring, part.holes, alexanderCivicPartBaseAt(part),
        part.id === RATHAUS_TOWER_ID ? RATHAUS_TOWER_PLATFORM : part.top_y_m,
        part.id, 1, (x,z) => alexanderCivicPartRoofAt(part,x,z));
      index.buildingCount += 1;
    }
    const church = MARIEN_TOWER;
    addObstacle(index, { kind: "circle", sourceId: "marien-source-bound-open-tower",
      x: church.x, z: church.z, radius: 10,
      minX: church.x-10, maxX: church.x+10, minZ: church.z-10, maxZ: church.z+10,
      minY: church.groundY, maxY: church.finialTop,
      solidAt: (x,y,z,r=0) => alexanderCivicTowerSolidAt(x,z,y,.01) || (r > 0 && (
        alexanderCivicTowerSolidAt(x-r,z,y,.01) || alexanderCivicTowerSolidAt(x+r,z,y,.01) ||
        alexanderCivicTowerSolidAt(x,z-r,y,.01) || alexanderCivicTowerSolidAt(x,z+r,y,.01))),
    });
    index.buildingCount += 1;
    const terminal = RATHAUS_TERMINAL;
    addObstacle(index, { kind: "circle", sourceId: "rathaus-open-steel-terminal",
      x: terminal.x, z: terminal.z, radius: terminal.radius,
      minX: terminal.x-terminal.radius, maxX: terminal.x+terminal.radius,
      minZ: terminal.z-terminal.radius, maxZ: terminal.z+terminal.radius,
      minY: terminal.base, maxY: terminal.top,
      solidAt: (x,y,z,r=0) => rathausTerminalSolidAt(x,z,y,.01) || (r > 0 && (
        rathausTerminalSolidAt(x-r,z,y,.01) || rathausTerminalSolidAt(x+r,z,y,.01) ||
        rathausTerminalSolidAt(x,z-r,y,.01) || rathausTerminalSolidAt(x,z+r,y,.01))),
    });
    const p = FERNSEHTURM_PROFILE;
    const radius = Math.max(p.footRadius, p.sphereRadius);
    addObstacle(index, { kind: "circle", sourceId: "fernsehturm-outline",
      x: p.x, z: p.z, radius, minX: p.x-radius, maxX: p.x+radius,
      minZ: p.z-radius, maxZ: p.z+radius, minY: p.groundY,
      maxY: p.groundY+p.totalHeight,
      solidAt: (x, y, z, bodyRadius = 0) => fernsehturmOutlineSolidAt(x, z, y, bodyRadius),
    });
    index.buildingCount += 1;
  }
  if (prisms.buildings.some(building => ROHWEDDER_HAUS_IDS.has(building.id))) {
    const fence = ROHWEDDER_HAUS_SOURCE.entranceFence.points;
    for (let i = 1; i < fence.length; i += 1) {
      addSegmentObstacle(index, [fence[i - 1][0], fence[i - 1][1]],
        [fence[i][0], fence[i][1]], 0.19, 5, 9.8);
    }
  }
  if (prisms.buildings.some(building => TOPOGRAPHY_TERROR_IDS.has(building.id))) {
    for (const solid of topographyAuthoredSolids()) {
      const c = Math.cos(solid.yaw), s = Math.sin(solid.yaw);
      const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => {
        const dx = sx * solid.width / 2, dz = sz * solid.depth / 2;
        return [solid.x + dx * c + dz * s, solid.z - dx * s + dz * c];
      });
      addPolygonObstacle(index, ring, [], solid.y - solid.height / 2,
        solid.y + solid.height / 2, `${TOPOGRAPHY_TERROR_MUSEUM_ID}:${solid.role}`, 1);
    }
  }
  if (prisms.buildings.some(b => KOMISCHE_OPER_SOURCE_IDS.has(b.id))) {
    for (const wall of UNTER_DEN_LINDEN_ENTRANCE_BARRIERS) {
      addSegmentObstacle(index, wall.a, wall.b, wall.radius, UNTER_DEN_LINDEN_ENTRANCE_SURFACE_Y - UNTER_DEN_LINDEN_ENTRANCE_DESCENT_M, UNTER_DEN_LINDEN_ENTRANCE_SURFACE_Y + 1.1);
    }
  }
  if (prisms.buildings.some(b => ALT_MITTE_V169_PRISM_IDS.has(b.id))) {
    for (const wall of options.requiredSitesV281 ? UBAHN_BARRIERS_V281 : []) {
      addSegmentObstacle(index, wall.a, wall.b, wall.radius, wall.bottom, wall.top);
    }
    prepareAltMitteV169Navigation();
    // Preserve every complete source part, including newly supplied parents;
    // ring holes remain walkable and the roof follows the active representation.
    const roofAt = (x: number, z: number) => altMitteV169RoofAt(x, z, visualMode() === "minecraft");
    const [zx, zz] = ZIONSKIRCHE_V174_TOWER_CENTER;
    const zionLift = buildingTerrainOffset("DEBE01YYK0000014", zx, zz);
    addPolygonObstacle(index, ZIONSKIRCHE_V174_TOWER_RING.map(([x,z]) => [zx + (x-zx)*1.04, zz + (z-zz)*1.04]), [], 50.88 + zionLift, 72 + zionLift, "zionskirche-v174-spire", 1, (x,z) => zionskircheV174RoofAt(x,z,visualMode() === "minecraft"));
    for (const part of BND_HEADQUARTERS_V174_PARTS) {
      addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m, part.top_y_m + 2, part.sourceId, 1, (x,z) => bndHeadquartersV174RoofAt(x,z,visualMode() === "minecraft"));
    }
    for (const part of ALT_MITTE_V169_PARTS) {
      if (options.golgathaV270 && isGolgathaPreviousPartV270(part)) {
        for (const native of [false, true]) for (const solid of golgathaSolidsV270(native)) {
          addPolygonObstacle(index, solid.ring, solid.holes, solid.minY, solid.maxY, solid.sourceId, 1,
            (x, z) => (visualMode() === "minecraft") === native
              ? solid.topAt(x, z) ?? Number.NEGATIVE_INFINITY : Number.NEGATIVE_INFINITY);
          index.buildingCount += 1;
        }
        continue;
      }
      if (campusCanopyReplaced && isCampusCanopyPreviousPartV266(part)) continue;
      if (replacedChariteBridges.has(part.id.slice(-8)) && isChariteBridgePreviousPartV265(part)) continue;
      if (replacedParents.has("schlossplatz-v239") && isSchlossplatzPreviousPartV239(part)) continue;
      addPolygonObstacle(index, part.ring, part.holes, part.groundY, part.topY + 2, part.id, 1, roofAt);
      index.buildingCount += 1;
    }
  }
  if (prisms.buildings.some(b => BERLIN_WALL_MEMORIAL_V174_PRISM_IDS.has(b.id))) {
    for (const part of BERLIN_WALL_MEMORIAL_V174_BUILDINGS) {
      addPolygonObstacle(index, part.ring, part.holes, part.groundY, part.topY + 2, part.sourceId, 1, (x,z) => berlinWallMemorialV174RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
    for (const [i, solid] of BERLIN_WALL_MEMORIAL_V174_SOLIDS.entries()) {
      addPolygonObstacle(index, solid.ring, [], solid.y0, solid.y1, `bernauer-wall-v174-${i}`, 1);
    }
    for (const [i, [x,z,h,top]] of BERLIN_WALL_MEMORIAL_V174_POSTS.entries()) {
      addPolygonObstacle(index, [[x-h,z-h],[x+h,z-h],[x+h,z+h],[x-h,z+h]], [], 5.2, top, `bernauer-post-v174-${i}`, 1);
    }
  }
  if (prisms.buildings.some(b => TU_WATER_V168_PRISM_IDS.has(b.id))) {
    addObstacle(index, {
      kind: "circle", ...TU_WATER_V168_STRUCTURE,
      solidAt: (x,y,z,radius=0) => tuWaterV168StructureSolidAt(x,z,y,visualMode() === "minecraft",radius),
    });
    for (const part of TU_WATER_V168_PARTS) {
      addPolygonObstacle(index, part.ring, part.holes, part.groundY, part.topY + 2, part.id, 1, (x,z) => tuWaterV168RoofAt(x,z,visualMode() === "minecraft"));
    }
  }
  if (prisms.buildings.some(b => TEEHAUS_RUIN_V168_PRISM_IDS.has(b.id))) {
    for (const wall of TEEHAUS_RUIN_V168_WALLS) {
      addPolygonObstacle(index, wall.ring, [], wall.groundY, wall.topY, wall.id, 1);
    }
  }
  for (const part of STEGLITZ_V182_PARTS) {
    addPolygonObstacle(index, part.ring, part.holes, part.groundY, part.topY + 2,
      part.id, 1, (x,z) => steglitzV182RoofAt(x,z,visualMode() === "minecraft"));
  }
  // The four outer replacements use their complete source bodies; halls use
  // only represented platforms/deck/piers, retaining real transverse openings.
  for (const part of [...ALEXANDER_STATIONS_V183_BUILDING_PARTS, ...ALEXANDER_STATIONS_V183_HALL_SOLIDS]) {
    addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m, part.top_y_m,
      part.id, 1, () => part.top_y_m);
  }
  // Register all complete new source parts once, including parents absent from
  // the old clipped prism catalogue; synthetic/partial test worlds stay local.
  if (prisms.buildings.some(b => NEUE_SYNAGOGE_V167_PRISM_IDS.has(b.id))) {
    for (const bound of NEUE_SYNAGOGE_V167_SOURCE_BOUNDS) for (const polygon of bound.part.polygons) {
      addPolygonObstacle(index, polygon.ring, polygon.holes, bound.part.groundY, bound.topY + 2, bound.part.id, 1, (x,z) => neueSynagogeV167RoofAt(x,z,visualMode() === "minecraft"));
    }
  }
  if (prisms.buildings.some(b => TACHELES_V167_PRISM_IDS.has(b.id))) {
    for (const part of TACHELES_V167_PARTS) {
      addPolygonObstacle(index, part.ring, part.holes, part.groundY, part.topY + 2, part.id, 1, (x,z) => tachelesV167RoofAt(x,z,visualMode() === "minecraft"));
    }
  }
  // BMS keeps its existing ground-floor owner. Only the five measured upper
  // parts are additive; their separate rings leave the courtyard open.
  if (prisms.buildings.some(b => b.id === SCHOOLS_COURTS_V274_BASE_PRISM_ID)) {
    for (const part of SCHOOLS_COURTS_V274_UPPER_PARTS) for (const polygon of part.polygons) {
      addPolygonObstacle(index, polygon.ring, polygon.holes, part.groundY, part.topY,
        part.id, 1, (x,z) => visualMode() === "minecraft"
          ? Number.NEGATIVE_INFINITY : schoolsCourtsV274RoofAt(x,z));
      index.buildingCount += 1;
    }
    const part = SCHOOLS_COURTS_V274_NATIVE_UPPER_PART;
    for (const polygon of part.polygons) {
      addPolygonObstacle(index, polygon.ring, polygon.holes, part.groundY, part.topY,
        part.id, 1, (x,z) => visualMode() === "minecraft"
          ? schoolsCourtsV274RoofAt(x,z,true) : Number.NEGATIVE_INFINITY);
      index.buildingCount += 1;
    }
  }
  if (options.northCultureV274) {
    // Exact occupied sections preserve the roof steps, eave undersides and
    // empty native AABB corners. The retained lower church owner is untouched.
    for (const native of [false, true]) for (const solid of herzJesuV274Solids(native)) {
      addPolygonObstacle(index, solid.ring, [], solid.minY, solid.maxY,
        solid.sourceId, 1, () => (visualMode() === "minecraft") === native
          ? solid.maxY : Number.NEGATIVE_INFINITY);
    }
  }
  if (options.operaTheatresV274) {
    for (const part of OPERA_THEATRES_V274_PARTS) for (const polygon of part.polygons) {
      addPolygonObstacle(index, polygon.ring, polygon.holes, part.groundY, part.topY + 2,
        part.id, 1, (x,z) => operaTheatresV274RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
  }
  if (prisms.buildings.some(b => THEATRES_V272_PRISM_IDS.has(b.id))) {
    for (const part of THEATRES_V272_PARTS) for (const polygon of part.polygons) {
      addPolygonObstacle(index, polygon.ring, polygon.holes, part.groundY, part.topY + 2,
        part.id, 1, (x,z) => theatresV272RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
  }
  if (prisms.buildings.some(b => PRESS_QUARTER_V272_PRISM_IDS.has(b.id))) {
    for (const part of PRESS_QUARTER_V272_PARTS) for (const polygon of part.polygons) {
      addPolygonObstacle(index, polygon.ring, polygon.holes, part.groundY, part.topY + 2,
        part.id, 1, (x,z) => pressQuarterV272RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
  }
  if (prisms.buildings.some(b => WEST_VENUES_V260_PRISM_IDS.has(b.id))) {
    for (const part of WEST_VENUES_V260_PARTS) for (const polygon of part.polygons) {
      addPolygonObstacle(index, polygon.ring, polygon.holes, part.groundY, part.topY + 2,
        part.id, 1, (x,z) => westVenuesV260RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
  }
  if (prisms.buildings.some(b => ALEXANDER_NORTH_V166_PRISM_IDS.has(b.id) || CITYWEST_CINEMAS_V166_PRISM_IDS.has(b.id) || MOABIT_JUSTICE_V166_PRISM_IDS.has(b.id) || MITTE_HERITAGE_V166_PRISM_IDS.has(b.id))) {
    for (const part of ALEXANDER_NORTH_V166_PARTS) {
      addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m, part.top_y_m + 2, part.id, 1, (x,z) => alexanderNorthV166RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
    for (const part of CITYWEST_CINEMAS_V166_PARTS) for (const polygon of part.polygons) {
      addPolygonObstacle(index, polygon.ring, polygon.holes, part.groundY, part.topY + 2, part.id, 1, (x,z) => cityWestCinemasV166RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
    for (const part of KOSMOS_V166_PARTS) for (const polygon of part.polygons) {
      addPolygonObstacle(index, polygon.ring, polygon.holes, part.groundY, part.topY + 2, part.id, 1, (x,z) => kosmosV166RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
    for (const part of MOABIT_JUSTICE_V166_PARTS) {
      addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m, part.top_y_m + 2, part.id, 1, (x,z) => moabitJusticeV166RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
    for (const part of MITTE_HERITAGE_V166_PARTS) {
      addPolygonObstacle(index, part.ring, part.holes, part.ground_y_m, part.top_y_m + 2, part.id, 1, (x,z) => mitteHeritageV166RoofAt(x,z,visualMode() === "minecraft"));
      index.buildingCount += 1;
    }
  }
  return index;
}

function equipmentRadius(item: PlaygroundEquipment): number | null {
  if (item.kind === "sandpit") {
    return null;
  }
  if (item.kind === "swing" || item.kind === "climbingframe") {
    return 1.2;
  }
  if (item.kind === "slide" || item.kind === "structure") {
    return 0.9;
  }
  if (item.kind === "roundabout" || item.kind === "basketswing") {
    return 0.75;
  }
  return 0.4;
}

/**
 * Keep the shared Day obstacle index intact. Only a fully attached Minecraft
 * world may release its omitted source trunks; loading/fallback and unusable
 * grid scales retain ordinary collision. Mode changes require no index rebuild.
 */
export function createPedestrianParkTreeSolidTester(
  cellM: number,
  detailProfile: MinecraftVoxelDetailProfile,
  voxelWorldActive: () => boolean,
  retainSurveyTree?: VoxelPayload["retainSurveyTree"],
): NonNullable<PedestrianEnvironment["parkTreeSolidAt"]> {
  const usableCell = Number.isFinite(cellM) && cellM > 0;
  return (x, z, landmarkOak, family) => {
    if (family === "drawn-only") return !voxelWorldActive();
    if (family === "native-only" && !voxelWorldActive()) return false;
    return landmarkOak || !usableCell || !voxelWorldActive() ||
      minecraftVoxelTreeRetained(Math.floor(x / cellM), Math.floor(z / cellM), detailProfile, retainSurveyTree);
  };
}

function addSourceTreeObstacles(
  index: PedestrianObstacleIndex,
  trees: ParkTree[],
  insideTunnelApproach: ReturnType<typeof createTunnelPortalApproachTester> | null,
  skip?: ReadonlySet<string>,
): void {
  for (const tree of trees) {
    if (skip?.has(tree.id)) continue;
    const [x, y, z] = tree.position;
    if (
      isChancelleryExtensionConstructionPoint(x, z) ||
      insideTunnelApproach?.(x, z, tree.crown_radius_m + 1.5)
    ) {
      continue;
    }
    const isShrub = tree.tree_group?.toLowerCase().includes("strauch") ?? false;
    const radius = isShrub
      ? clamp(tree.crown_radius_m * 0.55, 0.3, 1.5)
      : clamp(tree.trunk_radius_m ?? 0.22, 0.16, 1.5);
    const before = index.obstacleCount;
    addCircleObstacle(
      index,
      x,
      z,
      radius,
      y,
      y + Math.max(1, tree.height_m),
      tree.drawnOnly ? "drawn-only" : isLenneOakTree(tree) ? "lenne-oak" : "ordinary",
    );
    if (tree.nativeTreeBlock) {
      const [cx, cz, yDm, hDm] = tree.nativeTreeBlock;
      const crown = tree.nativeCrown;
      const trunkHeight = crown ? nativeChestnutTrunkHeight(crown.height) : Math.max(2, hDm / 10 - 6);
      addCircleObstacle(index, crown?.x ?? cx * 4 + 2, crown?.z ?? cz * 4 + 2,
        crown?.stemRadius ?? 0.9, yDm / 10, yDm / 10 + trunkHeight, "native-only");
    }
    if (index.obstacleCount > before) {
      index.treeCount += 1;
    }
  }
}

/** The complete park later adopts these same source IDs without inserting duplicate obstacles. */
export function addFirstParkTreeObstacles(
  environment: PedestrianEnvironment, trees: ParkTree[], tunnel?: TunnelPortalCourseInput | null,
): void {
  const index = environment.obstacles ??= emptyPedestrianObstacleIndex();
  if (index.parkDetailsAdded || index.firstParkTreeIds) return;
  addSourceTreeObstacles(index, trees, tunnel ? createTunnelPortalApproachTester(tunnel) : null);
  index.firstParkTreeIds = new Set(trees.map(tree => tree.id));
}

/**
 * Add the same visible trunks, shrub clumps, lamp posts and playground fixtures
 * that the deferred park layer draws. Surface objects inside tunnel approaches
 * or the Chancellery construction site stay filtered as they are visually.
 */
export function addPedestrianParkObstacles(
  environment: PedestrianEnvironment,
  payload: ParkDetailsPayload,
  tunnel?: TunnelPortalCourseInput | null,
): PedestrianObstacleIndex {
  const index = environment.obstacles ?? emptyPedestrianObstacleIndex();
  environment.obstacles = index;
  if (index.parkDetailsAdded) {
    return index;
  }
  const insideTunnelApproach = tunnel
    ? createTunnelPortalApproachTester(tunnel)
    : null;
  addSourceTreeObstacles(index, decodeTrees(payload.trees, payload.tree_vocabulary), insideTunnelApproach, index.firstParkTreeIds);
  delete index.firstParkTreeIds;
  for (const [x, y, z, height, radius, variant] of parkShrubClusters(
    payload.shrub_patches ?? [],
    insideTunnelApproach,
  )) {
    const before = index.obstacleCount;
    const renderedRadius = radius * (variant === 1 ? 1.16 : 1);
    addCircleObstacle(
      index,
      x,
      z,
      renderedRadius,
      y,
      y + Math.max(0.1, height),
    );
    if (index.obstacleCount > before) {
      index.shrubClusterCount += 1;
    }
  }
  for (const light of payload.street_lights ?? []) {
    const [x, y, z] = light.position;
    if (
      isChancelleryExtensionConstructionPoint(x, z) ||
      insideTunnelApproach?.(x, z, 0.8)
    ) {
      continue;
    }
    const before = index.obstacleCount;
    addCircleObstacle(index, x, z, 0.16, y, y + Math.max(1, light.height_m));
    if (index.obstacleCount > before) {
      index.streetLightCount += 1;
    }
  }
  for (const playground of payload.playgrounds) {
    for (const item of playground.equipment) {
      const radius = equipmentRadius(item);
      if (radius === null) {
        continue;
      }
      const [x, y, z] = item.position;
      const before = index.obstacleCount;
      addCircleObstacle(index, x, z, radius, y, y + 3.2);
      if (index.obstacleCount > before) {
        index.playgroundEquipmentCount += 1;
      }
    }
  }
  for (const segment of parkHedgeSegments(payload.hedges ?? [])) {
    const x = (segment.from[0] + segment.to[0]) / 2;
    const z = (segment.from[2] + segment.to[2]) / 2;
    if (insideTunnelApproach?.(x, z, segment.widthM)) {
      continue;
    }
    const before = index.obstacleCount;
    addSegmentObstacle(
      index,
      [segment.from[0], segment.from[2]],
      [segment.to[0], segment.to[2]],
      segment.widthM / 2,
      Math.min(segment.from[1], segment.to[1]),
      Math.max(segment.from[1], segment.to[1]) + segment.heightM,
    );
    if (index.obstacleCount > before) {
      index.hedgeSegmentCount += 1;
    }
  }
  for (const hedge of payload.hedges ?? []) {
    if (hedge.kind !== "area" || !hedge.rings || hedge.rings.length === 0) {
      continue;
    }
    const rings = hedge.rings.filter((ring) => ring.length >= 3);
    if (rings.length === 0) continue;
    const toGroundRing = (
      ring: [number, number, number][],
    ): Array<readonly [number, number]> =>
      ring.map(([x, , z]) => [x, z] as const);
    const heights = rings.flatMap((ring) => ring.map(([, y]) => y));
    const before = index.obstacleCount;
    addPolygonObstacle(
      index,
      toGroundRing(rings[0]),
      rings.slice(1).map(toGroundRing),
      Math.min(...heights),
      Math.max(...heights) + hedge.height_m,
      hedge.id,
    );
    if (index.obstacleCount > before) {
      index.hedgeAreaCount += 1;
    }
  }
  for (const trace of payload.wall_traces ?? []) {
    for (let point = 1; point < trace.points.length; point += 1) {
      const from = trace.points[point - 1];
      const to = trace.points[point];
      const before = index.obstacleCount;
      addSegmentObstacle(
        index,
        [from[0], from[2]],
        [to[0], to[2]],
        0.18,
        Math.min(from[1], to[1]),
        Math.max(from[1], to[1]) + 2.4,
      );
      if (index.obstacleCount > before) {
        index.wallSegmentCount += 1;
      }
    }
  }
  index.parkDetailsAdded = true;
  return index;
}

function squaredDistanceToSegment(
  x: number,
  z: number,
  from: readonly number[],
  to: readonly number[],
): number {
  const dx = to[0] - from[0];
  const dz = to[1] - from[1];
  const lengthSquared = dx * dx + dz * dz;
  const progress =
    lengthSquared > 1e-12
      ? clamp(((x - from[0]) * dx + (z - from[1]) * dz) / lengthSquared, 0, 1)
      : 0;
  return (
    (x - (from[0] + dx * progress)) ** 2 + (z - (from[1] + dz * progress)) ** 2
  );
}

function squaredDistanceToRing(
  x: number,
  z: number,
  ring: PedestrianRing,
): number {
  let nearest = Number.POSITIVE_INFINITY;
  for (let index = 0; index < ring.length; index += 1) {
    nearest = Math.min(
      nearest,
      squaredDistanceToSegment(
        x,
        z,
        ring[index],
        ring[(index + 1) % ring.length],
      ),
    );
  }
  return nearest;
}

function pointIsInsidePolygonObstacle(
  x: number,
  z: number,
  obstacle: PedestrianPolygonObstacle,
): boolean {
  const sourceX = x / obstacle.coordinateScale;
  const sourceZ = z / obstacle.coordinateScale;
  if (!pointInPedestrianRing(sourceX, sourceZ, obstacle.ring)) {
    return false;
  }
  return !obstacle.holes.some((hole) =>
    pointInPedestrianRing(sourceX, sourceZ, hole),
  );
}

function pointTouchesPolygonObstacle(
  x: number,
  z: number,
  obstacle: PedestrianPolygonObstacle,
): boolean {
  const sourceX = x / obstacle.coordinateScale;
  const sourceZ = z / obstacle.coordinateScale;
  const paddingSquared =
    (PEDESTRIAN_BODY_RADIUS_M / obstacle.coordinateScale) ** 2;
  const insideOuter = pointInPedestrianRing(sourceX, sourceZ, obstacle.ring);
  if (
    !insideOuter &&
    squaredDistanceToRing(sourceX, sourceZ, obstacle.ring) > paddingSquared
  ) {
    return false;
  }
  for (const hole of obstacle.holes) {
    if (
      pointInPedestrianRing(sourceX, sourceZ, hole) &&
      squaredDistanceToRing(sourceX, sourceZ, hole) > paddingSquared
    ) {
      return false;
    }
  }
  return true;
}

/** Local roof height, retaining capsule clearance just outside a wall/court. */
function polygonObstacleTopAt(
  x: number,
  z: number,
  obstacle: PedestrianPolygonObstacle,
): number {
  if (!obstacle.topAt) return obstacle.maxY;
  const direct = obstacle.topAt(x, z);
  if (direct !== null) return direct;
  // The centre can sit in a courtyard while its capsule still touches a wall.
  // Query just inside the nearest source edge rather than using the tallest
  // roof over every padded boundary of the building.
  let nearestSquared = Number.POSITIVE_INFINITY;
  let nearestTop = obstacle.maxY;
  for (const ring of [obstacle.ring, ...obstacle.holes]) {
    for (let index = 0; index < ring.length; index += 1) {
      const a = ring[index];
      const b = ring[(index + 1) % ring.length];
      const ax = a[0] * obstacle.coordinateScale;
      const az = a[1] * obstacle.coordinateScale;
      const dx = (b[0] - a[0]) * obstacle.coordinateScale;
      const dz = (b[1] - a[1]) * obstacle.coordinateScale;
      const lengthSquared = dx * dx + dz * dz;
      if (lengthSquared < 1e-12) continue;
      const progress = clamp(((x - ax) * dx + (z - az) * dz) / lengthSquared, 1e-7, 1 - 1e-7);
      const edgeX = ax + progress * dx;
      const edgeZ = az + progress * dz;
      const distanceSquared = (x - edgeX) ** 2 + (z - edgeZ) ** 2;
      if (distanceSquared >= nearestSquared) continue;
      const inverseLength = 1 / Math.sqrt(lengthSquared);
      const sampleEdge = (inset: number): number | null => {
        const offset = inset * inverseLength;
        return obstacle.topAt!(edgeX - dz * offset, edgeZ + dx * offset)
          ?? obstacle.topAt!(edgeX + dz * offset, edgeZ - dx * offset);
      };
      // Detailed roof planes retain millimetres; source obstacle plans are
      // rounded to decimetres (up to 0.071 m displacement). If the infinitesimal
      // probe misses, sample just inside that bounded rounding band instead
      // of borrowing a distant ridge's height over the visible low eave.
      const top = sampleEdge(1e-5) ?? sampleEdge(0.1);
      if (top !== null) {
        nearestSquared = distanceSquared;
        nearestTop = top;
      }
    }
  }
  return nearestTop;
}

/** Highest represented roof directly below an eye-height hint at exact X/Z. */
function pedestrianRoofGroundAt(
  environment: PedestrianEnvironment,
  x: number,
  z: number,
  ceilingY: number | undefined,
): number | null {
  const obstacles = environment.obstacles;
  if (!obstacles || !Number.isFinite(ceilingY)) return null;
  const key = pedestrianObstacleCellKey(
    Math.floor(x / obstacles.cellSizeM),
    Math.floor(z / obstacles.cellSizeM),
  );
  const nearbyObstacles = obstacles.cells.get(key);
  if (!nearbyObstacles) return null;
  let highest = Number.NEGATIVE_INFINITY;
  for (const obstacle of nearbyObstacles) {
    if (
      obstacle.kind !== "polygon" ||
      !obstacle.sourceId ||
      !pointIsInsidePolygonObstacle(x, z, obstacle)
    ) {
      continue;
    }
    const top = polygonObstacleTopAt(x, z, obstacle);
    // A source cap removed by an admitted public air opening is not a roof
    // walking surface. Keep the exact source-owner check and all outside caps.
    if (environment.walkableInteriorAt?.(x, top, z, obstacle.sourceId) === true) continue;
    // A 22 cm movement substep can climb 9 cm on the authored glass hip.
    // Keep flat source roofs' existing tolerance; only a variable roof needs
    // this bounded rise allowance to avoid stalling on its upward slope.
    const riseAllowance = obstacle.topAt ? 0.15 : 0.05;
    if (top <= ceilingY! + riseAllowance) highest = Math.max(highest, top);
  }
  return Number.isFinite(highest) ? highest : null;
}

function pedestrianBodyTouchesProtectedVolume(
  x: number,
  z: number,
  bodyBottomY: number,
  tester: NonNullable<PedestrianEnvironment["protectedVolumeAt"]>,
): boolean {
  const bodyTopY = bodyBottomY + PEDESTRIAN_EYE_HEIGHT_M;
  const bodyMiddleY = (bodyBottomY + bodyTopY) / 2;
  return (
    tester(x, bodyBottomY, z) ||
    tester(x, bodyMiddleY, z) ||
    tester(x, bodyTopY, z) ||
    tester(x - PEDESTRIAN_BODY_RADIUS_M, bodyMiddleY, z) ||
    tester(x + PEDESTRIAN_BODY_RADIUS_M, bodyMiddleY, z) ||
    tester(x, bodyMiddleY, z - PEDESTRIAN_BODY_RADIUS_M) ||
    tester(x, bodyMiddleY, z + PEDESTRIAN_BODY_RADIUS_M)
  );
}

function pedestrianBodyTouchesInteriorSolid(
  x: number,
  z: number,
  bodyBottomY: number,
  tester: NonNullable<PedestrianEnvironment["interiorSolidAt"]>,
): boolean {
  const bodyTopY = bodyBottomY + PEDESTRIAN_EYE_HEIGHT_M;
  const bodyMiddleY = (bodyBottomY + bodyTopY) / 2;
  const radius = PEDESTRIAN_BODY_RADIUS_M;
  return (
    tester(x, bodyBottomY, z, radius) ||
    tester(x, bodyMiddleY, z, radius) ||
    tester(x, bodyTopY, z, radius) ||
    // Offset samples already lie on the capsule boundary. Expanding each by
    // its radius again falsely closed narrow doors and bridge approaches.
    tester(x - radius, bodyMiddleY, z, 0) ||
    tester(x + radius, bodyMiddleY, z, 0) ||
    tester(x, bodyMiddleY, z - radius, 0) ||
    tester(x, bodyMiddleY, z + radius, 0)
  );
}

function pedestrianBodyHasWalkableInterior(
  x: number,
  z: number,
  bodyBottomY: number,
  tester: NonNullable<PedestrianEnvironment["walkableInteriorAt"]>,
  sourceId?: string,
): boolean {
  const bodyTopY = bodyBottomY + PEDESTRIAN_EYE_HEIGHT_M;
  const bodyMiddleY = (bodyBottomY + bodyTopY) / 2;
  const radius = PEDESTRIAN_BODY_RADIUS_M;
  return (
    tester(x, bodyBottomY, z, sourceId) &&
    tester(x, bodyMiddleY, z, sourceId) &&
    tester(x, bodyTopY, z, sourceId) &&
    tester(x - radius, bodyMiddleY, z, sourceId) &&
    tester(x + radius, bodyMiddleY, z, sourceId) &&
    tester(x, bodyMiddleY, z - radius, sourceId) &&
    tester(x, bodyMiddleY, z + radius, sourceId)
  );
}

/** True when a standing pedestrian capsule overlaps a compiled solid. */
export function pedestrianPointIsBlocked(
  x: number,
  z: number,
  bodyBottomY: number,
  obstacles: PedestrianObstacleIndex | undefined,
  access?: Pick<
    PedestrianEnvironment,
    | "interiorSolidAt"
    | "parkTreeSolidAt"
    | "protectedVolumeAt"
    | "walkableInteriorAt"
    | "extension"
    | "visualMode"
    | "requiredSitesV281"
  >,
): boolean {
  const bodyTopY = bodyBottomY + PEDESTRIAN_EYE_HEIGHT_M;
  if (access?.requiredSitesV281 === true) {
    if (weltkugelBodyBlockedV281(x, z, bodyBottomY, bodyTopY, PEDESTRIAN_BODY_RADIUS_M)) return true;
    const nativeV281 = access.visualMode?.() === "minecraft";
    if (pekingerTablesBlockedV281(x, z, bodyBottomY, bodyTopY, PEDESTRIAN_BODY_RADIUS_M, nativeV281)) return true;
    if (moabitCoalBodyBlockedV281(x, z, bodyBottomY, bodyTopY, PEDESTRIAN_BODY_RADIUS_M, nativeV281)) return true;
    if (pedestrianBodyTouchesInteriorSolid(x, z, bodyBottomY,
      (sx, sy, sz, radius) => prisonEnclosuresV281SolidAt(sx, sy, sz, radius, nativeV281))) return true;
  }
  if (access?.extension && fountainBodyBlockedV248(
    x, z, bodyBottomY, bodyTopY, PEDESTRIAN_BODY_RADIUS_M,
    access.visualMode?.() === "minecraft",
  ) && access.extension.groundAt(x, z) !== null) return true;
  if (access?.extension && pedestrianBodyTouchesInteriorSolid(
    x, z, bodyBottomY, access.extension.solidAt,
  )) return true;
  if (
    access?.protectedVolumeAt &&
    pedestrianBodyTouchesProtectedVolume(
      x,
      z,
      bodyBottomY,
      access.protectedVolumeAt,
    )
  ) {
    return true;
  }
  if (
    access?.interiorSolidAt &&
    pedestrianBodyTouchesInteriorSolid(
      x,
      z,
      bodyBottomY,
      access.interiorSolidAt,
    )
  ) {
    return true;
  }
  if (!obstacles) {
    return false;
  }
  const key = pedestrianObstacleCellKey(
    Math.floor(x / obstacles.cellSizeM),
    Math.floor(z / obstacles.cellSizeM),
  );
  const nearbyObstacles = obstacles.cells.get(key);
  if (!nearbyObstacles) return false;
  for (const obstacle of nearbyObstacles) {
    const bottomY = obstacle.kind === "polygon"
      ? obstacle.bottomAt?.(x, z) ?? obstacle.minY : obstacle.minY;
    if (
      bodyTopY <= bottomY + 0.02 ||
      bodyBottomY >= obstacle.maxY - 0.02 ||
      x < obstacle.minX - PEDESTRIAN_BODY_RADIUS_M ||
      x > obstacle.maxX + PEDESTRIAN_BODY_RADIUS_M ||
      z < obstacle.minZ - PEDESTRIAN_BODY_RADIUS_M ||
      z > obstacle.maxZ + PEDESTRIAN_BODY_RADIUS_M
    ) {
      continue;
    }
    if (obstacle.kind === "circle") {
      if (obstacle.solidAt) {
        if (pedestrianBodyTouchesInteriorSolid(x, z, bodyBottomY, obstacle.solidAt)) return true;
        continue;
      }
      if (
        obstacle.parkTree &&
        access?.parkTreeSolidAt?.(
          obstacle.x,
          obstacle.z,
          obstacle.parkTree === "lenne-oak",
          obstacle.parkTree === "drawn-only" || obstacle.parkTree === "native-only" ? obstacle.parkTree : undefined,
        ) === false
      ) {
        continue;
      }
      if (obstacle.parkTree === "native-only") {
        const dx = Math.max(0, Math.abs(x - obstacle.x) - obstacle.radius);
        const dz = Math.max(0, Math.abs(z - obstacle.z) - obstacle.radius);
        if (dx * dx + dz * dz <= PEDESTRIAN_BODY_RADIUS_M ** 2) return true;
        continue;
      }
      const radius = obstacle.radius + PEDESTRIAN_BODY_RADIUS_M;
      if ((x - obstacle.x) ** 2 + (z - obstacle.z) ** 2 <= radius * radius) {
        return true;
      }
    } else if (obstacle.kind === "segment") {
      const radius = obstacle.radius + PEDESTRIAN_BODY_RADIUS_M;
      if (
        squaredDistanceToSegment(x, z, obstacle.from, obstacle.to) <=
        radius * radius
      ) {
        return true;
      }
    } else if (pointTouchesPolygonObstacle(x, z, obstacle)) {
      if (bodyBottomY >= polygonObstacleTopAt(x, z, obstacle) - 0.02) continue;
      if (
        !access?.walkableInteriorAt ||
        !pedestrianBodyHasWalkableInterior(
          x,
          z,
          bodyBottomY,
          access.walkableInteriorAt,
          obstacle.sourceId,
        )
      ) {
        return true;
      }
    }
  }
  return false;
}

export function compilePedestrianWater(
  payload: Pick<SurfacePayload, "water">,
): PedestrianWaterRegion[] {
  return payload.water.flatMap((surface) => {
    if (isLeopoldplatzFountainPad(surface)) return [];
    const ring = metricRing(surface.ring);
    if (ring.length < 3) {
      return [];
    }
    const xs = ring.map(([x]) => x);
    const zs = ring.map(([, z]) => z);
    return [
      {
        holes: surface.holes.map(metricRing).filter((hole) => hole.length >= 3),
        maxX: Math.max(...xs),
        maxZ: Math.max(...zs),
        minX: Math.min(...xs),
        minZ: Math.min(...zs),
        ring,
      },
    ];
  });
}

export function pedestrianPointIsWater(
  x: number,
  z: number,
  water: readonly PedestrianWaterRegion[],
): boolean {
  for (const region of water) {
    if (
      x < region.minX ||
      x > region.maxX ||
      z < region.minZ ||
      z > region.maxZ ||
      !pointInPedestrianRing(x, z, region.ring)
    ) {
      continue;
    }
    let insideHole = false;
    for (const hole of region.holes) {
      if (pointInPedestrianRing(x, z, hole)) {
        insideHole = true;
        break;
      }
    }
    if (!insideHole) {
      return true;
    }
  }
  return false;
}

export function createPedestrianEnvironment(
  ground: VoxelPayload,
  surfaces: Pick<SurfacePayload, "water">,
  tunnel?: TunnelPortalCourseInput | null,
  prisms?: Pick<PrismPayload, "buildings"> | null,
  extension?: PedestrianExtension,
  options: { corePrismChecks?: CorePrismChecksV383; universitiesPreviousV322?:(prism:PrismPayload["buildings"][number])=>boolean; universitiesReadyV322?:()=>boolean; governmentPreviousV321?:(prism:PrismPayload["buildings"][number])=>boolean; governmentReadyV321?:()=>boolean; treptowWaterfrontV317?:boolean|(()=>boolean); neukoellnLandmarksV305?:boolean|(()=>boolean); moabitMitteV300?: boolean | (() => boolean); westKiezV302?: boolean | (() => boolean); chancelleryCanopySourceV289?: boolean | (() => boolean); klosterruineV288?: boolean | (() => boolean); historicDomV288?: boolean | (() => boolean); potsdamerCorridorV288?: boolean | (() => boolean); potsdamerStationPhoto?: boolean | (() => boolean); requiredSitesV281?: boolean; tiergartenWerkhofV275?: boolean; steppengartenShelterV283?: boolean; bayerCampusV277?: boolean; lehrterV277?: boolean; rkiMoabitV277?: boolean; verkehrskanzelV276?: boolean; charlottenburgerTorV379?: boolean; zooWestV276?: boolean; zooHousesV282?: boolean; northCultureV274?: boolean; operaTheatresV274?: boolean; includeAuguststrasseMuralV270?: boolean; golgathaV270?: boolean; includeSchlesischesTorV267?: boolean; replaceCampusCanopy?: boolean; replaceTachelesFrontPrisms?: boolean; replaceTechnikmuseumPrisms?: boolean; replaceMoabitLandmarkPrisms?: boolean; replaceAnhalterPrism?: boolean; replaceChariteBridges?: boolean; replaceAEGCampusPrisms?: boolean; replaceTownhallPrisms?: boolean; replaceDistrictCourtPrisms?: boolean; replaceColonnadesPrisms?: boolean; replaceSchlossplatzPrisms?: boolean } = {},
): PedestrianEnvironment {
  const smoothGround = smoothGroundTopSampler(ground);
  const cell = ground.cell_m;
  const {
    cols,
    min_x_idx: minXIndex,
    min_z_idx: minZIndex,
    rows,
  } = ground.grid;
  const bounds = {
    maxX: (minXIndex + cols) * cell,
    maxZ: (minZIndex + rows) * cell,
    minX: minXIndex * cell,
    minZ: minZIndex * cell,
  };
  // The optional authored east lobe is present with the source-bound city,
  // including a Minecraft cold start. Synthetic/partial environments retain
  // their own original grid. Original terrain heights inside that grid stay exact.
  const easternExtension = prisms?.buildings.some(b => DHM_PRISM_IDS.has(b.id)) === true;
  if (easternExtension) bounds.maxX = Math.max(bounds.maxX, SCHLOSS_EAST_NAVIGATION_BOUNDS.maxX);
  if (extension) {
    bounds.minX = Math.min(bounds.minX, extension.bounds.minX);
    bounds.minZ = Math.min(bounds.minZ, extension.bounds.minZ);
    bounds.maxX = Math.max(bounds.maxX, extension.bounds.maxX);
    bounds.maxZ = Math.max(bounds.maxZ, extension.bounds.maxZ);
  }
  // Keep synthetic or partial environments outside this authored source scope.
  const gatehousesPresent = prisms?.buildings.some(b =>
    GROSSER_STERN_GATEHOUSES_V164_PRISM_IDS.has(b.id)) === true;
  const stelenfeldPresent = prisms?.buildings.some(b => b.id === "xMIcRZKx" && replacesStelePrism(b)) === true;
  const mallPiazzaPresent = prisms?.buildings.some(b=>b.id === "ANtdjIMa" && b.h_dm === 243) === true;
  const surfaceGroundAt = (x: number, z: number): number | null => {
    if (mallPiazzaPresent && x >= 619.34 && x <= 647.73 && z >= 896.75 && z <= 1015.17
        && pointInPedestrianRing(x, z, mallPiazzaFootwayV385)) return mallPiazzaPavingHeightV385(z);
    if (stelenfeldPresent) {
      const floor = stelenfeldGroundAtV385(x,z,environment.visualMode?.() === "minecraft");
      if (floor !== null) return floor;
    }
    if (gatehousesPresent) {
      const stairY = grosserSternGatehouseFloorAt(x, z);
      if (stairY !== null) return stairY;
    }
    const outerGround = extension?.groundAt(x, z);
    if (outerGround !== null && outerGround !== undefined) {
      // Both production navigation families share this path. The exact new
      // Steglitz finish is eligible only over existing supported outer ground;
      // holes, native fringes and unrelated/higher floors retain their owner.
      const native = environment.visualMode?.() === "minecraft";
      const finish = steglitzGroundV247At(x, z, native);
      const courtyard = steglitzCourtGroundV251Height(x, z, native);
      const coal = environment.requiredSitesV281 ? moabitCoalFloorV281At(x, z, native) : null;
      return Math.max(outerGround, finish ?? outerGround, courtyard ?? outerGround, coal ?? outerGround);
    }
    const xOffset = x / cell - minXIndex;
    const zOffset = z / cell - minZIndex;
    if (xOffset < 0 || zOffset < 0 || xOffset >= cols || zOffset >= rows) {
      return easternExtension ? schlossEastNavigationGroundAt(x, z, environment.visualMode?.() ?? "day") : null;
    }
    const railCutY = hbfNorthRailGroundAt(x, z);
    if (railCutY !== null) return railCutY;
    const terrain = spreebogenTerrainYAt(x,z,smoothGround(xOffset, zOffset));
    const site = topographySiteSurfaceAt(x, z);
    const entry = invalidenEntryFloorV257At(x, z, environment.visualMode?.() === "minecraft");
    const native = environment.visualMode?.() === "minecraft";
    const coal = environment.requiredSitesV281 ? moabitCoalFloorV281At(x, z, native) : null;
    const memorial = environment.requiredSitesV281 ? bmfForecourtFloorV281(x, z, native) : null;
    const pekinger = environment.requiredSitesV281 ? pekingerPlatzFloorV281At(x, z, native) : null;
    return Math.max(terrain, site ?? terrain, entry ?? terrain, coal ?? terrain, memorial ?? terrain, pekinger ?? terrain);
  };
  const tunnelSegments = tunnel
    ? tunnelWalkCourses(tunnel).flatMap((course) =>
        course.points.slice(0, -1).map((from, index) => {
          const to = course.points[index + 1];
          const dx = to[0] - from[0];
          const dz = to[2] - from[2];
          return {
            dx,
            dz,
            from,
            halfWidthM: course.halfWidthM,
            kind: course.kind,
            lengthSquared: dx * dx + dz * dz,
            to,
          };
        }),
      )
    : [];
  const resolveGround: NonNullable<PedestrianEnvironment["resolveGround"]> = (
    x,
    z,
    currentLayer,
    groundYHint,
  ) => {
    const surfaceY = surfaceGroundAt(x, z);
    let nearestTunnelKind: "portal" | "tube" | null = null;
    let nearestTunnelScore = Number.POSITIVE_INFINITY;
    let nearestTunnelY = 0;
    for (const segment of tunnelSegments) {
      const progress =
        segment.lengthSquared > 1e-8
          ? clamp(
              ((x - segment.from[0]) * segment.dx +
                (z - segment.from[2]) * segment.dz) /
                segment.lengthSquared,
              0,
              1,
            )
          : 0;
      const closestX = segment.from[0] + segment.dx * progress;
      const closestZ = segment.from[2] + segment.dz * progress;
      const distanceSquared = (x - closestX) ** 2 + (z - closestZ) ** 2;
      if (distanceSquared > (segment.halfWidthM + 0.35) ** 2) {
        continue;
      }
      if (currentLayer !== "tunnel" && segment.kind !== "portal") {
        continue;
      }
      const y = segment.from[1] + (segment.to[1] - segment.from[1]) * progress;
      const score = Number.isFinite(groundYHint)
        ? Math.abs(y - groundYHint!)
        : distanceSquared;
      if (score < nearestTunnelScore) {
        nearestTunnelKind = segment.kind;
        nearestTunnelScore = score;
        nearestTunnelY = y;
      }
    }
    if (nearestTunnelKind) {
      const useTunnel =
        currentLayer === "tunnel" ||
        surfaceY === null ||
        !Number.isFinite(groundYHint) ||
        Math.abs(nearestTunnelY - groundYHint!) <=
          Math.abs(surfaceY - groundYHint!) + 0.35;
      if (useTunnel) {
        return {
          insideTunnel:
            nearestTunnelKind === "tube" ||
            surfaceY === null ||
            nearestTunnelY < surfaceY - 0.75,
          layer: "tunnel",
          y: nearestTunnelY,
        };
      }
    }
    const fountainTop = currentLayer !== "tunnel" && extension && surfaceY !== null
      ? fountainFloorV248At(x, z, groundYHint, environment.visualMode?.() === "minecraft") : null;
    return surfaceY === null
      ? null
      : { insideTunnel: false, layer: "surface", y: fountainTop === null ? surfaceY : Math.max(surfaceY, fountainTop) };
  };
  const environment: PedestrianEnvironment = {
    bounds,
    requiredSitesV281: options.requiredSitesV281 === true,
    extension,
    groundAt: surfaceGroundAt,
    resolveGround,
    water: compilePedestrianWater(surfaces),
  };
  environment.obstacles = prisms ? compilePedestrianObstacles(
    prisms, () => environment.visualMode?.() ?? "day", options,
  ) : undefined;
  environment.bridgeGroundAt = createPedestrianBridgeGround(
    ground,
    () => environment.visualMode?.() ?? "day",
    PEDESTRIAN_BODY_RADIUS_M,
  );
  return environment;
}

function resolvePedestrianGround(
  environment: PedestrianEnvironment,
  x: number,
  z: number,
  currentLayer: PedestrianState["groundLayer"],
  groundYHint?: number,
): PedestrianGround | null {
  if (currentLayer !== "tunnel") {
    const roofY = pedestrianRoofGroundAt(environment, x, z, groundYHint);
    if (roofY !== null) {
      return { insideTunnel: false, layer: "surface", y: roofY };
    }
    const interiorY = environment.interiorGroundAt?.(x, z, groundYHint);
    if (typeof interiorY === "number" && Number.isFinite(interiorY)) {
      return { insideTunnel: false, layer: "surface", y: interiorY };
    }
    const bridgeY = environment.bridgeGroundAt?.(x, z);
    if (typeof bridgeY === "number" && Number.isFinite(bridgeY)) {
      return { insideTunnel: false, layer: "surface", y: bridgeY };
    }
  }
  if (environment.resolveGround) {
    return environment.resolveGround(x, z, currentLayer, groundYHint);
  }
  const y = environment.groundAt(x, z);
  return y === null
    ? null
    : ({ insideTunnel: false, layer: "surface", y } as const);
}

function pedestrianGroundIsWater(
  environment: PedestrianEnvironment,
  x: number,
  z: number,
  ground: PedestrianGround,
): boolean {
  if (ground.layer !== "surface") return false;
  const bridgeY = environment.bridgeGroundAt?.(x, z);
  if (typeof bridgeY === "number" && Math.abs(ground.y - bridgeY) < 0.05) {
    return false;
  }
  return monbijouBathV167WaterAt(x,z) || environment.extension?.waterAt(x, z) === true ||
    pedestrianPointIsWater(x, z, environment.water);
}

const PEDESTRIAN_SPAWN_VIEW_CLEARANCE_M = 10;
const PEDESTRIAN_SPAWN_VIEW_SAMPLE_M = 0.5;

function pedestrianSpawnViewClearance(
  environment: PedestrianEnvironment,
  x: number,
  z: number,
  ground: PedestrianGround,
  yaw: number,
): number {
  const directionX = Math.sin(yaw);
  const directionZ = -Math.cos(yaw);
  let clearance = 0;
  for (
    let distance = PEDESTRIAN_SPAWN_VIEW_SAMPLE_M;
    distance <= PEDESTRIAN_SPAWN_VIEW_CLEARANCE_M;
    distance += PEDESTRIAN_SPAWN_VIEW_SAMPLE_M
  ) {
    const sampleX = x + directionX * distance;
    const sampleZ = z + directionZ * distance;
    if (
      !inBounds(sampleX, sampleZ, environment.bounds) ||
      pedestrianPointIsBlocked(
        sampleX,
        sampleZ,
        ground.y,
        environment.obstacles,
        environment,
      ) ||
      pedestrianGroundIsWater(environment, sampleX, sampleZ,
        resolvePedestrianGround(environment, sampleX, sampleZ, ground.layer, ground.y) ?? ground)
    ) {
      break;
    }
    clearance = distance;
  }
  return clearance;
}

function nearestClearPedestrianSpawn(
  environment: PedestrianEnvironment,
  spawn: PedestrianSpawn,
  requestedGround: PedestrianGround,
): { ground: PedestrianGround; spawn: PedestrianSpawn } | null {
  if (
    !pedestrianPointIsBlocked(
      spawn.x,
      spawn.z,
      requestedGround.y,
      environment.obstacles,
      environment,
    ) &&
    !pedestrianGroundIsWater(environment, spawn.x, spawn.z, requestedGround)
  ) {
    return { ground: requestedGround, spawn };
  }
  // Entering walk mode over a roof must place the person beside that building,
  // not inside its walls. A bounded radial search runs only on activation.
  let bestCandidate:
    | { clearance: number; ground: PedestrianGround; spawn: PedestrianSpawn }
    | undefined;
  for (let radius = 1; radius <= 160; radius += 1) {
    for (let direction = 0; direction < 16; direction += 1) {
      const angle = (direction / 16) * Math.PI * 2;
      const x = spawn.x + Math.cos(angle) * radius;
      const z = spawn.z + Math.sin(angle) * radius;
      if (!inBounds(x, z, environment.bounds)) {
        continue;
      }
      const ground = resolvePedestrianGround(
        environment,
        x,
        z,
        requestedGround.layer,
        requestedGround.y,
      );
      if (
        ground === null ||
        pedestrianPointIsBlocked(
          x,
          z,
          ground.y,
          environment.obstacles,
          environment,
        ) ||
        pedestrianGroundIsWater(environment, x, z, ground)
      ) {
        continue;
      }
      const outwardX = x - spawn.x;
      const outwardZ = z - spawn.z;
      const yaw =
        Math.hypot(outwardX, outwardZ) > 1e-6
          ? Math.atan2(outwardX, -outwardZ)
          : spawn.yaw;
      const candidate = {
        clearance: pedestrianSpawnViewClearance(environment, x, z, ground, yaw),
        ground,
        spawn: {
          ...spawn,
          x,
          yaw,
          z,
        },
      };
      if (candidate.clearance >= PEDESTRIAN_SPAWN_VIEW_CLEARANCE_M) {
        return candidate;
      }
      if (!bestCandidate || candidate.clearance > bestCandidate.clearance) {
        bestCandidate = candidate;
      }
    }
  }
  return bestCandidate ?? null;
}

export function createPedestrianState(
  environment: PedestrianEnvironment,
  requestedSpawn: PedestrianSpawn = PEDESTRIAN_RESPAWN,
): PedestrianState {
  const surfaceY = environment.groundAt(requestedSpawn.x, requestedSpawn.z);
  const interiorY = environment.interiorGroundAt?.(
    requestedSpawn.x,
    requestedSpawn.z,
    requestedSpawn.groundYHint,
  );
  const requestedLayer =
    !Number.isFinite(interiorY) &&
    Number.isFinite(requestedSpawn.groundYHint) &&
    surfaceY !== null &&
    requestedSpawn.groundYHint! < surfaceY - 0.75
      ? "tunnel"
      : "surface";
  const requestedGround = resolvePedestrianGround(
    environment,
    requestedSpawn.x,
    requestedSpawn.z,
    requestedLayer,
    requestedSpawn.groundYHint,
  );
  const fallbackGround = resolvePedestrianGround(
    environment,
    PEDESTRIAN_RESPAWN.x,
    PEDESTRIAN_RESPAWN.z,
    "surface",
  );
  const initialSpawn =
    requestedGround === null ? PEDESTRIAN_RESPAWN : requestedSpawn;
  const initialGround = requestedGround ?? fallbackGround;
  const verticalDropTouchesProtectedVolume =
    requestedGround !== null &&
    environment.protectedVolumeAt !== undefined &&
    pedestrianBodyTouchesProtectedVolume(
      requestedSpawn.x,
      requestedSpawn.z,
      requestedGround.y,
      environment.protectedVolumeAt,
    );
  const keepVerticalDrop =
    requestedGround !== null &&
    requestedSpawn.preserveHorizontalPosition === true &&
    !verticalDropTouchesProtectedVolume;
  const clear = initialGround
    ? keepVerticalDrop
      ? { ground: initialGround, spawn: initialSpawn }
      : nearestClearPedestrianSpawn(environment, initialSpawn, initialGround)
    : null;
  const spawn = clear?.spawn ?? initialSpawn;
  const resolvedGround = clear?.ground ?? initialGround;
  const descentOffset = keepVerticalDrop && Number.isFinite(requestedSpawn.groundYHint)
    ? Math.max(0, requestedSpawn.groundYHint! - (resolvedGround?.y ?? 4)) : 0;
  return {
    ...(descentOffset > .02 ? { descentFromFlight: true } : {}),
    grounded: descentOffset <= .02,
    groundLayer: resolvedGround?.layer ?? "surface",
    groundY: resolvedGround?.y ?? 4,
    insideTunnel: resolvedGround?.insideTunnel ?? false,
    jumpOffset: descentOffset > .02 ? descentOffset : 0,
    pitch: clamp(
      "pitch" in spawn && typeof spawn.pitch === "number" ? spawn.pitch : 0,
      -PEDESTRIAN_MAX_PITCH_RAD,
      PEDESTRIAN_MAX_PITCH_RAD,
    ),
    verticalVelocity: 0,
    x: spawn.x,
    yaw: wrapRadians(spawn.yaw),
    z: spawn.z,
  };
}

export function pedestrianViewDirection(state: PedestrianState): {
  x: number;
  y: number;
  z: number;
} {
  const horizontal = Math.cos(state.pitch);
  return {
    x: Math.sin(state.yaw) * horizontal,
    y: Math.sin(state.pitch),
    z: -Math.cos(state.yaw) * horizontal,
  };
}

export function lookPedestrian(
  state: PedestrianState,
  yawDelta: number,
  pitchDelta: number,
): PedestrianState {
  if (yawDelta === 0 && pitchDelta === 0) {
    return state;
  }
  return {
    ...state,
    pitch: clamp(
      state.pitch + pitchDelta,
      -PEDESTRIAN_MAX_PITCH_RAD,
      PEDESTRIAN_MAX_PITCH_RAD,
    ),
    yaw: wrapRadians(state.yaw + yawDelta),
  };
}

export function setPedestrianYaw(
  state: PedestrianState,
  yaw: number,
): PedestrianState {
  return { ...state, yaw: wrapRadians(yaw) };
}

export function jumpPedestrian(
  state: PedestrianState,
  higher = false,
): PedestrianState {
  if (state.grounded) {
    const apex = higher ? PEDESTRIAN_HIGH_JUMP_APEX_M : PEDESTRIAN_JUMP_APEX_M;
    return {
      ...state,
      grounded: false,
      jumpOriginY: state.groundY,
      verticalVelocity: Math.sqrt(2 * PEDESTRIAN_GRAVITY_MPS2 * apex),
    };
  }
  const heightAboveTakeoff = state.groundY + state.jumpOffset - (state.jumpOriginY ?? state.groundY);
  if (
    !higher ||
    state.verticalVelocity <= 0 ||
    heightAboveTakeoff >= PEDESTRIAN_HIGH_JUMP_APEX_M
  ) {
    return state;
  }
  const boostedVelocity = Math.sqrt(
    2 *
      PEDESTRIAN_GRAVITY_MPS2 *
      (PEDESTRIAN_HIGH_JUMP_APEX_M - heightAboveTakeoff),
  );
  if (boostedVelocity <= state.verticalVelocity) {
    return state;
  }
  return {
    ...state,
    verticalVelocity: boostedVelocity,
  };
}

function inBounds(x: number, z: number, bounds: PedestrianBounds): boolean {
  return (
    x >= bounds.minX && x <= bounds.maxX && z >= bounds.minZ && z <= bounds.maxZ
  );
}

export function createPedestrianRecoveryHistory(): PedestrianRecoveryHistory {
  return { checkpoints: [], lastRecorded: null };
}

/** Recheck a standing destination, including body clearance from shorelines. */
function pedestrianRecoveryGround(
  state: PedestrianState,
  environment: PedestrianEnvironment,
  x: number,
  z: number,
  groundYHint = state.groundY,
  allowSurfaceDescent = false,
): PedestrianGround | null {
  const radius = PEDESTRIAN_BODY_RADIUS_M;
  if (
    !Number.isFinite(groundYHint) ||
    !inBounds(x - radius, z - radius, environment.bounds) ||
    !inBounds(x + radius, z + radius, environment.bounds)
  ) return null;
  const ground = resolvePedestrianGround(
    environment, x, z, state.groundLayer, groundYHint,
  );
  // First keep the same level. Explicit recovery can subsequently descend to
  // clear above-ground support, but cannot promote a tunnel to the road above
  // it or choose a different below-ground station floor.
  const lowerSurface = allowSurfaceDescent && state.groundLayer === "surface" && !state.insideTunnel
    && ground !== null && ground.y <= state.groundY + 1.5
    && ground.y >= (environment.groundAt(x, z) ?? Number.POSITIVE_INFINITY) - .75;
  if (
    !ground || !Number.isFinite(ground.y) || ground.layer !== state.groundLayer ||
    (!lowerSurface && (Math.abs(ground.y - groundYHint) > 1.5 ||
      Math.abs(ground.y - state.groundY) > 1.5)) ||
    pedestrianPointIsBlocked(
      x, z, ground.y, environment.obstacles, environment,
    )
  ) return null;
  for (const [dx, dz] of [[0, 0], [-radius, 0], [radius, 0], [0, -radius], [0, radius]]) {
    if (pedestrianGroundIsWater(environment, x + dx!, z + dz!, ground)) return null;
  }
  return ground;
}

/** Record only grounded, currently clear positions, at most once per 3 metres. */
export function rememberPedestrianRecoveryState(
  history: PedestrianRecoveryHistory,
  state: PedestrianState,
  environment: PedestrianEnvironment,
): void {
  if (!state.grounded) return;
  const previous = history.lastRecorded;
  if (
    previous && previous.groundLayer === state.groundLayer &&
    Math.abs(previous.groundY - state.groundY) < 1.5 &&
    Math.hypot(previous.x - state.x, previous.z - state.z) < 3
  ) return;
  if (!pedestrianRecoveryGround(state, environment, state.x, state.z)) return;
  const checkpoint = { ...state };
  history.checkpoints.push(checkpoint);
  history.lastRecorded = checkpoint;
  if (history.checkpoints.length > PEDESTRIAN_RECOVERY_CHECKPOINT_LIMIT) {
    history.checkpoints.shift();
  }
}

function pedestrianRecoveryHasExit(
  state: PedestrianState,
  environment: PedestrianEnvironment,
  x: number,
  z: number,
  ground: PedestrianGround,
  firstAngle: number,
  allowSurfaceDescent = false,
): boolean {
  // Check a swept two-metre exit, not just an unoccupied but isolated capsule.
  // This runs only on an explicit recovery request, never in the render loop.
  for (let direction = 0; direction < 8; direction += 1) {
    const angle = firstAngle + direction * Math.PI / 4;
    let clear = true;
    for (let step = 1; step <= 10; step += 1) {
      if (!pedestrianRecoveryGround(
        state, environment,
        x + Math.cos(angle) * step * 0.2,
        z + Math.sin(angle) * step * 0.2,
        ground.y,
        allowSurfaceDescent,
      )) {
        clear = false;
        break;
      }
    }
    if (clear) return true;
  }
  return false;
}

/**
 * Explicit local escape: retrace a verified walk point, then try bounded nearby
 * ground. It never changes normal collision rules or falls back to a landmark.
 * Returning `none` leaves the exact state intact for the caller's flight option.
 */
export function recoverPedestrian(
  state: PedestrianState,
  environment: PedestrianEnvironment,
  history: PedestrianRecoveryHistory,
): PedestrianRecoveryResult {
  const finish = (
    x: number,
    z: number,
    ground: PedestrianGround,
    source: "checkpoint" | "nearby",
  ): PedestrianRecoveryResult => {
    const recoveredState: PedestrianState = {
      ...state,
      grounded: true,
      descentFromFlight: false,
      groundLayer: ground.layer,
      groundY: ground.y,
      insideTunnel: ground.insideTunnel,
      jumpOffset: 0,
      verticalVelocity: 0,
      x,
      z,
    };
    // Repeated presses continue back along the trail instead of bouncing
    // between the obstruction and the recovered position.
    history.lastRecorded = recoveredState;
    return { recovered: true, source, state: recoveredState };
  };
  for (let index = history.checkpoints.length - 1; index >= 0; index -= 1) {
    const checkpoint = history.checkpoints[index]!;
    const distance = Math.hypot(checkpoint.x - state.x, checkpoint.z - state.z);
    if (
      distance < 4 || distance > PEDESTRIAN_RECOVERY_RADIUS_M ||
      checkpoint.groundLayer !== state.groundLayer ||
      Math.abs(checkpoint.groundY - state.groundY) > 1.5
    ) continue;
    const ground = pedestrianRecoveryGround(
      state, environment, checkpoint.x, checkpoint.z, checkpoint.groundY,
    );
    if (!ground || !pedestrianRecoveryHasExit(
      state, environment, checkpoint.x, checkpoint.z, ground,
      Math.atan2(checkpoint.z - state.z, checkpoint.x - state.x),
    )) continue;
    history.checkpoints.splice(index);
    return finish(checkpoint.x, checkpoint.z, ground, "checkpoint");
  }
  const backwards = state.yaw + Math.PI / 2;
  for (const allowSurfaceDescent of [false, true]) {
    if (allowSurfaceDescent && (state.groundLayer !== "surface" || state.insideTunnel)) break;
    for (const radius of [2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, PEDESTRIAN_RECOVERY_RADIUS_M]) {
      for (let direction = 0; direction < 24; direction += 1) {
        const angle = backwards + direction * Math.PI / 12;
        const x = state.x + Math.cos(angle) * radius;
        const z = state.z + Math.sin(angle) * radius;
        const ground = pedestrianRecoveryGround(state, environment, x, z, state.groundY, allowSurfaceDescent);
        if (!ground || !pedestrianRecoveryHasExit(state, environment, x, z, ground, angle, allowSurfaceDescent)) continue;
        return finish(x, z, ground, "nearby");
      }
    }
  }
  return { recovered: false, source: "none", state };
}

export function stepPedestrian(
  state: PedestrianState,
  input: PedestrianInput,
  deltaSeconds: number,
  environment: PedestrianEnvironment,
): PedestrianStep {
  const dt = clamp(deltaSeconds, 0, MAX_MOTION_FRAME_DELTA_SECONDS);
  if (dt === 0) {
    return { changed: false, respawned: false, state };
  }

  const nextYaw = wrapRadians(
    state.yaw + clamp(input.turn, -1, 1) * PEDESTRIAN_TURN_SPEED_RAD_S * dt,
  );
  const nextPitch = clamp(
    state.pitch + clamp(input.look, -1, 1) * PEDESTRIAN_LOOK_SPEED_RAD_S * dt,
    -PEDESTRIAN_MAX_PITCH_RAD,
    PEDESTRIAN_MAX_PITCH_RAD,
  );
  const rawForward = clamp(input.forward, -1, 1);
  const rawStrafe = clamp(input.strafe, -1, 1);
  const inputLength = Math.max(1, Math.hypot(rawForward, rawStrafe));
  const forward = rawForward / inputLength;
  const strafe = rawStrafe / inputLength;

  // Airborne height is absolute. Reusing the same ground-relative jumpOffset
  // after crossing a stair, parapet or roof used to teleport the visitor up or
  // down with that support, and prevented reliable landings on low obstacles.
  const previousFootY = state.groundY + state.jumpOffset;
  let footY = previousFootY;
  let verticalVelocity = state.verticalVelocity;
  let grounded = state.grounded;
  if (!grounded) {
    const gravity = state.descentFromFlight
      ? PEDESTRIAN_FLIGHT_DESCENT_GRAVITY_MPS2 : PEDESTRIAN_GRAVITY_MPS2;
    const nextVelocity = state.descentFromFlight
      ? Math.max(-PEDESTRIAN_FLIGHT_DESCENT_SPEED_MPS, verticalVelocity - gravity * dt)
      : verticalVelocity - gravity * dt;
    footY += (verticalVelocity + nextVelocity) * dt / 2;
    verticalVelocity = nextVelocity;
  }

  const speed =
    PEDESTRIAN_WALK_SPEED_MPS *
    Math.max(
      clamp(Number.isFinite(input.movementSpeedMultiplier)
        ? input.movementSpeedMultiplier! : 1, 1, 3),
      input.fastRun
        ? PEDESTRIAN_FAST_RUN_MULTIPLIER
        : input.sprint
          ? PEDESTRIAN_SPRINT_MULTIPLIER
          : 1,
    );
  const distance = speed * dt;
  const requestedDx =
    (Math.sin(nextYaw) * forward + Math.cos(nextYaw) * strafe) * distance;
  const requestedDz =
    (-Math.cos(nextYaw) * forward + Math.sin(nextYaw) * strafe) * distance;
  const movementLength = Math.hypot(requestedDx, requestedDz);
  const movementSteps = Math.max(
    1,
    Math.ceil(movementLength / PEDESTRIAN_COLLISION_STEP_M),
  );
  const stepX = requestedDx / movementSteps;
  const stepZ = requestedDz / movementSteps;
  let x = state.x;
  let z = state.z;
  // A style switch can change a block deck by a metre. Merely waiting or
  // looking must not relocate the visitor; resolve support when they move.
  const resolvedSupport = movementLength > 0 || !state.grounded ? resolvePedestrianGround(
      environment,
      x,
      z,
      state.groundLayer,
      previousFootY,
    ) : null;
  let currentGround = resolvedSupport && (state.grounded || resolvedSupport.y <= previousFootY + .05)
    ? resolvedSupport : ({
      insideTunnel: state.insideTunnel,
      layer: state.groundLayer,
      y: state.groundY,
    } as const);
  if (grounded) footY = currentGround.y;
  else if (footY <= currentGround.y && verticalVelocity <= 0) {
    footY = currentGround.y; verticalVelocity = 0; grounded = true;
  }
  // Sweep ascending feet/head through thin overhead solids as well as testing
  // horizontal movement; a jump cannot pass through a ceiling between frames.
  if (!grounded && footY > previousFootY && !pedestrianPointIsBlocked(
    x, z, previousFootY, environment.obstacles, environment,
  )) {
    const rise = footY - previousFootY, samples = Math.ceil(rise / PEDESTRIAN_COLLISION_STEP_M);
    for (let sample = 1; sample <= samples; sample++) {
      if (!pedestrianPointIsBlocked(x, z, previousFootY + rise * sample / samples, environment.obstacles, environment)) continue;
      footY = previousFootY + rise * (sample - 1) / samples;
      verticalVelocity = 0; break;
    }
  }
  let currentBlocked =
    movementLength > 0 &&
    pedestrianPointIsBlocked(
      x,
      z,
      footY,
      environment.obstacles,
      environment,
    );
  let currentInWater =
    movementLength > 0 &&
    pedestrianGroundIsWater(environment, x, z, currentGround);
  let acceptedCandidateBlocked = currentBlocked;
  let acceptedCandidateInWater = currentInWater;

  const acceptedGround = (
    candidateX: number,
    candidateZ: number,
  ): PedestrianGround | null => {
    if (!inBounds(candidateX, candidateZ, environment.bounds)) {
      return null;
    }
    const ground = resolvePedestrianGround(
      environment,
      candidateX,
      candidateZ,
      currentGround.layer,
      Math.max(footY, previousFootY),
    );
    if (ground === null) {
      return null;
    }
    // Existing ground/bridge/station/stair callbacks retain their standing
    // path policy. Only airborne movement must keep its absolute altitude.
    if (!grounded && ground.y > footY + .05
      && !(verticalVelocity <= 0 && ground.y <= previousFootY + .05)) return null;
    const candidateFootY = grounded ? ground.y : Math.max(footY, ground.y);
    if (
      currentBlocked && environment.protectedVolumeAt &&
      pedestrianBodyTouchesProtectedVolume(
        candidateX, candidateZ, candidateFootY,
        environment.protectedVolumeAt,
      )
    ) return null;
    const candidateBlocked = pedestrianPointIsBlocked(
      candidateX,
      candidateZ,
      candidateFootY,
      environment.obstacles,
      environment,
    );
    const candidateInWater = pedestrianGroundIsWater(
      environment, candidateX, candidateZ, ground,
    );
    // If a deferred obstacle arrives around the current position, permit the
    // next movement to escape it. A normal clear position may never enter one.
    if (candidateBlocked && !currentBlocked) {
      return null;
    }
    // Water is a shoreline collision, not a lethal volume. A dry pedestrian
    // can slide along its edge without ever being teleported to a spawn point.
    if (candidateInWater && !currentInWater) {
      return null;
    }
    acceptedCandidateBlocked = candidateBlocked;
    acceptedCandidateInWater = candidateInWater;
    return ground;
  };

  const accept = (
    candidateX: number,
    candidateZ: number,
    ground: PedestrianGround,
  ): void => {
    if (grounded) footY = ground.y;
    if (verticalVelocity <= 0 && footY <= ground.y) {
      footY = ground.y; verticalVelocity = 0; grounded = true;
    }
    x = candidateX;
    z = candidateZ;
    currentGround = ground;
    currentBlocked = acceptedCandidateBlocked;
    currentInWater = acceptedCandidateInWater;
  };

  for (let step = 0; step < movementSteps && movementLength > 0; step += 1) {
    const fullGround = acceptedGround(x + stepX, z + stepZ);
    if (fullGround) {
      accept(x + stepX, z + stepZ, fullGround);
      continue;
    }
    if (Math.abs(stepX) >= Math.abs(stepZ)) {
      if (stepX !== 0) {
        const xGround = acceptedGround(x + stepX, z);
        if (xGround) accept(x + stepX, z, xGround);
      }
      if (stepZ !== 0) {
        const zGround = acceptedGround(x, z + stepZ);
        if (zGround) accept(x, z + stepZ, zGround);
      }
    } else {
      if (stepZ !== 0) {
        const zGround = acceptedGround(x, z + stepZ);
        if (zGround) accept(x, z + stepZ, zGround);
      }
      if (stepX !== 0) {
        const xGround = acceptedGround(x + stepX, z);
        if (xGround) accept(x + stepX, z, xGround);
      }
    }
  }

  const groundY = currentGround.y;
  const groundLayer = currentGround.layer;
  const insideTunnel = currentGround.insideTunnel;
  const jumpOffset = Math.max(0, footY - groundY);

  // An already wet position may advance toward dry ground over several frames.
  // Rejecting every intermediate wet frame permanently trapped slow movement
  // after a deferred shoreline arrived. Dry positions still cannot enter water.

  const changed =
    x !== state.x ||
    z !== state.z ||
    nextYaw !== state.yaw ||
    nextPitch !== state.pitch ||
    groundY !== state.groundY ||
    groundLayer !== state.groundLayer ||
    insideTunnel !== state.insideTunnel ||
    jumpOffset !== state.jumpOffset ||
    verticalVelocity !== state.verticalVelocity ||
    grounded !== state.grounded;
  if (!changed) {
    return { changed: false, respawned: false, state };
  }
  return {
    changed: true,
    respawned: false,
    state: {
      ...(state.descentFromFlight && !grounded ? { descentFromFlight: true } : {}),
      ...(state.jumpOriginY !== undefined && !grounded ? { jumpOriginY: state.jumpOriginY } : {}),
      grounded,
      groundLayer,
      groundY,
      insideTunnel,
      jumpOffset,
      pitch: nextPitch,
      verticalVelocity,
      x,
      yaw: nextYaw,
      z,
    },
  };
}
