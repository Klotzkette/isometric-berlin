import { VoxelColumnRuns } from "./voxelColumnRuns";
import { fritzArenaColumnsV390 } from "./fritzArenaOwnershipV390";
import { CityWestFrontBatchV379, hasCityWestFrontV379 } from "./cityWestFrontsV379";
import { nativeChestnutTrunkHeight } from "./terrainPayload";
import { LEHRTER_BRICK, LEHRTER_TILE, lehrterKulturhausOwnerV366 } from "./lehrterKulturhausProfileV366";
import { markHbfForecourtFinishV354 } from "./HbfForecourtFinishV354";
import type { NordbahnhofNativeCuts } from "./NordbahnhofPublicAccess";
import {createNativeStateRepresentationsV321} from "./StateRepresentationsV321";
import {hasCompleteNeukoellnLandmarksV305} from "./NeukoellnLandmarksV305";
import {applyNeukoellnLegacyV227V305} from "./NeukoellnLandmarksV305Previous";
import { createWaterfrontColumnOpeningsV296, type WaterfrontPrismV296 } from "./waterfrontV296Profile";
import { hbfBoxFragmentsV291 } from "./HbfGeometryOpeningsV291";
import { applyWaterfrontAuthoredOpeningsV296 } from "./WaterfrontFidelityV296";
import { applyDiningAuthoredOpeningsV296 } from "./ParliamentaryDiningV296";
import { createDiningColumnOpeningsV296, diningNativeBoxFragmentsV296, type DiningPrismV296 } from "./parliamentaryDiningV296Profile";
import { restoreFidelityGroundSlabsV296 } from "./FidelityGroundOpeningsV296";
import { applyWaterfrontParkOpeningsV296 } from "./SpreebogenPark";
import { createDomEastHousingV318 } from "./DomEastHousingV318";
import { createTreptowWaterfrontV317, hasCompleteTreptowWaterfrontV317 } from "./TreptowWaterfrontV317";
import { createLindenEastContextV315 } from "./LindenEastContextV315";
import { createKarlMarxPlacesV316, karlMarxPlacesSolidAtV316 } from "./KarlMarxPlacesV316";
import { createCivicGardenReliefV341 } from "./CivicGardenReliefV341";
import { createReichstagLawnV318 } from "./ReichstagLawnV318";
import { createParliamentInteriorsV295 } from "./ParliamentInteriorsV295";
import { parliamentSourceOwnersAdmittedV295 } from "./ParliamentRetainedEnvelopeV295";
import { parliamentNativeColumnAdmittedV295, parliamentNativeColumnComplementV295 } from "./ParliamentNativeColumnsV295";
import type { HbfBoxV291 } from "./HbfGeometryOpeningsV291";
import { isChancelleryCanopyOldColumnV289 } from "./ChancelleryCanopySourceV289Ownership";
import { isMoabitMitteV300OldNativeColumn } from "./MoabitMitteV300Ownership";
import { isWestKiezV302OldNativeColumn } from "./WestKiezV302CoreOwnership";
import { prepareRequiredFidelityV288 } from "./RequiredFidelityV288";
import { isBerlinHistoricDomColumnV288 } from "./BerlinHistoricCoreV288Ownership";
import { isPotsdamerCorridorOldNativeColumnV288 } from "./PotsdamerCorridorV288Ownership";
import { cutUbahnGroundSlabsV281 } from "./UbahnSurfaceAperturesV281";
import { createWeltkugelV281 } from "./WeltkugelBrunnenV281";
import { createWeltkugelColumnTesterV281 } from "./weltkugelV281Ownership";
import { createBayerCampusColumnTesterV277 } from "./bayerCampusV277Ownership";
import { createLehrterColumnTesterV277 } from "./lehrterV277Ownership";
import { createRkiMoabitColumnTesterV277 } from "./rkiMoabitV277Ownership";
import {createZooWestColumnTesterV379} from "./zooWestOwnersV379";
import { createZooWestColumnTesterV276 } from "./zooWestV276Ownership";
import { createZooHouseColumnTesterV282 } from "./zooHousesV282Ownership";
import { charlottenburgerCandelabrumSourcePairV379, isCharlottenburgerCandelabrumCellV379 } from "./charlottenburgerTorOwnershipV379";
import { createVerkehrskanzelColumnTesterV276 } from "./verkehrskanzelV276Ownership";
import { createSteppengartenShelterColumnTesterV283 } from "./steppengartenShelterV283Ownership";
import { preparePotsdamerNorthPavilionNative, preparePotsdamerSouthStationPhotoTransfer } from "./PotsdamerStationPhotoDetails";
import { createTiergartenWerkhofColumnTesterV275 } from "./tiergartenWerkhofV275Ownership";
import { createOperaTheatresColumnTesterV274 } from "./operaTheatresV274Ownership";
import { createTechnikmuseumColumnTesterV272 } from "./TechnikmuseumV272Profile";
import { theatresV272SourceColumn } from "./theatresV272Profile";
import { pressQuarterV272SourceColumn } from "./pressQuarterV272Profile";
import { createTachelesFrontColumnTesterV270 } from "./TachelesFrontsV270Profile";
import { createMoabitLandmarkColumnTesterV269 } from "./MoabitLandmarksV269Profile";
import { moabitCoreNativeHeadV269 } from "./MoabitCoreHousesV269";
import { createCampusCanopyColumnTesterV266 } from "./CampusNordV266Profile";
import { createAnhalterColumnTesterV266 } from "./TempodromAnhalterV266Profile";
import { createChariteBridgeColumnTesterV265 } from "./ChariteBridgesV265Profile";
import { createChariteCampusV265 } from "./ChariteCampusV265";
import { createEmbassyGateV264 } from "./EmbassyGateV264";
import { createUsEmbassyV412 } from "./UsEmbassyV412";
import { createDzBankSouthV413 } from "./DzBankSouthV413";
import { westVenuesV260SourceColumn } from "./westVenuesV260Profile";
import { createSchlossplatzColumnTesterV239 } from "./schlossplatzV239Profile";
import { isElevatedStationReplacementColumnV238 } from "./elevatedStationV238Profile";
import { createMonbijouGroundCellTesterV231 } from "./monbijouPreviousV231";
import { createColonnadesCoreColumnTesterV231 } from "./colonnadesCorePreviousV231";
import { type VoxelPayload, type MinecraftVoxelDetailProfile, type VoxelBuildingColumn, type VoxelTreeBlock, forEachVoxelTreeBlock, MINECRAFT_TREE_RETENTION, minecraftVoxelTreeRetained, VOXEL_WORLD_FILE, GROUND_CONTEXT_FILE, GROUND_SLAB_M, WATER_TOP_Y, CLASS_SHADES, FALLBACK_SHADES, shadeFor, voxelMaterial, type InstanceWriter, instancedBoxes, allocateUnwrittenInstances, groundTopSampler, smoothGroundTopSampler, worldGroundSampler, createGroundSlabs, finishSteps, createGroundSlabsSteps, type GatehouseGroundPoint, type GatehouseGroundPolygon, gatehouseGroundCuts, gatehousePolygonArea, clipGatehouseGroundPlane, gatehouseGroundComplement, cutGrosserSternGatehouseGroundSurface, restoreGrosserSternGatehouseGroundOwnership } from "./terrainPayload";
export { type VoxelPayload, type MinecraftVoxelDetailProfile, type VoxelBuildingColumn, type VoxelTreeBlock, forEachVoxelTreeBlock, MINECRAFT_TREE_RETENTION, minecraftVoxelTreeRetained, VOXEL_WORLD_FILE, GROUND_CONTEXT_FILE, WATER_TOP_Y, groundTopSampler, smoothGroundTopSampler, worldGroundSampler, createGroundSlabs, cutGrosserSternGatehouseGroundSurface, restoreGrosserSternGatehouseGroundOwnership } from "./terrainPayload";
import { createKalkscheuneFacadesV218 } from "./KalkscheuneFacadesV218";
import { createAEGCampusCoreColumnTesterV241 } from "./aegCampusV241CorePrevious";
import { createTownhallCoreColumnTesterV227 } from "./townhallCorePreviousV227";
import { createDistrictCourtCoreColumnTesterV229 } from "./districtCourtCorePreviousV229";
import { createWeddingRoofCoreColumnTesterV229 } from "./weddingStationCorePreviousV229";
import { uraniaArcV206SourceColumn } from "./uraniaArcV206Navigation";
import { isBendlerblockV202ReplacedColumn } from "./bendlerblockV202Profile";
import { isPergamonPanoramaV202ReplacementColumn } from "./pergamonPanoramaV202Profile";
import { isCentralSitesV200ReplacedColumn } from "./centralSitesV200ReplacementProfile";
import { isCentralSitesV200FalseColumn } from "./centralSitesV200Profile";
import { nationalgalerieV183Column } from "./neueNationalgalerieV183Profile";
import { createMinecraftZionskirchplatzV175 } from "./ZionskirchplatzV175";
import { createMinecraftBerlinWallMemorialV174 } from "./BerlinWallMemorialV174";
import { berlinWallMemorialV174SourceColumn } from "./berlinWallMemorialV174Profile";
import { createMinecraftZionskircheV174 } from "./ZionskircheV174";
import { createMinecraftBndHeadquartersV174 } from "./BndHeadquartersV174";
import { createBndPublicArtV314 } from "./BndPublicArtV314";
import { createNativeOttoWeidtFountainV314 } from "./OttoWeidtFountainV314";
import { createEuropacityRailV313, perlebergerRoadFloorAtV313 } from "./EuropacityRailV313";
import { createNorthContextV312, northContextSolidAtV312 } from "./NorthContextV312";
import { createMinecraftWeinbergPlaygroundV174 } from "./WeinbergPlaygroundV174";
import { buildMinecraftAltMitteCoreV169Steps, assertAltMitteNativeV169SourceReady,preparedWilhelmHousingNativeSourceV324 } from "./AltMitteNativeCoreV169";
import {createWilhelmHousingRuntimeV324Steps} from "./WilhelmHousingV324Runtime";
import {createWilhelmStreetFrontsRuntimeV325Steps} from "./WilhelmStreetFrontsV325Runtime";
import {createWilhelmStreetFurnitureV325} from "./WilhelmStreetFurnitureV325";
import { altMitteV169SourceColumn } from "./altMitteV169Profile";
import { createMinecraftTuWaterV168 } from "./TuWaterV168";
import { tuWaterV168SourceColumn } from "./tuWaterV168Profile";
import { createMinecraftTeehausRuinV168 } from "./TeehausRuinV168";
import { createMinecraftHumboldtMainV168Details } from "./HumboldtMainV168Details";
import { teehausRuinV168SourceColumn } from "./teehausRuinV168Profile";
import { neueSynagogeV167SourceColumn } from "./neueSynagogeV167Profile";
import { tachelesV167SourceColumn } from "./tachelesV167Profile";
import { createMinecraftNeueSynagogeV167 } from "./NeueSynagogeV167";
import { createMinecraftTachelesV167 } from "./TachelesV167";
import { createMinecraftMonbijouBathV167 } from "./MonbijouBathV167";
import { createMinecraftKosmosV166 } from "./KosmosV166";
import { upbeatV166NativeAccents } from "./upbeatV166Details";
import { createAlexanderNorthWithJonassV378 } from "./AlexanderNorthV166";
import { alexanderNorthV166SourceColumn } from "./alexanderNorthV166Profile";
import { alexanderStationsV183SourceColumn } from "./alexanderStationsV183Profile";
import { createMinecraftCityWestCinemasV166 } from "./CityWestCinemasV166";
import { cityWestCinemasV166SourceColumn } from "./cityWestCinemasV166Profile";
import { createMinecraftMoabitJusticeV166 } from "./MoabitJusticeV166";
import { moabitJusticeV166SourceColumn } from "./moabitJusticeV166Profile";
import { createMinecraftMitteHeritageV166 } from "./MitteHeritageV166";
import { mitteHeritageV166SourceColumn } from "./mitteHeritageV166Profile";
import { createMinecraftZooGroundsV165 } from "./ZooGroundsV165";
import { zooGroundsV165SourceColumn } from "./zooGroundsV165Profile";
import { createMinecraftKranzlerV165 } from "./KranzlerV165";
import { kranzlerV165SourceColumn } from "./kranzlerV165Profile";
import { createMinecraftZooStationV165 } from "./ZooStationV165";
import { zooStationV165SourceColumn } from "./zooStationV165Profile";
import { createMinecraftHuthmacherHaus } from "./HuthmacherHaus";
import { huthmacherSourceColumn } from "./huthmacherProfile";
import { createMinecraftCafeNeuerSeeV164 } from "./CafeNeuerSeeV164";
import { cafeNeuerSeeSourceColumn } from "./cafeNeuerSeeV164Profile";
import { createMinecraftSpanishEmbassyV164 } from "./SpanishEmbassyV164";
import { spanishEmbassyV164SourceColumn } from "./spanishEmbassyV164Profile";
import { freezeStaticSceneTransform, freezeStaticSceneTransforms } from "./staticSceneTransforms";
import { createMinecraftGrosserSternGatehousesV164 } from "./GrosserSternGatehousesV164";
import { GROSSER_STERN_GATEHOUSES_V164_GROUND_CUTS, grosserSternGatehouseSourceColumn } from "./grosserSternGatehousesV164Profile";
import { createMinecraftWestSquaresV163 } from "./WestSquaresV163";
import { createMinecraftEastSquaresV163 } from "./EastSquaresV163";
import { createMinecraftHackescherMarktV163 } from "./HackescherMarktV163";
import { hackescherMarktSourceColumn } from "./hackescherMarktV163Profile";
import { westSquaresV163SourceColumn } from "./westSquaresV163Profile";
import { createMinecraftUlapQuarter } from "./UlapQuarter";
import { isUlapQuarterColumn } from "./ulapQuarterProfile";
import { createUlapPark } from "./UlapPark";
import { createMinecraftMoabitGuardHouses } from "./MoabitGuardHouses";
import { isMoabitGuardHouseColumn } from "./moabitGuardHouseProfile";
import { createAlterDessauerMonument } from "./AlterDessauerMonument";
import { createMinecraftWilhelmStresemannDetails } from "./WilhelmStresemannDetails";
import { createMallWestForecourtV385 } from "./potsdamerForecourtsV385";
import { createMallAndVosspalaisDetails } from "./MallAndVosspalaisDetails";
import { createLeipzigerPerimeterFacades } from "./LeipzigerPerimeterFacades";
import { createMinecraftPotsdamerMinistryArchitecture } from "./PotsdamerMinistryArchitecture";
import { isPotsdamerMinistryReplacementCell } from "./potsdamerMinistryProfile";
import { createBikiniBerlin } from "./BikiniBerlin";
import { isBikiniReplacementCell } from "./bikiniProfile";
import { createMinecraftGedaechtniskirche, isGedaechtniskircheReplacementCell } from "./MinecraftGedaechtniskirche";
import { WILHELM_REFINEMENT_PRISM_TONES } from "./wilhelmRefinementProfile";
import { isLeipzigerMallPassageColumn } from "./leipzigerPlatzSourceProfile";
import { createDhmArchitecture } from "./DhmArchitecture";
import { isDhmReplacementColumn } from "./dhmProfile";
import { createMinecraftEastCivicArchitecture } from "./EastCivicArchitecture";
import { isEastCivicReplacementColumn } from "./eastCivicProfile";
import { createMinecraftRussianEmbassySourceGeometry, isRussianEmbassyReplacementColumn } from "./RussianEmbassySourceGeometry";
import { createSchlossEastOutlines } from "./SchlossEastOutlines";
import { createSchlossEastStreets } from "./SchlossEastStreets";
import { createMinecraftFernsehturmArchitecture } from "./FernsehturmArchitecture";
import { createMinecraftAlexanderCivicArchitecture } from "./AlexanderCivicArchitecture";
import { isAlexanderCivicReplacementColumn } from "./alexanderCivicProfile";
import { createMinecraftAlexanderPublicRealm } from "./AlexanderPublicRealm";
import { createMinecraftGendarmenmarktShells } from "./GendarmenmarktShells";
import { createMinecraftGendarmenmarktPerimeterShells } from "./GendarmenmarktPerimeterShells";
import { createGendarmenmarktPerimeterFacades } from "./GendarmenmarktPerimeterFacades";
import { ritzNativeRoofHeightsV385 } from "./ritzRoofsV385";
import { isRitzCanopyV385, isRitzCanopyColumnV385, hasRitzCanopyColumnsV385 } from "./ritzCanopyProfileV385";
import { createRitzCanopyV385 } from "./RitzCanopyV385";
import { ebertstrasseTerraceTopV385, isEbertstrasseFacadeColumnV385 } from "./ebertstrasseOfficeOwnersV385";
import { isMehringplatzReplacementColumnV383 } from "./mehringplatzOwnersV383";
import { isGendarmenmarktPerimeterReplacementColumn } from "./gendarmenmarktPerimeterProfile";
import { createMinecraftChariteHistoricFacades } from "./ChariteHistoricFacades";
import { CHARITE_HISTORIC_FACADE_TONES, CHARITE_HISTORIC_FACADE_ROOF_TONES } from "./chariteHistoricFacadeProfiles";
import { CHARITE_VIROLOGY_IDS, HISTORIC_CHARITE_TONES } from "./HistoricChariteCampus";
import { CHARITE_LESSER_V261_IDS, CHARITE_LESSER_V261_TONE } from "./ChariteRailV261";
import { createChariteHistoricFacadeColumnTester, MINECRAFT_CHARITE_HISTORIC_SHELL_IDS } from "./MinecraftChariteHistoricShells";
import { createMinecraftGendarmenmarktArchitecture } from "./GendarmenmarktArchitecture";
import { isGendarmenmarktReplacementColumn } from "./gendarmenmarktProfile";
import { createGorkiBuilding } from "./GorkiBuilding";
import { createGripsHansaplatz } from "./GripsHansaplatz";
import { isGripsHansaplatzReplacementColumn } from "./gripsHansaplatzProfile";
import { isHansaLibraryReplacementColumnV237 } from "./hansaLibraryV237Profile";
import { createGymnasiumTiergartenNeubau } from "./GymnasiumTiergartenNeubau";
import { isGymnasiumNeubauReplacementColumn } from "./gymnasiumTiergartenProfile";
import { createUnterDenLindenBlockStreets } from "./UnterDenLindenBlockStreets";
import { createHansaplatzBlockStreets } from "./HansaplatzBlockStreets";
import { isGorkiBuildingReplacementColumn } from "./gorkiBuildingProfile";
import { createBehren42Architecture } from "./Behren42Architecture";
import { isBehren42ReplacementColumn } from "./Behren42Profile";
import { createNeueWache } from "./NeueWache";
import { isNeueWacheReplacementColumn } from "./neueWacheProfile";
import { createSpreeRailings } from "./SpreeRailings";
import { createMinecraftKomischeOperSourceGeometry, isKomischeOperReplacementCell } from "./KomischeOperSourceGeometry";
import { createMinecraftUnterDenLindenEntrances } from "./UnterDenLindenEntrances";
import { pointInUnterDenLindenEntranceRegion } from "./unterDenLindenEntrancesProfile";
import { createMinecraftPalacesAndFriedrich } from "./PalacesAndFriedrich";
import { isPalacesUdlReplacementColumn } from "./palacesUdlProfile";
import { createMinecraftJamesSimonArchitecture } from "./JamesSimonArchitecture";
import { isJamesSimonReplacementColumn } from "./jamesSimonProfile";
import { restoreJamesSimonGroundOwnership } from "./JamesSimonGroundOwnership";
import { restoreHbfNorthRailGroundOwnership } from "./HbfNorthRailGroundOwnership";
import { createHbfNorthApproach } from "./HbfNorthApproach";
import { admitsChancelleryPhotoNativeV287, applyChancelleryPhotoNativeV287 } from "./ChancelleryPhotoV287Batch";
import { bakeChancelleryNativeTreeBranchesV287 } from "./ChancelleryTreesV287";
import { matchesNativeChancellerySourceV287 } from "./ChancelleryPhotoV287";
import { tintSintiRomaNativeWaterV256 } from "./SintiRomaNativeWaterV256";
import { createMinecraftSchlossNaturkundeShells } from "./SchlossNaturkundeShells";
import { createMinecraftSchlossNaturkundeFacades } from "./SchlossNaturkundeFacades";
import { isSchlossNaturkundeReplacementColumn } from "./schlossNaturkundeProfile";
import { urbanFacadeScope, urbanMappedFacadeTone, urbanMappedRoofTone } from "./urbanFacadePresentation";
import { coreHousePaintV273, moabitRoofColourV366 } from "./CoreHouseColoursV273";
import { coreResidentialNativeTone } from "./ordinaryFacadeTones";
import { GroundRunBuffer, type GroundRun } from "./groundRunBuffer";
import { parkReliefGroundSlices } from "./parkReliefGroundRunsV182";
import { rosengartenPergolaVoxelReplacementAt } from "./rosengartenProfile";
import { createMinecraftKonradAdenauerHaus, konradAdenauerFootprintContains } from "./KonradAdenauerHaus";
import { createBebelplatzMemorial } from "./BebelplatzMemorial";
import { isBebelLibraryGroundCell } from "./bebelplatzMemorialProfile";
import { createMinecraftBebelplatzBuildingShells } from "./BebelplatzBuildingShells";
import { createMinecraftBebelplatzFacades } from "./BebelplatzFacades";
import { createMinecraftHedwigCathedral } from "./HedwigCathedral";
import { isBebelplatzBuildingReplacementColumn } from "./bebelplatzBuildingProfile";
import { createMinecraftDbTowerArchitecture } from "./DbTowerArchitecture";
import { isDbTowerReplacementColumn } from "./dbTowerProfile";
import { createMinecraftSpreebogenPark } from "./SpreebogenPark";
import { SPREEBOGEN_BANK_BOUNDS, isSpreebogenRasterReplacementAt, spreebogenTerrainYAt } from "./spreebogenBankProfile";
import { createMinecraftDomAltesMuseum } from "./DomAltesMuseum";
import { isDomAltesReplacementColumn } from "./domAltesMuseumProfile";
import { createMinecraftMuseumTriadArchitecture } from "./MuseumTriadArchitecture";
import { isMuseumTriadReplacementColumn } from "./museumTriadProfile";
import { createMinecraftFriedrichstrasseArchitecture } from "./FriedrichstrasseArchitecture";
import { admiralspalastSourceColumnAt, FRIEDRICHSTRASSE_ARCHITECTURE_IDS, FRIEDRICHSTRASSE_ARCHITECTURE_TONES } from "./friedrichstrasseArchitectureProfile";
import { createEuropacityArchitecture } from "./EuropacityArchitecture";
import { createMinecraftEuropaCenter } from "./CityWestDetails";
import { createMinecraftBreitscheidTowers } from "./BreitscheidTowers";
import { breitscheidTowerSourceColumn } from "./breitscheidTowersProfile";
import { EUROPACITY_ARCHITECTURE_TONES } from "./europacityArchitectureProfile";
import { createMinecraftFiftyHertzArchitecture } from "./FiftyHertzArchitecture";
import { fiftyHertzSourceColumnAt, FIFTY_HERTZ_PRISM_TONES } from "./fiftyHertzProfile";
import { createMinecraftBellevueArchitecture } from "./BellevueArchitecture";
import { BELLEVUE_PRISM_TONES, bellevueColumnTopAt } from "./bellevueProfile";
import { createMinecraftBismarckMoltkeMonuments } from "./BismarckMoltkeMonuments";
import { bismarckMoltkeSourceColumnAt } from "./bismarckMoltkeProfiles";
import { createMinecraftTopographyTerrorArchitecture } from "./TopographyTerrorArchitecture";
import { topographySourceColumnContains } from "./topographyTerrorProfile";
import { createMinecraftBundesratArchitecture } from "./BundesratArchitecture";
import { BUNDESRAT_PRISM_TONES, bundesratColumnTopAt } from "./bundesratProfile";
import { createMinecraftRohwedderHausArchitecture } from "./RohwedderHausArchitecture";
import { ROHWEDDER_HAUS_PRISM_TONES, rohwedderHausColumnTopAt } from "./rohwedderHausProfile";
import { LUISEN_CORRIDOR_TONES } from "./luisenCorridorProfile";
import { createMinecraftSachsenAnhaltFacade } from "./FederalStateRepresentations";
import { createLuisenCorridorArchitecture } from "./LuisenCorridorArchitecture";
import { createMinecraftBoellStiftungArchitecture } from "./BoellStiftungArchitecture";
import { boellStiftungLowColumnContains, boellStiftungCoreColumnTopAt, BOELL_STIFTUNG_PRISM_TONES } from "./boellStiftungProfile";
import { createMinecraftDeutschesTheater } from "./DeutschesTheater";
import { friedrichstadtPalastContains } from "./FriedrichstadtPalastDetails";
import { isSovietMemorialReplacementPoint } from "./SovietMemorialSource";
import { createMinecraftSovietMemorial } from "./MinecraftSovietMemorial";
import { createComposerMemorialMinecraft } from "./MusicComposerMemorial";
import { createMinecraftMuseumLenneArchitecture } from "./MuseumLenneArchitecture";
import { musicMuseumReplacementColumn } from "./museumLenneProfile";
import { createMinecraftConcertHalls } from "./ConcertHalls";
import { concertHallSourceColumn } from "./concertHallsProfile";
import { createMinecraftKulturforumMuseums } from "./KulturforumMuseums";
import { kulturforumMuseumReplacementColumn } from "./kulturforumMuseumsProfile";
import { kulturforumPiazzettaReplacementColumn } from "./kulturforumPiazzettaV246Profile";
import { createMinecraftNordicAndKasV246 } from "./NordicAndKasV246";
import { createNativeRobertKochV246 } from "./NativeRobertKochV246";
import { createHumboldthafenRailV369, hasNativeHumboldthafenV369, restoreHumboldthafenWaterV369 } from "./HumboldthafenRailV369";
import { createMinecraftHbfBearingSupports } from "./HauptbahnhofBearingSupports";
import { PARLIAMENT_ARCHITECTURE_IDS } from "./parliamentArchitectureProfile";
import { createMinecraftParliamentArchitecture } from "./ParliamentArchitecture";
import { createMinecraftHistoricCharite, createHistoricChariteColumnTester } from "./MinecraftHistoricCharite";
import { createHumboldthafenBuildingDetails, createHumboldthafenBuildingColumnTester } from "./HumboldthafenBuildings";
import { createMinecraftEconomicMinistryDetails, isEconomicMinistryReplacementCell } from "./EconomicMinistrySourceGeometry";
import { createMinecraftZollpackhofDetails } from "./ZollpackhofDetails";
import { zollpackhofContains } from "./zollpackhofProfile";
import { gustavBridgeSupportReplacementAt } from "./gustavBridgeSupportSource";
import { sandkrugDeckContains } from "./HumboldthafenSources";
import { abgeordnetenhausMainContains } from "./abgeordnetenhausProfile";
import { createMinecraftAbgeordnetenhausDetails } from "./AbgeordnetenhausDetails";
import { createMinecraftGropiusBauDetails } from "./GropiusBauDetails";
import { inPotsdamerPanoramaLandscape, POTSDAMER_PANORAMA_LANDSCAPE, potsdamerPanoramaMaterialFor } from "./potsdamerPanoramaPalette";
import { potsdamerPanoramaRoofBoxes } from "./potsdamerPanoramaRoofs";
import { prepareParisMoskauV354 } from './ParisMoskauV354';
import {
  buildingAttributes,
  mappedRoofTone,
  mappedStoreyProfile,
  type BuildingAttributes,
  type MappedStoreyProfile,
} from "./buildingAttributes";
import { applyMinecraftColumnDetail } from "./MinecraftColumnDetail";
import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  Color,
  DoubleSide,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  MeshBasicMaterial,
  PlaneGeometry,
  Vector3,
  MeshStandardMaterial,
} from "three";

import { isHolocaustMinecraftProtectedAt, replacesSteleColumn, stelenfeldOwnsGroundCell } from "./stelenfeldSiteV385";
import { minecraftSiegessaeuleBlocks, SIEGESSAEULE_LEVELS } from "./MinecraftSiegessaeule";
import { isSiegessaeuleSourceVoxelColumn } from "./SiegessaeuleSource";

import {
  MATERIAL_PALETTES,
  MINECRAFT_BUILDING_PALETTE,
} from "./visual-modes/minecraft/palette";
import {
  BERLIN_MODERN_PROFILE,
  EUROPACITY_PROFILE,
  KOLLHOFF_TOWER_PROFILE,
  NORTHERN_CITY_PROFILE,
  RIECKHALLEN_PROFILE,
} from "./expandedCityProfiles";
import { isChancelleryExtensionConstructionPoint } from "./chancelleryExtensionProfile";
import { createMinecraftHistoricParkBridges } from "./MinecraftHistoricParkBridges";
import { createMinecraftHumboldthafenDetails } from "./MinecraftHumboldthafen";
import {
  createMinecraftLenneOak,
  isLenneOakVoxelTree,
} from "./MinecraftLenneOak";
import {
  SIEGESSAEULE_BRONZE_TONES,
  SIEGESSAEULE_MOSAIC_TONES,
  SIEGESSAEULE_PROFILE,
} from "./SiegessaeuleProfile";
import {
  MINECRAFT_ARCHITECTURAL_PROFILES,
  createMinecraftArchitecturalLandmarks,
  isMinecraftArchitecturalReplacementColumn,
  minecraftArchitecturalVoxelTopAt,
} from "./MinecraftArchitecturalLandmarks";
import { createMinecraftInvalidenfriedhofDetails } from "./InvalidenfriedhofDetails";
import { createHbfInteriorV291 } from "./HbfInteriorV291";
import { HBF_CIRCULATION_V291 } from "./HbfCirculationV291";
import { createHbfNativeMovingFixturesV291 } from "./HbfStationMotionV291";
import { createMinecraftBrechtMemorial } from "./BerlinerEnsembleMemorials";
import { createMinecraftPariserPlatzArchitecture } from "./MinecraftPariserPlatzArchitecture";
import { createHotelAdlonWingsV412 } from "./HotelAdlonWingsV412";
import { createLegolandEntranceV216 } from "./LegolandEntranceV216";
import { createMinecraftSonyCenterSurroundings } from "./SonyCenterSurroundings";
import { createMinecraftSpreeMuseumDetails } from "./MinecraftSpreeMuseumDetails";
import { createMinecraftUnterDenLindenDetails } from "./MinecraftUnterDenLindenDetails";
import { isSpreeRecognitionReplacementColumn } from "./spreeRecognitionProfile";
import {
  createSonyRoofColumnTopAt,
  type SonyRoofSourcePrism,
} from "./sonyCenterRoofSource";
import { createTiergartenLiteraryMemorialsMinecraft } from "./TiergartenLiteraryMemorials";
import {
  createWagnerMemorialMinecraft,
  wagnerMemorialVoxelReplacementAt,
} from "./WagnerMemorial";
import { berlinJunctionReplacesSourceColumn } from "./BerlinJunction";
import { createMoabitPrisonMemorialParkMinecraft, isMoabitPrisonPortalVoxelColumn } from "./MoabitPrisonMemorialPark";
import { createWeidendammerBridgeMinecraft } from "./WeidendammerBridgeDetails";
import {
  SOCIAL_COURT_PROFILE,
  socialCourtFacadeWorldAt,
} from "./SocialCourtDetails";
import {
  createMinecraftTipiAmKanzleramt,
  isMinecraftTipiReplacementColumn,
} from "./MinecraftTipiAmKanzleramt";
import { isNorthernHumboldthafenReplacementCell } from "./HumboldthafenSources";
import {
  AXIS_FROM,
  AXIS_TO,
  PRESENTATION_FLOOR_Y_M,
  VISIBLE_RADIUS_M,
  extrapolatedEnvelopeBounds,
  extrapolatedMarginBands,
} from "./worldEnvelope";
import {
  createTunnelPortalApproachTester,
  type TunnelPortalCourseInput,
} from "./TunnelPortals";

export type MinecraftVoxelWorldOptions = {
  reserveBreitscheidChurch?: boolean;
  refineForeignOffice?: boolean;
  potsdamerPavilions?: boolean;
  nordbahnhofCuts?: NordbahnhofNativeCuts;
  wilhelmStreetFrontsV325?:boolean;
  wilhelmHousingV324?: boolean;
  currentSitesV311?: boolean;
  onBuildProgress?: (completed: number, total: number) => void;
  neighbourhoodV300?: boolean;
  districtCourtDetailsV333?: boolean;
  parliamentInteriorsV295?: boolean;
  golgathaV270?: boolean;
  tachelesFrontsV270?: boolean;
  technikmuseumV272?: boolean;
  operaTheatresV274?: boolean;
  tiergartenWerkhofV275?: boolean; steppengartenShelterV283?: boolean; bayerCampusV277?: boolean; lehrterV277?: boolean; rkiMoabitV277?: boolean; verkehrskanzelV276?: boolean; charlottenburgerTorV379?: boolean; zooWestV276?: boolean; zooHousesV282?: boolean;
  moabitLandmarksV269?: boolean;
  tempodromAnhalterV266?: boolean;
  northernSitesV266?: boolean;
  chariteBridgesV265?: boolean;
  includeLegacyMuseumFront?: boolean;
  sourcePrisms?: readonly SonyRoofSourcePrism[];
  /** Required complete v227 shells replace only exact original native columns. */
  includeLegacyTownhallEnvelopes?: boolean;
  includeLegacyDistrictCourtEnvelopes?: boolean;
  includeLegacyWeddingStationRoof?: boolean;
  includeLegacySchlossplatzEnvelopes?: boolean;
  staatsoperV240?: boolean;
  architectureV241?: boolean;
  includeLegacyColonnadesEnvelopes?: boolean;
  includeLegacyMonbijou?: boolean;
  /**
   * `mobile` keeps the surveyed envelopes and authored landmarks while
   * dropping city-wide decorative micro-detail and redundant generic layers.
   * Omitted means `full`; both profiles deterministically thin only the
   * block-native copy of dense neighbouring source-tree anchors.
   */
  detailProfile?: MinecraftVoxelDetailProfile;
};

/** Losslessly expand the compact schema-2 rows, while accepting schema 1. */
export function decodeVoxelBuildingColumns(
  payload: VoxelPayload,
): VoxelBuildingColumn[] {
  if (!payload.building_rows) return payload.buildings ?? [];
  return Array.from(voxelBuildingColumns(payload));
}

function* voxelBuildingColumns(
  payload: VoxelPayload,
): Generator<VoxelBuildingColumn> {
  if (!payload.building_rows) {
    yield* payload.buildings ?? [];
    return;
  }
  for (let zOffset = 0; zOffset < payload.building_rows.length; zOffset += 1) {
    const row = payload.building_rows[zOffset];
    for (const [xOffset, runLength, y0dm, y1dm, classId] of row) {
      for (let offset = 0; offset < runLength; offset += 1) {
        yield [
          payload.grid.min_x_idx + xOffset + offset,
          payload.grid.min_z_idx + zOffset,
          y0dm,
          y1dm,
          classId,
        ];
      }
    }
  }
}

/** Losslessly expand compact schema-2 trees, while accepting schema 1. */
export function decodeVoxelTreeBlocks(payload: VoxelPayload): VoxelTreeBlock[] {
  const trees: VoxelTreeBlock[] = [];
  forEachVoxelTreeBlock(payload, (xIndex, zIndex, y0dm, heightDm) =>
    trees.push([xIndex, zIndex, y0dm, heightDm]),
  );
  return trees;
}
/** Column classes that are solid structures rather than inhabited floors. */
const WINDOWLESS_CLASSES: ReadonlySet<string> = new Set(["wall"]);
const TRUNK_SHADES: readonly number[] = [0x704a2d];
const LEAF_SHADES: readonly number[] = [0x4c7f28, 0x5d9634];
// Facade window cells read as MINECRAFT GLASS — light, glassy blocks
// from the master palette. The former dark slate (0x40515c) punched
// black holes into every facade ("hässliche schwarze Fenster").
const VOXEL_WINDOW_GLASS = 0xa4dfe2;
const VOXEL_WINDOW_GLASS_PALE = 0xd6dfe0;
const VOXEL_WINDOW_TEAL = 0x72c5d2;
const KOLLHOFF_TOWER_PAYLOAD_IDS: ReadonlySet<string> = new Set(
  KOLLHOFF_TOWER_PROFILE.payloadIds,
);
export const VOXEL_WINDOW_WIDTH_M = 1.5;
export const VOXEL_WINDOW_HEIGHT_M = 2.75;

/**
 * The memorial clearing was rasterised into 86 four-metre "building" columns
 * in the voxel payload. This documented 60 m artwork is open landscape, so the
 * low false-positive mass must yield to the dedicated recognition model.
 */
export const SINTI_ROMA_VOXEL_CLEARING = {
  center: [307.7, 186.23] as const,
  halfDepthM: 38,
  halfWidthM: 22,
  maxFalseHeightM: 4.1,
} as const;

export function isFalseSintiRomaVoxelColumn(
  worldX: number,
  worldZ: number,
  heightM: number,
): boolean {
  return (
    heightM <= SINTI_ROMA_VOXEL_CLEARING.maxFalseHeightM &&
    Math.abs(worldX - SINTI_ROMA_VOXEL_CLEARING.center[0]) <=
      SINTI_ROMA_VOXEL_CLEARING.halfWidthM &&
    Math.abs(worldZ - SINTI_ROMA_VOXEL_CLEARING.center[1]) <=
      SINTI_ROMA_VOXEL_CLEARING.halfDepthM
  );
}

/**
 * LoD2 part DEBE01YYK0001zDa is a valid bridge envelope, but voxelising its
 * footprint from terrain to the 28.7 m top turns it into a closed wall over
 * the Spree. The always-visible central recognition layer supplies both open
 * bridge levels, so only the narrow source-prism corridor yields here.
 */
export const BUNDESTAG_SPREE_BRIDGE_VOXEL_CLEARING = {
  // Exact world bounds of LoD2 part DEBE01YYK0001zDa. Using the former
  // coarse 310…378 m box also erased three 32 m connector-building columns.
  maxX: 375.424,
  maxZ: -179.962,
  minFalseHeightM: 20,
  minX: 312.831,
  minZ: -184.3,
  sourceBuildingId: "DEBE01YYK0001zDa",
} as const;

export function isFalseBundestagSpreeBridgeVoxelColumn(
  worldX: number,
  worldZ: number,
  heightM: number,
): boolean {
  const clearing = BUNDESTAG_SPREE_BRIDGE_VOXEL_CLEARING;
  return (
    heightM >= clearing.minFalseHeightM &&
    worldX >= clearing.minX &&
    worldX <= clearing.maxX &&
    worldZ >= clearing.minZ &&
    worldZ <= clearing.maxZ
  );
}

/** Eleven block-deck cells beneath the always-visible lower civic footbridge. */
export const BUNDESTAG_SPREE_BRIDGE_GROUND_CLEARING = {
  maxX: 364,
  maxZ: -184,
  minX: 320,
  minZ: -188,
  osmWayId: "30596778",
} as const;

export function isBundestagSpreeBridgeGroundCell(
  worldX: number,
  worldZ: number,
): boolean {
  const clearing = BUNDESTAG_SPREE_BRIDGE_GROUND_CLEARING;
  return (
    worldX >= clearing.minX &&
    worldX <= clearing.maxX &&
    worldZ >= clearing.minZ &&
    worldZ <= clearing.maxZ
  );
}

/** LoD2-tower-derived centre of the Hamburger Bahnhof entrance facade. */
export const HAMBURGER_BAHNHOF_VOXEL_FACADE = {
  axis: [0.8673, -0.4978] as const,
  center: [72.855, -1043.07] as const,
  groundY: 8,
  normal: [0.4978, 0.8673] as const,
  rotationDegrees: 30,
} as const;

export type VoxelRecognitionArea = {
  center: readonly [number, number];
  depthM: number;
  name: string;
  paddingM: number;
  rotationDegrees: number;
  tone: number;
  widthM: number;
};

// Metric envelopes copied from the versioned architectural signatures in
// scene.json. The true voxel columns remain untouched; only their generic
// square-window overlay yields to the more accurate recognition model.
export const VOXEL_RECOGNITION_AREAS: readonly VoxelRecognitionArea[] = [
  {
    center: [317.729, 40.477],
    depthM: 138,
    name: "Reichstag",
    paddingM: 10,
    rotationDegrees: -1.676,
    tone: 0xd4d4b7,
    widthM: 100,
  },
  {
    center: [-220.236, -145.806],
    depthM: 102.074,
    name: "Bundeskanzleramt",
    paddingM: 6,
    rotationDegrees: -1.337,
    // Pale cool concrete, not the warm cream 0xf3efd0 this pin used to
    // carry. Cream has 31 units more green than blue, and once the voxel
    // rig multiplied it the Chancellery — white concrete in reality —
    // rendered as a khaki-yellow block across its whole 343 m envelope.
    tone: 0xd6dfe0,
    widthM: 342.676,
  },
  {
    center: [-119.936, -683.307],
    depthM: 200,
    name: "Berlin Hauptbahnhof",
    paddingM: 6,
    rotationDegrees: 21.82,
    tone: 0xd6dfe0,
    widthM: 341,
  },
  {
    // Paul-Löbe-Haus main parliamentary bar. Its block-native west grid and
    // committee rotundas own the fenestration; keep generic square panes out.
    center: [233.35, -135.15],
    depthM: 39.5,
    name: "Paul-Löbe-Haus main bar",
    paddingM: 2,
    rotationDegrees: 1.35,
    tone: 0xd6dfe0,
    widthM: 160,
  },
  {
    // Exact narrow west wing / canopy carrier (LoD2 HA7mKuzG).
    center: [143.5, -137.25],
    depthM: 105,
    name: "Paul-Löbe-Haus west wing",
    paddingM: 2,
    rotationDegrees: 0,
    tone: 0xd6dfe0,
    widthM: 31,
  },
  {
    // The two rows of committee-room rotundas project beyond the main bar.
    // Their curved block shells own the nearby panes as well as their source
    // cells; a bar-only rectangle leaves square generic windows through them.
    center: [233.35, -108.2],
    depthM: 22,
    name: "Paul-Löbe-Haus north rotundas",
    paddingM: 2,
    rotationDegrees: 0,
    tone: 0xd6dfe0,
    widthM: 132,
  },
  {
    center: [234, -161.8],
    depthM: 22,
    name: "Paul-Löbe-Haus south rotundas",
    paddingM: 2,
    rotationDegrees: 0,
    tone: 0xd6dfe0,
    widthM: 132,
  },
  {
    // MELH rotunda and Spree facade are authored as one block-native ensemble.
    center: [406, -139],
    depthM: 116,
    name: "Marie-Elisabeth-Lüders-Haus",
    paddingM: 2,
    rotationDegrees: 0,
    tone: 0xd6dfe0,
    widthM: 64,
  },
  {
    // The head building is not a generic office facade. A dedicated stepped
    // voxel elevation below carries its two towers and arched hall front.
    center: HAMBURGER_BAHNHOF_VOXEL_FACADE.center,
    depthM: 8,
    name: "Hamburger Bahnhof",
    paddingM: 2,
    rotationDegrees: HAMBURGER_BAHNHOF_VOXEL_FACADE.rotationDegrees,
    tone: 0xe8d1ae,
    widthM: 64,
  },
  {
    // Only the public Invalidenstrasse edge yields its generic office-window
    // grid. The deep LoD2 footprint, all three courtyards and every rear wing
    // remain source voxels behind the block-native 11-axis facade.
    center: SOCIAL_COURT_PROFILE.frontCenterWorldM,
    depthM: 12,
    name: "Sozialgericht Berlin",
    paddingM: 1.2,
    rotationDegrees: (SOCIAL_COURT_PROFILE.facade.rotationY * 180) / Math.PI,
    tone: 0xe8d1ae,
    widthM: SOCIAL_COURT_PROFILE.facade.facadeLengthM,
  },
  {
    center: EUROPACITY_PROFILE.einz.centerWorldM,
    depthM: EUROPACITY_PROFILE.einz.footprintDepthM,
    name: "KPMG Europacity",
    paddingM: 1,
    rotationDegrees: (EUROPACITY_PROFILE.einz.rotationY * 180) / Math.PI,
    tone: 0x789da4,
    widthM: EUROPACITY_PROFILE.einz.footprintLengthM,
  },
  {
    // One low 281 m freight hall, not a row of alternating 8/12 m voxel
    // peaks. The payload remains the footprint authority; this envelope only
    // evens the coarse top row and suppresses generic office windows.
    center: RIECKHALLEN_PROFILE.centerWorldM,
    depthM: RIECKHALLEN_PROFILE.lengthM,
    name: "Rieckhallen",
    paddingM: 0.6,
    rotationDegrees: (RIECKHALLEN_PROFILE.rotationY * 180) / Math.PI,
    tone: 0x586b6f,
    widthM: RIECKHALLEN_PROFILE.widthM,
  },
  {
    center: BERLIN_MODERN_PROFILE.centerWorldM,
    depthM: BERLIN_MODERN_PROFILE.footprintLengthM,
    name: "berlin modern",
    paddingM: 1,
    rotationDegrees: (BERLIN_MODERN_PROFILE.rotationY * 180) / Math.PI,
    tone: 0xe8d1ae,
    widthM: BERLIN_MODERN_PROFILE.footprintWidthM,
  },
  {
    center: [417.898, 300.453],
    depthM: 18,
    name: "Brandenburger Tor",
    paddingM: 3,
    rotationDegrees: 5.083,
    tone: 0xe8d1ae,
    widthM: 68,
  },
  {
    // Only the shallow north facade authored by the seventh architecture
    // batch yields its generic square windows. K00006ot's complete southern
    // hotel block remains measured voxel mass, including all courtyards.
    center: MINECRAFT_ARCHITECTURAL_PROFILES.hotelAdlon.front.centerWorldM,
    depthM: 2.4,
    name: "Hotel Adlon authored north facade",
    paddingM: 0.35,
    rotationDegrees:
      (MINECRAFT_ARCHITECTURAL_PROFILES.hotelAdlon.front.rotationY * 180) /
      Math.PI,
    tone: 0xf3efd0,
    widthM: MINECRAFT_ARCHITECTURAL_PROFILES.hotelAdlon.front.lengthM,
  },
  ...Object.values(
    MINECRAFT_ARCHITECTURAL_PROFILES.starbucksPariserPlatz.facades,
  ).map((facade): VoxelRecognitionArea => ({
    // The two tenant spans form a short L at K00005Hq's south-west corner.
    // Suppression is facade-thin; the parent office mass is never replaced.
    center: [
      facade.sourceStartWorldM[0] +
        facade.directionWorld[0] * facade.storefrontLengthM * 0.5,
      facade.sourceStartWorldM[1] +
        facade.directionWorld[1] * facade.storefrontLengthM * 0.5,
    ],
    depthM: 2.2,
    name: `Starbucks authored ${facade.key} facade`,
    paddingM: 0.3,
    rotationDegrees: (facade.rotationYRadians * 180) / Math.PI,
    tone: 0xd4d4b7,
    widthM: facade.storefrontLengthM,
  })),
  {
    // OSM way/1535591727. The exact bent outline is supplied by the
    // always-visible recognition model; suppress the generic square-window
    // overlay across its bbox so Minecraft does not put a second rectangular
    // office through the coloured 2026 facade.
    center: [-300.31, -359.65],
    depthM: 73.72,
    name: "Amtssitz am Spreebogen",
    paddingM: 4,
    rotationDegrees: 0,
    tone: 0xbba087,
    widthM: 92.9,
  },
];

const RECOGNITION_BUCKET_M = 128;
const recognitionBuckets = new Map<
  number,
  Map<
    number,
    Array<{
      area: VoxelRecognitionArea;
      cosine: number;
      sine: number;
    }>
  >
>();
for (const area of VOXEL_RECOGNITION_AREAS) {
  const radians = (area.rotationDegrees * Math.PI) / 180;
  const cosine = Math.cos(radians);
  const sine = Math.sin(radians);
  const halfX = area.widthM / 2 + area.paddingM;
  const halfZ = area.depthM / 2 + area.paddingM;
  // Conservative broad phase only; the original rotated test owns edges.
  const extentX = Math.abs(cosine) * halfX + Math.abs(sine) * halfZ + 1e-7;
  const extentZ = Math.abs(sine) * halfX + Math.abs(cosine) * halfZ + 1e-7;
  const entry = { area, cosine, sine };
  for (
    let bx = Math.floor((area.center[0] - extentX) / RECOGNITION_BUCKET_M);
    bx <= Math.floor((area.center[0] + extentX) / RECOGNITION_BUCKET_M);
    bx += 1
  ) {
    let row = recognitionBuckets.get(bx);
    if (!row) recognitionBuckets.set(bx, (row = new Map()));
    for (
      let bz = Math.floor((area.center[1] - extentZ) / RECOGNITION_BUCKET_M);
      bz <= Math.floor((area.center[1] + extentZ) / RECOGNITION_BUCKET_M);
      bz += 1
    ) {
      const entries = row.get(bz);
      if (entries) entries.push(entry);
      else row.set(bz, [entry]);
    }
  }
}

export function voxelRecognitionAreaAt(
  x: number,
  z: number,
): VoxelRecognitionArea | null {
  const entries = recognitionBuckets
    .get(Math.floor(x / RECOGNITION_BUCKET_M))
    ?.get(Math.floor(z / RECOGNITION_BUCKET_M));
  if (!entries) return null;
  for (const { area, cosine, sine } of entries) {
    const dx = x - area.center[0];
    const dz = z - area.center[1];
    const localX = dx * cosine - dz * sine;
    const localZ = dx * sine + dz * cosine;
    if (
      Math.abs(localX) <= area.widthM / 2 + area.paddingM &&
      Math.abs(localZ) <= area.depthM / 2 + area.paddingM
    ) {
      return area;
    }
  }
  return null;
}

/**
 * Important retained source masses must read as stacked blocks too. Their
 * dedicated recognition models already own the silhouette and openings, but
 * Reichstag, Chancellery and the parliamentary bars intentionally retain
 * parts of their surveyed LoD2 mass underneath. Splitting only these areas
 * avoids turning the entire 4 km city into millions of extra instances.
 */
const MINECRAFT_HERO_COURSE_AREAS = new Set([
  "Reichstag",
  "Bundeskanzleramt",
  "Berlin Hauptbahnhof",
  "Paul-Löbe-Haus main bar",
  "Paul-Löbe-Haus west wing",
  "Paul-Löbe-Haus north rotundas",
  "Paul-Löbe-Haus south rotundas",
  "Marie-Elisabeth-Lüders-Haus",
  "Brandenburger Tor",
  "Sozialgericht Berlin",
]);

export const MINECRAFT_HERO_SOURCE_COURSE_MAX_M = 8;

function isMinecraftHeroSourceCourseArea(
  area: VoxelRecognitionArea | null,
): boolean {
  return area !== null && MINECRAFT_HERO_COURSE_AREAS.has(area.name);
}

export function isMinecraftHeroSourceCourseAreaAt(
  x: number,
  z: number,
): boolean {
  return isMinecraftHeroSourceCourseArea(voxelRecognitionAreaAt(x, z));
}

/**
 * Complete recognition components replace their coarse voxel mass rather than
 * sitting hidden inside it. This is intentionally narrower than the generic
 * recognition-area window suppression and preserves courtyards/neighbours.
 */
export function isCompleteRecognitionVoxelColumn(
  x: number,
  z: number,
): boolean {
  return (
    nationalgalerieV183Column(x, z) ||
    isUlapQuarterColumn(x, z) ||
    isMoabitPrisonPortalVoxelColumn(x, z) ||
    isMoabitGuardHouseColumn(x, z) ||
    isMinecraftArchitecturalReplacementColumn(x, z) ||
    isMinecraftTipiReplacementColumn(x, z) ||
    isSpreeRecognitionReplacementColumn(x, z) ||
    isBebelplatzBuildingReplacementColumn(x, z) ||
    isGendarmenmarktReplacementColumn(x, z) ||
    isGendarmenmarktPerimeterReplacementColumn(x, z) ||
    isNeueWacheReplacementColumn(x, z) ||
    isGorkiBuildingReplacementColumn(x, z) ||
    isDhmReplacementColumn(x, z) ||
    isEastCivicReplacementColumn(x, z) ||
    isAlexanderCivicReplacementColumn(x, z) ||
    isRussianEmbassyReplacementColumn(x, z) ||
    isGripsHansaplatzReplacementColumn(x, z) ||
    isHansaLibraryReplacementColumnV237(x, z) ||
    isElevatedStationReplacementColumnV238(x, z) ||
    isGymnasiumNeubauReplacementColumn(x, z) ||
    isBehren42ReplacementColumn(x, z) ||
    isSchlossNaturkundeReplacementColumn(x, z) ||
    isPalacesUdlReplacementColumn(x, z) ||
    isKomischeOperReplacementCell(x-2,z-2,4) ||
    isJamesSimonReplacementColumn(x, z) ||
    isMuseumTriadReplacementColumn(x, z) ||
    abgeordnetenhausMainContains(x, z) ||
    gustavBridgeSupportReplacementAt(x, z) ||
    zollpackhofContains(x, z)
  );
}

export function minecraftBuildingLayerTones(materialClass: string): {
  cap: number;
  plinth: number;
} {
  const warm = materialClass === "clinker" || materialClass === "plazaBrick";
  const glassy = materialClass === "glass";
  return {
    cap: warm
      ? MATERIAL_PALETTES.clinker[0]
      : glassy
        ? MATERIAL_PALETTES.metal[1]
        : MATERIAL_PALETTES.roofCopper[1],
    plinth: warm
      ? MATERIAL_PALETTES.clinker[1]
      : glassy
        ? MATERIAL_PALETTES.metal[0]
        : MATERIAL_PALETTES.sandstone[0],
  };
}

/**
 * Per-column source/illustration colour lookup against the LoD2
 * prism payload, each building's sampled tone snapped to the nearest
 * Minecraft palette entry. Kills the one-colour-city ("einfarbig")
 * while staying strictly inside the authored block palette.
 */
export type ColumnToneLookup = ((x: number, z: number) => number | null) & {
  sourceIdAt?: (x: number, z: number) => string | null;
  cityWestOwnerAt?: (x: number, z: number) => string | null;
  attributesAt?: (x: number, z: number) => BuildingAttributes | undefined;
  storeysAt?: (x: number, z: number) => MappedStoreyProfile | null;
  roofToneAt?: (x: number, z: number) => number | undefined;
  /** Paint an already existing native cap only; never create a mapped-roof cap. */
  illustrationRoofToneAt?: (x: number, z: number) => number | undefined;
};

type TonedPrism = {
  id?: string;
  hex: number | null;
  attributes?: BuildingAttributes;
  roofTone?: number;
  illustrationRoofTone?: number;
  storeys: MappedStoreyProfile | null;
  maxX: number;
  maxZ: number;
  minX: number;
  minZ: number;
  ring: Array<[number, number]>;
  holes: Array<Array<[number, number]>>;
};

export function buildColumnToneLookup(prisms: {
  buildings: Array<{
    id?: string;
    y0_dm?: number;
    h_dm?: number;
    class?: number;
    roof?: number;
    holes?: number[][][];
    ring: number[][];
    tone?: [number, number, number];
  }>;
}): ColumnToneLookup {
  // Chroma carries identity, brightness does not. Plain RGB distance let a
  // near-neutral concrete sample land on the sandstone creams simply
  // because they are the brightest entries — which is why the Chancellery,
  // white concrete in reality, rendered as a khaki-yellow block. Matching
  // on (luma, r−luma, b−luma) with the two chroma axes weighted four times
  // keeps a grey building grey and a warm building warm.
  const CHROMA_WEIGHT = 4;
  const luminance = (r: number, g: number, b: number): number =>
    0.2126 * r + 0.7152 * g + 0.0722 * b;
  const palette = MINECRAFT_BUILDING_PALETTE.map((hex) => {
    const r = (hex >> 16) & 255;
    const g = (hex >> 8) & 255;
    const b = hex & 255;
    const y = luminance(r, g, b);
    return { b, cb: b - y, cr: r - y, g, hex, r, y };
  });
  const snap = (tone: [number, number, number]): number => {
    // Lighten and desaturate the retained illustration sample toward the drawn
    // city's bright band BEFORE matching ("heller"), so a building that
    // is pale cream by day is not a dark block in Minecraft.
    const luma = luminance(tone[0], tone[1], tone[2]);
    // Bright band, matching the drawn city's ivory register: the old floor
    // of 150 left most Berlin samples (median luma 111) sitting on the two
    // darkest stone entries, which is the grey-city look the owner rejected.
    const target = Math.min(236, Math.max(168, luma));
    const scale = target / Math.max(luma, 1);
    const lifted: [number, number, number] = [
      Math.min(255, tone[0] * scale),
      Math.min(255, tone[1] * scale),
      Math.min(255, tone[2] * scale),
    ];
    const liftedLuma = luminance(lifted[0], lifted[1], lifted[2]);
    const liftedCr = lifted[0] - liftedLuma;
    const liftedCb = lifted[2] - liftedLuma;
    let best = palette[0].hex;
    let bestDistance = Number.POSITIVE_INFINITY;
    for (const entry of palette) {
      const distance =
        (liftedLuma - entry.y) ** 2 +
        CHROMA_WEIGHT *
          ((liftedCr - entry.cr) ** 2 + (liftedCb - entry.cb) ** 2);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = entry.hex;
      }
    }
    return best;
  };
  const BUCKET = 32;
  const buckets = new Map<string, TonedPrism[]>();
  const westBuckets = new Map<string, TonedPrism[]>();
  for (const building of prisms.buildings) {
    const panorama = building.id ? potsdamerPanoramaMaterialFor(building.id) : undefined;
    const attributes = building.id ? buildingAttributes(building.id) : undefined;
    // These bounded v1.0.6 facades use the same photo-guided colour family
    // as the drawn world, snapped to the existing Minecraft material palette.
    const corridorTone = building.id ? LUISEN_CORRIDOR_TONES[building.id] ?? BOELL_STIFTUNG_PRISM_TONES[building.id] ?? BUNDESRAT_PRISM_TONES[building.id] ?? ROHWEDDER_HAUS_PRISM_TONES[building.id] ?? BELLEVUE_PRISM_TONES[building.id] ?? FIFTY_HERTZ_PRISM_TONES[building.id] ?? EUROPACITY_ARCHITECTURE_TONES[building.id] ?? FRIEDRICHSTRASSE_ARCHITECTURE_TONES[building.id] : undefined;
    const urban = urbanFacadeScope(building);
    const chariteTone = building.id ? CHARITE_HISTORIC_FACADE_TONES[building.id] ??
      (CHARITE_VIROLOGY_IDS.has(building.id) ? HISTORIC_CHARITE_TONES.virologyFacade : CHARITE_LESSER_V261_IDS.has(building.id) ? CHARITE_LESSER_V261_TONE : undefined) : undefined;
    const wilhelmTones = building.id ? WILHELM_REFINEMENT_PRISM_TONES.get(building.id) : undefined;
    // Resolve retained CSS colours/materials for every core owner, after all
    // existing authored priorities. The bounded roof path below is unchanged.
    const lehrter = lehrterKulturhausOwnerV366(building);
    const mappedTone = wilhelmTones?.[0] ?? chariteTone ?? corridorTone ?? urbanMappedFacadeTone(attributes);
    const ordinaryPaint = mappedTone === undefined ? coreHousePaintV273(building) : undefined;
    const recordedWestFront = hasCityWestFrontV379(building.id);
    const hasToneData = !!building.tone || !!panorama || !!attributes || corridorTone !== undefined || chariteTone !== undefined;
    if ((!recordedWestFront && !hasToneData) || building.ring.length < 3) {
      continue;
    }
    const ring = building.ring.map(
      ([x, z]) => [x / 10, z / 10] as [number, number],
    );
    const xs = ring.map(([x]) => x);
    const zs = ring.map(([, z]) => z);
    const toned: TonedPrism = {
      id: building.id,
      attributes,
      illustrationRoofTone: lehrter ? LEHRTER_TILE : moabitRoofColourV366(building.id, ordinaryPaint)
        ?? (ordinaryPaint && ordinaryPaint[5] >= 0 ? ordinaryPaint[5] : undefined),
      roofTone: wilhelmTones?.[1] ?? (building.id ? CHARITE_HISTORIC_FACADE_ROOF_TONES[building.id] ??
        (CHARITE_VIROLOGY_IDS.has(building.id) ? 0x77827d : undefined) : undefined) ??
        (urban ? urbanMappedRoofTone(attributes) : mappedRoofTone(attributes)),
      storeys: building.h_dm === undefined ? null : mappedStoreyProfile(attributes, building.h_dm / 10),
      holes: (building.holes ?? []).map((ring) => ring.map(([x, z]) => [x / 10, z / 10] as [number, number])),
      hex: lehrter ? LEHRTER_BRICK : panorama?.facade ?? (
        building.id && KOLLHOFF_TOWER_PAYLOAD_IDS.has(building.id)
          ? KOLLHOFF_TOWER_PROFILE.minecraftClinkerTone
          : mappedTone !== undefined
            ? snap([(mappedTone >> 16) & 255, (mappedTone >> 8) & 255, mappedTone & 255])
            : ordinaryPaint ? coreResidentialNativeTone(ordinaryPaint[2], ordinaryPaint[4]) : building.tone ? snap(building.tone) : null
      ),
      maxX: Math.max(...xs),
      maxZ: Math.max(...zs),
      minX: Math.min(...xs),
      minZ: Math.min(...zs),
      ring,
    };
    for (
      let bx = Math.floor(toned.minX / BUCKET);
      bx <= Math.floor(toned.maxX / BUCKET);
      bx += 1
    ) {
      for (
        let bz = Math.floor(toned.minZ / BUCKET);
        bz <= Math.floor(toned.maxZ / BUCKET);
        bz += 1
      ) {
        const key = `${bx},${bz}`;
        if (hasToneData) {
          const list = buckets.get(key);
          if (list) list.push(toned);
          else buckets.set(key, [toned]);
        }
        // An uncoloured source may still own an exactly registered facade.
        // Keep that ownership independent of all existing tone/storey lookups.
        if (recordedWestFront) {
          const owners = westBuckets.get(key);
          if (owners) owners.push(toned);
          else westBuckets.set(key, [toned]);
        }
      }
    }
  }
  const inside = (
    x: number,
    z: number,
    ring: Array<[number, number]>,
  ): boolean => {
    let odd = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
      const [xi, zi] = ring[i];
      const [xj, zj] = ring[j];
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) {
        odd = !odd;
      }
    }
    return odd;
  };
  const contains = (toned: TonedPrism, x: number, z: number): boolean =>
    x >= toned.minX && x <= toned.maxX &&
      z >= toned.minZ && z <= toned.maxZ && inside(x, z, toned.ring) &&
      !toned.holes.some((hole) => inside(x, z, hole));
  const bucketKeyAt = (x: number, z: number) =>
    `${Math.floor(x / BUCKET)},${Math.floor(z / BUCKET)}`;
  // One column's facade, roof and storeys are often requested consecutively.
  // Query the exact rings once, keeping the first owner and the first
  // coloured owner separate when overlapping prisms have different data.
  let lastX = NaN, lastZ = NaN;
  let source: TonedPrism | undefined;
  let tone: number | null = null;
  function readColumn(x: number, z: number): void {
    if (x === lastX && z === lastZ) return;
    lastX = x;
    lastZ = z;
    source = undefined;
    const recognitionArea = voxelRecognitionAreaAt(x, z);
    tone = recognitionArea?.tone ?? null;
    if (recognitionArea) return;
    const list = buckets.get(bucketKeyAt(x, z));
    if (!list) return;
    for (const toned of list) {
      if (!contains(toned, x, z)) continue;
      source ??= toned;
      if (toned.hex !== null) {
        tone = toned.hex;
        break;
      }
    }
  }
  const lookup: ColumnToneLookup = (x, z) => {
    readColumn(x, z);
    return tone;
  };
  const sourceAt = (x: number, z: number) => {
    readColumn(x, z);
    return source;
  };
  lookup.attributesAt = (x, z) => sourceAt(x, z)?.attributes;
  lookup.roofToneAt = (x, z) => sourceAt(x, z)?.roofTone;
  lookup.illustrationRoofToneAt = (x, z) => sourceAt(x, z)?.illustrationRoofTone;
  lookup.sourceIdAt = (x, z) => sourceAt(x, z)?.id ?? null;
  lookup.cityWestOwnerAt = (x, z) => {
    if (voxelRecognitionAreaAt(x, z)) return null;
    return westBuckets.get(bucketKeyAt(x, z))?.find(toned => contains(toned, x, z))?.id ?? null;
  };
  lookup.storeysAt = (x, z) => sourceAt(x, z)?.storeys ?? null;
  return lookup;
}

type ExtrapolatedBlock = {
  color: number;
  position: [number, number, number];
  size: [number, number, number];
};

function addTiledBand(
  blocks: ExtrapolatedBlock[],
  band: readonly [number, number, number, number],
  toneOffset: number,
  centerY = 0.8,
  height = 2.6,
): void {
  const [centerX, centerZ, sizeX, sizeZ] = band;
  const tileM = 80;
  const minX = centerX - sizeX / 2;
  const minZ = centerZ - sizeZ / 2;
  const columns = Math.ceil(sizeX / tileM);
  const rows = Math.ceil(sizeZ / tileM);
  for (let row = 0; row < rows; row += 1) {
    const z0 = minZ + row * tileM;
    const depth = Math.min(tileM, minZ + sizeZ - z0);
    for (let column = 0; column < columns; column += 1) {
      const x0 = minX + column * tileM;
      const width = Math.min(tileM, minX + sizeX - x0);
      blocks.push({
        color: (column + row + toneOffset) % 2 === 0 ? 0x74b043 : 0x91bd59,
        position: [x0 + width / 2, centerY, z0 + depth / 2],
        size: [width, height, depth],
      });
    }
  }
}

/**
 * Block counterpart of the versioned drawn surround. The official voxel
 * payload remains untouched; everything outside its grid is explicitly
 * marked as an extrapolated presentation layer.
 */
export function createMinecraftExtrapolatedWorld(): Group {
  const group = new Group();
  group.name = "Minecraft extrapolated radius surround";
  group.userData.extrapolated = true;
  group.userData.visibleRadiusM = VISIBLE_RADIUS_M;

  const groundBlocks: ExtrapolatedBlock[] = [];
  const envelope = extrapolatedEnvelopeBounds();
  addTiledBand(
    groundBlocks,
    [
      (envelope.minX + envelope.maxX) / 2,
      (envelope.minZ + envelope.maxZ) / 2,
      envelope.maxX - envelope.minX,
      envelope.maxZ - envelope.minZ,
    ],
    1,
    PRESENTATION_FLOOR_Y_M - 0.5,
    1,
  );
  extrapolatedMarginBands().forEach((band, index) => {
    addTiledBand(groundBlocks, band, index);
  });

  const ground = instancedBoxes(
    "Voxel extrapolated ground",
    groundBlocks.length,
  );
  for (const block of groundBlocks) {
    ground.write(
      new Vector3(...block.position),
      new Vector3(...block.size),
      new Color(block.color),
    );
  }
  group.add(ground.mesh);

  const axisLength = Math.hypot(AXIS_TO[0] - AXIS_FROM[0], AXIS_TO[1] - AXIS_FROM[1]);
  const columnParts = minecraftSiegessaeuleBlocks(AXIS_TO[0], AXIS_TO[1], [(AXIS_TO[0] - AXIS_FROM[0]) / axisLength, (AXIS_TO[1] - AXIS_FROM[1]) / axisLength]);
  const column = instancedBoxes(
    "Voxel extrapolated Siegessäule",
    columnParts.length,
  );
  for (const part of columnParts) {
    column.write(
      new Vector3(...part.position),
      new Vector3(...part.size),
      new Color(part.color),
      part.rotationY ?? 0,
    );
  }
  column.mesh.userData.animated = false;
  column.mesh.userData.groundTopY = 2.1;
  column.mesh.userData.renderedHeightM = SIEGESSAEULE_PROFILE.heightM;
  column.mesh.userData.renderedTopY = 2.1 + SIEGESSAEULE_PROFILE.heightM;
  column.mesh.userData.blockNative = true;
  column.mesh.userData.textureFree = true;
  column.mesh.userData.shaftDrumCount = 4;
  column.mesh.userData.cannonCount = 60;
  column.mesh.userData.platformSides = 8;
  group.add(column.mesh);

  // The four historic bronze reliefs belong to the lower red-granite base,
  // not to the mosaic storey above it.  One shallow block per face preserves
  // that two-register reading without importing smooth geometry or textures.
  const bronzeReliefParts: ExtrapolatedBlock[] = [
    {
      color: SIEGESSAEULE_BRONZE_TONES.field,
      position: [AXIS_TO[0], 6.9, AXIS_TO[1] - 12.81],
      size: [11.8, 2.1, 0.48],
    },
    {
      color: SIEGESSAEULE_BRONZE_TONES.highlight,
      position: [AXIS_TO[0], 6.9, AXIS_TO[1] + 12.81],
      size: [11.8, 2.1, 0.48],
    },
    {
      color: SIEGESSAEULE_BRONZE_TONES.field,
      position: [AXIS_TO[0] - 12.81, 6.9, AXIS_TO[1]],
      size: [0.48, 2.1, 11.8],
    },
    {
      color: SIEGESSAEULE_BRONZE_TONES.highlight,
      position: [AXIS_TO[0] + 12.81, 6.9, AXIS_TO[1]],
      size: [0.48, 2.1, 11.8],
    },
  ];
  const bronzeReliefs = instancedBoxes(
    "Voxel Siegessäule lower bronze relief panels",
    bronzeReliefParts.length,
  );
  for (const part of bronzeReliefParts) {
    bronzeReliefs.write(
      new Vector3(...part.position),
      new Vector3(...part.size),
      new Color(part.color),
    );
  }
  bronzeReliefs.mesh.userData.animated = false;
  bronzeReliefs.mesh.userData.architecturalLevel =
    SIEGESSAEULE_PROFILE.reliefs.architecturalLevel;
  bronzeReliefs.mesh.userData.blockNative = true;
  bronzeReliefs.mesh.userData.textureFree = true;
  group.add(bronzeReliefs.mesh);

  // One merged, block-native colour register on the four outward faces of
  // the inner hall core.  It remains visibly behind a separate ring of 16
  // marble blocks, so Minecraft does not flatten the upper mosaic and lower
  // bronze-bearing base into the same cube.
  const mosaicBandParts: ExtrapolatedBlock[] = [];
  const bandOffsets = [-3, -1, 1, 3] as const;
  for (let face = 0; face < 4; face += 1) {
    for (let index = 0; index < bandOffsets.length; index += 1) {
      const along = bandOffsets[index];
      const tone =
        SIEGESSAEULE_MOSAIC_TONES[
          1 +
            ((face * bandOffsets.length + index) %
              (SIEGESSAEULE_MOSAIC_TONES.length - 1))
        ];
      const xFace = face >= 2;
      const sign = face % 2 === 0 ? -1 : 1;
      mosaicBandParts.push({
        color: tone,
        position: [
          AXIS_TO[0] + (xFace ? sign * 5.18 : along),
          (SIEGESSAEULE_LEVELS.hallFloorY + SIEGESSAEULE_LEVELS.hallRoofBottomY) / 2 + ((face + index) % 2) * 0.18,
          AXIS_TO[1] + (xFace ? along : sign * 5.18),
        ],
        size: xFace ? [0.42, 1.35, 1.7] : [1.7, 1.35, 0.42],
      });
    }
  }
  const mosaicBand = instancedBoxes(
    "Voxel Siegessäule glass mosaic colour band",
    mosaicBandParts.length,
  );
  for (const part of mosaicBandParts) {
    mosaicBand.write(
      new Vector3(...part.position),
      new Vector3(...part.size),
      new Color(part.color),
    );
  }
  mosaicBand.mesh.userData.animated = false;
  mosaicBand.mesh.userData.architecturalLevel =
    SIEGESSAEULE_PROFILE.mosaic.architecturalLevel;
  mosaicBand.mesh.userData.blockNative = true;
  mosaicBand.mesh.userData.textureFree = true;
  group.add(mosaicBand.mesh);

  const colonnadeParts: ExtrapolatedBlock[] = [];
  const hallRadius = SIEGESSAEULE_PROFILE.colonnade.diameterM / 2;
  for (
    let index = 0;
    index < SIEGESSAEULE_PROFILE.colonnade.columnCount;
    index += 1
  ) {
    const angle =
      (index / SIEGESSAEULE_PROFILE.colonnade.columnCount) * Math.PI * 2;
    colonnadeParts.push({
      color: index % 2 === 0 ? 0xe7e0c9 : 0xd4d4b7,
      position: [
        AXIS_TO[0] + Math.cos(angle) * hallRadius,
        (SIEGESSAEULE_LEVELS.hallFloorY + SIEGESSAEULE_LEVELS.hallRoofBottomY) / 2,
        AXIS_TO[1] + Math.sin(angle) * hallRadius,
      ],
      size: [0.9, SIEGESSAEULE_PROFILE.colonnade.columnHeightM, 0.9],
    });
  }
  const colonnade = instancedBoxes(
    "Voxel Siegessäule upper colonnade",
    colonnadeParts.length,
  );
  for (const part of colonnadeParts) {
    colonnade.write(
      new Vector3(...part.position),
      new Vector3(...part.size),
      new Color(part.color),
    );
  }
  colonnade.mesh.userData.animated = false;
  colonnade.mesh.userData.blockNative = true;
  colonnade.mesh.userData.textureFree = true;
  group.add(colonnade.mesh);

  for (const child of group.children) {
    if (child instanceof InstancedMesh) {
      child.instanceMatrix.needsUpdate = true;
      if (child.instanceColor) {
        child.instanceColor.needsUpdate = true;
      }
      child.frustumCulled = false;
    }
  }
  return group;
}

/**
 * One stepped, block-native front for the Hamburger Bahnhof. The surveyed
 * voxel columns remain the building mass; this single instanced overlay gives
 * that mass its actual flat head-building hierarchy without importing the
 * smooth Day/Night drawing into Minecraft mode.
 */
export function createMinecraftHamburgerBahnhofRecognition(): InstancedMesh {
  const facade = HAMBURGER_BAHNHOF_VOXEL_FACADE;
  const blocks: ExtrapolatedBlock[] = [];
  const at = (u: number, outward: number): [number, number] => [
    facade.center[0] + facade.axis[0] * u + facade.normal[0] * outward,
    facade.center[1] + facade.axis[1] * u + facade.normal[1] * outward,
  ];
  const push = (
    color: number,
    u: number,
    y: number,
    outward: number,
    size: readonly [number, number, number],
  ): void => {
    const [x, z] = at(u, outward);
    blocks.push({ color, position: [x, y, z], size: [...size] });
  };

  // A two-metre stepped facade follows the real 30 degree line. The towers
  // rise to the measured 26 m level; the main hall and wings remain lower.
  for (let u = -30; u <= 30; u += 2) {
    const tower = Math.abs(Math.abs(u) - 12) <= 2;
    const centre = Math.abs(u) <= 10;
    const top = tower ? 26 : centre ? 20 : 15;
    for (let y = facade.groundY + 1; y < facade.groundY + top; y += 2) {
      push(0xe8d1ae, u, y, -0.25, [1.82, 1.82, 1.3]);
    }
  }

  // Cornice courses remain block rows rather than smooth mouldings.
  for (let u = -30; u <= 30; u += 2) {
    const y = facade.groundY + (Math.abs(u) <= 11 ? 20 : 15);
    push(0xf3efd0, u, y, 0.48, [1.9, 0.72, 1.45]);
  }

  // Six green upper arcades, two large dark hall arches and two timber doors.
  for (const u of [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]) {
    for (const y of [14.2, 16.2, 18.2]) {
      push(0x74b043, u, facade.groundY + y, 0.86, [1.35, 1.65, 0.68]);
    }
  }
  for (const u of [-4.4, 4.4]) {
    for (const du of [-2, 0, 2]) {
      for (const y of [7.1, 9.1, 11.1]) {
        push(0x40515c, u + du, facade.groundY + y, 0.9, [1.55, 1.6, 0.7]);
      }
    }
    push(0x994a35, u, facade.groundY + 2.2, 0.96, [2.1, 4.1, 0.72]);
  }

  // Three belfry slots in each measured tower and a pale clock/rosette block.
  for (const towerU of [-11.43, 11.43]) {
    for (const du of [-1.35, 0, 1.35]) {
      push(0x40515c, towerU + du, facade.groundY + 23, 0.9, [0.82, 2.8, 0.7]);
    }
    push(0xd6dfe0, towerU, facade.groundY + 18.8, 0.94, [1.7, 1.7, 0.72]);
  }

  const writer = instancedBoxes(
    "Voxel Hamburger Bahnhof recognition facade",
    blocks.length,
  );
  for (const block of blocks) {
    writer.write(
      new Vector3(...block.position),
      new Vector3(...block.size),
      new Color(block.color),
    );
  }
  writer.mesh.instanceMatrix.needsUpdate = true;
  if (writer.mesh.instanceColor) writer.mesh.instanceColor.needsUpdate = true;
  writer.mesh.frustumCulled = false;
  writer.mesh.userData.architecturalProfile = {
    lowerHallArches: 2,
    roofForm: "flat-cornice",
    towerHeightM: 26,
    upperArcades: 6,
  };
  return writer.mesh;
}

/**
 * One deliberately block-native reading of the Sozialgericht's public front.
 *
 * The complete LoD2 prism remains the building and collision authority. This
 * thin overlay replaces only the generic square-office fenestration at the
 * exact LoD2 facade edge with its 4 + 3 + 4 rhythm, broad central risalit,
 * Portal 52, stepped pediment and three compact roof-sculpture silhouettes.
 */
export function createMinecraftSocialCourtRecognition(
  detailProfile: MinecraftVoxelDetailProfile = "full",
): InstancedMesh {
  const profile = SOCIAL_COURT_PROFILE;
  const blocks: ExtrapolatedBlock[] = [];
  const push = (
    color: number,
    localX: number,
    y: number,
    outward: number,
    size: readonly [number, number, number],
  ): void => {
    const [x, z] = socialCourtFacadeWorldAt(localX, -outward);
    blocks.push({ color, position: [x, y, z], size: [...size] });
  };

  const groundY = profile.groundY;
  const pitch = profile.facade.bayPitchM;
  const bayCentres = profile.facade.bayCentresM;
  const risalitCenterX = profile.facade.risalitCenterLocalXM;
  const portalCenterX = profile.portal.centerLocalXM;
  const sandstone = 0xe8d1ae;
  const sandstoneLight = 0xf3efd0;
  const sandstoneShadow = 0xd4b98d;
  const granite = 0x8e9a9e;
  const glass = VOXEL_WINDOW_TEAL;
  const frame = 0x40515c;
  const wood = 0x715b4a;
  const amber = 0xe6bd4c;
  const metal = 0x34443a;

  // Three continuous source-height courses and a granite plinth keep the
  // facade visibly made of blocks even on mobile, where generic city columns
  // would otherwise be one smooth 20 m cuboid.
  const bandStep = detailProfile === "full" ? 2 : 4;
  for (
    let localX = -profile.facade.facadeLengthM / 2 + bandStep / 2;
    localX < profile.facade.facadeLengthM / 2;
    localX += bandStep
  ) {
    const width = Math.min(
      bandStep - 0.12,
      profile.facade.facadeLengthM / 2 - localX + bandStep / 2,
    );
    push(granite, localX, groundY + 0.5, 0.68, [width, 0.9, 1.05]);
    for (const [y, height, depth, color] of [
      [groundY + 7.42, 0.68, 1.18, sandstoneLight],
      [groundY + 12.34, 0.52, 1.05, sandstoneShadow],
      [groundY + 16.5, 0.82, 1.35, sandstoneLight],
    ] as const) {
      push(color, localX, y, 0.72, [width, height, depth]);
    }
  }

  // Ten lower arches, eight tall wing windows and eight paired upper
  // openings. Each opening uses a tiny number of coarse panes on purpose.
  for (const [index, localX] of bayCentres.entries()) {
    const central = index >= 4 && index <= 6;
    const authoredLocalX = central ? localX + risalitCenterX : localX;
    if (index !== 5) {
      push(frame, authoredLocalX, groundY + 4.7, 0.97, [2.7, 4.2, 0.52]);
      push(glass, authoredLocalX, groundY + 4.45, 1.06, [2.1, 3.45, 0.38]);
      push(sandstoneLight, authoredLocalX, groundY + 2.25, 1.02, [
        3.3, 0.42, 0.74,
      ]);
    }
    if (!central) {
      push(frame, localX, groundY + 9.92, 0.96, [2.65, 4.0, 0.5]);
      push(glass, localX, groundY + 9.75, 1.05, [2.05, 3.36, 0.36]);
      push(sandstoneLight, localX, groundY + 12.12, 1.01, [3.65, 0.48, 0.78]);
      for (const side of [-1, 1]) {
        push(
          glass,
          localX + side * 0.72,
          groundY + 14.03,
          1.03,
          [1.05, 2.25, 0.36],
        );
      }
    }
  }

  // Broad three-axis risalit and coupled tall windows with three oculi.
  for (
    let localX = risalitCenterX - profile.facade.risalitWidthM / 2 + 1;
    localX < risalitCenterX + profile.facade.risalitWidthM / 2;
    localX += 2
  ) {
    push(sandstone, localX, groundY + 8.4, 0.76, [1.88, 15.9, 1.05]);
  }
  for (const localX of [
    risalitCenterX - pitch,
    risalitCenterX,
    risalitCenterX + pitch,
  ]) {
    for (const side of [-1, 1]) {
      push(
        glass,
        localX + side * 1.25,
        groundY + 10.02,
        1.42,
        [1.55, 4.7, 0.42],
      );
    }
    // Square-pixel ring around a dark centre: unmistakably an oculus while
    // remaining faithful to Minecraft's orthogonal vocabulary.
    push(sandstoneLight, localX, groundY + 14.05, 1.36, [3.3, 3.3, 0.5]);
    push(glass, localX, groundY + 14.05, 1.47, [2.15, 2.15, 0.36]);
    push(frame, localX, groundY + 14.05, 1.58, [2.2, 0.22, 0.24]);
    push(frame, localX, groundY + 14.05, 1.58, [0.22, 2.2, 0.24]);
  }
  for (const localX of [
    risalitCenterX - 1.55 * pitch,
    risalitCenterX - 0.5 * pitch,
    risalitCenterX + 0.5 * pitch,
    risalitCenterX + 1.55 * pitch,
  ]) {
    push(sandstoneLight, localX, groundY + 11.05, 1.48, [0.74, 7.35, 0.72]);
  }

  // Portal 52, six block steps and two handrail posts. Amber blocks preserve
  // the numbered transom without importing a font or a photograph.
  push(wood, portalCenterX, groundY + 3.35, 1.86, [4.3, 4.45, 0.62]);
  push(frame, portalCenterX, groundY + 3.35, 1.98, [0.22, 4.2, 0.3]);
  push(amber, portalCenterX, groundY + 6.0, 1.9, [3.45, 1.05, 0.54]);
  const addressGlyphs = {
    "2": ["111", "001", "111", "100", "111"],
    "5": ["111", "100", "111", "001", "111"],
  } as const;
  let addressPixelCount = 0;
  for (const [digitX, digit] of [
    [-0.42, "5"],
    [0.42, "2"],
  ] as const) {
    for (const [row, pixels] of addressGlyphs[digit].entries()) {
      for (let column = 0; column < pixels.length; column += 1) {
        if (pixels[column] !== "1") continue;
        push(
          metal,
          portalCenterX + digitX + (column - 1) * 0.13,
          groundY + 6.25 - row * 0.13,
          2.22,
          [0.1, 0.1, 0.18],
        );
        addressPixelCount += 1;
      }
    }
  }
  for (const side of [-1, 1]) {
    push(sandstoneLight, portalCenterX + side * 3.15, groundY + 4.05, 1.45, [
      1.08, 6.25, 1.05,
    ]);
    push(metal, portalCenterX + side * 2.45, groundY + 1.15, 2.85, [
      0.18, 1.6, 0.18,
    ]);
  }
  for (let step = 0; step < profile.portal.stepCount; step += 1) {
    const t = step / (profile.portal.stepCount - 1);
    push(
      granite,
      portalCenterX,
      groundY + 0.12 + step * 0.2,
      3.15 - step * 0.4,
      [7.5 - t * 1.7, 0.22, 0.72],
    );
  }

  // The photo-backed front gable is a stepped triangle, never the former
  // detached dark roof block. Three separated graphite sculpture clusters
  // and the bare mast finish the silhouette.
  for (let row = 0; row < 4; row += 1) {
    push(
      row === 3 ? sandstoneLight : sandstone,
      risalitCenterX,
      groundY + 17.35 + row * 0.72,
      0.92,
      [profile.facade.risalitWidthM - row * 4.0, 0.78, 1.25],
    );
  }
  for (const side of [-1, 1]) {
    const shoulderX =
      risalitCenterX + side * profile.facade.risalitWidthM * 0.414;
    push(metal, shoulderX, groundY + 18.38, 0.88, [3.0, 1.1, 1.45]);
    push(
      metal,
      shoulderX - side * 0.62,
      groundY + 19.02,
      0.9,
      [0.9, 1.15, 1.0],
    );
  }
  push(metal, risalitCenterX, groundY + 20.22, 0.88, [6.2, 0.62, 1.45]);
  push(metal, risalitCenterX, groundY + 21.45, 0.9, [1.1, 2.4, 1.0]);
  push(metal, risalitCenterX - 1.65, groundY + 20.92, 0.9, [
    1.25, 1.35, 1.0,
  ]);
  push(metal, risalitCenterX + 1.65, groundY + 20.92, 0.9, [
    1.25, 1.35, 1.0,
  ]);
  push(metal, risalitCenterX, groundY + 25.0, 0.35, [0.18, 6.3, 0.18]);

  const writer = instancedBoxes(
    "Voxel Sozialgericht Berlin 11-axis recognition facade",
    blocks.length,
  );
  for (const block of blocks) {
    writer.write(
      new Vector3(...block.position),
      new Vector3(...block.size),
      new Color(block.color),
      profile.facade.rotationY,
    );
  }
  writer.mesh.instanceMatrix.needsUpdate = true;
  if (writer.mesh.instanceColor) writer.mesh.instanceColor.needsUpdate = true;
  writer.mesh.frustumCulled = false;
  writer.mesh.userData = {
    addressPixelCount,
    architecturalProfile: profile,
    blockCount: blocks.length,
    detailProfile,
    keepInMinecraft: true,
    sourceBound: true,
    textureFree: true,
  };
  return writer.mesh;
}

/**
 * Block-native planning envelope for berlin modern.
 *
 * The completed museum is absent from the surveyed LoD2 payload while it is
 * under construction. This explicit approximation keeps Minecraft consistent
 * with the Day/Night model without importing its smooth roof geometry.
 */
export function createMinecraftBerlinModernRecognition(): InstancedMesh {
  const profile = BERLIN_MODERN_PROFILE;
  const columns = 18;
  const rows = 30;
  const cellWidth = profile.footprintWidthM / columns;
  const cellDepth = profile.footprintLengthM / rows;
  const glassColumns = 12;
  const glassRows = 3;
  const writer = instancedBoxes(
    "Voxel berlin modern planning envelope",
    columns * rows * 2 + glassColumns * glassRows,
  );
  const center = new Vector3();
  const size = new Vector3();
  const [originX, originZ] = profile.centerWorldM;
  const cosine = Math.cos(profile.rotationY);
  const sine = Math.sin(profile.rotationY);
  const at = (localX: number, localZ: number): [number, number] => [
    originX + localX * cosine + localZ * sine,
    originZ - localX * sine + localZ * cosine,
  ];

  for (let row = 0; row < rows; row += 1) {
    const localZ = -profile.footprintLengthM / 2 + (row + 0.5) * cellDepth;
    for (let column = 0; column < columns; column += 1) {
      const localX = -profile.footprintWidthM / 2 + (column + 0.5) * cellWidth;
      const roofTop =
        profile.groundY +
        profile.bodyHeightM +
        profile.roofRiseM *
          (1 - Math.abs(localX) / (profile.footprintWidthM / 2));
      const roofCapHeight = 1.15;
      const bodyHeight = roofTop - profile.groundY - roofCapHeight;
      const [x, z] = at(localX, localZ);
      center.set(x, profile.groundY + bodyHeight / 2, z);
      size.set(cellWidth - 0.08, bodyHeight, cellDepth - 0.08);
      writer.write(
        center,
        size,
        new Color((row + column) % 5 === 0 ? 0xf3efd0 : 0xe8d1ae),
        profile.rotationY,
      );
      center.set(x, roofTop - roofCapHeight / 2, z);
      size.set(cellWidth - 0.08, roofCapHeight, cellDepth - 0.08);
      writer.write(
        center,
        size,
        new Color((row + column) % 4 === 0 ? 0x40515c : 0x34443a),
        profile.rotationY,
      );
    }
  }

  // Three block rows reproduce the broad north entrance without generic
  // black square windows.
  for (let row = 0; row < glassRows; row += 1) {
    for (let column = 0; column < glassColumns; column += 1) {
      const localX = -24 + (column + 0.5) * 4;
      const [x, z] = at(localX, -profile.footprintLengthM / 2 - 0.36);
      center.set(x, profile.groundY + 1.8 + row * 3, z);
      size.set(3.55, 2.55, 0.62);
      writer.write(
        center,
        size,
        new Color((column + row) % 3 === 0 ? 0xa4dfe2 : 0x72c5d2),
        profile.rotationY,
      );
    }
  }

  writer.mesh.instanceMatrix.needsUpdate = true;
  if (writer.mesh.instanceColor) writer.mesh.instanceColor.needsUpdate = true;
  writer.mesh.frustumCulled = false;
  writer.mesh.userData.architecturalProfile = profile;
  return writer.mesh;
}

/** Block-native KPMG/EINZ facade and current temporary Europaplatz Nord. */
export function createMinecraftEinzEuropaplatzRecognition(): InstancedMesh {
  const profile = EUROPACITY_PROFILE.einz;
  const plaza = EUROPACITY_PROFILE.europaplatzNorth;
  const campus = EUROPACITY_PROFILE.lehrterCampus;
  const writer = instancedBoxes("Voxel KPMG and Europaplatz Nord", 1_300);
  const center = new Vector3();
  const size = new Vector3();
  const color = new Color();
  const writeAt = (
    origin: readonly [number, number],
    rotationY: number,
    localX: number,
    centerY: number,
    localZ: number,
    width: number,
    height: number,
    depth: number,
    tone: number,
  ): void => {
    const cosine = Math.cos(rotationY);
    const sine = Math.sin(rotationY);
    center.set(
      origin[0] + localX * cosine + localZ * sine,
      centerY,
      origin[1] - localX * sine + localZ * cosine,
    );
    size.set(width, height, depth);
    writer.write(center, size, color.setHex(tone), rotationY);
  };
  const tower = (
    localX: number,
    centerY: number,
    localZ: number,
    width: number,
    height: number,
    depth: number,
    tone: number,
  ): void =>
    writeAt(
      profile.centerWorldM,
      profile.rotationY,
      localX,
      centerY,
      localZ,
      width,
      height,
      depth,
      tone,
    );
  const floorPitch = profile.measuredHeightM / profile.floorCount;

  // Calm blue-grey curtain-wall faces. The payload supplies the surveyed
  // tower mass; this overlay replaces its generic square-window treatment.
  for (const side of [-1, 1]) {
    tower(
      0,
      profile.groundY + profile.measuredHeightM / 2,
      side * (profile.footprintDepthM / 2 + 0.18),
      profile.footprintLengthM,
      profile.measuredHeightM,
      0.45,
      side > 0 ? 0x72c5d2 : 0x5f8790,
    );
    tower(
      side * (profile.footprintLengthM / 2 + 0.18),
      profile.groundY + profile.measuredHeightM / 2,
      0,
      0.45,
      profile.measuredHeightM,
      profile.footprintDepthM,
      side > 0 ? 0xa4dfe2 : 0x72c5d2,
    );
    for (let floor = 0; floor <= profile.floorCount; floor += 1) {
      const y = profile.groundY + floorPitch * floor;
      tower(
        0,
        y,
        side * (profile.footprintDepthM / 2 + 0.48),
        profile.footprintLengthM + 0.5,
        0.36,
        0.52,
        0xd4d4b7,
      );
      tower(
        side * (profile.footprintLengthM / 2 + 0.48),
        y,
        0,
        0.52,
        0.36,
        profile.footprintDepthM + 0.5,
        0xd4d4b7,
      );
    }
  }
  for (
    let localX = -profile.footprintLengthM / 2, fin = 0;
    localX <= profile.footprintLengthM / 2;
    localX += profile.facadeGridM * 2, fin += 1
  ) {
    const primaryFin = (fin * 2) % profile.primaryFinEveryBays === 0;
    for (const side of [-1, 1]) {
      tower(
        localX,
        profile.groundY + profile.measuredHeightM / 2,
        side * (profile.footprintDepthM / 2 + 0.5),
        primaryFin ? 0.56 : 0.32,
        profile.measuredHeightM,
        primaryFin ? 0.68 : 0.42,
        primaryFin ? 0xb8b4a8 : 0xf3efd0,
      );
    }
  }
  for (
    let localZ = -profile.footprintDepthM / 2, fin = 0;
    localZ <= profile.footprintDepthM / 2;
    localZ += profile.facadeGridM * 2, fin += 1
  ) {
    const primaryFin = (fin * 2) % profile.primaryFinEveryBays === 0;
    for (const side of [-1, 1]) {
      tower(
        side * (profile.footprintLengthM / 2 + 0.5),
        profile.groundY + profile.measuredHeightM / 2,
        localZ,
        primaryFin ? 0.68 : 0.42,
        profile.measuredHeightM,
        primaryFin ? 0.56 : 0.32,
        primaryFin ? 0xb8b4a8 : 0xf3efd0,
      );
    }
  }
  tower(
    0,
    profile.groundY + profile.measuredHeightM - 0.55,
    0,
    profile.footprintLengthM + 0.8,
    1.1,
    profile.footprintDepthM + 0.8,
    0xb8b4a8,
  );

  // Street-level KPMG recognition: recessed glazing, six pale pilotis and a
  // deep canopy follow the same north-facing hierarchy as the smooth model.
  tower(
    0,
    profile.groundY + floorPitch,
    -(profile.footprintDepthM / 2 + 0.3),
    profile.entranceCanopyWidthM - 0.9,
    floorPitch * 1.84,
    0.5,
    0x40515c,
  );
  for (let pier = 0; pier < 6; pier += 1) {
    tower(
      -profile.entranceCanopyWidthM / 2 +
        (profile.entranceCanopyWidthM * pier) / 5,
      profile.groundY + floorPitch,
      -(profile.footprintDepthM / 2 + 0.64),
      0.55,
      floorPitch * 2,
      0.62,
      0xf3efd0,
    );
  }
  tower(
    0,
    profile.groundY + floorPitch * 2,
    -(profile.footprintDepthM / 2 + 1.25),
    profile.entranceCanopyWidthM,
    0.5,
    2.5,
    0xd4d4b7,
  );

  // Small upper-corner lettering cue instead of an oversized billboard.
  tower(
    -13.4,
    profile.groundY + profile.measuredHeightM - 4.1,
    -(profile.footprintDepthM / 2 + 0.76),
    6,
    1.6,
    0.34,
    0xf3efd0,
  );
  for (const localX of [-15.1, -13.95, -12.8, -11.65]) {
    tower(
      localX,
      profile.groundY + profile.measuredHeightM - 4.1,
      -(profile.footprintDepthM / 2 + 0.96),
      0.42,
      0.78,
      0.22,
      0x40515c,
    );
  }

  // Multi-part podium facades retain their exact source rings in EuropacityArchitecture.
  const plazaBox = (
    localX: number,
    centerY: number,
    localZ: number,
    width: number,
    height: number,
    depth: number,
    tone: number,
  ): void =>
    writeAt(
      plaza.centerWorldM,
      plaza.rotationY,
      localX,
      centerY,
      localZ,
      width,
      height,
      depth,
      tone,
    );
  plazaBox(
    0,
    plaza.groundY + 0.32,
    0,
    plaza.footprintLengthM,
    0.64,
    plaza.footprintDepthM,
    0xd4d4b7,
  );
  for (const [localX, localZ, width, depth] of [
    [-34, 8, 28, 21],
    [31, -7, 31, 18],
  ] as const) {
    plazaBox(
      localX,
      plaza.groundY + 0.68,
      localZ,
      width,
      0.72,
      depth,
      0x715b4a,
    );
    let barrierIndex = 0;
    for (let offset = -width / 2 + 1.5; offset < width / 2; offset += 3) {
      for (const edgeZ of [-depth / 2 - 0.5, depth / 2 + 0.5]) {
        plazaBox(
          localX + offset,
          plaza.groundY + 1.35,
          localZ + edgeZ,
          2.6,
          1.1,
          0.55,
          barrierIndex++ % 2 === 0 ? 0xc84038 : 0xf3efd0,
        );
      }
    }
  }
  let treeIndex = 0;
  for (const localZ of [-22, 23]) {
    for (let localX = -42; localX <= 42; localX += 14) {
      const stagger = treeIndex++ % 2 === 0 ? -0.7 : 0.7;
      plazaBox(
        localX,
        plaza.groundY + 2,
        localZ + stagger,
        0.6,
        3.4,
        0.6,
        0x704a2d,
      );
      plazaBox(
        localX,
        plaza.groundY + 4.2,
        localZ + stagger,
        2.8,
        2.4,
        2.8,
        treeIndex % 3 === 0 ? 0x74b043 : 0x5d9634,
      );
    }
  }

  // Block-native present-day Lehrter Campus: low concrete frame, scaffold,
  // hoarding and crane. Do not voxelise the published 35.5 m finished mass
  // while the owner reference still records a ground-floor construction site.
  const campusBox = (
    x: number,
    centerY: number,
    z: number,
    width: number,
    height: number,
    depth: number,
    tone: number,
    rotationY = 0,
  ): void => {
    center.set(x, centerY, z);
    size.set(width, height, depth);
    writer.write(center, size, color.setHex(tone), rotationY);
  };
  campusBox(-260, campus.groundY + 0.45, -714, 28, 0.9, 61, 0xa9aaa6);
  campusBox(
    -260,
    campus.groundY + campus.currentSlabTopM - 0.35,
    -714,
    24,
    0.7,
    54,
    0xd4d4ce,
  );
  for (const x of [-270, -261, -252]) {
    for (const z of [-738, -725, -712, -699, -688]) {
      campusBox(
        x,
        campus.groundY + campus.currentSlabTopM / 2,
        z,
        0.9,
        campus.currentSlabTopM,
        0.9,
        0xa9aaa6,
      );
    }
  }
  for (let z = -741; z <= -688; z += 4) {
    for (const x of [-274.5, -246.5]) {
      campusBox(
        x,
        campus.groundY + campus.currentScaffoldTopM / 2,
        z,
        0.35,
        campus.currentScaffoldTopM,
        0.35,
        0x59615f,
      );
    }
  }
  for (const y of [1.4, 4, 6.6, 9.2]) {
    campusBox(-246.5, campus.groundY + y, -714, 0.35, 0.35, 56, 0x59615f);
    campusBox(-274.5, campus.groundY + y, -714, 0.35, 0.35, 56, 0x59615f);
  }
  campusBox(-260.5, campus.groundY + 1.5, -745, 26, 3, 0.65, 0x252d2d);
  campusBox(-246, campus.groundY + 1.5, -714, 0.65, 3, 58, 0x252d2d);
  campusBox(
    campus.craneWorldM[0],
    campus.groundY + campus.craneMastHeightM / 2,
    campus.craneWorldM[1],
    1.8,
    campus.craneMastHeightM,
    1.8,
    0x59615f,
  );
  campusBox(
    campus.craneWorldM[0] + 10.8,
    campus.groundY + campus.craneMastHeightM,
    campus.craneWorldM[1] + 4.1,
    47,
    1.15,
    1.15,
    0x59615f,
    -0.36,
  );

  writer.mesh.instanceMatrix.needsUpdate = true;
  if (writer.mesh.instanceColor) writer.mesh.instanceColor.needsUpdate = true;
  writer.mesh.frustumCulled = false;
  writer.mesh.userData.architecturalProfile = {
    campus,
    plaza,
    tower: profile,
  };
  writer.mesh.userData.sourceRole =
    "LoD2-tower-current-2026-forecourt-and-Lehrter-Campus-construction";
  return writer.mesh;
}

/**
 * Block-native Upbeat volume from the same current OSM outline and published
 * 5/11/19-storey height register as the drawn model. The current LoD2 payload
 * predates this building, so without this fill the Minecraft focus lands on an
 * empty plot.
 */
export function createMinecraftUpbeatRecognition(): InstancedMesh {
  const profile = EUROPACITY_PROFILE.upbeat;
  const ring = profile.footprintWorldM;
  const minimumX = Math.min(...ring.map(([x]) => x));
  const maximumX = Math.max(...ring.map(([x]) => x));
  const minimumZ = Math.min(...ring.map(([, z]) => z));
  const maximumZ = Math.max(...ring.map(([, z]) => z));
  const cellM = 3;
  const contains = (x: number, z: number): boolean => {
    let inside = false;
    for (let index = 0, previous = ring.length - 1; index < ring.length;) {
      const [x1, z1] = ring[index];
      const [x2, z2] = ring[previous];
      const crosses =
        z1 > z !== z2 > z && x < ((x2 - x1) * (z - z1)) / (z2 - z1) + x1;
      if (crosses) inside = !inside;
      previous = index;
      index += 1;
    }
    return inside;
  };
  const baseTop = profile.groundY + profile.tierTopHeightsM[0];
  const middleTop = profile.groundY + profile.tierTopHeightsM[1];
  const towerTop = profile.groundY + profile.tierTopHeightsM[2];
  const blocks: ExtrapolatedBlock[] = [];
  for (let x = minimumX + cellM / 2; x < maximumX; x += cellM) {
    for (let z = minimumZ + cellM / 2; z < maximumZ; z += cellM) {
      if (!contains(x, z)) continue;
      const top =
        x >= profile.towerTierEastClipWorldX
          ? towerTop
          : x >= profile.midTierEastClipWorldX
            ? middleTop
            : baseTop;
      const bodyHeight = top - profile.groundY - 1;
      const cellIndex =
        Math.round((x - minimumX) / cellM) + Math.round((z - minimumZ) / cellM);
      blocks.push({
        color: cellIndex % 5 === 0 ? 0x5c7780 : 0x81979b,
        position: [x, profile.groundY + bodyHeight / 2, z],
        size: [cellM - 0.12, bodyHeight, cellM - 0.12],
      });
      blocks.push({
        color: cellIndex % 4 === 0 ? 0xbcc0b3 : 0xd5d4c6,
        position: [x, top - 0.5, z],
        size: [cellM - 0.08, 1, cellM - 0.08],
      });
    }
  }
  blocks.push(...upbeatV166NativeAccents());
  const writer = instancedBoxes("Voxel Upbeat Europacity", blocks.length);
  for (const block of blocks) {
    writer.write(
      new Vector3(...block.position),
      new Vector3(...block.size),
      new Color(block.color),
    );
  }
  writer.mesh.instanceMatrix.needsUpdate = true;
  if (writer.mesh.instanceColor) writer.mesh.instanceColor.needsUpdate = true;
  writer.mesh.frustumCulled = false;
  writer.mesh.userData.architecturalProfile = profile;
  writer.mesh.userData.sourceRole = "OSM-footprint-published-height";
  return writer.mesh;
}

/** Block-native counterpart of the temporary 2026 FUNBOX event park. */
export function createMinecraftFunboxRecognition(): InstancedMesh {
  const profile = NORTHERN_CITY_PROFILE.funbox;
  const colors = [
    0xe84d42, 0xf28a38, 0x367fc8, 0x45a85f, 0x8d62bd, 0xf5c83f,
  ] as const;
  const blocks: ExtrapolatedBlock[] = [];
  const cosine = Math.cos(profile.rotationY);
  const sine = Math.sin(profile.rotationY);
  const at = (localX: number, localZ: number): [number, number] => [
    profile.centerWorldM[0] + localX * cosine + localZ * sine,
    profile.centerWorldM[1] - localX * sine + localZ * cosine,
  ];
  const push = (
    color: number,
    localX: number,
    centerY: number,
    localZ: number,
    size: readonly [number, number, number],
  ): void => {
    const [x, z] = at(localX, localZ);
    blocks.push({ color, position: [x, centerY, z], size: [...size] });
  };

  const zoneDepth = profile.footprintLengthM / profile.sourceZoneCount;
  for (let zone = 0; zone < profile.sourceZoneCount; zone += 1) {
    push(
      colors[zone % colors.length],
      0,
      profile.groundY + 0.5,
      -profile.footprintLengthM / 2 + zoneDepth * (zone + 0.5),
      [profile.footprintWidthM - 2, 1, zoneDepth - 0.25],
    );
  }
  for (const side of [-1, 1]) {
    push(side < 0 ? 0x367fc8 : 0x45a85f, side * 21, profile.groundY + 1.5, 0, [
      2,
      3,
      profile.footprintLengthM,
    ]);
    if (side < 0) {
      push(0xf5c83f, 0, profile.groundY + 1.5, side * 47, [
        profile.footprintWidthM,
        3,
        2,
      ]);
    } else {
      push(0xf5c83f, -15.5, profile.groundY + 1.5, 47, [13, 3, 2]);
      push(0xe84d42, 15.5, profile.groundY + 1.5, 47, [13, 3, 2]);
    }
  }

  // Five stepped turrets and the published five-metre slide stay unmistakably
  // cubic while preserving the day model's placement and colour hierarchy.
  for (const [index, [localX, localZ]] of [
    [-17, -42],
    [15.5, -39],
    [-17.5, 20],
    [16, 13],
    [15, 37],
  ].entries()) {
    push(
      colors[(index + 2) % colors.length],
      localX,
      profile.groundY + 3,
      localZ,
      [4.5, 5, 4.5],
    );
    push(
      colors[(index + 5) % colors.length],
      localX,
      profile.groundY + 6,
      localZ,
      [5.5, 1, 5.5],
    );
    push(
      colors[(index + 5) % colors.length],
      localX,
      profile.groundY + 7,
      localZ,
      [3.2, 1, 3.2],
    );
    push(
      colors[(index + 5) % colors.length],
      localX,
      profile.groundY + 8,
      localZ,
      [1.4, 1, 1.4],
    );
  }
  for (let step = 0; step < 5; step += 1) {
    push(
      step % 2 === 0 ? 0x45a85f : 0xf5c83f,
      -10.5,
      profile.groundY + 1 + step * 0.5,
      -23 - step * 4.2,
      [14, 1 + step, 4.1],
    );
  }
  for (let row = 0; row < 3; row += 1) {
    for (let column = 0; column < 5; column += 1) {
      push(
        colors[(row + column) % 3],
        -12 + column * 5.8,
        profile.groundY + 2,
        6 + row * 5.2,
        [1.5, 3, 1.5],
      );
    }
  }
  for (const [localX, localZ] of [
    [-8, -10],
    [-3, -5],
    [-8, 0],
    [-13, -5],
  ] as const) {
    push(0xf5c83f, localX, profile.groundY + 1.4, localZ, [3, 1.8, 3]);
  }
  // Stepped blocks keep the photographed reception dome legible in Minecraft
  // without changing the full/mobile deterministic payload.
  for (const [level, width, depth] of [
    [0, profile.entranceDomeWidthM, 12],
    [1, 17, 10],
    [2, 15, 8.5],
    [3, 12, 7],
    [4, 9, 5.5],
    [5, 6, 4],
    [6, 3, 2.2],
  ] as const) {
    push(
      level === 4 ? 0x55b56d : 0x45a85f,
      -5.6,
      profile.groundY + 1.5 + level,
      43.1,
      [width, level === 0 ? 3 : 1, depth],
    );
  }
  for (const localX of [-9.4, -2.1]) {
    push(0x40515c, localX, profile.groundY + 4.75, 49.4, [3.6, 2, 0.5]);
  }
  const hoardingColors = [
    0xf3efd0, 0xd595ad, 0x8d62bd, 0xf3efd0, 0xd595ad, 0x367fc8,
  ] as const;
  for (let panel = 0; panel < profile.entranceHoardingPanelCount; panel += 1) {
    push(
      hoardingColors[panel],
      -19.05 + panel * 3.35,
      profile.groundY + 1.5,
      52.25,
      [3.18, 3, 0.7],
    );
  }
  for (const localX of [2.2, 6.5]) {
    push(0x40515c, localX, profile.groundY + 1.75, 52.4, [0.5, 3.5, 0.5]);
  }
  push(0xd595ad, 4.35, profile.groundY + 3.5, 52.4, [4.8, 0.5, 1]);
  push(0xf3efd0, 13, profile.groundY + 1.7, 53.25, [8.2, 3.4, 4.6]);
  push(0x40515c, 13, profile.groundY + 2.15, 55.75, [4, 1.2, 0.5]);
  push(0x8d62bd, 13, profile.groundY + 3.7, 53.25, [8.8, 0.5, 5.1]);
  push(0xd595ad, 13, profile.groundY + 1.35, 56, [5.4, 0.3, 0.8]);

  const writer = instancedBoxes("Voxel FUNBOX event park", blocks.length);
  for (const block of blocks) {
    writer.write(
      new Vector3(...block.position),
      new Vector3(...block.size),
      new Color(block.color),
      profile.rotationY,
    );
  }
  writer.mesh.instanceMatrix.needsUpdate = true;
  if (writer.mesh.instanceColor) writer.mesh.instanceColor.needsUpdate = true;
  writer.mesh.frustumCulled = false;
  writer.mesh.userData.architecturalProfile = profile;
  writer.mesh.userData.sourceRole = "temporary-event-presentation";
  return writer.mesh;
}

/** Standalone callers first await preloadAltMitteNativeV169Source(). */
export function createMinecraftVoxelWorld(
  payload: VoxelPayload,
  toneLookup?: ColumnToneLookup | null,
  tunnel?: TunnelPortalCourseInput | null,
  options: MinecraftVoxelWorldOptions = {},
): Group {
  return finishSteps(
    buildMinecraftVoxelWorldSteps(
      new Group(),
      payload,
      toneLookup,
      tunnel,
      options,
    ),
  );
}

/** The caller owns the unpublished root, including cleanup after cancellation. */
export function* buildMinecraftVoxelWorldSteps(
  group: Group,
  payload: VoxelPayload,
  toneLookup?: ColumnToneLookup | null,
  tunnel?: TunnelPortalCourseInput | null,
  options: MinecraftVoxelWorldOptions = {},
): Generator<void, Group> {
  assertAltMitteNativeV169SourceReady();
  group.name = "Minecraft voxel world (LoD2 + OSM + official tree points)";
  const reportBuildStep = (completed: number) => options.onBuildProgress?.(completed, 6);
  reportBuildStep(0);
  const mobileDetail = options.detailProfile === "mobile";
  // Complete owners precede the resident native Podewil correction as well.
  const fidelityV288 = prepareRequiredFidelityV288({buildings:options.sourcePrisms ?? []}, payload, true, false, mobileDetail, options.neighbourhoodV300===true, options.districtCourtDetailsV333===true);
  group.add(fidelityV288.root);
  if(options.wilhelmHousingV324)yield*createWilhelmHousingRuntimeV324Steps(group,options.sourcePrisms??[],payload,true,mobileDetail,preparedWilhelmHousingNativeSourceV324());
  if(options.wilhelmStreetFrontsV325){
    yield*createWilhelmStreetFrontsRuntimeV325Steps(group,options.sourcePrisms??[],payload,true,mobileDetail,preparedWilhelmHousingNativeSourceV324());
    const groundAt=worldGroundSampler(payload),furniture=createWilhelmStreetFurnitureV325(true,undefined,(x,z)=>groundAt(x,z)??NaN);
    if(furniture)group.add(furniture);
  }
  const cell = payload.cell_m;
  const parisMoskauV354 = prepareParisMoskauV354(options.sourcePrisms ?? [], true, payload);
  if (parisMoskauV354) group.add(parisMoskauV354.group);
  // Buildings/trees carry ABSOLUTE cell indices; ground runs are grid
  // offsets (see the payload origin note): cell (x_idx, z_idx) spans
  // world x in [x_idx*cell, x_idx*cell + cell).
  const worldXAbs = (xIdx: number, span = 1): number =>
    (xIdx + span / 2) * cell;
  const worldZAbs = (zIdx: number): number => (zIdx + 0.5) * cell;
  const center = new Vector3();
  const size = new Vector3();
  const insideTunnelApproach = tunnel
    ? createTunnelPortalApproachTester(tunnel, cell / Math.SQRT2)
    : null;
  const parkGround = smoothGroundTopSampler(payload);
  group.add(createMinecraftExtrapolatedWorld());
  yield;
  const monbijouGroundCell = options.includeLegacyMonbijou === false
    ? createMonbijouGroundCellTesterV231(payload) : () => false;
  const groundSlabs = yield* createGroundSlabsSteps(restoreHumboldthafenWaterV369(payload), "Voxel ground runs", CLASS_SHADES, {
      parkRelief: "native",
      terrainOverride: {
        bounds: SPREEBOGEN_BANK_BOUNDS,
        // Leave the native paving surface visible above its terrain backing.
        topAt: (x, z) => {
          if (!isSpreebogenRasterReplacementAt(x, z, 0)) return null;
          const sourceTop = parkGround(x / cell - payload.grid.min_x_idx, z / cell - payload.grid.min_z_idx);
          return spreebogenTerrainYAt(x, z, sourceTop) - 0.24;
        },
      },
      // The northern harbour staircase below is rebuilt from the same exact
      // predicate in one block-native detail mesh. Suppressing it here first
      // prevents coincident DGM slabs and Schrägufer blocks from flickering.
      skipAtWorld: (x, z) =>
        Boolean(
          (cell === 4 && stelenfeldOwnsGroundCell(x,z)) ||
          pointInUnterDenLindenEntranceRegion(x,z) ||
          isBebelLibraryGroundCell(x, z) ||
          insideTunnelApproach?.(x, z) ||
          isNorthernHumboldthafenReplacementCell(x, z),
        ),
      skipBridgeAtWorld: (x, z) => monbijouGroundCell(x, z) || isBundestagSpreeBridgeGroundCell(x, z) || sandkrugDeckContains(x, z),
    });
  restoreJamesSimonGroundOwnership(groundSlabs, payload);
  restoreHbfNorthRailGroundOwnership(groundSlabs, payload);
  restoreGrosserSternGatehouseGroundOwnership(groundSlabs);
  tintSintiRomaNativeWaterV256(groundSlabs);
  cutUbahnGroundSlabsV281(groundSlabs, true);
  markHbfForecourtFinishV354(groundSlabs, true);
  group.add(groundSlabs);
  reportBuildStep(1);
  yield;
  // Own every completed result immediately in the unpublished staged root.
  // Failure or cancellation can dispose it before any later fallible step.
  // Complete all six independent station rail courses and the five-level
  // interior before the legacy signature retires its exact four coarse cues.
  // Both remain owned by this unpublished staged root until admission succeeds.
  group.add(createHbfInteriorV291({ native: true, ...HBF_CIRCULATION_V291.frame }));
  const parliamentInteriorsV295 = options.parliamentInteriorsV295 === true && parliamentSourceOwnersAdmittedV295(options.sourcePrisms);
  if (parliamentInteriorsV295) group.add(createParliamentInteriorsV295({ native: true }));
  group.userData.parliamentInteriorsV295 = parliamentInteriorsV295;
  const architecturalV287 = createMinecraftArchitecturalLandmarks({ hbfRetailV292: true, parliamentInteriorsV295 });
  group.add(architecturalV287);
  group.add(createHbfNativeMovingFixturesV291());
  const photoAdmissionV287 = matchesNativeChancellerySourceV287(payload) && admitsChancelleryPhotoNativeV287(architecturalV287);
  const northApproachV287 = createHbfNorthApproach((x, z) => parkGround(
    x / cell - payload.grid.min_x_idx, z / cell - payload.grid.min_z_idx,
  ), true, { chancelleryPhotoV287: photoAdmissionV287 });
  group.add(northApproachV287);
  if (photoAdmissionV287 && !applyChancelleryPhotoNativeV287(architecturalV287, northApproachV287.userData.chancelleryPhotoV287)) throw new Error("Incomplete Chancellery photo ownership transaction");
  yield;
  group.add(createMinecraftSpreebogenPark(payload, { mobileLike: mobileDetail }));
  yield;
  group.add(createMinecraftHumboldthafenDetails(payload));
  group.add(createMinecraftZollpackhofDetails());
  group.add(createMinecraftKonradAdenauerHaus());
  yield;
  // Reappend the already-owned staged model at its original final child slot.
  group.add(architecturalV287);
  yield;
  group.add(createEmbassyGateV264(true), createUsEmbassyV412(true), createDzBankSouthV413(true));
  yield;
  group.add(createMinecraftPariserPlatzArchitecture({ includeLegacyFrenchFlags: false }));
  group.add(createHotelAdlonWingsV412(true));
  group.add(createMinecraftSonyCenterSurroundings());
  group.add(createLegolandEntranceV216(true));
  group.add(createMinecraftWilhelmStresemannDetails());
  yield;
  group.add(createAlterDessauerMonument(true));
  yield;
  group.add(createMallAndVosspalaisDetails({ minecraft: true }), createMallWestForecourtV385(true));
  yield;
  group.add(createLeipzigerPerimeterFacades(true));
  yield;
  group.add(createMinecraftPotsdamerMinistryArchitecture());
  yield;
  group.add(createBikiniBerlin(true));
  yield;
  group.add(createMinecraftMoabitGuardHouses());
  group.add(createMinecraftUlapQuarter());
  group.add(createUlapPark((x, z) => parkGround(x / cell - payload.grid.min_x_idx, z / cell - payload.grid.min_z_idx), true));
  yield;
  if (options.reserveBreitscheidChurch) {
    const mount = new Group();
    mount.name = "Breitscheidplatz early church mount";
    group.add(mount);
  } else {
    group.add(createMinecraftGedaechtniskirche());
  }
  yield;
  group.add(createMinecraftEuropaCenter());
  group.add(createWeltkugelV281(true));
  yield;
  group.add(createMinecraftBreitscheidTowers());
  yield;
  group.add(createMinecraftWestSquaresV163());
  yield;
  group.add(createMinecraftEastSquaresV163());
  yield;
  group.add(createMinecraftHackescherMarktV163());
  yield;
  group.add(createMinecraftGrosserSternGatehousesV164(mobileDetail));
  yield;
  group.add(createMinecraftCafeNeuerSeeV164());
  yield;
  group.add(createAlexanderNorthWithJonassV378(true));
  yield;
  group.add(createMinecraftCityWestCinemasV166());
  yield;
  group.add(createMinecraftMoabitJusticeV166());
  yield;
  group.add(createMinecraftMitteHeritageV166(options.includeLegacyMonbijou === false));
  yield;
  group.add(createMinecraftKosmosV166());
  yield;
  group.add(createMinecraftNeueSynagogeV167());
  yield;
  group.add(createMinecraftTachelesV167());
  yield;
  group.add(createMinecraftMonbijouBathV167());
  yield;
  group.add(createMinecraftHumboldtMainV168Details());
  yield;
  group.add(createMinecraftTeehausRuinV168());
  yield;
  group.add(createMinecraftTuWaterV168());
  yield;
  group.add(createMinecraftBndHeadquartersV174());
  yield;
  if (options.currentSitesV311) {
    const treptowModelV317 = createTreptowWaterfrontV317(true);
    group.add(treptowModelV317);
    group.userData.hasTreptowWaterfrontV317 = () => treptowModelV317.parent === group && hasCompleteTreptowWaterfrontV317(treptowModelV317, true);
    yield;
    group.add(createReichstagLawnV318(worldGroundSampler(payload), true));
    group.add(createCivicGardenReliefV341(worldGroundSampler(payload), true));
    yield;
    group.add(createLindenEastContextV315(true));
    yield;
    group.add(createDomEastHousingV318(true));
    yield;
    group.add(createKarlMarxPlacesV316(true));
    group.userData.karlMarxPlacesSolidAtV316 = karlMarxPlacesSolidAtV316;
    yield;
    group.add(createBndPublicArtV314(true));
    const fountain = createNativeOttoWeidtFountainV314(payload);
    if (fountain) group.add(fountain);
    yield;
    group.add(createEuropacityRailV313(payload, true));
    group.userData.perlebergerRoadFloorAtV313 = perlebergerRoadFloorAtV313;
    yield;
    group.add(createNorthContextV312(true));
    group.userData.northContextSolidAtV312 = northContextSolidAtV312;
    yield;
  }
  group.add(createMinecraftWeinbergPlaygroundV174());
  yield;
  group.add(createMinecraftZionskirchplatzV175());
  yield;
  group.add(createMinecraftZionskircheV174());
  yield;
  group.add(createMinecraftBerlinWallMemorialV174());
  yield;
  group.add(yield* buildMinecraftAltMitteCoreV169Steps({ bndPublicArtV314:options.currentSitesV311, neighbourhoodV300:options.neighbourhoodV300===true,westKiezV302:fidelityV288.westKiez, littenStadthausV297:fidelityV288.littenStadthaus, wallGalleryV298:fidelityV288.wallGallery, golgathaV270: options.golgathaV270, tachelesFrontsV270: options.tachelesFrontsV270, northernSitesV266: options.northernSitesV266, chariteBridgesV265: options.chariteBridgesV265, schlossplatzV239: options.includeLegacySchlossplatzEnvelopes === false, staatsoperV240: options.staatsoperV240 === true, architectureV241: options.architectureV241 === true }));
  reportBuildStep(2);
  yield;

  group.add(createMinecraftZooGroundsV165(true));
  yield;
  group.add(createMinecraftKranzlerV165());
  yield;
  group.add(createMinecraftZooStationV165());
  yield;
  group.add(createMinecraftHuthmacherHaus());
  yield;
  group.add(createMinecraftSpanishEmbassyV164({ mobileLike: mobileDetail }));
  yield;
  group.add(createMinecraftSpreeMuseumDetails());
  group.add(createMinecraftUnterDenLindenDetails({ includeLegacyAeroflot: false, includeLegacyBritishCollage: false }));
  yield;
  group.add(createMinecraftGendarmenmarktShells());
  group.add(createMinecraftGendarmenmarktArchitecture());
  yield;
  group.add(createMinecraftGendarmenmarktPerimeterShells());
  yield;
  group.add(createGendarmenmarktPerimeterFacades(true, { includeLegacyQuartier206Facade: false }));
  group.add(createNeueWache(true));
  group.add(createGorkiBuilding(true));
  group.add(createGripsHansaplatz(true));
  yield;
  group.add(createGymnasiumTiergartenNeubau(true));
  yield;
  group.add(createHansaplatzBlockStreets(payload));
  yield;
  group.add(createUnterDenLindenBlockStreets(payload));
  yield;
  group.add(createBehren42Architecture(true));
  group.add(createMinecraftKomischeOperSourceGeometry());
  yield;
  group.add(createDhmArchitecture(true));
  yield;
  group.add(createMinecraftEastCivicArchitecture({ refineForeignOffice: options.refineForeignOffice }));
  yield;
  group.add(createMinecraftRussianEmbassySourceGeometry({ mobileLike: options.detailProfile === "mobile" }));
  yield;
  group.add(createSchlossEastOutlines(true, ["stationBase", "stationHall"]));
  yield;
  group.add(createMinecraftFernsehturmArchitecture(options.detailProfile === "mobile"));
  yield;
  group.add(createMinecraftAlexanderCivicArchitecture(options.detailProfile === "mobile"));
  yield;
  group.add(createMinecraftAlexanderPublicRealm(options.detailProfile === "mobile"));
  yield;
  group.add(createSchlossEastStreets(payload, true));
  yield;
  group.add(createMinecraftUnterDenLindenEntrances());
  yield;
  group.add(createMinecraftPalacesAndFriedrich());
  yield;
  group.add(createMinecraftJamesSimonArchitecture());
  yield;
  group.add(createMinecraftSchlossNaturkundeShells());
  group.add(createMinecraftSchlossNaturkundeFacades());
  yield;
  group.add(createSpreeRailings(payload, true));
  yield;
  group.add(createMinecraftBebelplatzBuildingShells());
  group.add(createMinecraftBebelplatzFacades(payload));
  group.add(createMinecraftHedwigCathedral(payload));
  yield;
  group.add(createMinecraftAbgeordnetenhausDetails(options.detailProfile ?? "full", { parliamentInteriorsV295 }));
  group.add(createMinecraftGropiusBauDetails(options.detailProfile ?? "full"));
  group.add(createMinecraftTipiAmKanzleramt());
  yield;
  group.add(createMinecraftInvalidenfriedhofDetails({ mobileLike: options.detailProfile === "mobile" }));
  group.add(createMinecraftBrechtMemorial());
  group.add(createBebelplatzMemorial(payload, true));
  group.add(createTiergartenLiteraryMemorialsMinecraft());
  group.add(createComposerMemorialMinecraft());
  group.add(createMinecraftSovietMemorial(options.detailProfile ?? "full"));
  group.add(createWagnerMemorialMinecraft());
  yield;
  group.add(
    createMoabitPrisonMemorialParkMinecraft(options.detailProfile ?? "full"),
  );
  group.add(
    createWeidendammerBridgeMinecraft(
      options.detailProfile ?? "full",
      payload.water_top_y_m,
    ),
  );
  group.add(createMinecraftHamburgerBahnhofRecognition());
  group.add(
    createMinecraftSocialCourtRecognition(options.detailProfile ?? "full"),
  );
  group.add(createMinecraftBerlinModernRecognition());
  group.add(createMinecraftEinzEuropaplatzRecognition());
  group.add(createMinecraftUpbeatRecognition());
  group.add(createMinecraftFunboxRecognition());
  group.add(createMinecraftHistoricParkBridges(worldGroundSampler(payload)));
  yield;

  group.add(createMinecraftHbfBearingSupports(worldGroundSampler(payload)));
  if (hasNativeHumboldthafenV369(payload)) {
    group.add(createHumboldthafenRailV369(HBF_CIRCULATION_V291.frame.anchorWorld[1] + 10.35, payload.water_top_y_m, true));
    yield;
  }
  group.add(createMinecraftMuseumLenneArchitecture(options.sourcePrisms ? { buildings: options.sourcePrisms.map(p => ({...p,class:0})) } : undefined, {voxels:payload,mobileLike:options.detailProfile === "mobile"}));
  yield;
  group.add(createMinecraftConcertHalls());
  yield;
  group.add(createMinecraftKulturforumMuseums());
  group.add(createMinecraftNordicAndKasV246());
  group.add(createNativeRobertKochV246(payload));
  group.add(createLuisenCorridorArchitecture({ sourcePrisms: options.sourcePrisms, minecraft: true, mobileLike: options.detailProfile === "mobile", voxels: payload }));
  group.add(createKalkscheuneFacadesV218(true));
  group.add(createMinecraftBoellStiftungArchitecture(undefined, { mobileLike: options.detailProfile === "mobile", voxels: payload }));
  group.add(createMinecraftBundesratArchitecture(undefined, { mobileLike: options.detailProfile === "mobile", voxels: payload }));
  group.add(createMinecraftRohwedderHausArchitecture(undefined, { mobileLike: options.detailProfile === "mobile", voxels: payload }));
  group.add(createMinecraftBismarckMoltkeMonuments({ mobileLike: options.detailProfile === "mobile" }));
  group.add(createMinecraftBellevueArchitecture(undefined, { mobileLike: options.detailProfile === "mobile", voxels: payload }));
  group.add(createMinecraftFiftyHertzArchitecture({ mobileLike: options.detailProfile === "mobile" }));
  group.add(createEuropacityArchitecture({ sourcePrisms: options.sourcePrisms, mobileLike: options.detailProfile === "mobile", minecraft: true, voxels: payload, fineReliefV341: true }));
  yield;
  group.add(createMinecraftFriedrichstrasseArchitecture({ sourcePrisms: options.sourcePrisms, mobileLike: options.detailProfile === "mobile", voxels: payload }));
  yield;
  group.add(createMinecraftMuseumTriadArchitecture({ mobileLike: options.detailProfile === "mobile" }));
  yield;
  group.add(createMinecraftDomAltesMuseum({ mobileLike: options.detailProfile === "mobile" }));
  yield;
  group.add(createMinecraftDbTowerArchitecture({ mobileLike: options.detailProfile === "mobile" }));
  yield;
  group.add(createMinecraftTopographyTerrorArchitecture({ mobileLike: options.detailProfile === "mobile" }));
  group.add(createMinecraftSachsenAnhaltFacade({ voxels: payload, mobileLike: options.detailProfile === "mobile" }));
  if (options.sourcePrisms) group.add(createNativeStateRepresentationsV321(options.sourcePrisms, payload));
  group.add(createMinecraftDeutschesTheater(undefined, { mobileLike: options.detailProfile === "mobile", voxels: payload }));
  yield;
  const harbourBuildingColumnAt = createHumboldthafenBuildingColumnTester(options.sourcePrisms);
  const chariteBuildingColumnAt = createHistoricChariteColumnTester(options.sourcePrisms ?? []);
  const historicCampusColumnAt = createChariteHistoricFacadeColumnTester(options.sourcePrisms ?? []);
  const historicCampusIds = new Set((options.sourcePrisms ?? [])
    .filter(part => MINECRAFT_CHARITE_HISTORIC_SHELL_IDS.has(part.id)).map(part => part.id));
  const sourcePrismPayload = { buildings: (options.sourcePrisms ?? []).filter(p => PARLIAMENT_ARCHITECTURE_IDS.has(p.id)).map(p => ({ ...p, class: 0 })), classes: [], schema_version: 1 };
  if (options.includeLegacyMuseumFront === false) group.add(createChariteCampusV265(true));
  group.add(createMinecraftHistoricCharite(options.sourcePrisms ?? [], options.detailProfile ?? "full", false, { includeLegacyMuseumFront: options.includeLegacyMuseumFront }));
  yield;
  group.add(createMinecraftChariteHistoricFacades({ buildings: options.sourcePrisms ?? [] }, options.detailProfile ?? "full"));
  group.add(createMinecraftParliamentArchitecture(sourcePrismPayload, { mobileLike: options.detailProfile === "mobile", voxels: payload }));
  group.add(createHumboldthafenBuildingDetails(options.sourcePrisms ? { buildings: options.sourcePrisms } : undefined, { minecraft: true, mobileLike: options.detailProfile === "mobile" }));
  group.add(createMinecraftEconomicMinistryDetails(undefined, { mobileLike: options.detailProfile === "mobile" }));
  yield;
  // Publish the complete independent south hall before only its immutable
  // coarse tuples yield. A changed/ambiguous source retains the old world.
  group.userData.courtsParkV293=fidelityV288.courtsPark;
  group.userData.districtCourtDetailsV333=options.districtCourtDetailsV333===true;
  group.userData.southFidelityV294=fidelityV288.southFidelity;
  let neukoellnAdmissionV305=applyNeukoellnLegacyV227V305(group,true,options.neighbourhoodV300===true,fidelityV288.neukoellnModel);
  group.userData.prepareNeukoellnLegacyV305=()=>{
    neukoellnAdmissionV305=applyNeukoellnLegacyV227V305(group,true,options.neighbourhoodV300===true,fidelityV288.neukoellnModel);
    return neukoellnAdmissionV305;
  };
  group.userData.hasNeukoellnLandmarksV305=()=>{
    const live=!!fidelityV288.neukoellnModel&&fidelityV288.neukoellnModel.parent===fidelityV288.root&&fidelityV288.root.parent===group&&fidelityV288.root.visible&&fidelityV288.neukoellnModel.visible&&hasCompleteNeukoellnLandmarksV305(fidelityV288.neukoellnModel,true);
    if(live!==neukoellnAdmissionV305){applyNeukoellnLegacyV227V305(group,true,live,fidelityV288.neukoellnModel);neukoellnAdmissionV305=live;}
    return live;
  };
  group.userData.moabitMitteV300=fidelityV288.moabitMitte;group.userData.westKiezV302=fidelityV288.westKiez;
  group.userData.littenStadthausV297=fidelityV288.littenStadthaus;
  group.userData.wallGalleryV298=fidelityV288.wallGallery;
  group.userData.parliamentaryDiningV296=fidelityV288.parliamentaryDining;
  group.userData.waterfrontV296=fidelityV288.waterfront;
  applyDiningAuthoredOpeningsV296(group,true,fidelityV288.parliamentaryDining);
  applyWaterfrontParkOpeningsV296(group,true,fidelityV288.waterfront);
  applyWaterfrontAuthoredOpeningsV296(group,true,fidelityV288.waterfront);
  restoreFidelityGroundSlabsV296(groundSlabs,{native:true,dining:fidelityV288.parliamentaryDining,waterfront:fidelityV288.waterfront});
  group.userData.chancelleryCanopySourceV289 = fidelityV288.chancelleryCanopy;
  group.userData.historicDomV288 = fidelityV288.historicDom;
  group.userData.potsdamerCorridorV288 = fidelityV288.potsdamerCorridor;
  const northPavilion = options.potsdamerPavilions === true
    ? preparePotsdamerNorthPavilionNative(options.sourcePrisms, payload) : null;
  let potsdamerStationPhoto = preparePotsdamerSouthStationPhotoTransfer(options.sourcePrisms, payload, northPavilion !== null);
  if (northPavilion && !potsdamerStationPhoto) {
    northPavilion.group.traverse(object => {
      if (object instanceof Mesh) {
        object.geometry.dispose();
        for (const material of new Set([object.material, object.userData.dayMaterial, object.userData.nightMaterial])) material?.dispose();
      }
    });
    potsdamerStationPhoto = preparePotsdamerSouthStationPhotoTransfer(options.sourcePrisms, payload);
  }
  const connectedPavilions = northPavilion !== null && potsdamerStationPhoto !== null;
  if (potsdamerStationPhoto) group.add(potsdamerStationPhoto.group);
  if (connectedPavilions) group.add(northPavilion!.group);
  group.userData.potsdamerPavilionShells = connectedPavilions;
  // Navigation may opt into the measured cap only after this complete native
  // family has actually been attached to the unpublished world.
  group.userData.potsdamerStationPhoto = Boolean(potsdamerStationPhoto);
  yield;
  const weltkugelColumnAt = createWeltkugelColumnTesterV281(options.sourcePrisms, cell);
  const sonyRoofColumnTopAt = createSonyRoofColumnTopAt(options.sourcePrisms);
  const aegColumnAt = options.architectureV241
    ? createAEGCampusCoreColumnTesterV241(options.sourcePrisms, cell) : () => false;
  const townhallColumnAt = options.includeLegacyTownhallEnvelopes === false
    ? createTownhallCoreColumnTesterV227(options.sourcePrisms, cell) : () => false;
  const districtCourtColumnAt = options.includeLegacyDistrictCourtEnvelopes === false
    ? createDistrictCourtCoreColumnTesterV229(options.sourcePrisms, cell) : () => false;
  const fritzArenaColumnAt = fritzArenaColumnsV390(options.sourcePrisms, cell);
  const weddingRoofColumnAt = options.includeLegacyWeddingStationRoof === false
    ? createWeddingRoofCoreColumnTesterV229(options.sourcePrisms, cell) : () => false;
  const schlossColumnAt = options.includeLegacySchlossplatzEnvelopes === false
    ? createSchlossplatzColumnTesterV239(options.sourcePrisms, cell) : () => false;
  const colonnadeColumnAt = options.includeLegacyColonnadesEnvelopes === false
    ? createColonnadesCoreColumnTesterV231(options.sourcePrisms, cell) : () => false;
  const tachelesFrontColumnAt = options.tachelesFrontsV270
    ? createTachelesFrontColumnTesterV270(options.sourcePrisms, cell) : () => false;
  const surveyedZooColumnAt = options.zooWestV276 ? createZooWestColumnTesterV379(options.sourcePrisms, cell) : () => false;
  const zooWestColumnAt = options.zooWestV276 ? createZooWestColumnTesterV276(options.sourcePrisms, cell) : () => false;
  const zooHouseColumnAt = options.zooHousesV282 ? createZooHouseColumnTesterV282(options.sourcePrisms, cell) : () => false;
  const replacesCandelabra = options.charlottenburgerTorV379 && cell === 4 && charlottenburgerCandelabrumSourcePairV379(options.sourcePrisms);
  const kanzelColumnAt = options.verkehrskanzelV276 ? createVerkehrskanzelColumnTesterV276(options.sourcePrisms, cell) : () => false;
  const bayerCampusColumnAt = options.bayerCampusV277 ? createBayerCampusColumnTesterV277(options.sourcePrisms, cell) : () => false;
  const lehrterColumnAt = options.lehrterV277 ? createLehrterColumnTesterV277(options.sourcePrisms, cell) : () => false;
  const rkiMoabitColumnAt = options.rkiMoabitV277 ? createRkiMoabitColumnTesterV277(options.sourcePrisms, cell) : () => false;
  const steppengartenColumnAt = options.steppengartenShelterV283
    ? createSteppengartenShelterColumnTesterV283(options.sourcePrisms, cell) : () => false;
  const werkhofColumnAt = options.tiergartenWerkhofV275
    ? createTiergartenWerkhofColumnTesterV275(options.sourcePrisms, cell) : () => false;
  const operaTheatresColumnAt = options.operaTheatresV274
    ? createOperaTheatresColumnTesterV274(options.sourcePrisms, cell) : () => false;
  const technikmuseumColumnAt = options.technikmuseumV272
    ? createTechnikmuseumColumnTesterV272(options.sourcePrisms, cell) : () => false;
  const moabitChurchColumnAt = options.moabitLandmarksV269
    ? createMoabitLandmarkColumnTesterV269(options.sourcePrisms, cell) : () => false;
  const anhalterColumnAt = options.tempodromAnhalterV266
    ? createAnhalterColumnTesterV266(options.sourcePrisms, cell) : () => false;
  const campusCanopyColumnAt = options.northernSitesV266
    ? createCampusCanopyColumnTesterV266(options.sourcePrisms, cell) : () => false;
  const chariteBridgeColumnAt = options.chariteBridgesV265
    ? createChariteBridgeColumnTesterV265(options.sourcePrisms, cell) : () => false;
  reportBuildStep(3);
  const visibleBuildingColumns = new VoxelColumnRuns();
  const parliamentOriginalColumnsV295 = new Map<string,VoxelBuildingColumn>();
  const nordbahnhofColumnCuts = new Map<number, readonly import("./HbfGeometryOpeningsV291").HbfOpeningV291[]>();
  const nordbahnhofColumnKey = (x: number, z: number) => x * 65536 + z;
  const diningColumnCutsV296=createDiningColumnOpeningsV296((options.sourcePrisms??[]) as readonly DiningPrismV296[],cell,fidelityV288.parliamentaryDining);
  const diningOriginalColumnsV296=new Map<string,VoxelBuildingColumn>();
  const waterfrontColumnCutsV296=createWaterfrontColumnOpeningsV296((options.sourcePrisms??[]) as readonly WaterfrontPrismV296[],cell,fidelityV288.waterfront);
  const waterfrontOriginalColumnsV296=new Map<string,VoxelBuildingColumn>();
  const ritzRoofTop = cell === 4 && options.sourcePrisms ? ritzNativeRoofHeightsV385(options.sourcePrisms) : undefined;
  const ritzCanopy = hasRitzCanopyColumnsV385(payload) && options.sourcePrisms?.some(isRitzCanopyV385);
  if (ritzCanopy) group.add(createRitzCanopyV385(true));
  let visitedColumns = 0;
  for (const [xIdx, zIdx, y0dm, y1dm, classId] of voxelBuildingColumns(
    payload,
  )) {
    if (visitedColumns++ % 1024 === 0) yield;
    if (ritzCanopy && isRitzCanopyColumnV385(xIdx,zIdx,y0dm,y1dm,classId)) continue;
    if (cell === 4 && replacesSteleColumn(xIdx,zIdx,y0dm,y1dm,classId)) continue;
    if (cell === 4 && isMehringplatzReplacementColumnV383(xIdx,zIdx,y0dm,y1dm,classId)) continue;
    if (parisMoskauV354?.replacesColumn(xIdx,zIdx,y0dm,y1dm,classId)) continue;
    const stationCuts = options.nordbahnhofCuts?.(xIdx, zIdx, y0dm, y1dm, classId);
    if (stationCuts?.length) nordbahnhofColumnCuts.set(nordbahnhofColumnKey(xIdx, zIdx), stationCuts);
    if(waterfrontColumnCutsV296(xIdx,zIdx,y0dm,y1dm,classId).length)waterfrontOriginalColumnsV296.set(`${xIdx},${zIdx}`,[xIdx,zIdx,y0dm,y1dm,classId]);
    if(diningColumnCutsV296(xIdx,zIdx,y0dm,y1dm,classId).length)diningOriginalColumnsV296.set(`${xIdx},${zIdx}`,[xIdx,zIdx,y0dm,y1dm,classId]);
    if (parliamentInteriorsV295 && parliamentNativeColumnAdmittedV295(xIdx,zIdx,y0dm,y1dm,classId)) parliamentOriginalColumnsV295.set(`${xIdx},${zIdx}`,[xIdx,zIdx,y0dm,y1dm,classId]);
    if (fidelityV288.moabitMitte && isMoabitMitteV300OldNativeColumn([xIdx,zIdx,y0dm,y1dm,classId])) continue;
    if (fidelityV288.westKiez && isWestKiezV302OldNativeColumn([xIdx,zIdx,y0dm,y1dm,classId])) continue;
    if (fidelityV288.chancelleryCanopy && isChancelleryCanopyOldColumnV289([xIdx,zIdx,y0dm,y1dm,classId])) continue;
    if (fidelityV288.historicDom && isBerlinHistoricDomColumnV288(xIdx,zIdx,y0dm,y1dm,classId)) continue;
    if (fidelityV288.potsdamerCorridor && isPotsdamerCorridorOldNativeColumnV288([xIdx,zIdx,y0dm,y1dm,classId])) continue;
    if (potsdamerStationPhoto?.replacesColumn(xIdx, zIdx, y0dm, y1dm, classId) ||
        connectedPavilions && xIdx >= 67 && xIdx <= 73 && zIdx >= 250 && zIdx <= 256 &&
        northPavilion!.replacesColumn(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (tachelesFrontColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (zooWestColumnAt(xIdx, zIdx, y0dm, y1dm, classId) || surveyedZooColumnAt(xIdx,zIdx,y0dm,y1dm,classId)) continue;
    if (zooHouseColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (replacesCandelabra && isCharlottenburgerCandelabrumCellV379(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (kanzelColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (steppengartenColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (werkhofColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (bayerCampusColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (lehrterColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (rkiMoabitColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (operaTheatresColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (technikmuseumColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (weltkugelColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (moabitChurchColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (anhalterColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (campusCanopyColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (chariteBridgeColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (schlossColumnAt(worldXAbs(xIdx), worldZAbs(zIdx), y0dm, y1dm, classId)) continue;
    if (aegColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (fritzArenaColumnAt(xIdx,zIdx,y0dm,y1dm,classId)) continue;
    if (colonnadeColumnAt(xIdx, zIdx, y0dm, y1dm, classId) || townhallColumnAt(xIdx, zIdx, y0dm, y1dm, classId) || districtCourtColumnAt(xIdx, zIdx, y0dm, y1dm, classId) || weddingRoofColumnAt(xIdx, zIdx, y0dm, y1dm, classId)) continue;
    if (!(
      !uraniaArcV206SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !isCentralSitesV200FalseColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !isCentralSitesV200ReplacedColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !isBendlerblockV202ReplacedColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !isPergamonPanoramaV202ReplacementColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !berlinJunctionReplacesSourceColumn(worldXAbs(xIdx), worldZAbs(zIdx)) &&
      !rosengartenPergolaVoxelReplacementAt(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !wagnerMemorialVoxelReplacementAt(
        worldXAbs(xIdx),
        worldZAbs(zIdx),
        (y1dm - y0dm) / 10,
        y0dm / 10,
      ) &&
      !isFalseSintiRomaVoxelColumn(
        worldXAbs(xIdx),
        worldZAbs(zIdx),
        (y1dm - y0dm) / 10,
      ) &&
      !isFalseBundestagSpreeBridgeVoxelColumn(
        worldXAbs(xIdx),
        worldZAbs(zIdx),
        (y1dm - y0dm) / 10,
      ) &&
      !isCompleteRecognitionVoxelColumn(worldXAbs(xIdx), worldZAbs(zIdx)) &&
      !konradAdenauerFootprintContains(worldXAbs(xIdx), worldZAbs(zIdx)) &&
      !harbourBuildingColumnAt(worldXAbs(xIdx), worldZAbs(zIdx)) &&
      !isEconomicMinistryReplacementCell(worldXAbs(xIdx) - cell / 2, worldZAbs(zIdx) - cell / 2, cell) &&
      !isPotsdamerMinistryReplacementCell(worldXAbs(xIdx) - cell / 2, worldZAbs(zIdx) - cell / 2, cell) &&
      !isBikiniReplacementCell(worldXAbs(xIdx) - cell / 2, worldZAbs(zIdx) - cell / 2, cell) &&
      !isGedaechtniskircheReplacementCell(worldXAbs(xIdx), worldZAbs(zIdx)) &&
      !isLeipzigerMallPassageColumn(worldXAbs(xIdx), worldZAbs(zIdx), cell / 2) &&
      !musicMuseumReplacementColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10, cell) &&
      !concertHallSourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10, cell / 2) &&
      !kulturforumPiazzettaReplacementColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !kulturforumMuseumReplacementColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10, cell) &&
      !breitscheidTowerSourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !westSquaresV163SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !hackescherMarktSourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !grosserSternGatehouseSourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !cafeNeuerSeeSourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !neueSynagogeV167SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !altMitteV169SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !berlinWallMemorialV174SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !tuWaterV168SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !teehausRuinV168SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !tachelesV167SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !alexanderNorthV166SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !alexanderStationsV183SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !cityWestCinemasV166SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !theatresV272SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !pressQuarterV272SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !westVenuesV260SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !moabitJusticeV166SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !mitteHeritageV166SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !kranzlerV165SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !zooGroundsV165SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !zooStationV165SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !huthmacherSourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&

      !spanishEmbassyV164SourceColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !boellStiftungLowColumnContains(worldXAbs(xIdx), worldZAbs(zIdx)) &&
      !friedrichstadtPalastContains(worldXAbs(xIdx), worldZAbs(zIdx)) &&
      !fiftyHertzSourceColumnAt(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10, cell) &&
      !admiralspalastSourceColumnAt(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10) &&
      !isDomAltesReplacementColumn(worldXAbs(xIdx), worldZAbs(zIdx), y1dm / 10, cell) &&
      !isDbTowerReplacementColumn(worldXAbs(xIdx), worldZAbs(zIdx), y1dm / 10, cell) &&
      !bismarckMoltkeSourceColumnAt(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10, cell) &&
      !topographySourceColumnContains(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10, cell) &&
      !isSovietMemorialReplacementPoint(worldXAbs(xIdx), worldZAbs(zIdx), cell*.5) &&
      !chariteBuildingColumnAt(worldXAbs(xIdx), worldZAbs(zIdx)) &&
      !historicCampusColumnAt(worldXAbs(xIdx), worldZAbs(zIdx)) &&
      !isSiegessaeuleSourceVoxelColumn(worldXAbs(xIdx), worldZAbs(zIdx), y0dm / 10, y1dm / 10, cell) &&
      (!insideTunnelApproach ||
        !insideTunnelApproach(worldXAbs(xIdx), worldZAbs(zIdx)))
    ))
      continue;
    const sourceTopY = y1dm / 10;
    const civicRoofY = bundesratColumnTopAt(worldXAbs(xIdx), worldZAbs(zIdx),
      rohwedderHausColumnTopAt(worldXAbs(xIdx), worldZAbs(zIdx),
        bellevueColumnTopAt(worldXAbs(xIdx), worldZAbs(zIdx), sourceTopY, cell), cell), cell);
    const clippedTopY = sonyRoofColumnTopAt(
      worldXAbs(xIdx),
      worldZAbs(zIdx),
      y0dm / 10,
      minecraftArchitecturalVoxelTopAt(
        worldXAbs(xIdx),
        worldZAbs(zIdx),
        boellStiftungCoreColumnTopAt(worldXAbs(xIdx), worldZAbs(zIdx), civicRoofY, cell),
        cell,
      ),
    );
    const clippedTopDm =
      clippedTopY < sourceTopY - 1e-6 ? clippedTopY * 10 : y1dm;
    const terraceTopDm = cell === 4 ? ebertstrasseTerraceTopV385(xIdx, zIdx, y0dm, y1dm, classId) : y1dm;
    const ritzTopDm = ritzRoofTop?.(xIdx,zIdx,y0dm,y1dm,classId) ?? y1dm;
    const topDm = Math.max(y0dm, Math.min(clippedTopDm, terraceTopDm, ritzTopDm));
    if (topDm > y0dm)
      visibleBuildingColumns.push(xIdx, zIdx, y0dm, topDm, classId);
  }

  type ParliamentLayerV295 = { box:HbfBoxV291; paint:"facade"|"plinth"|"cap" };
  const parliamentLayersV295 = new Map<number,ParliamentLayerV295[]>();
  let buildingLayerCount = 0;
  let nordbahnhofOpenedColumns = 0;
  let layerColumn = 0;
  for (const [xIdx, zIdx, y0dm, y1dm] of visibleBuildingColumns.rows()) {
    const i = layerColumn++;
    if (i % 2048 === 0) yield;
    const worldX = worldXAbs(xIdx);
    const worldZ = worldZAbs(zIdx);
    const recognitionArea = voxelRecognitionAreaAt(worldX, worldZ);
    const roofTopY =
      recognitionArea?.name === "Rieckhallen"
        ? RIECKHALLEN_PROFILE.minecraftRoofTopY
        : y1dm / 10;
    const height = Math.max(cell, roofTopY - y0dm / 10);
    const heroSource = isMinecraftHeroSourceCourseArea(recognitionArea) || parliamentOriginalColumnsV295.has(`${xIdx},${zIdx}`) || diningOriginalColumnsV296.has(`${xIdx},${zIdx}`) || waterfrontOriginalColumnsV296.has(`${xIdx},${zIdx}`);
    const stationCuts = nordbahnhofColumnCuts.get(nordbahnhofColumnKey(xIdx, zIdx));
    const original = parliamentOriginalColumnsV295.get(`${xIdx},${zIdx}`);
    const diningOriginal = diningOriginalColumnsV296.get(`${xIdx},${zIdx}`);
    const waterfrontOriginal = waterfrontOriginalColumnsV296.get(`${xIdx},${zIdx}`);
    const mobileColumn = mobileDetail && !heroSource;
    const mappedRoof = mobileColumn
      ? (toneLookup?.roofToneAt ? toneLookup.roofToneAt(worldX, worldZ) : mappedRoofTone(toneLookup?.attributesAt?.(worldX, worldZ)))
      : undefined;
    const capHeight = mobileColumn ? (mappedRoof !== undefined && height > 5 ? .4 : 0) : height > 5 ? 1 : 0;
    const plinthHeight = !mobileColumn && height > 8 ? 1 : 0;
    const bodyHeight = height - capHeight - plinthHeight;
    const bodyCourseCount = heroSource
      ? Math.max(1, Math.ceil(bodyHeight / MINECRAFT_HERO_SOURCE_COURSE_MAX_M))
      : 1;
    if (original || diningOriginal || waterfrontOriginal || stationCuts) {
      const layers: ParliamentLayerV295[] = [];
      let changed = false, stationChanged = false;
      const add = (bottom: number, top: number, paint: ParliamentLayerV295["paint"]) => {
        const box: HbfBoxV291 = { min: [worldX - cell / 2, bottom, worldZ - cell / 2], max: [worldX + cell / 2, top, worldZ + cell / 2] };
        const parliamentParts = original ? parliamentNativeColumnComplementV295(box, ...original, true) : [box];
        const diningParts = diningOriginal ? parliamentParts.flatMap(part => diningNativeBoxFragmentsV296(part, diningColumnCutsV296(...diningOriginal))) : parliamentParts;
        const waterfrontParts = waterfrontOriginal ? diningParts.flatMap(part => hbfBoxFragmentsV291(part, waterfrontColumnCutsV296(...waterfrontOriginal))) : diningParts;
        const fragments = stationCuts ? waterfrontParts.flatMap(part => {
          const complement = hbfBoxFragmentsV291(part, stationCuts);
          if (complement.length !== 1 || complement[0] !== part) stationChanged = true;
          return complement;
        }) : waterfrontParts;
        if (fragments.length !== 1 || fragments[0] !== box) changed = true;
        for (const fragment of fragments) layers.push({ box: fragment, paint });
      };
      const y0 = y0dm / 10, dy = bodyHeight / bodyCourseCount;
      if (plinthHeight > 0) add(y0, y0 + plinthHeight, "plinth");
      for (let course = 0; course < bodyCourseCount; course++) {
        const centre = y0 + plinthHeight + (course + .5) * dy;
        const h = bodyCourseCount > 1 ? Math.max(.08, dy - .08) : dy;
        add(centre - h / 2, centre + h / 2, "facade");
      }
      if (capHeight > 0) add(y0 + height - capHeight, y0 + height, "cap");
      if (stationChanged) nordbahnhofOpenedColumns++;
      if (changed) {
        parliamentLayersV295.set(i, layers);
        buildingLayerCount += layers.length;
        continue;
      }
    }
    buildingLayerCount +=
      bodyCourseCount + (plinthHeight > 0 ? 1 : 0) + (capHeight > 0 ? 1 : 0);
  }
  const panoramaRoofs = potsdamerPanoramaRoofBoxes(true).filter(({ position: [x, , z] }) =>
    x >= payload.grid.min_x_idx * cell &&
    x < (payload.grid.min_x_idx + payload.grid.cols) * cell &&
    z >= payload.grid.min_z_idx * cell &&
    z < (payload.grid.min_z_idx + payload.grid.rows) * cell,
  );
  const buildings = instancedBoxes(
    "Voxel building columns",
    buildingLayerCount + panoramaRoofs.length,
    undefined,
    true,
  );
  group.add(buildings.mesh);
  applyMinecraftColumnDetail(buildings.mesh.material as MeshStandardMaterial, cell);
  group.userData.nordbahnhofOpenedColumns = nordbahnhofOpenedColumns;
  buildings.mesh.userData.parliamentOpenColumnCountV295 = parliamentLayersV295.size;
  buildings.mesh.userData.buildingDetail = {
    sourceEnvelope: "unchanged retained LoD2 voxel columns",
    courseJoints: "Minecraft block-grid display; not surveyed masonry courses",
    extraRenderables: 0,
    extraAttributes: 0,
  };
  const withinWestFronts = (x: number, z: number) =>
    x > -3350 && x < -1760 && z > 1130 && z < 2170;
  const mobileWestColumns = new VoxelColumnRuns();
  const facadePaint = new Color();
  const layerPaint = new Color();
  reportBuildStep(4);
  let writtenColumn = 0;
  for (const [xIdx, zIdx, y0dm, y1dm, classId] of visibleBuildingColumns.rows()) {
    const i = writtenColumn++;
    if (i % 1024 === 0) {
      reportBuildStep(4 + i / visibleBuildingColumns.length);
      yield;
    }
    const className = payload.classes[classId] ?? "concrete";
    const shades = CLASS_SHADES[className] ?? FALLBACK_SHADES;
    const y0 = y0dm / 10;
    const worldX = worldXAbs(xIdx);
    const worldZ = worldZAbs(zIdx);
    if (mobileDetail && withinWestFronts(worldX, worldZ)) {
      mobileWestColumns.push(xIdx, zIdx, y0dm, y1dm, classId);
    }
    const recognitionArea = voxelRecognitionAreaAt(worldX, worldZ);
    const attributes = toneLookup?.attributesAt?.(worldX, worldZ);
    const sourceRoofTone = toneLookup?.roofToneAt ? toneLookup.roofToneAt(worldX, worldZ) : mappedRoofTone(attributes);
    const roofTopY =
      recognitionArea?.name === "Rieckhallen"
        ? RIECKHALLEN_PROFILE.minecraftRoofTopY
        : y1dm / 10;
    const height = Math.max(cell, roofTopY - y0);
    const heroSource = isMinecraftHeroSourceCourseArea(recognitionArea) || parliamentOriginalColumnsV295.has(`${xIdx},${zIdx}`) || diningOriginalColumnsV296.has(`${xIdx},${zIdx}`) || waterfrontOriginalColumnsV296.has(`${xIdx},${zIdx}`);
    // Real building colour when the prism payload knows this footprint;
    // whole buildings read as one hue (no checkerboard), the class
    // shades stay as fallback for unknown columns.
    const tone = toneLookup?.(worldX, worldZ) ?? recognitionArea?.tone ?? null;
    const facade =
      tone !== null
        ? facadePaint.setHex(tone)
        : shadeFor(shades, xIdx, zIdx, Math.round(height / cell), facadePaint);
    if (mobileDetail && !heroSource && !parliamentLayersV295.has(i)) {
      const mappedCap = sourceRoofTone !== undefined && height > 5 ? 0.4 : 0;
      center.set(worldX, y0 + (height - mappedCap) / 2, worldZ);
      size.set(cell, height - mappedCap, cell);
      buildings.write(center, size, facade);
      if (mappedCap > 0) {
        center.set(worldX, y0 + height - mappedCap / 2, worldZ);
        size.set(cell, mappedCap, cell);
        buildings.write(center, size, layerPaint.setHex(sourceRoofTone!));
      }
      continue;
    }
    // A palette-native plinth/body/cap stack reads as deliberate block
    // architecture. The former multiplyScalar roof invented off-palette dark
    // colours and produced muddy roofs rather than Minecraft materials.
    const layers = minecraftBuildingLayerTones(
      tone === KOLLHOFF_TOWER_PROFILE.minecraftClinkerTone
        ? "clinker"
        : className,
    );
    const capHeight = height > 5 ? 1 : 0;
    const plinthHeight = height > 8 ? 1 : 0;
    const bodyHeight = height - capHeight - plinthHeight;
    const parliamentFragments = parliamentLayersV295.get(i);
    if (parliamentFragments) {
      for (const fragment of parliamentFragments) {
        const b=fragment.box;
        center.set((b.min[0]+b.max[0])/2,(b.min[1]+b.max[1])/2,(b.min[2]+b.max[2])/2);
        size.set(b.max[0]-b.min[0],b.max[1]-b.min[1],b.max[2]-b.min[2]);
        buildings.write(center,size,fragment.paint==="facade"?facade:layerPaint.setHex(fragment.paint==="plinth"?layers.plinth:sourceRoofTone??toneLookup?.illustrationRoofToneAt?.(worldX,worldZ)??layers.cap));
      }
      continue;
    }
    if (plinthHeight > 0) {
      center.set(worldX, y0 + plinthHeight / 2, worldZ);
      size.set(cell, plinthHeight, cell);
      buildings.write(center, size, layerPaint.setHex(layers.plinth));
    }
    const bodyCourseCount = heroSource
      ? Math.max(1, Math.ceil(bodyHeight / MINECRAFT_HERO_SOURCE_COURSE_MAX_M))
      : 1;
    const bodyCourseHeight = bodyHeight / bodyCourseCount;
    for (let course = 0; course < bodyCourseCount; course += 1) {
      center.set(
        worldX,
        y0 + plinthHeight + (course + 0.5) * bodyCourseHeight,
        worldZ,
      );
      // Horizontal cells already keep a 12 cm mortar line. A smaller 8 cm
      // vertical joint makes the retained mass visibly course-built without
      // changing its measured envelope or pedestrian collision contract.
      size.set(
        cell,
        bodyCourseCount > 1
          ? Math.max(0.08, bodyCourseHeight - 0.08)
          : bodyCourseHeight,
        cell,
      );
      buildings.write(center, size, facade);
    }
    if (capHeight > 0) {
      center.set(worldX, y0 + height - capHeight / 2, worldZ);
      size.set(cell, capHeight, cell);
      buildings.write(center, size, layerPaint.setHex(sourceRoofTone ?? toneLookup?.illustrationRoofToneAt?.(worldX, worldZ) ?? layers.cap));
    }
  }
  for (const box of panoramaRoofs) {
    center.set(...box.position);
    size.set(...box.size);
    buildings.write(center, size, facadePaint.setHex(box.color), box.rotationY);
  }
  // Window cells on exterior faces: every ~4 m storey of a column face
  // that no neighbouring column covers gets a pale portrait pane. Hero
  // envelopes yield to their referenced recognition fenestration instead of
  // receiving a second grid of generic square holes.
  const facadeColumns = mobileDetail ? mobileWestColumns : visibleBuildingColumns;
  if (mobileDetail) visibleBuildingColumns.clear();
  if (facadeColumns.length) {
    // First pass records faces with photographic details. The second pass
    // omits generic panes on precisely those faces and preserves all others.
    const measuredFaces = new Map<number, number>();
    const cityWestFronts = new CityWestFrontBatchV379();
    const columnTops = new Map<number, number>();
    const columnKey = (x: number, z: number): number => x * 65536 + z;
    let indexedColumns = 0;
    for (const [xIdx, zIdx, , y1dm] of facadeColumns.rows()) {
      if (indexedColumns++ % 2048 === 0) yield;
      const key = columnKey(xIdx, zIdx);
      columnTops.set(key, Math.max(columnTops.get(key) ?? -1e9, y1dm / 10));
    }
    const glass = new Color(VOXEL_WINDOW_GLASS);
    const glassPale = new Color(VOXEL_WINDOW_GLASS_PALE);
    const teal = new Color(VOXEL_WINDOW_TEAL);
    const moabitHeadTone = new Color(0xc6c4ad);
    const directions = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const;
    const matrix = new Matrix4();
    function* visitWindows(panes?: InstancedMesh): Generator<void, number> {
      let count = 0;
      let faceColumn = 0;
      for (const [xIdx, zIdx, y0dm, y1dm, classId] of facadeColumns.rows()) {
        const i = faceColumn++;
        if (i % 1024 === 0) yield;
        if (cell === 4 && isEbertstrasseFacadeColumnV385(xIdx, zIdx, y0dm, y1dm, classId)) continue;
        if (WINDOWLESS_CLASSES.has(payload.classes[classId] ?? "")) {
          continue;
        }
        if (voxelRecognitionAreaAt(worldXAbs(xIdx), worldZAbs(zIdx))) {
          continue;
        }
        const windowX = worldXAbs(xIdx), windowZ = worldZAbs(zIdx);
        const westOwner = !panes && withinWestFronts(windowX, windowZ)
          ? (toneLookup?.cityWestOwnerAt ?? toneLookup?.sourceIdAt)?.(windowX, windowZ) : undefined;
        if (mobileDetail && !hasCityWestFrontV379(westOwner)) continue;
        if (historicCampusIds.size > 0 && windowX >= 170 && windowX <= 560 && windowZ >= -1060 && windowZ <= -460 &&
          historicCampusIds.has(toneLookup?.sourceIdAt?.(windowX, windowZ) ?? "")) continue;
        // The nine new street fronts own their full window rhythm. Keep the
        // coarse block body, but do not add a second arbitrary grid of panes.
        // Reject the rest of the city before another footprint lookup.
        if (windowX >= 800 && windowX <= 1280 && windowZ >= -460 && windowZ <= -150 &&
          FRIEDRICHSTRASSE_ARCHITECTURE_IDS.has(toneLookup?.sourceIdAt?.(windowX, windowZ) ?? "")) {
          continue;
        }
        const top = y1dm / 10;
        // One retained prism envelope supplies the storey grid for every
        // column; changing roof-step tops must never slope the window rows.
        const sourceStoreys = toneLookup?.storeysAt?.(worldXAbs(xIdx), worldZAbs(zIdx));
        for (let side = 0; side < directions.length; side++) {
          const [dx, dz] = directions[side];
          if (panes && ((measuredFaces.get(i) ?? 0) & (1 << side))) continue;
          const neighbourTop = columnTops.get(columnKey(xIdx + dx, zIdx + dz));
          const faceX = worldXAbs(xIdx) + (dx * cell) / 2 + dx * 0.08;
          const faceZ = worldZAbs(zIdx) + (dz * cell) / 2 + dz * 0.08;
          if (voxelRecognitionAreaAt(faceX, faceZ)) {
            continue;
          }
          // Storey-banded window rows: every column face carries its glass
          // on the SAME storey grid, so the facade reads as designed rows
          // rather than randomly punched holes.
          const base = y0dm / 10;
          if (westOwner && cityWestFronts.addNative(westOwner, faceX - dx * .08, faceZ - dz * .08,
              dx, dz, cell, Math.max(base, neighbourTop ?? base), top)) {
            if (!mobileDetail) measuredFaces.set(i, (measuredFaces.get(i) ?? 0) | (1 << side));
            continue;
          }
          if (mobileDetail) continue;
          const rowPitch = sourceStoreys?.floorPitch ?? cell;
          const firstRow = sourceStoreys
            ? base + sourceStoreys.sillStart + sourceStoreys.height / 2
            : Math.ceil((base + 2) / cell) * cell;
          const moabitHead = moabitCoreNativeHeadV269(
            () => toneLookup?.sourceIdAt?.(windowX, windowZ) ?? undefined, xIdx, zIdx, dx, dz, y0dm, y1dm,
          );
          for (let yCenter = firstRow; yCenter + 1.2 <= top; yCenter += rowPitch) {
            if (neighbourTop !== undefined && neighbourTop >= yCenter + 1) {
              continue;
            }
            // Two glass tones alternate along the row for gentle block
            // variety; a teal accent every fourth bay keeps it lively.
            const bay = Math.abs(xIdx + zIdx);
            const color =
              bay % 4 === 0 ? teal : bay % 2 === 0 ? glass : glassPale;
            if (panes) {
              // Same tangent and matrix order as the former WindowFace array.
              matrix.set(
                -dz * VOXEL_WINDOW_WIDTH_M,
                0,
                dx,
                faceX,
                0,
                VOXEL_WINDOW_HEIGHT_M,
                0,
                yCenter,
                dx * VOXEL_WINDOW_WIDTH_M,
                0,
                dz,
                faceZ,
                0,
                0,
                0,
                1,
              );
              panes.setMatrixAt(count, matrix);
              panes.setColorAt(count, color);
            }
            count += 1;
            // Same counting/writing pass and batch; keep every original pane.
            if (moabitHead && yCenter + VOXEL_WINDOW_HEIGHT_M / 2 + .20 < top) {
              if (panes) {
                const width = VOXEL_WINDOW_WIDTH_M + .20;
                matrix.set(-dz * width, 0, dx, faceX,
                  0, .12, 0, yCenter + VOXEL_WINDOW_HEIGHT_M / 2 + .13,
                  dx * width, 0, dz, faceZ, 0, 0, 0, 1);
                panes.setMatrixAt(count, matrix);
                panes.setColorAt(count, moabitHeadTone);
              }
              count += 1;
            }
          }
        }
      }
      return count;
    }
    // Count first, then write directly: no million-object staging array.
    const windowCount = yield* visitWindows();
    const fronts = cityWestFronts.mesh(true);
    if (fronts) group.add(fronts);
    if (windowCount > 0) {
      const panes = new InstancedMesh(
        new PlaneGeometry(1, 1),
        new MeshBasicMaterial({ color: 0xffffff, side: DoubleSide }),
        0,
      );
      allocateUnwrittenInstances(panes, windowCount);
      panes.name = "Voxel facade windows";
      group.add(panes);
      yield* visitWindows(panes);
      panes.instanceMatrix.needsUpdate = true;
      if (panes.instanceColor) {
        panes.instanceColor.needsUpdate = true;
      }
      panes.frustumCulled = false;
    }
  }

  facadeColumns.clear();
  reportBuildStep(5);
  const visibleTrees: VoxelTreeBlock[] = [];
  let lenneOakVoxel: VoxelTreeBlock | null = null;
  let sourceTreeCount = 0;
  forEachVoxelTreeBlock(payload, (xIdx, zIdx, y0dm, heightDm) => {
    sourceTreeCount += 1;
    const isLandmarkOak = isLenneOakVoxelTree(xIdx, zIdx, y0dm, heightDm, cell);
    if (
      !isChancelleryExtensionConstructionPoint(
        worldXAbs(xIdx),
        worldZAbs(zIdx),
      ) &&
      !isHolocaustMinecraftProtectedAt(
        worldXAbs(xIdx),
        worldZAbs(zIdx),
        cell * 1.1,
      ) &&
      (!insideTunnelApproach ||
        !insideTunnelApproach(worldXAbs(xIdx), worldZAbs(zIdx), cell * 1.1)) &&
      (isLandmarkOak ||
        minecraftVoxelTreeRetained(xIdx, zIdx, options.detailProfile ?? "full", payload.retainSurveyTree))
    ) {
      const tree: VoxelTreeBlock = [xIdx, zIdx, y0dm, heightDm];
      if (isLandmarkOak) {
        lenneOakVoxel = tree;
      } else {
        visibleTrees.push(tree);
      }
    }
  });
  group.userData.sourceVoxelTreeCount = sourceTreeCount;
  group.userData.visibleVoxelTreeCount =
    visibleTrees.length + (lenneOakVoxel ? 1 : 0);
  group.userData.lenneOakVoxelReplacementCount = lenneOakVoxel ? 1 : 0;
  group.userData.voxelTreeRetentionProfile = options.detailProfile ?? "full";
  const trunks = instancedBoxes("Voxel tree trunks", visibleTrees.length);
  const crowns = instancedBoxes("Voxel tree crowns", visibleTrees.length * 2);
  group.add(trunks.mesh);
  group.add(crowns.mesh);
  const birchPaint = new Color(0xd6dfe0);
  const trunkPaint = new Color();
  const leafPaint = new Color();
  for (let i = 0; i < visibleTrees.length; i += 1) {
    if (i % 1024 === 0) yield;
    const [xIdx, zIdx, y0dm, hdm] = visibleTrees[i];
    const y0 = y0dm / 10;
    const survey = payload.surveyedNativeCrown?.(xIdx, zIdx);
    const tx = survey?.x ?? worldXAbs(xIdx);
    const tz = survey?.z ?? worldZAbs(zIdx);
    const height = survey?.height ?? Math.max(cell, hdm / 10);
    const trunkHeight = survey ? nativeChestnutTrunkHeight(height) : Math.max(cell / 2, height - cell * 1.5);
    const species = Math.abs(xIdx * 7 + zIdx * 13) % 5;
    center.set(tx, y0 + trunkHeight / 2, tz);
    const stemWidth = survey ? 2 * survey.stemRadius : cell * 0.45;
    size.set(stemWidth, trunkHeight, stemWidth);
    // Every fifth tree is a birch (pale trunk), like a mixed park.
    trunks.write(
      center,
      size,
      !survey && species === 0
        ? birchPaint
        : shadeFor(TRUNK_SHADES, xIdx, zIdx, 1, trunkPaint),
    );
    const crownHeight = survey ? (height - trunkHeight) * 0.60 : cell * 1.9;
    const crownWidth = survey?.diameter ?? cell * 2.2;
    const leafShades = inPotsdamerPanoramaLandscape(worldXAbs(xIdx), worldZAbs(zIdx))
      ? POTSDAMER_PANORAMA_LANDSCAPE.foliage : LEAF_SHADES;
    center.set(
      tx,
      y0 + trunkHeight + crownHeight / 2,
      tz,
    );
    size.set(crownWidth, crownHeight, crownWidth);
    crowns.write(center, size, shadeFor(leafShades, xIdx, zIdx, 2, leafPaint));
    // Every third tree stacks a smaller crown — the spruce silhouette.
    if (survey || species === 1 || species === 3) {
      const capHeight = survey ? height - trunkHeight - crownHeight : cell * 1.1;
      const capWidth = survey ? crownWidth * 0.72 : cell * 1.3;
      center.set(
        tx,
        y0 + trunkHeight + crownHeight + capHeight / 2,
        tz,
      );
      size.set(capWidth, capHeight, capWidth);
      crowns.write(
        center,
        size,
        shadeFor(leafShades, xIdx, zIdx, 3, leafPaint),
      );
    }
  }
  const chancelleryForksV287 = bakeChancelleryNativeTreeBranchesV287(payload, visibleTrees);
  if (chancelleryForksV287 && trunks.mesh.instanceColor) {
    const oldCount = trunks.mesh.count;
    const matrices = new Float32Array(oldCount * 16 + chancelleryForksV287.matrices.length);
    const colors = new Float32Array(oldCount * 3 + chancelleryForksV287.colors.length);
    matrices.set((trunks.mesh.instanceMatrix.array as Float32Array).subarray(0, oldCount * 16));
    colors.set((trunks.mesh.instanceColor.array as Float32Array).subarray(0, oldCount * 3));
    matrices.set(chancelleryForksV287.matrices, oldCount * 16); colors.set(chancelleryForksV287.colors, oldCount * 3);
    trunks.mesh.instanceMatrix = new InstancedBufferAttribute(matrices, 16);
    trunks.mesh.instanceColor = new InstancedBufferAttribute(colors, 3);
    trunks.mesh.count = colors.length / 3;
    trunks.mesh.userData.chancelleryTreeBranchesV287 = chancelleryForksV287.metadata;
  }
  if (lenneOakVoxel) {
    group.add(
      createMinecraftLenneOak(
        lenneOakVoxel[2] / 10,
        options.detailProfile ?? "full",
      ),
    );
  }

  // Meadow flowers: sparse deterministic colour dots on grass runs —
  // the small-scale life real Minecraft plains have.
  if (!mobileDetail) {
    const FLOWER_TONES = [0xe6bd4c, 0xe79a61, 0xf7fbf7] as const;
    const grassClass = payload.classes.indexOf("grass");
    const groundTopY = groundTopSampler(payload);
    const flowerSpots: Array<[number, number, number]> = [];
    payload.ground_rows.forEach((row, zOffset) => {
      for (const [xStart, run, classId] of row) {
        if (classId !== grassClass) {
          continue;
        }
        for (let step = 0; step < run; step += 1) {
          const xOffset = xStart + step;
          const roll = Math.abs(xOffset * 2654435761 + zOffset * 40503) % 41;
          if (roll === 0) {
            flowerSpots.push([xOffset, zOffset, roll]);
          }
        }
      }
    });
    const flowers = instancedBoxes("Voxel meadow flowers", flowerSpots.length);
    for (const [xOffset, zOffset] of flowerSpots) {
      const topY = groundTopY(xOffset, zOffset);
      center.set(
        worldXAbs(payload.grid.min_x_idx + xOffset),
        topY + 0.3,
        worldZAbs(payload.grid.min_z_idx + zOffset),
      );
      size.set(0.55, 0.6, 0.55);
      flowers.write(
        center,
        size,
        new Color(
          FLOWER_TONES[
            Math.abs(xOffset * 31 + zOffset * 17) % FLOWER_TONES.length
          ],
        ),
      );
    }
    group.add(flowers.mesh);
  }

  for (const child of group.children) {
    if (child instanceof InstancedMesh) {
      child.instanceMatrix.needsUpdate = true;
      if (child.instanceColor) {
        child.instanceColor.needsUpdate = true;
      }
      child.frustumCulled = false;
    }
  }
  // Only the world container is fixed: descendants retain flag/sign motion.
  // Its former per-frame identity update also invalidated every frozen model.
  reportBuildStep(6);
  return freezeStaticSceneTransform(group);
}
