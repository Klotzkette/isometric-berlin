import { heritageReadyV411, syncHeritageV411 } from "./heritageArrivalV411";
import { peopleSourceKeysV411 } from "./peopleIndexV411";
import { fetchCityPrismsV383, type CorePrismChecksV383 } from "./corePrismChecksV383";
import { showArrivalPavingPreviewV376, takeMittePathPreviewV375 } from "./mittePathArrivalV375";
import { createQuadrigaInkTarget, updateQuadrigaInkProjection } from "./quadrigaInk";
import { presentKerbStoneFinish } from "./kerbStoneFinish";
import { presentArchitecturalSheen } from "./architecturalSheen";
import { bindHbfForecourtFinishV354 } from "./HbfForecourtFinishV354";
import { bindGroundFinishV348 } from "./GroundFinishV348";
import { createWaterRipplesV348, type WaterRipplesV348 } from "./WaterRipplesV348";
import type { UbahnGroundRuntimeV326 } from "./UbahnGroundRuntimeV326";
import {createCoreUbahnLifecycleV326} from "./CoreUbahnLifecycleV326";
import {governmentPreviousPrismV321,universitiesPreviousPrismV322} from "./GovernmentOfficeOwnershipV323";
import type {GovernmentOfficesV321,GovernmentOfficesOptionsV321,GovernmentCentralV321} from "./GovernmentOfficesV321";
import {prepareFederalMinistryPressQuarterSourceV321} from "./FederalMinistryPressQuarterV321";
import {createStateRepresentationFittingsV321} from "./StateRepresentationsV321";
import { prepareOutlineSourcesV408 } from "./outlinePreparationV408";
import {prepareMemorialPreviousV322} from "./MemorialPreviousV322";
import {createMemorialRuntimeV322Steps} from "./MemorialRuntimeV322";
import {assignStableInkRenderOrder} from "./stableInkRenderOrderV310";
import {loadSourceQuarterRecipesV309} from "./SourceQuarterCatalogueV309";
import {createNorthernLoaderV309, type NorthernLoaderV309} from "./northernLoaderV309";
import {createNorthernQuarterLoadingV309} from "./northernQuarterLoadingV309";
import {northernFidelityVisibleV309, northernNavigationNearV309} from "./northernVisibilityV309";
import type {NorthernFidelityBundleV309} from "./NorthernFidelityV309";
import type {NorthTerrainDrapingV309Transaction} from "./northTerrainDrapingV309";
import {syncQuarterLegacyFittingsV303,type QuarterLegacyReceiptV303} from "./QuarterLegacyFittingsV303";
import legacyQuartersV304 from "./data/legacyFittingsV304.json";
import {hasCompleteNeukoellnLandmarksV305} from "./NeukoellnLandmarksV305";
import {applyNeukoellnLegacyV227V305} from "./NeukoellnLandmarksV305Previous";
import { applyWaterfrontAuthoredOpeningsV296 } from "./WaterfrontFidelityV296";
import { prepareDiningAuthoredFacadeV296 } from "./ParliamentaryDiningV296";
import { installFidelityNavigationV296, type FidelityAdmissionV296 } from "./FidelityNavigationV296";
import { applyWaterfrontParkOpeningsV296 } from "./SpreebogenPark";
import { createParliamentInteriorsV295, parliamentWalkableInteriorV295, parliamentGroundAtV295, parliamentSolidAtV295, parliamentDomePortalAirV295 } from "./ParliamentInteriorsV295";
import { parliamentSourceOwnersAdmittedV295 } from "./ParliamentRetainedEnvelopeV295";
import { setSchwellenraumParliamentInteriorV295 } from "./SchwellenraumInteriors";
import { admitsChancelleryCanopyLegacyV289, setChancelleryCanopyLegacyV289 } from "./ChancelleryCanopySourceV289";
import { prepareRequiredFidelityV288 } from "./RequiredFidelityV288";
import { ubahnV281FloorAt, ubahnV281SolidAt } from "./ubahnEntrancesV281Profile";
import { canReplacePotsdamerSouthStationPhoto } from "./potsdamerStationPhotoOwnership";
import { currentNordbahnhofPlan, installNordbahnhofNavigation, NORDBAHNHOF_PUBLIC_STAIR, registerNordbahnhofPublicAccess } from "./NordbahnhofNavigation";
import { addPotsdamerPassarelle, cutPotsdamerPassarelleGround, cutPotsdamerSouthGround } from "./PotsdamerSouthGround";
import { installPotsdamerPassarelleNavigation, potsdamerPassarelleFlightAt } from "./PotsdamerPassarelle";
import { installPotsdamerSouthNavigation, potsdamerSouthFlightAt } from "./PotsdamerSouthAccess";
import { canReplacePotsdamerNorthPavilion } from "./PotsdamerPavilionOwnership";
import { createPotsdamerPavilionRoutes, installPotsdamerPavilionNavigation, potsdamerPavilionTerrainAdmitted, type PotsdamerPavilionRoutes } from "./PotsdamerPavilionRoutes";
import { createPotsdamerRegionalAccess, installPotsdamerRegionalNavigation, potsdamerRegionalFlightAt } from "./PotsdamerRegionalAccess";
import { cutUbahnPresentationV281 } from "./UbahnSurfaceAperturesV281";
import { prenzlbergV264GroundAt, prenzlbergV264SolidAt, prenzlbergV264TerrainAt } from "./prenzlbergV264Navigation";
import { ubahnV261FloorAt, ubahnV261SolidAt } from "./ubahnEntrancesV261Profile";
import { cutUbahnPresentationV261 } from "./UbahnSurfaceAperturesV261";
import { eastCinemasWalkableInteriorV260, eastCinemasSolidAtV260 } from "./eastCinemasV260Navigation";
import { setStelenfeldPresentation } from "./MemorialLandmarks";
import { stelenfeldSolidAtV385 } from "./holocaustField";
import { setSintiRomaMemorialPresentation } from "./SintiRomaMemorialV256";
import { kulturforumPiazzettaFloorAt } from "./kulturforumPiazzettaV246Profile";
import { aegCampusV241GroundAt, aegCampusV241SolidAt } from "./aegCampusV241Navigation";
import { museumColonnadesV231GroundAt, museumColonnadesV231SolidAt } from "./museumColonnadesV231Navigation";
import { landwehrDeckFloorV378 } from "./waterwayFloorsV378";
import { monbijouV231DeckAt, monbijouV231GroundAt, monbijouV231SolidAt } from "./monbijouV231Navigation";
import { centralNamedV230GroundAt, centralNamedV230SolidAt } from "./centralNamedV230Navigation";
import { botanicalV230GroundAt, botanicalV230FloorAt, botanicalV230WaterAt, botanicalV230SolidAt } from "./botanicalV230Navigation";
import { westIndustrialV230TerrainAt, westIndustrialV230GroundAt, westIndustrialV230SolidAt } from "./westIndustrialV230Navigation";
import { createMobileConstructionTasks } from "./mobileConstructionTasks";
import { createViewerContextRecovery } from "./viewerContextRecovery";
import { createPergamonReveal, type PergamonReveal } from "./PergamonReveal";
import { createReichstagSectionV319, createReichstagSectionRoomsV319, reichstagSectionCameraV319, type ReichstagSectionV319, type ReichstagSectionViewV319 } from "./ReichstagSectionV319";
import { hasNorthernCoreSourceBatchesV319 } from "./northernCoreReadinessV319";
import { createCivicGardenReliefV341 } from "./CivicGardenReliefV341";
import { createReichstagLawnV318 } from "./ReichstagLawnV318";
import { PergamonRevealGesture } from "./pergamonRevealGesture";
import { createColumbiahalleV257, type ColumbiahalleV257 } from "./ColumbiahalleV257";
import { bendlerblockV202PassageAt, bendlerblockV202GroundAt } from "./bendlerblockV202Profile";
import { pergamonPanoramaV202PassageAt, pergamonPanoramaV202SolidAt, pergamonPanoramaV202GroundAt } from "./pergamonPanoramaV202Profile";
import { outlineNavigationEnvelopeBounds } from "./outlineNavigationEnvelope";
import { westernStadiumGroundYV187 } from "./westernStadiumGroundV187";
import { freezeStaticSceneTransform } from "./staticSceneTransforms";
import { captureAboveWaterAppearance, restoreAboveWaterAppearance, setAboveWaterFog, type AboveWaterAppearance } from "./underwaterAppearance";
import { createFloodWater, setFloodWaterDepth, updateFloodWater, FLOOD_FRAME_INTERVAL_MS, type FloodWater } from "./FloodWater";
import { DEFAULT_FLOOD_DEPTH, floodWaterLevel, type FloodDepth } from "./floodDepth";
import { preloadAltMitteNativeV169Source } from "./AltMitteNativeCoreV169";
import { zooStationV165PassageAt, zooStationV165SolidAt, zooStationV165FloorAt } from "./zooStationV165Profile";
import { grosserSternGatehousePassageAt, grosserSternGatehouseSolidAt } from "./grosserSternGatehousesV164Profile";
import { hackescherHoefePassageAt } from "./hackescherMarktV163Profile";
import { eastSquaresV163SolidAt } from "./eastSquaresV163Profile";
import { createGendarmenmarktShells } from "./GendarmenmarktShells";
import { alexanderPublicRealmSolidAt, alexanderPublicRealmSupportHeightAt } from "./alexanderPublicRealmProfile";
import { fernsehturmPavilionSolidAt, fernsehturmPavilionSupportHeightAt } from "./fernsehturmPavilionProfile";
import { createGendarmenmarktArchitecture } from "./GendarmenmarktArchitecture";
import { unterDenLindenEntranceFloorAt } from "./unterDenLindenEntrancesProfile";
import { rosenthalerV228FloorAt, rosenthalerV228SolidAt } from "./rosenthalerV228Profile";
import { cutRosenthalerPresentationV228 } from "./RosenthalerSurfaceAperturesV228";
import { hospitalV228GroundAt, hospitalV228TerrainAt, hospitalV228SolidAt } from "./hospitalV228Navigation";
import { schoolCultureV228GroundAt, schoolCultureV228SolidAt } from "./schoolCultureV228Profile";
import { fritzRodelbahnGroundAtV229 } from "./fritzRodelbahnV229Navigation";
import { weddingStationFloorAtV229, weddingStationSolidAtV229 } from "./weddingMoabitV229Profile";
import { districtCourtsV229TerrainAt, districtCourtsV229GroundAt, districtCourtsV229SolidAt } from "./districtCourtsV229Navigation";
import { friedrichMonumentSolidAt, palacesUdlWalkableAt, palacesUdlSupportSolidAt } from "./palacesUdlProfile";
import { jamesSimonTerraceVoidAt, jamesSimonExtraSolidAt, jamesSimonWalkSurfaceAt } from "./jamesSimonProfile";
import { configureNeueNationalgalerieObstaclesV217, neueNationalgalerieWalkableAtV217, neueNationalgalerieGroundAtV217, neueNationalgalerieSolidAtV217 } from "./neueNationalgalerieWalkV217";
import { GALLERY_STARTUP_V220 } from "./galleryStartupV220";
import { schillerMonumentSolidAt } from "./schillerMonumentProfile";
import { createGorkiBuilding } from "./GorkiBuilding";
import { createGripsHansaplatz } from "./GripsHansaplatz";
import { gripsHansaplatzSolidAt } from "./gripsHansaplatzProfile";
import { createGymnasiumTiergartenNeubau } from "./GymnasiumTiergartenNeubau";
import { handMitUhrSolidAt } from "./gymnasiumTiergartenProfile";
import { createBehren42Architecture } from "./Behren42Architecture";
import { createNeueWache } from "./NeueWache";
import { neueWacheGroundAt, neueWacheSolidAt, neueWacheWalkableAt } from "./neueWacheProfile";
import { urbanFacadeInkShader } from "./urbanFacadePresentation";
import { interleaveStaticGeometry, interleaveStaticGeometrySteps } from "./interleaveStaticGeometry";
import type { SurroundingCity, SurroundingNavigationTile, SurroundingPlaceFocusV383 } from "./SurroundingCity";
import { preloadSurroundingManifest } from "./surroundingManifestTransport";
import {loadStartupModuleV323} from "./startupModuleLoadingV323";
import { createSurroundingCameraProbe, surroundingScopeGroundAt, regionalGroundV409 } from "./surroundingCityScope";
import { prisonsMemorialsV209SolidAt } from "./prisonsMemorialsV209Navigation";
import { volksbuehneV209SolidAt } from "./volksbuehneV209Navigation";
import { westCivicSolidAtV210 } from "./westCivicNavigationV210";
import { weddingSitesV210SolidAt } from "./weddingSitesV210Navigation";
import { neukoellnV210SolidAt } from "./neukoellnPlacesV210Navigation";
import { arenaStationV225GroundAt, arenaStationV225SolidAt } from "./arenaStationV225Navigation";
import { districtTownhallV227GroundAt, districtTownhallV227SolidAt, districtTownhallV227TerrainAt } from "./districtTownhallV227Navigation";
import { steglitzMotorwayV226GroundAt, steglitzMotorwayV226SolidAt } from "./steglitzMotorwayV226Navigation";
import { DATA_WEST_M, DATA_EAST_M, DATA_NORTH_M, DATA_SOUTH_M } from "./worldEnvelope";
import { claimAttachedArrivalRoads, createArrivalRoadViewV376, type ArrivalRoadV376 } from "./arrivalRoadViewV376";
import { createVisibleArrivalRoads } from "./visibleArrivalRoads";
import { compactStaticGeometry, compactStaticGeometrySteps } from "./compactStaticGeometry";
import { queueOpeningShaderProgramsV383, queueOpeningSmaaProgramsV383 } from "./openingShaderProgramsV383";
import { installGroundDrawCullingV383, prepareGroundDrawRangesV383 } from "./groundDrawRangesV383";
import { installDistrictDrawCullingV383, prepareParkLawnDraws } from "./districtDrawCullingV383";
import { parkAttachedWorldBuffers, parkOpeningWorldBuffers, parkStaticInstancesSteps } from "./losslessStaticStorage";
import {collectFirstUploadParkingV323,type FirstUploadParkingV323} from "./firstUploadParkingV323";
import {createFirstUploadScheduleV323,type FirstUploadScheduleV323} from "./firstUploadScheduleV323";
import { createRosengarten, createRosengartenMinecraft } from "./Rosengarten";
import { createTunnelPortalApproachTester } from "./TunnelPortals";
import { pointInDistrictStreetScope } from "./districtStreetScope";
import { gateGardenLawnV374, gateGroundInkV374, gateSurveyAdmitsV374 } from "./GateForecourtsV374";
import { cutSimsonWoodGroundV375 } from "./SimsonWoodGroundV375";
import { applySimsonCutsV375 } from "./simsonSurfaceCutsV375";
import { admitsSimsonGroundV375 } from "./simsonGroundGuardV375";
import { packSurfaceTerrain } from "./surfaceTerrain";
import { createDistrictStreets, districtStreetTerrainSampler, districtPathMayFollowTerrain } from "./DistrictStreets";
import { simulationStartCamera } from "./simulationStartViews";
import { StartupPresentation } from "./StartupPresentation";
import { openingSiteOwnerV379 } from "./openingSiteOwnerV379";
import { GALLERY_FLIGHT_START_V223, startupFlightCamera, startupOnlySight, isSurveyedOpeningV378, type StartupFlightView } from "./startupView";
import { retainedBuildingDetailIds } from "./buildingDetailResidency";
import { fiftyHertzExtensionSolidAt } from "./fiftyHertzProfile";
import { bismarckMoltkeSolidAt, setBismarckMoltkeSnow } from "./BismarckMoltkeMonuments";
import { sovietMemorialWalkableAt, sovietMemorialSolidAt, sovietMemorialGroundAt } from "./SovietMemorialSource";
import { setSovietMemorialSmoothVisibility } from "./MinecraftSovietMemorial";
import { setComposerMemorialSmoothVisibility } from "./MusicComposerMemorial";
import { completeCooperatively } from "./cooperativeWork";
import { createCityFrameSubmission } from "./cityFrameSubmission";
import { createMobileRoadDemand } from "./mobileRoadDemand";
import { createMobileProgressiveWorker, type CityWorker, type CityWorkerOutput, type MobileRoadSnapshot } from "./mobileProgressiveWorker";
import { resumedBuildingWorker, setWorkerMessageErrorHandler } from "./resumedBuildingWorker";
import { ProgressiveRoadFrameSource } from "./progressiveRoadFrameSource";
import { outsideRestoredAsphalt } from "./offscreenRestoredRoad";
import { createProgressiveUploadPacer } from "./progressiveUploadPacer";
import { matchesMitteTreeSceneV375 } from "./MitteTreesV375";
import { createTiergartenTreeArrivalV379 } from "./TiergartenTreeArrivalV379";
import {
  createMitteCanopiesV376, earlyCanopiesV376,
  retainMitteCanopyCellV376, withCanopyParkV376, withCanopyVoxelsV376,
} from "./lindenFrontCanopyV383";
import { startupWorkPositionV309, startupWorkPresentationV309, type StartupWorkV309 } from "./startupWorkV309";
import { createBndPublicArtV314 } from "./BndPublicArtV314";
import { WORLD_ORBIT_BASE_DISTANCE_M, worldCameraFarM } from "./worldCameraDepth";
import { createMustafaFrontV356 } from "./MustafaFrontV356";
import { createCoreVenueFrontsV357 } from "./CoreVenueFrontsV357";
import { createAokTowerV357 } from "./AokTowerV357";
import { correctGardenVoxelsV358 } from "./LehrterGardenPayloadV358";
import { createLehrterGardensV358 } from "./LehrterGardensV358";
import { createLesserUryFrontsV358 } from "./LesserUryFrontsV358";
import { createSceneGpuWarmup, type SceneGpuWarmup } from "./sceneGpuWarmup";
import { createSceneGpuResidency, MOBILE_GPU_RESIDENCY_JUMP_METERS, type SceneGpuResidency } from "./sceneGpuResidency";
import { createSceneGeometryGpuResidency, type SceneGeometryGpuResidency } from "./sceneGeometryGpuResidency";
import { prepareDaylightProgramRetirement, retireSceneMaterialPrograms } from "./sceneMaterialPrograms";
import { registerInkDrawObject, registerInkShaderWrapper, restoreInkDrawVisibility, updateInkDrawVisibility } from "./inkDrawVisibility";
import {
  createDistanceDetailTarget,
  restoreDistanceDetailTarget,
  updateDistanceDetailTarget,
  type DistanceDetailTarget,
} from "./detailVisibility";
import {
  createPotsdamerTrafficTower,
  setPotsdamerTrafficTowerPresentation,
  updatePotsdamerTrafficTower,
} from "./PotsdamerTrafficTower";
import { POTSDAMER_TOWER_ROOT_NAME } from "./potsdamerTrafficTowerProfile";
import { updateVisiblePotsdamerTrafficTower } from "./potsdamerTrafficTowerMotion";
import { createZooAnimalRuntimeV282 } from './ZooAnimalsV282';
import {
  createProgressiveBuildingCoverageSteps,
  hideReplacedBuildingPreview,
  restoreBuildingPreview,
} from "./progressiveBuildingCoverage";
import {
  buildingDetailProfile, buildingDetailDistricts, buildingDetailViewPoints, selectBuildingDetailDistricts,
  type BuildingDetailDistrict,
} from "./buildingDetailStreaming";
import { spreebogenWalkSurfaceAt } from "./spreebogenBankProfile";
import { musicMuseumEntranceCanopyWalkableAt } from "./museumLenneProfile";
import { domAltesExtraSolidAt, domAltesExtraGroundAt } from "./domAltesMuseumProfile";
import { nationalgaleriePorticoWalkableAt, nationalgaleriePorticoSolidAt, nationalgalerieWalkSurfaceAt } from "./museumTriadProfile";
import {
  TOUCH,
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Fog,
  Group,
  HemisphereLight,
  InstancedMesh,
  Line,
  LineBasicMaterial,
  LineSegments,
  Material,
  Matrix4,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PCFShadowMap,
  Points,
  Raycaster,
  RingGeometry,
  Scene,
  Shape,
  Spherical,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Texture,
  UnsignedByteType,
  Vector2,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { SpreeWaveRenderPass } from "./spreeWaveRenderPass";
import { SMAAPass } from "three/examples/jsm/postprocessing/SMAAPass.js";
import { applyArchitecturalInkMode } from "./architecturalInk";
import {
  type ArchitecturalSignature,
  type FocusCamera,
  createArchitecturalSignature,
  createIceOnRails,
  focusCameraForSignature,
} from "./ArchitecturalLandmarks";
import { createArdHauptstadtstudioRoofCollision } from "./ArdHauptstadtstudioCollision";
import { reichstagspraesidentenpalaisDetailSolidAt } from "./Reichstagspraesidentenpalais";
import { createHistoricParkBridgeCollision } from "./HistoricParkBridgeCollision";
import { createHauptbahnhofGrillstand } from "./HauptbahnhofGrillstand";
import { createMeiningerHotel } from "./MeiningerHotel";
import { createChancelleryExtension } from "./ChancelleryExtension";
import { createCityRecognitionRefinements } from "./CityRecognitionRefinements";
import { createBebelplatzMemorial } from "./BebelplatzMemorial";
import { createSpreeRailings } from "./SpreeRailings";
import { createSchlossNaturkundeShells } from "./SchlossNaturkundeShells";
import { createSchlossNaturkundeFacades } from "./SchlossNaturkundeFacades";
import { createBebelplatzBuildingShells } from "./BebelplatzBuildingShells";
import { createBebelplatzFacades } from "./BebelplatzFacades";
import { createHedwigCathedral } from "./HedwigCathedral";
import { createCivicLandmarks } from "./CivicLandmarks";
import {
  centralCivicDetailsVisible,
  centralCivicFocusCamera,
  createCentralCivicDetails,
  createBundestagSpreeConnection,
} from "./CentralCivicDetails";
import {
  BERLINER_ENSEMBLE_PUBLIC_ART_PROFILE,
  berlinerEnsemblePublicArtSolidAt,
  setBerlinerEnsemblePublicArtSnow,
} from "./BerlinerEnsembleMemorials";
import { isEuropaCenterStarTarget, updateEuropaCenterStars } from "./CityWestDetails";
import {
  type BerlinerEnsembleRoofSignMotionDecision,
  type BerlinerEnsembleRoofSignMotionOptions,
  berlinerEnsembleRoofSignMotionDecision,
  collectBerlinerEnsembleRoofSignTargets,
  isBerlinerEnsembleRoofSignOnScreen,
  isBerlinerEnsembleRoofSignTarget,
  updateBerlinerEnsembleRoofSign,
} from "./BerlinerEnsemble";
import {
  createTunnelInteriorTester,
  createTunnelPortals,
  setTunnelPortalPresentation,
  tunnelMouthViews,
  type TunnelPortalApproach,
  type TunnelPortalCourse,
  type TunnelPortalId,
} from "./TunnelPortals";
import {
  BEETHOVEN_HAYDN_MOZART_PROFILE,
  createKrolloperSculptureEnsemble,
  createMemorialLandmarks,
  memorialFocusDistance,
} from "./MemorialLandmarks";
import {
  TIERGARTEN_LITERARY_MEMORIALS_PROFILE,
  setTiergartenLiteraryMemorialsSnow,
  tiergartenLiteraryMemorialSolidAt,
} from "./TiergartenLiteraryMemorials";
import {
  WAGNER_MEMORIAL_PROFILE,
  setWagnerMemorialSmoothVisibility,
  setWagnerMemorialSnow,
  wagnerMemorialFocusForMode,
  wagnerMemorialSolidAt,
} from "./WagnerMemorial";
import {
  BERLIN_JUNCTION_PROFILE,
  berlinJunctionSolidAt,
  createBerlinJunction,
  setBerlinJunctionPresentation,
} from "./BerlinJunction";
import {
  QUEER_RAINBOW_MEMORIAL_PROFILE,
  createQueerRainbowMemorial,
  setQueerRainbowMemorialSnow,
} from "./QueerRainbowMemorial";
import {
  CSD_ATTACK_MEMORIAL_PROFILE,
  createCsdAttackMemorial,
  csdAttackMemorialSolidAt,
  setCsdAttackMemorialSnow,
} from "./CsdAttackMemorial";
import {
  createCulturalLandmarks,
  culturalFocusCamera,
} from "./CulturalLandmarks";
import { setStarbucksPariserPlatzSnow } from "./StarbucksPariserPlatz";
import {
  createExpandedCityDetails,
  expandedCityFocusCamera,
  funboxEntranceFocusCamera,
} from "./ExpandedCityDetails";
import {
  MOABIT_PRISON_MEMORIAL_MARKER_Y,
  MOABIT_PRISON_MEMORIAL_PROFILE,
  moabitPrisonMemorialFocusForMode,
  moabitPrisonMemorialFocusTarget,
  moabitPrisonMemorialSolidAt,
  setMoabitPrisonMemorialSmoothVisibility,
  setMoabitPrisonMemorialSnow,
} from "./MoabitPrisonMemorialPark";
import {
  INVALIDENFRIEDHOF_DETAIL_PROFILE,
  setInvalidenfriedhofSnow,
} from "./InvalidenfriedhofDetails";
import {
  WEIDENDAMMER_BRIDGE_FOCUS_CAMERA,
  WEIDENDAMMER_BRIDGE_MARKER_Y,
  WEIDENDAMMER_BRIDGE_PROFILE,
  setWeidendammerBridgePresentation,
  weidendammerBridgeSolidAt,
} from "./WeidendammerBridgeDetails";
import { createSonyCenterForumRoof } from "./SonyCenterForumRoof";
import { setCoreBridgeRoadPresentationV242 } from "./CoreBridgeRoadDetailsV242";
import { createCoreSpreeBridgesV242, createCoreSpreeBridgeNavigationV242, setCoreSpreeBridgePresentationV242 } from "./CoreSpreeBridgesV242";
import { createSpreebogenPark, createSpreebogenLawnGroundAt } from "./SpreebogenPark";
import {
  type ParkDetailsPayload,
  type ParkPathTerrainAt,
  createParkDetailsCooperative,
  createCoreParkPathTerrainSampler,
  parkDetailFocusDistance,
  setParkDetailsFocus,
  setParkSnowPresentation,
  setParkSettledDetail,
} from "./ParkDetails";
import {
  CAMERA_TARGET_CROSSING_MIN_M,
  PINCH_TARGET_CROSSING_ZONE_M,
  REGIERUNGSVIERTEL_FLIGHT_BOUNDS,
  type SignedPinchDolly,
  advanceSignedPinchDolly,
  type CameraPose,
  captureCameraPose,
  classifyTwoFingerGesture,
  continuousFlightSpeeds,
  createCameraRigStabilizationScratch,
  createScreenAnchoredZoomScratch,
  createSignedPinchDolly,
  screenRelativeFlightDelta,
  stabilizeCameraRig,
  decayPanMomentum,
  twoFingerPanFlight,
  viewHeadingFlightDelta,
  zoomCameraAtScreenPoint,
} from "./cameraNavigation";
import { constrainSurfaceCameraRig, surfaceOrbitMaxPolar, surfaceUndersideView } from "./surfaceCameraNavigation";
import {
  PEDESTRIAN_EYE_HEIGHT_M,
  PEDESTRIAN_FOV_DEGREES,
  PEDESTRIAN_IDLE_INPUT,
  PEDESTRIAN_VIEW_DISTANCE_M,
  addPedestrianParkObstacles,
  addFirstParkTreeObstacles,
  compilePedestrianWater,
  createPedestrianEnvironment,
  createPedestrianParkTreeSolidTester,
  createPedestrianState,
  createPedestrianRecoveryHistory,
  rememberPedestrianRecoveryState,
  recoverPedestrian,
  jumpPedestrian,
  lookPedestrian,
  pedestrianPointIsBlocked,
  pedestrianPointIsWater,
  pedestrianSpawnFromView,
  setPedestrianYaw,
  stepPedestrian,
  type PedestrianEnvironment,
  type PedestrianInput,
  type PedestrianState,
  type PedestrianRecoveryHistory,
} from "./pedestrianNavigation";
import {
  captureNavigationSnapshot,
  restoreNavigationSnapshot,
  type NavigationSnapshot,
} from "./navigationContinuity";
import { findPedestrianFlightRecoveryPosition } from "./pedestrianFlightRecovery";
import {
  createSchwellenraumFlightScratch,
  resolveSchwellenraumFlightTranslation,
  type SchwellenraumFlightScratch,
} from "./schwellenraumNavigation";
import {
  createSchwellenraumInteriors,
  schwellenraumInteriorGroundAt,
  schwellenraumInteriorSolidAt,
  schwellenraumProtectedAt,
  setSchwellenraumInteriorsPresentation,
} from "./SchwellenraumInteriors";
import { federalStateRepresentationSolidAt } from "./FederalStateRepresentations";
import {
  createSchwellenraumMemorialProtectionIndex,
  schwellenraumProtectedMemorialAt,
} from "./schwellenraumMemorialProtection";
import {
  DEFAULT_THREE_CAMERA_OFFSET,
  DEFAULT_THREE_TARGET_WORLD,
} from "./resetView";
import {
  FINE_DETAIL_LAYER_NAMES,
  FINE_DETAIL_SHOW_DISTANCE_M,
  FINE_DETAIL_HIDE_DISTANCE_M,
  INK_LINE_REFERENCE_FEATURE_M,
  MICRO_DETAIL_LAYER_NAMES,
  MICRO_DETAIL_SHOW_DISTANCE_M,
  MICRO_DETAIL_HIDE_DISTANCE_M,
  inkLineFadeOpacity,
  nextInkLineFadeState,
  nextFineDetailVisible,
  nextMicroDetailVisible,
  projectedPixelSize,
  readDetailFadeRangeM,
} from "./fineDetailFade";
import {
  installFlatUnlitShader,
  setBuildingColorMode,
  setFlatUnlit,
} from "./drawnBuildings";
import { minecraftFogRange } from "./minecraftFog";
import { setQuadrigaMode } from "./Quadriga";
import { DRAWN_LIGHT, PRESENTATION_TONE } from "./presentationTone";
import {
  type PrismPayload,
  type PrismBuilding,
  type SurfacePayload,
  ISO_GROUND_SHADES,
  SURFACE_WORLD_FILE,
  PRISM_WORLD_FILE,
  createBridgeStructures,
  createIsometricCityRuntimeStepsV359 as createIsometricCityStepsV309,
  setIsoNightPresentation,
} from "./IsometricCityWorld";
import {
  DESKTOP_INITIAL_BUILDING_COUNT,
  MOBILE_INITIAL_BUILDING_COUNT,
  progressiveAttachmentRemainingMs,
  PROGRESSIVE_WORLD_FALLBACK_DELAY_MS,
  PROGRESSIVE_RETRY_DELAYS_MS,
  PROGRESSIVE_WORLD_IDLE_TIMEOUT_MS,
  progressiveAttachmentReady,
  progressiveWorldStopPolicy,
  progressiveWorldTransition,
  progressiveWorldVisibilityTransition,
  splitProgressiveBuildings,
  tryProgressiveWorkerOperation,
  type ProgressiveWorldState,
  type ProgressiveWorldWorkerInput,
} from "./progressiveWorld";
import {
  deserializeTransferredObject3D,
  objectMaterialsIncludingTransferredAlternates,
} from "./transferableObject3D";
import {
  GROUND_CONTEXT_FILE,
  type VoxelPayload,
  VOXEL_WORLD_FILE,
  WATER_TOP_Y,
  smoothGroundTopSampler,
  worldGroundSampler,
} from "./terrainPayload";
import { setMinecraftArchitecturePresentation } from "./MinecraftArchitecturalLandmarks";
import { hauptbahnhofGroundAt, hauptbahnhofSolidAt, hauptbahnhofCirculationBoundsAt } from "./HauptbahnhofNavigation";
import { createHbfStationRuntimeV291, type HbfLiftRide } from "./HbfStationMotionV291";
import { hbfLiftCabinPosition, hbfLiftLanding, hbfLiftLandingNear, type HbfLiftLanding } from "./HbfLiftAccess";
import {
  applyMinecraftVisibility,
  minecraftOwnsVisibility,
  restoreMinecraftVisibility,
  type MinecraftVisibilityRoots,
} from "./MinecraftVisibility";
import {
  createMinecraftHeroCameraRigScratch,
  minecraftHeroCollisionEnabled,
  minecraftHeroGroundAt,
  minecraftHeroSolidAt,
  reconcileMinecraftHeroCameraRig,
  resolveMinecraftHeroFlightTranslation,
  type MinecraftHeroCameraRig,
  type MinecraftHeroCameraRigScratch,
} from "./MinecraftHeroNavigation";
import {
  invalidenfriedhofPedestrianSolidAt,
  visualModeWalkableInteriorAt,
} from "./visualModePedestrianAccess";
import {
  type MinecraftMobField,
  createMinecraftMobs,
  setMinecraftMobsVisible,
  updateMinecraftMobs,
} from "./MinecraftMobs";
import {
  type MinecraftLootBoxField,
  createMinecraftLootBoxes,
  setMinecraftLootBoxesVisible,
  updateMinecraftLootBoxes,
} from "./MinecraftLootBoxes";
import { hasDrawnHumboldthafenV369, restoreHumboldthafenWaterV369 } from "./HumboldthafenRailV369";
import {
  RAIL_LINES_FILE,
  type RailPayload,
  createRailNetwork,
} from "./RailNetwork";
import {
  createTramCatenary,
  createUndergroundNetwork,
  setUndergroundPresentation,
} from "./UndergroundNetwork";
import { createCityStaffage } from "./CityStaffage";
import {
  STREET_DETAILS_FILE,
  type StreetDetailsPayload,
  createTrafficSignals,
  updateTrafficSignals,
  updateVisibleTrafficSignals,
} from "./TrafficSignals";
import altMitteTransportCorrectionsV206 from "./data/altMitteTransportCorrectionsV206.json";
import { withAltMitteTrafficV206 } from "./AltMitteTransportV206";
import { createFuelStations } from "./FuelStations";
import { createRiversideVenues } from "./RiversideVenues";
import { createSpreebogenOffice } from "./SpreebogenOffice";
import { createVessels } from "./Vessels";
import { createTiergartenMonuments, setFechterFallbackHiddenV352 } from "./TiergartenMonuments";
import { cutInvalidenGroundRunsV371, trimInvalidenSurfaceV371 } from "./invalidenGroundOwnershipV371";
import { createInitialDrawnWater, drawnWaterMonumentKeys } from "./initialDrawnWater";
import {
  ACTIVE_MOTION_FRAME_INTERVAL_MS,
  boundedMotionFrameDeltaSeconds,
  environmentFrameIntervalMs,
  preservedBackbufferRequired,
  renderFrameRequired,
  renderPixelRatio,
  stableWebglMemoryProfile,
  stableViewportSize,
} from "./renderQuality";
import { browserUsesMobileViewerProfile } from "./viewerResidency";
import { unpaintedCanvas } from "./deferredCanvasTexture";
import { configureSmaaEdgeTarget } from "./smaaEdgeTarget";
import type { PublicAmenitiesV332 } from "./PublicAmenitiesV332";
import type { BusStopsV334 } from "./BusStopsV334";
import type { RailAccessV334 } from "./RailAccessV334";
import { fetchJsonWithRetry, type FetchLike } from "./resilientFetch";
import type { createStartupWorldRequests } from "./startupWorldRequests";
import {
  type CivicWindFlagTarget,
  civicFlagFrameIntervalMs,
  civicWindFlagsOnScreen,
  collectCivicWindFlagTargets,
  createCivicWindFlagScreenScratch,
  setWindFlagWinterPresentation,
  updateWindFlags,
} from "./WindFlags";
import {
  type ModerateRain,
  createModerateRain,
  setRainPresentation,
  updateModerateRain,
} from "./WeatherEffects";
import {
  type Snowstorm,
  createSnowstorm,
  setSnowstormPresentation,
  snowfallAnimationActive,
  updateSnowstorm,
} from "./SnowstormEffects";
import {
  type PedestrianTouchTap,
  accumulateBoundedFrameDelta,
  isPedestrianJumpDoubleTap,
  isPedestrianTouchTap,
  pedestrianWheelForwardInput,
  THREE_MOUSE_GESTURE_SETTINGS,
  touchInteractionAfterPanGlideCancel,
  viewerGestureResetRequired,
  wheelNavigationIntent,
  wheelZoomFactor,
} from "./viewerGestures";
import { createDistrictContext } from "./districtContext";
import { publishedNavigationMode, type VisualMode } from "./visualMode";
import {
  createMinecraftMaterialState,
  disposeMinecraftMaterialState,
  releaseMinecraftMaterialBindings,
  restoreMinecraftMaterialPresentation,
  setMinecraftMaterialPresentation,
  type MinecraftMaterialState,
} from "./visual-modes/minecraft/materialMode";
import { minecraftStabilityPolicy } from "./visual-modes/minecraft/stability";
import {
  SCHWELLENRAUM_SKY_COLOR,
  createSchwellenraumPraesentation,
  schwellenraumObjektmodus,
  setSchwellenraumDatenSchutz,
  setSchwellenraumPraesentation,
} from "./visual-modes/schwellenraum/presentation";
import {
  groundOverlayPresentationV329,
  schwellenraumMaterialFor,
  setSchwellenraumStandardMaterialTone,
} from "./visual-modes/schwellenraum/materialGrade";
import {
  type SchwellenraumMotionDecision,
  type SchwellenraumMotionOptions,
  countSchwellenraumMovingFlags,
  schwellenraumMotionDecision,
  updateSchwellenraumMovingFlags,
} from "./visual-modes/schwellenraum/motion";
import {
  PARISER_PLATZ_ENTITY_FRAME_INTERVAL_MS,
  PARISER_PLATZ_ENTITY_INITIAL_TIME_SECONDS,
  type PariserPlatzEntityLoop,
  createPariserPlatzLoopScreenScratch,
  isPariserPlatzEntityLoopOnScreen,
  pariserPlatzEntityLoopFromRoot,
  updatePariserPlatzEntityLoop,
} from "./visual-modes/schwellenraum/pariserPlatzEntityLoop";
import {
  SCHWELLENRAUM_WATER_FRAME_INTERVAL_MS,
  SCHWELLENRAUM_WATER_INITIAL_TIME_SECONDS,
  setSchwellenraumWaterAtmospherePresentation,
  updateSchwellenraumWaterAtmosphere,
} from "./visual-modes/schwellenraum/waterAtmosphere";
import {
  SCHWELLENRAUM_TOWER_STEAM_FRAME_INTERVAL_MS,
  SCHWELLENRAUM_TOWER_STEAM_INITIAL_TIME,
  createSchwellenraumTowerSteam,
  isSchwellenraumTowerSteamOnScreen,
  setSchwellenraumTowerSteamPresentation,
  updateSchwellenraumTowerSteam,
} from "./visual-modes/schwellenraum/towerSteam";
import {
  createSchwellenraumStaticPropCollision,
  installSchwellenraumStaticProps,
} from "./visual-modes/schwellenraum/staticProps";
import {
  deriveUnterDenLindenMedianSamples,
  installUnterDenLindenMedianSamples,
} from "./visual-modes/schwellenraum/unterDenLindenMedian";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";

type SceneLandmark = {
  name: string;
  role: string;
  world: [number, number, number];
};

export type TunnelPayload = {
  clear_height_m: number;
  clear_width_each_direction_m: number;
  depth_status: string;
  geometry_status: string;
  portal_approaches?: Partial<Record<TunnelPortalId, TunnelPortalApproach>>;
  points: [number, number, number][];
};

type SceneManifest = {
  architectural_signatures?: ArchitecturalSignature[];
  landmarks: SceneLandmark[];
  park_details?: {
    file: string;
    geometry_status: string;
    source: string;
  };
  source: { attribution: string };
  tiergartentunnel: TunnelPayload;
};

type ViewAngles = {
  azimuthDegrees: number;
  polarDegrees: number;
  underside: boolean;
};

export type LightingMode = VisualMode;

export type PedestrianPose = {
  headingDegrees: number;
  insideTunnel: boolean;
  x: number;
  z: number;
  surroundingTiles?: readonly SurroundingNavigationTile[];
  outlineTiles?: readonly SurroundingNavigationTile[];
};

type ThreeViewerProps = {
  active: boolean;
  canvasAriaLabel: string;
  lightingMode: LightingMode;
  floodDepth?: FloodDepth;
  // Only meaningful while lightingMode === "night"; day/minecraft ignore it.
  // See nightLighting.ts for the persisted preference this mirrors.
  nightLightsOn: boolean;
  pedestrianMode: boolean;
  precipitationEnabled: boolean;
  progressLabel: string;
  publicAmenitiesOn?: boolean;
  startupLanguage?: "de" | "en";
  sceneUrl: string;
  startupSources?: ReturnType<typeof createStartupWorldRequests>;
  selectedLandmark: string;
  openingLandmark?: string | null;
  initialNavigation?: NavigationSnapshot | null;
  initialWalkingStart?: boolean;
  initialFlightStart?: boolean;
  initialFlightView?: StartupFlightView | null;
  reichstagSectionOpen?: boolean;
  reichstagSectionView?: ReichstagSectionViewV319;
  onReichstagSectionViewChange?: (view: ReichstagSectionViewV319) => void;
  onReichstagSectionChange?: (open: boolean) => void;
  pergamonRevealed?: boolean;
  onPergamonRevealChange?: (revealed: boolean) => void;
  onConcertInteriorChange?: (entered: boolean, restoreAudio?: boolean) => void;
  onError: (message: string) => void;
  onPedestrianPoseChange: (pose: PedestrianPose | null) => void;
  onPedestrianRespawn: () => void;
  onReady: () => void;
  onWarning: (message: string) => void;
  onViewChange: (angles: ViewAngles) => void;
};

export type ThreeViewerHandle = {
  captureNavigation: () => NavigationSnapshot | null;
  recoverPedestrian: () => "checkpoint" | "nearby" | "flight" | "unavailable";
  focusNavigation: () => void;
  flyBy: (horizontal: number, vertical: number) => void;
  flyForwardBy: (strafe: number, forward: number) => void;
  focusLandmark: (name: string, immediate?: boolean, openingView?: boolean) => void;
  reset: () => void;
  rotateBy: (degrees: number) => void;
  setAzimuth: (degrees: number) => void;
  setFlightInput: (strafe: number, forward: number, vertical: number, speedMultiplier?: number) => void;
  setOrbitInput: (horizontal: number, vertical: number) => void;
  setPanInput: (horizontal: number, vertical: number) => void;
  setPedestrianMode: (enabled: boolean) => boolean;
  setPedestrianFastRun: (enabled: boolean) => void;
  setPedestrianSprint: (enabled: boolean) => void;
  setUnderside: (enabled: boolean) => void;
  /** Positive degrees raise the view; negative degrees lower it. */
  tiltBy: (degrees: number) => void;
  zoomBy: (factor: number) => void;
  jumpPedestrian: (higher?: boolean) => boolean;
};

type PedestrianRuntime = {
  recoveryHistory: PedestrianRecoveryHistory;
  cameraDirty: boolean;
  enabled: boolean;
  environment: PedestrianEnvironment | null;
  requested: boolean;
  savedFov: number;
  savedNear: number;
  savedPose: CameraPose | null;
  savedUnderside: boolean;
  state: PedestrianState | null;
};

type HbfLiftPanel = HbfLiftLanding & { ride?: "waiting" | "riding"; destination?: number };
const HBF_LIFT_LEVEL_LABELS = {
  de: ["2. OG · Gleise 11–16", "1. OG · Läden", "EG · Ausgänge", "1. UG · Läden", "2. UG · Gleise 1–8"],
  en: ["Level 2 · Tracks 11–16", "Level 1 · Shops", "Ground floor · Exits", "Level −1 · Shops", "Level −2 · Tracks 1–8"],
};
const HBF_LIFT_LEVEL_SHORT = {
  de: ["2. OG", "1. OG", "EG", "1. UG", "2. UG"],
  en: ["L2", "L1", "G", "L−1", "L−2"],
};

type ProgressiveWorldAttachMessage = Exclude<
  CityWorkerOutput,
  { type: "error" }
>;

type ProgressiveWorldQueuedMessage = {
  enqueuedAt: number;
  message: ProgressiveWorldAttachMessage;
};

type Runtime = {
  reichstagSectionV319?: ReichstagSectionV319;
  pergamonReveal?: PergamonReveal;
  columbiahalleV257?: ColumbiahalleV257;
  camera: PerspectiveCamera;
  centralDetails: Group;
  cityStaffage: Group;
  civicDetails: Group;
  coarsePointer: boolean;
  controls: OrbitControls;
  composer: EffectComposer;
  culturalDetails: Group;
  disposed: boolean;
  floodWater: FloodWater | null;
  floodExtentLoad?: AbortController;
  floodExtentReady?: boolean;
  floodDepth: FloodDepth;
  floodElapsedSeconds: number;
  floodLastFrameAt: number;
  focusCameraByName: Map<string, FocusCamera>;
  hemisphere: HemisphereLight;
  interactionUntil: number;
  landmarkByName: Map<string, SceneLandmark>;
  marker: Group;
  markerTimer: number | null;
  navigationScratch: {
    applied: Vector3;
    boundedRequest: Vector3;
    boundedTarget: Vector3;
    delta: Vector3;
    flightCollision: SchwellenraumFlightScratch;
    heading: Vector3;
    minecraftPreviousRig: MinecraftHeroCameraRig;
    minecraftProposedRig: MinecraftHeroCameraRig;
    minecraftRigCollision: MinecraftHeroCameraRigScratch;
    orbitOffset: Vector3;
    orbitSpherical: Spherical;
    previousCamera: Vector3;
    previousTarget: Vector3;
    right: Vector3;
    up: Vector3;
    zoom: ReturnType<typeof createScreenAnchoredZoomScratch>;
  };
  minecraftMaterialState: MinecraftMaterialState;
  minecraftLootBoxes: MinecraftLootBoxField | null;
  minecraftMobs: MinecraftMobField | null;
  monuments: Group;
  schwellenraumContentReady: boolean;
  schwellenraumInteriors: Group;
  schwellenraumPraesentation: Group;
  schwellenraumWorldDetailsInstaller: (() => void) | null;
  berlinerEnsembleRoofSignElapsedSeconds: number;
  berlinerEnsembleRoofSignLastFrameAt: number;
  berlinerEnsembleRoofSignTargets: Object3D[];
  europaCenterStarTargets: Object3D[];
  europaCenterStarElapsedSeconds: number;
  europaCenterStarLastFrameAt: number;
  schwellenraumFlagElapsedSeconds: number;
  schwellenraumLastFlagFrameAt: number;
  schwellenraumLastPariserPlatzFrameAt: number;
  schwellenraumLastWaterFrameAt: number;
  schwellenraumLastTowerSteamFrameAt: number;
  schwellenraumTowerSteamElapsedSeconds: number;
  schwellenraumTowerSteam: Mesh | null;
  schwellenraumMovingFlagCount: number;
  civicWindFlagTargets: CivicWindFlagTarget[];
  schwellenraumPariserPlatzElapsedSeconds: number;
  schwellenraumPariserPlatzLoop: PariserPlatzEntityLoop | null;
  schwellenraumWaterElapsedSeconds: number;
  schwellenraumWaterLightCount: number;
  schwellenraumMovingRootsScratch: Object3D[];
  schwellenraumWaterRootsScratch: Object3D[];
  parkDetails: Group;
  districtPathTerrainAt?: ParkPathTerrainAt;
  pedestrian: PedestrianRuntime;
  presentationReady: boolean;
  firstCityFrameRendered?: boolean;
  navigationRestored: boolean;
  openingDetailReady: boolean;
  openingPlaceV378?: {
    name: string; x: number; z: number; required: string[]; meshName?: string; waitForAll?: boolean; seen: Set<string>;
    settled: boolean; timer?: ReturnType<typeof setTimeout>; startOutlines?: () => void;
    castle?: Group; castleNative?: boolean; createCastle?: (native: boolean) => Group;
  };
  openingGalleryRequired: boolean;
  openingWalkingPending: boolean;
  cityWestEarlyV379?: {drawn?: Group; prepared?: Promise<Group>; native?: Group; pending?: boolean; drawnAdopted?: boolean; lastCheck?: number};
  notifyPresentationReady: () => void;
  rain: ModerateRain;
  reducedMotion: boolean;
  precipitationEnabled: boolean;
  snowstorm: Snowstorm;
  renderer: WebGLRenderer;
  gpuWarmup?: SceneGpuWarmup;
  gpuResidency?: SceneGpuResidency;
  geometryResidency?: SceneGeometryGpuResidency;
  riverRipplesV348?: WaterRipplesV348;
  districtContext?: ReturnType<typeof createDistrictContext>;
  surroundingCity?: SurroundingCity;
  selectedPlaceFocusV383?: SurroundingPlaceFocusV383;
  coreUbahnV326?:Map<Group,UbahnGroundRuntimeV326>;
  coreUbahnLifecycleV326?:ReturnType<typeof createCoreUbahnLifecycleV326<Group,NorthernFidelityBundleV309>>;
  surroundingCityPendingV323?: Promise<void>;
  districtPreload?: ReturnType<typeof preloadSurroundingManifest>;
  resumeSurroundingOutlinesV379?: () => void;
  mobileConstruction?: ReturnType<typeof createMobileConstructionTasks>;
  firstUploadParkingV323?: FirstUploadScheduleV323;
  zooAnimalsV282?: ReturnType<typeof createZooAnimalRuntimeV282>;
  hbfStationV291?: ReturnType<typeof createHbfStationRuntimeV291>;
  outerThinOutlines?: Group;
  sourceQuarterKeysV303?:ReadonlySet<string>;
  scheduleGpuWarmup?: () => void;
  /** A visual mutation waiting for one deterministic on-demand render. */
  renderInvalidated: boolean;
  /** Static desktop shadows refresh once after mutation, never per move. */
  shadowInvalidated: boolean;
  scene: Scene;
  sceneRootUrl: URL;
  signatures: Group;
  skyFill: DirectionalLight;
  sun: DirectionalLight;
  tunnel: Group;
  cameraInsideTunnel: boolean;
  tunnelInteriorAt: ((x: number, y: number, z: number) => boolean) | null;
  tunnelPortals: Group;
  tunnelPoints: TunnelPayload["points"] | null;
  tunnelPortalCourse: TunnelPortalCourse | null;
  tunnelPortalInteriorVisible: boolean;
  groundPayloadPromise?: Promise<VoxelPayload>;
  prismPayloadPromise?: Promise<PrismPayload>;
  railPayloadPromise?: Promise<RailPayload>;
  streetPayloadPromise?: Promise<StreetDetailsPayload>;
  surfacePayloadPromise?: Promise<SurfacePayload>;
  voxelPayloadPromise?: Promise<VoxelPayload>;
  progressiveWorldBatches: Group[];
  arrivalRoadViewV376?: ReturnType<typeof createArrivalRoadViewV376>;
  mobileBuildingDistricts?: readonly BuildingDetailDistrict[];
  mobileBuildingWanted?: readonly string[];
  mobileBuildingLastUsed?: Map<string, number>;
  mobileBuildingViewRevision?: number;
  mobileBuildingLastView?: { x: number; z: number; at: number };
  progressiveWorldAttachCancel?: () => void;
  progressiveWorldInput?: ProgressiveWorldWorkerInput;
  progressiveWorldMessages: ProgressiveWorldQueuedMessage[];
  progressiveWorldState: ProgressiveWorldState;
  progressiveWorldStartCancel?: () => void;
  progressiveRetryAttempts?: number;
  progressiveRetryTimer?: ReturnType<typeof setTimeout>;
  progressiveWorkerIdleTimer?: ReturnType<typeof setTimeout>;
  progressiveWorldWorker?: CityWorker;
  mobileRoadSnapshot?: MobileRoadSnapshot;
  progressiveUploadPacer?: ReturnType<typeof createProgressiveUploadPacer>;
  outsideCurrentRoadView?: (root: Group, id: string) => boolean;
  loadSignal: AbortSignal;
  reportWorldFailure: () => void;
  ensurePedestrianWater: () => void;
  worldFailureReported: boolean;
  contextLost: boolean;
  reportStartupWork?: (work: StartupWorkV309) => void;
  northernV309?: NorthernLoaderV309<NorthernFidelityBundleV309>;
  governmentOfficesV321?: {drawn?:GovernmentOfficesV321;native?:GovernmentOfficesV321};
  progressiveWorldAttachingV321?:boolean;
  governmentCentralV321?:GovernmentCentralV321;
  governmentCentralPendingV321?:Promise<void>;
  governmentCentralRetryV321?:boolean;
  northernLastScanV309?: number;
  outerOutlineTaskV309?: Promise<void>;
  northernOriginalGroundV309?: { drawn?: (x:number,z:number)=>number|null; native?: (x:number,z:number)=>number|null };
  amenityGroundRevisionV332?: number;
  namedGravesSolidAtV347?: (x:number,y:number,z:number,radius:number,native:boolean)=>boolean;
  startDeferredDetails: () => void;
  mitteTreesV375?: boolean;
  trafficSignals?: Group | null;
  potsdamerTrafficTower: Group;
  tramCatenary: Group;
  cancelPanGlide?: () => void;
  isoWorld: Group | null;
  isoWorldState: "failed" | "idle" | "loading";
  // Far-zoom anti-flicker (v0.53.0): every ink-line LineSegments material
  // drawn by drawnKit's finishDrawnGroup ("<name> ink lines") collected
  // once per isoWorld (re)build, so its opacity can be dampened by
  // projected pixel width every frame without re-walking the scene graph.
  inkLineMaterials: Set<LineBasicMaterial>;
  quadrigaInk?: ReturnType<typeof createQuadrigaInkTarget>;
  inkLineObjects: Array<LineSegments<BufferGeometry, LineBasicMaterial>>;
  // Small ornament only, with cached world bounds. Complete architecture and
  // street furniture never participate in distance-dependent visibility.
  fineDetailObjects: DistanceDetailTarget[];
  fineDetailVisible: boolean;
  microDetailObjects: DistanceDetailTarget[];
  microDetailVisible: boolean;
  farZoomAntiFlickerDistanceM: number;
  farZoomAntiFlickerFovDegrees: number;
  farZoomAntiFlickerViewportHeightPx: number;
  farZoomAntiFlickerCameraPosition: Vector3;
  /** Explicit lens owned by the active curated landmark close-up. */
  focusedCameraFov: number | null;
  voxelWorld: Group | null;
  voxelWorldState: "failed" | "idle" | "loading";
  lightingMode: LightingMode;
  nightLightsOn: boolean;
  underside: boolean;
  undergroundNetwork: Group;
  underwater: boolean;
  aboveWaterAppearance: AboveWaterAppearance | null;
};

function createDeferredSchwellenraumRoot(name: string): Group {
  const root = new Group();
  root.name = name;
  root.visible = false;
  root.userData.schwellenraumDeferred = true;
  return freezeStaticSceneTransform(root);
}

function adoptSchwellenraumRoot(target: Group, source: Group): void {
  target.name = source.name;
  target.visible = source.visible;
  target.userData = {
    ...target.userData,
    ...source.userData,
    schwellenraumDeferred: false,
  };
  while (source.children.length > 0) target.add(source.children[0]);
}

function runSchwellenraumWorldDetailsInstaller(runtime: Runtime): void {
  const install = runtime.schwellenraumWorldDetailsInstaller;
  if (!install || !runtime.schwellenraumContentReady) return;
  runtime.schwellenraumWorldDetailsInstaller = null;
  install();
  applyLightingToRoot(
    runtime.schwellenraumPraesentation,
    runtime.lightingMode,
    runtime.nightLightsOn,
  );
  invalidateScenePresentation(runtime);
}

/** Allocate hidden mode-only geometry only when the mode is actually used. */
function ensureSchwellenraumContent(runtime: Runtime): boolean {
  if (runtime.schwellenraumContentReady) return false;
  adoptSchwellenraumRoot(
    runtime.schwellenraumPraesentation,
    createSchwellenraumPraesentation(runtime.coarsePointer ? "mobile" : "full"),
  );
  runtime.schwellenraumPariserPlatzLoop = pariserPlatzEntityLoopFromRoot(
    runtime.schwellenraumPraesentation,
  );
  const interiors = createSchwellenraumInteriors({ parliamentInteriorsV295: runtime.signatures.children.some(model=>model.userData.parliamentInteriorsV295 === true && model.userData.native === false) });
  if (runtime.coarsePointer) interleaveStaticGeometry(interiors);
  adoptSchwellenraumRoot(runtime.schwellenraumInteriors, interiors);
  runtime.schwellenraumContentReady = true;
  runSchwellenraumWorldDetailsInstaller(runtime);
  applyLightingToRoot(
    runtime.schwellenraumInteriors,
    runtime.lightingMode,
    runtime.nightLightsOn,
  );
  invalidateScenePresentation(runtime);
  return true;
}

function minecraftVisibilityRoots(runtime: Runtime): MinecraftVisibilityRoots {
  return {
    centralDetails: runtime.centralDetails,
    cityStaffage: runtime.cityStaffage,
    civicDetails: runtime.civicDetails,
    signatures: runtime.signatures,
  };
}

function setSandkrugBridgePresentation(root: Object3D, mode: LightingMode): void {
  const bridge = root.getObjectByName("Sandkrugbrücke drawn architecture");
  if (bridge) bridge.visible = mode !== "minecraft";
}

/**
 * Minecraft visibility owns whole signature branches; the Weidendammer
 * presentation owns the smooth-vs-block replacement inside the otherwise
 * retained bridge branch. Re-apply that leaf policy after every filter or
 * restore so Day -> Minecraft -> Day/Snow cannot save the wrong baseline.
 */
function prepareViewerDiningFacadeV296(runtime:Runtime,enabled:boolean) {
  if(!enabled)return null;
  const existing=prepareDiningAuthoredFacadeV296(runtime.centralDetails,true);
  if(existing)return existing;
  // A cached world may finish before manifest civic-detail construction.
  // Use the exact same canonical owner as a detached source in that ordering.
  const canonical=createBundestagSpreeConnection();
  try{return prepareDiningAuthoredFacadeV296(canonical,true);}
  finally{disposeObject3D(runtime,canonical);}
}

function setDiningLegacyVisibilityV296(runtime:Runtime):void {
  const facade=runtime.centralDetails.getObjectByName("Marie-Elisabeth-Lüders-Haus Spree facade");
  if(facade)facade.visible=runtime.isoWorld?.userData.parliamentaryDiningFacadeV296!==true;
}

function applyRuntimeMinecraftVisibility(
  runtime: Runtime,
  voxelMode: boolean,
): void {
  applyMinecraftVisibility(minecraftVisibilityRoots(runtime), voxelMode);
  setWeidendammerBridgePresentation(runtime.signatures, runtime.lightingMode);
  setSandkrugBridgePresentation(runtime.signatures, runtime.lightingMode);
  setCoreBridgeRoadPresentationV242(runtime.signatures, runtime.lightingMode);
  setCoreSpreeBridgePresentationV242(runtime.signatures, runtime.lightingMode);
  setPotsdamerTrafficTowerPresentation(runtime.potsdamerTrafficTower, runtime.lightingMode);
  setDiningLegacyVisibilityV296(runtime);
}

function refreshSchwellenraumMovingFlagCount(runtime: Runtime): void {
  const roots = schwellenraumMovingRoots(runtime);
  runtime.schwellenraumMovingFlagCount = countSchwellenraumMovingFlags(roots);
  runtime.civicWindFlagTargets = collectCivicWindFlagTargets(roots);
}

function schwellenraumMovingRoots(runtime: Runtime): Object3D[] {
  const roots = runtime.schwellenraumMovingRootsScratch;
  roots.length = 2;
  roots[0] = runtime.signatures;
  roots[1] = runtime.civicDetails;
  return roots;
}

function nordbahnhofPlan(runtime: Runtime) {
  return currentNordbahnhofPlan(voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld);
}

function potsdamerPassarelleAccessActive(runtime: Runtime): boolean {
  const world = voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld;
  return world?.userData.potsdamerPassarellePublicAccess === true;
}

function potsdamerSouthAccessActive(runtime: Runtime): boolean {
  const world = voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld;
  return world?.userData.potsdamerSouthPublicAccess === true;
}

const potsdamerRoutesByWorld = new WeakMap<Group, PotsdamerPavilionRoutes>();

function activePotsdamerRoutes(runtime: Runtime): PotsdamerPavilionRoutes | null {
  const world = voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld;
  return world ? potsdamerRoutesByWorld.get(world) ?? null : null;
}

function attachPotsdamerPavilions(world: Group, native: boolean): void {
  const routes = createPotsdamerPavilionRoutes(native);
  // Own both groups before cutting so the caller's rollback disposes them.
  world.add(routes.root, createPotsdamerRegionalAccess(native));
  if (!routes.cutGround(world)) throw Error("Potsdamer Platz pavilion ground openings are missing");
  potsdamerRoutesByWorld.set(world, routes);
}

function installConnectedPotsdamerNavigation(runtime: Runtime, environment: PedestrianEnvironment): void {
  const getRoutes = () => activePotsdamerRoutes(runtime);
  const connected = () => getRoutes() !== null;
  const native = () => voxelModeActive(runtime);
  installPotsdamerSouthNavigation(environment, () => potsdamerSouthAccessActive(runtime), native);
  installPotsdamerPassarelleNavigation(environment, () => potsdamerPassarelleAccessActive(runtime), native, connected);
  installPotsdamerPavilionNavigation(environment, getRoutes);
  installPotsdamerRegionalNavigation(environment, connected, native);
}

function syncPotsdamerLegacyNorth(runtime: Runtime): void {
  const legacy = runtime.culturalDetails.getObjectByName("Potsdamer Platz station entrance halls");
  if (legacy) legacy.visible = !runtime.isoWorld || !potsdamerRoutesByWorld.has(runtime.isoWorld);
}

/** Portal approaches and station interiors retain free traversal. */
function surfaceCameraTunnelExemption(runtime: Runtime): boolean {
  const p = runtime.camera.position;
  const station = activePotsdamerRoutes(runtime);
  return runtime.tunnelPortalInteriorVisible ||
    hauptbahnhofCirculationBoundsAt(p.x, p.y, p.z) ||
    nordbahnhofPlan(runtime)?.inAir(p.x, p.y, p.z) === true ||
    (potsdamerSouthAccessActive(runtime) && potsdamerSouthFlightAt(p.x, p.y, p.z)) ||
    (potsdamerPassarelleAccessActive(runtime) && potsdamerPassarelleFlightAt(p.x, p.y, p.z)) ||
    (station !== null && (station.flightAt(p.x, p.y, p.z) ||
      potsdamerRegionalFlightAt(p.x, p.y, p.z, voxelModeActive(runtime)))) ||
    runtime.tunnelInteriorAt?.(p.x, p.y, p.z) === true;
}

function cameraUnderside(runtime: Runtime): boolean {
  // Only the explicit cutaway control opens the underside. Ordinary looking
  // or downward flight must not silently hide the complete city at wide zoom.
  return runtime.underside && !runtime.pedestrian.enabled && !surfaceCameraTunnelExemption(runtime) &&
    surfaceUndersideView(runtime.camera, runtime.controls.target,
      runtime.pedestrian.environment?.groundAt, runtime.underside);
}

function updateSurfaceOrbitLimit(runtime: Runtime): void {
  runtime.controls.maxPolarAngle = surfaceCameraTunnelExemption(runtime)
    ? Math.PI - 0.06
    : surfaceOrbitMaxPolar(runtime.camera, runtime.controls.target);
}

/**
 * Translate the camera and its focal point as one rigid body. Schwellenraum
 * and Minecraft use the metric pedestrian collision field in full 3D; the
 * other visual modes retain the established bounded camera movement exactly.
 */
function applyBoundedCameraRigTranslation(
  runtime: Runtime,
  requested: Vector3,
): Vector3 {
  const scratch = runtime.navigationScratch;
  const boundedTarget = scratch.boundedTarget
    .copy(runtime.controls.target)
    .add(requested)
    .clamp(
      REGIERUNGSVIERTEL_FLIGHT_BOUNDS.min,
      REGIERUNGSVIERTEL_FLIGHT_BOUNDS.max,
    );
  const boundedRequest = scratch.boundedRequest
    .copy(boundedTarget)
    .sub(runtime.controls.target);
  let applied = boundedRequest;
  if (
    (runtime.lightingMode === "schwellenraum" ||
      minecraftHeroCollisionEnabled(runtime.lightingMode)) &&
    runtime.pedestrian.environment
  ) {
    const resolved = minecraftHeroCollisionEnabled(runtime.lightingMode)
      ? resolveMinecraftHeroFlightTranslation(
          runtime.camera.position,
          boundedRequest,
          runtime.pedestrian.environment,
          undefined,
          scratch.flightCollision,
        )
      : resolveSchwellenraumFlightTranslation(
          runtime.camera.position,
          boundedRequest,
          runtime.pedestrian.environment,
          undefined,
          scratch.flightCollision,
        );
    applied = scratch.applied.set(
      resolved.applied.x,
      resolved.applied.y,
      resolved.applied.z,
    );
  }
  runtime.controls.target.add(applied);
  runtime.camera.position.add(applied);
  runtime.camera.updateMatrixWorld();
  return applied;
}

/** Keep a direct Minecraft orbit/dolly/pan pose outside metric solids. */
function reconcileMinecraftCameraRig(
  runtime: Runtime,
  previousCamera: Vector3,
  previousTarget: Vector3,
): boolean {
  if (
    runtime.pedestrian.enabled ||
    !minecraftHeroCollisionEnabled(runtime.lightingMode) ||
    !runtime.pedestrian.environment
  ) {
    return false;
  }
  const scratch = runtime.navigationScratch;
  const previousRig = scratch.minecraftPreviousRig;
  previousRig.camera.x = previousCamera.x;
  previousRig.camera.y = previousCamera.y;
  previousRig.camera.z = previousCamera.z;
  previousRig.target.x = previousTarget.x;
  previousRig.target.y = previousTarget.y;
  previousRig.target.z = previousTarget.z;
  const reconciled = reconcileMinecraftHeroCameraRig(
    previousRig,
    scratch.minecraftProposedRig,
    runtime.pedestrian.environment,
    undefined,
    scratch.minecraftRigCollision,
  );
  runtime.camera.position.set(
    reconciled.camera.x,
    reconciled.camera.y,
    reconciled.camera.z,
  );
  runtime.controls.target.set(
    reconciled.target.x,
    reconciled.target.y,
    reconciled.target.z,
  );
  runtime.camera.lookAt(runtime.controls.target);
  runtime.camera.updateMatrixWorld();
  return reconciled.blocked;
}

function flyCameraRigInViewPlane(
  runtime: Runtime,
  horizontal: number,
  vertical: number,
): Vector3 {
  return applyBoundedCameraRigTranslation(
    runtime,
    screenRelativeFlightDelta(
      runtime.camera,
      runtime.controls.target,
      horizontal,
      vertical,
      runtime.navigationScratch.delta,
      runtime.navigationScratch.right,
      runtime.navigationScratch.up,
    ),
  );
}

function flyCameraRigAlongViewHeading(
  runtime: Runtime,
  strafe: number,
  forward: number,
): Vector3 {
  return applyBoundedCameraRigTranslation(
    runtime,
    viewHeadingFlightDelta(
      runtime.camera,
      runtime.controls.target,
      strafe,
      forward,
      runtime.navigationScratch.delta,
      runtime.navigationScratch.heading,
      runtime.navigationScratch.right,
    ),
  );
}

type WorldLoadState = "failed" | "idle" | "loading";
export type StartupPresentationStatus = "fallback" | "pending" | "ready";

/**
 * Resolve what may be shown while the requested drawn world is loading.
 *
 * Returning ``pending`` keeps the canvas behind the opaque startup curtain
 * until the requested procedural world has published its first usable batch.
 */
export function startupPresentationStatus({
  isoWorldReady,
  isoWorldState,
  lightingMode,
  voxelWorldReady,
  voxelWorldState,
}: {
  isoWorldReady: boolean;
  isoWorldState: WorldLoadState;
  lightingMode: LightingMode;
  voxelWorldReady: boolean;
  voxelWorldState: WorldLoadState;
}): StartupPresentationStatus {
  if (lightingMode === "minecraft") {
    if (voxelWorldReady) {
      return "ready";
    }
    return voxelWorldState === "failed" ? "fallback" : "pending";
  }
  if (isoWorldReady) {
    return "ready";
  }
  return isoWorldState === "failed" ? "fallback" : "pending";
}

export function startupCurtainMayOpen(
  status: StartupPresentationStatus,
): boolean {
  return status === "ready";
}

/** The retired photographic surface must never be requested by the viewer. */
export function photographicSurfaceNeeded(
  _status: StartupPresentationStatus,
  _underside: boolean,
  _coarsePointer = false,
): boolean {
  return false;
}

export function presentationFogRange(
  mode: LightingMode,
  underside: boolean,
): { far: number; near: number } | null {
  // Weather and horizon haze belong to the exterior. Reusing them below the
  // city made the Snowstorm cutaway nearly blank and unnecessarily softened
  // Minecraft's route lines. The underground keeps one clear spatial
  // contract in every mode; route palettes still carry the mode distinction.
  if (underside) return null;
  if (mode === "minecraft") return minecraftFogRange();
  if (mode === "snowstorm") return { near: 540, far: 2_250 };
  return null;
}

// Match the pre-manifest camera to the public default focus. The regular
// landmark-focus path replaces this with the Reichstag's authored camera as
// soon as scene.json is available; both poses stand over the Platz der
// Republik lawn, so the startup curtain cannot reveal a framing jump.
const DEFAULT_TARGET = new Vector3(...DEFAULT_THREE_TARGET_WORLD);
const DEFAULT_CAMERA_OFFSET = new Vector3(...DEFAULT_THREE_CAMERA_OFFSET);
const WATER_LEVEL_Y = WATER_TOP_Y;
const UNDERWATER_COLOR = 0x0b4250;
const PEDESTRIAN_CLICK_TELEPORT_FAR_M = 4_800;
const PEDESTRIAN_CLICK_TELEPORT_IGNORED_NAME_PARTS = [
  "Moderate rain",
  "Snowstorm",
  "selection marker",
] as const;

function objectAndAncestorsVisible(object: Object3D): boolean {
  for (
    let current: Object3D | null = object;
    current;
    current = current.parent
  ) {
    if (!current.visible) {
      return false;
    }
  }
  return true;
}

function objectHasAncestor(object: Object3D, ancestor: Object3D): boolean {
  for (
    let current: Object3D | null = object;
    current;
    current = current.parent
  ) {
    if (current === ancestor) {
      return true;
    }
  }
  return false;
}

function objectNameMatchesAnyAncestor(
  object: Object3D,
  nameParts: readonly string[],
): boolean {
  for (
    let current: Object3D | null = object;
    current;
    current = current.parent
  ) {
    if (nameParts.some((part) => current.name.includes(part))) {
      return true;
    }
  }
  return false;
}

function applyPedestrianCamera(runtime: Runtime): boolean {
  const state = runtime.pedestrian.state;
  if (!runtime.pedestrian.enabled || !state) {
    return false;
  }
  const horizontal = Math.cos(state.pitch);
  const directionX = Math.sin(state.yaw) * horizontal;
  const directionY = Math.sin(state.pitch);
  const directionZ = -Math.cos(state.yaw) * horizontal;
  const motion = runtime.hbfStationV291;
  const ride = motion?.liftRide;
  if (motion && ride?.phase === "riding") {
    const [x, y, z] = hbfLiftCabinPosition(ride.shaftIndex, motion.liftCabinFloor(ride.shaftIndex));
    runtime.camera.position.set(x, y + PEDESTRIAN_EYE_HEIGHT_M, z);
  } else {
    runtime.camera.position.set(state.x, state.groundY + PEDESTRIAN_EYE_HEIGHT_M + state.jumpOffset, state.z);
  }
  runtime.controls.target.set(
    runtime.camera.position.x + directionX * PEDESTRIAN_VIEW_DISTANCE_M,
    runtime.camera.position.y + directionY * PEDESTRIAN_VIEW_DISTANCE_M,
    runtime.camera.position.z + directionZ * PEDESTRIAN_VIEW_DISTANCE_M,
  );
  runtime.camera.lookAt(runtime.controls.target);
  runtime.camera.updateMatrixWorld();
  runtime.renderInvalidated = true;
  runtime.pedestrian.cameraDirty = false;
  return true;
}

function stationLiftExit(runtime: Runtime, shaftIndex: number, levelIndex: number): PedestrianState | null {
  const { environment, state } = runtime.pedestrian;
  if (!environment || !state) return null;
  const [x, y, z] = hbfLiftLanding(shaftIndex, levelIndex);
  const ground = environment.interiorGroundAt?.(x, z, y);
  if (ground == null || Math.abs(ground - y) > .12 ||
    pedestrianPointIsBlocked(x, z, ground, environment.obstacles, environment)) return null;
  return {
    x, z, groundY: ground, groundLayer: "surface", insideTunnel: false, grounded: true,
    jumpOffset: 0, verticalVelocity: 0, yaw: state.yaw, pitch: state.pitch,
  };
}

function activatePedestrianMode(runtime: Runtime): boolean {
  runtime.pedestrian.requested = true;
  const environment = runtime.pedestrian.environment;
  if (!environment) {
    return false;
  }
  // Attaching another visual world changes collision data, not our location.
  // In particular, retain a restored jump or a station/tunnel floor exactly.
  if (runtime.pedestrian.enabled && runtime.pedestrian.state) {
    applyPedestrianCamera(runtime);
    return true;
  }
  if (runtime.openingWalkingPending) {
    // Orbit limits/lens preparation may have dolly-adjusted the provisional
    // camera while the ground loaded. Resolve the arrival once against the
    // complete walking environment, before capturing its return pose.
    runtime.camera.position.fromArray(GALLERY_STARTUP_V220.position);
    runtime.controls.target.fromArray(GALLERY_STARTUP_V220.target);
    runtime.camera.lookAt(runtime.controls.target);
    runtime.camera.updateMatrixWorld();
    runtime.openingWalkingPending = false;
  }
  if (!runtime.pedestrian.enabled) {
    runtime.pedestrian.savedPose = captureCameraPose(
      runtime.camera,
      runtime.controls.target,
    );
    runtime.pedestrian.savedFov = runtime.camera.fov;
    runtime.pedestrian.savedNear = runtime.camera.near;
    runtime.pedestrian.savedUnderside = runtime.underside;
  }
  runtime.cancelPanGlide?.();
  runtime.tunnelPortalInteriorVisible = false;
  runtime.marker.visible = false;
  runtime.pedestrian.enabled = true;
  const viewDirection = new Vector3();
  runtime.camera.getWorldDirection(viewDirection);
  const spawn = pedestrianSpawnFromView(
    environment,
    runtime.controls.target,
    runtime.camera.position,
    viewDirection,
  );
  runtime.pedestrian.state = createPedestrianState(environment, spawn);
  runtime.pedestrian.recoveryHistory = createPedestrianRecoveryHistory();
  rememberPedestrianRecoveryState(
    runtime.pedestrian.recoveryHistory, runtime.pedestrian.state, environment,
  );
  runtime.pedestrian.cameraDirty = true;
  runtime.controls.enabled = false;
  runtime.camera.fov = PEDESTRIAN_FOV_DEGREES;
  runtime.camera.near = 0.08;
  runtime.camera.updateProjectionMatrix();
  setModelMaterialState(runtime, false);
  setEnvironmentalPresentation(runtime);
  applyPedestrianCamera(runtime);
  return true;
}

function syncPedestrianTunnelPresentation(
  runtime: Runtime,
  insideTunnel: boolean,
): void {
  setTunnelPresentation(runtime.tunnel, false, insideTunnel);
  setTunnelPortalPresentation(
    runtime.tunnelPortals,
    false,
    voxelModeActive(runtime),
    insideTunnel,
  );
  setEnvironmentalPresentation(runtime);
  invalidateScenePresentation(runtime);
}

function deactivatePedestrianMode(runtime: Runtime): boolean {
  runtime.hbfStationV291?.cancelLiftRide();
  runtime.pedestrian.requested = false;
  if (!runtime.pedestrian.enabled) {
    return false;
  }
  const savedPose = runtime.pedestrian.savedPose;
  runtime.pedestrian.enabled = false;
  runtime.pedestrian.state = null;
  runtime.pedestrian.cameraDirty = false;
  runtime.controls.enabled = true;
  runtime.camera.fov = runtime.pedestrian.savedFov;
  runtime.camera.near = runtime.pedestrian.savedNear;
  runtime.camera.updateProjectionMatrix();
  if (savedPose) {
    runtime.camera.position.copy(savedPose.position);
    runtime.controls.target.copy(savedPose.target);
  }
  setModelMaterialState(runtime, runtime.pedestrian.savedUnderside);
  runtime.controls.update();
  runtime.camera.updateMatrixWorld();
  runtime.pedestrian.savedPose = null;
  runtime.renderInvalidated = true;
  setEnvironmentalPresentation(runtime);
  return true;
}

function nudgePedestrian(
  runtime: Runtime,
  strafe: number,
  forward: number,
): boolean {
  const environment = runtime.pedestrian.environment;
  let state = runtime.pedestrian.state;
  if (!runtime.pedestrian.enabled || !environment || !state || runtime.hbfStationV291?.liftRide) {
    return false;
  }
  const wasInsideTunnel = state.insideTunnel;
  let changed = false;
  for (let index = 0; index < 7; index += 1) {
    const result = stepPedestrian(
      state,
      { forward, look: 0, sprint: false, strafe, turn: 0 },
      0.05,
      environment,
    );
    state = result.state;
    changed ||= result.changed;
    if (result.respawned) {
      break;
    }
  }
  runtime.pedestrian.state = state;
  if (changed) rememberPedestrianRecoveryState(runtime.pedestrian.recoveryHistory, state, environment);
  runtime.pedestrian.cameraDirty ||= changed;
  if (state.insideTunnel !== wasInsideTunnel) {
    syncPedestrianTunnelPresentation(runtime, state.insideTunnel);
  }
  if (changed) {
    applyPedestrianCamera(runtime);
  }
  return changed;
}

function triggerPedestrianJump(runtime: Runtime, higher = false): boolean {
  const state = runtime.pedestrian.state;
  if (!runtime.pedestrian.enabled || !state || runtime.hbfStationV291?.liftRide) {
    return false;
  }
  const next = jumpPedestrian(state, higher);
  if (next === state) {
    return false;
  }
  runtime.pedestrian.state = next;
  runtime.pedestrian.cameraDirty = true;
  runtime.renderInvalidated = true;
  markSurfaceInteraction(runtime, 220);
  return true;
}

export function isTunnelPortalFocus(name: string): boolean {
  return name.includes("Tiergartentunnel");
}

function schwellenraumWaterRoots(runtime: Runtime): Object3D[] {
  const roots = runtime.schwellenraumWaterRootsScratch;
  roots.length = 6;
  roots[0] = runtime.signatures;
  roots[1] = runtime.centralDetails;
  roots[2] = runtime.civicDetails;
  roots[3] = runtime.monuments;
  roots[4] = runtime.culturalDetails;
  roots[5] = runtime.parkDetails;
  if (runtime.isoWorld) roots.push(runtime.isoWorld);
  return roots;
}

function setEnvironmentalPresentation(runtime: Runtime): void {
  runtime.pergamonReveal?.sync();
  const obstructed =
    runtime.underside ||
    runtime.underwater ||
    runtime.pedestrian.state?.insideTunnel === true ||
    runtime.cameraInsideTunnel;
  const floodVisible = runtime.lightingMode === "flood" && !runtime.underside;
  const enteringFlood = floodVisible && !runtime.floodWater?.visible;
  if (floodVisible && !runtime.floodWater) {
    runtime.floodWater = createFloodWater(runtime.floodDepth);
    runtime.scene.add(runtime.floodWater);
  }
  if (!floodVisible && runtime.floodExtentLoad) {
    runtime.floodExtentLoad.abort();
    runtime.floodExtentLoad = undefined;
  }
  if (enteringFlood && !runtime.floodExtentReady && !runtime.floodExtentLoad &&
      !runtime.loadSignal.aborted && runtime.floodWater) {
    const water = runtime.floodWater;
    const request = new AbortController();
    runtime.floodExtentLoad = request;
    const cancel = () => request.abort();
    runtime.loadSignal.addEventListener("abort", cancel, { once: true });
    void import("./FloodExtensionV205").then(({ loadFloodExtensionV205 }) =>
      loadFloodExtensionV205(water, request.signal)).then(attached => {
        if (!attached || runtime.disposed || request.signal.aborted) return;
        runtime.floodExtentReady = true;
        runtime.renderInvalidated = true;
      }).catch(error => {
        if (!request.signal.aborted) console.warn("Berlin flood extent:", error);
      }).finally(() => {
        runtime.loadSignal.removeEventListener("abort", cancel);
        if (runtime.floodExtentLoad === request) runtime.floodExtentLoad = undefined;
      });
  }
  const floodChanged = !!runtime.floodWater && runtime.floodWater.visible !== floodVisible;
  if (runtime.floodWater) {
    runtime.floodWater.visible = floodVisible;
    runtime.floodWater.material.uniforms.pergamonReveal.value = runtime.pergamonReveal?.revealed ? 1 : 0;
  }
  if (floodChanged) runtime.floodLastFrameAt = performance.now();
  const rainChanged = setRainPresentation(runtime.rain, {
    enabled: runtime.precipitationEnabled,
    mode: runtime.lightingMode,
    obstructed,
  });
  const mobsChanged = setMinecraftMobsVisible(
    runtime.minecraftMobs,
    runtime.lightingMode === "minecraft" && !obstructed,
  );
  const lootBoxesChanged = setMinecraftLootBoxesVisible(
    runtime.minecraftLootBoxes,
    runtime.lightingMode === "minecraft" && !obstructed,
  );
  const snowChanged = setSnowstormPresentation(runtime.snowstorm, {
    enabled: runtime.precipitationEnabled,
    mode: runtime.lightingMode,
    obstructed,
  });
  const schwellenraumChanged = setSchwellenraumPraesentation(
    runtime.schwellenraumPraesentation,
    runtime.lightingMode,
    obstructed || runtime.underside,
  );
  const waterWasVisible = runtime.schwellenraumWaterLightCount > 0;
  const waterAtmosphere = setSchwellenraumWaterAtmospherePresentation(
    schwellenraumWaterRoots(runtime),
    runtime.lightingMode,
    obstructed || runtime.underside,
  );
  runtime.schwellenraumWaterLightCount = waterAtmosphere.visibleCount;
  if (waterAtmosphere.visibleCount > 0) {
    updateSchwellenraumWaterAtmosphere(
      schwellenraumWaterRoots(runtime),
      runtime.schwellenraumWaterElapsedSeconds,
      runtime.reducedMotion,
    );
    if (!waterWasVisible) {
      // Entering the mode or resurfacing shows the already established
      // sample first. The next change waits one complete bounded interval.
      runtime.schwellenraumLastWaterFrameAt = performance.now();
    }
  }
  const towerSteamWasVisible = runtime.schwellenraumTowerSteam?.visible === true;
  setSchwellenraumTowerSteamPresentation(
    runtime.schwellenraumTowerSteam,
    runtime.lightingMode,
    obstructed,
  );
  const towerSteamChanged =
    towerSteamWasVisible !== (runtime.schwellenraumTowerSteam?.visible === true);
  if (towerSteamChanged) {
    runtime.schwellenraumLastTowerSteamFrameAt = performance.now();
  }
  const interiorsVisible =
    runtime.lightingMode === "schwellenraum" && !runtime.underside;
  const interiorsChanged =
    runtime.schwellenraumInteriors.visible !== interiorsVisible;
  setSchwellenraumInteriorsPresentation(
    runtime.schwellenraumInteriors,
    interiorsVisible,
  );
  // Include the water and atmospheric material variants created lazily above
  // on their very first mode entry while an architectural section is open.
  runtime.reichstagSectionV319?.sync();
  if (
    floodChanged ||
    rainChanged ||
    mobsChanged ||
    lootBoxesChanged ||
    snowChanged ||
    schwellenraumChanged ||
    waterAtmosphere.changed ||
    towerSteamChanged ||
    interiorsChanged
  ) {
    invalidateScenePresentation(runtime);
  }
}

export function shouldUseUnderwaterPresentation({
  cameraY,
  insideTunnel,
  underside,
  waterLevelY = WATER_LEVEL_Y,
}: {
  cameraY: number;
  insideTunnel: boolean;
  underside: boolean;
  waterLevelY?: number;
}): boolean {
  return cameraY < waterLevelY - 0.2 && !insideTunnel && !underside;
}

function setUnderwaterPresentation(
  runtime: Runtime,
  underwater: boolean,
): void {
  if (runtime.underwater === underwater) {
    return;
  }
  runtime.underwater = underwater;
  if (underwater) {
    runtime.aboveWaterAppearance = captureAboveWaterAppearance(
      runtime.scene, runtime.renderer, runtime.hemisphere,
    );
    const deep = new Color(UNDERWATER_COLOR);
    runtime.scene.background = deep;
    runtime.renderer.setClearColor(deep, 1);
    runtime.scene.fog = new Fog(deep.getHex(), 4, 240);
    // Underwater dims the whole plate a little; with no film curve this is
    // a straight linear scale, not a curve shift.
    runtime.renderer.toneMappingExposure = 0.82;
    runtime.hemisphere.intensity = 0.9;
  } else if (runtime.aboveWaterAppearance) {
    restoreAboveWaterAppearance(runtime.aboveWaterAppearance,
      runtime.scene, runtime.renderer, runtime.hemisphere);
    runtime.aboveWaterAppearance = null;
  }
  // Fog/ambient changes do not alter the fixed shadow-casting geometry.
  runtime.renderInvalidated = true;
  setEnvironmentalPresentation(runtime);
}

let lastSurfaceQualityDataset = "";

function currentStartupPresentationStatus(
  runtime: Runtime,
): StartupPresentationStatus {
  return startupPresentationStatus({
    isoWorldReady: runtime.isoWorld !== null,
    isoWorldState: runtime.isoWorldState,
    lightingMode: runtime.lightingMode,
    voxelWorldReady: runtime.voxelWorld !== null,
    voxelWorldState: runtime.voxelWorldState,
  });
}

function notifyPresentationReadyWhenPossible(runtime: Runtime): void {
  if (
    runtime.disposed ||
    runtime.contextLost ||
    runtime.presentationReady ||
    !runtime.openingDetailReady ||
    !startupCurtainMayOpen(currentStartupPresentationStatus(runtime))
  ) {
    return;
  }
  const opening = runtime.openingPlaceV378;
  if (opening && !opening.settled) {
    const local = opening.waitForAll ? opening.required.every(id => opening.seen.has(id)) : opening.seen.size > 0;
    const castle = opening.name !== "Schloss Tegel" || opening.castle?.parent === runtime.scene;
    if (!local || !castle) {
      opening.timer ??= setTimeout(() => {
        opening.settled = true;
        notifyPresentationReadyWhenPossible(runtime);
      }, 8500);
      return;
    }
    opening.settled = true;
    clearTimeout(opening.timer);
  }
  // The new walking arrival faces this museum immediately. Construct its
  // existing single owner before revealing the view, rather than showing an
  // empty terrace and then adding a second temporary building.
  if (runtime.openingGalleryRequired && !runtime.outerThinOutlines) {
    startSurroundingCity(runtime);
    return;
  }
  runtime.presentationReady = true;
  runtime.notifyPresentationReady();
}

/** The small outline extension starts only after the existing city is usable. */
function fidelityAdmissionV296(runtime:Runtime):FidelityAdmissionV296 {
  const native=voxelModeActive(runtime),world=native?runtime.voxelWorld:runtime.isoWorld;
  return {native,courtsPark:world?.userData.courtsParkV293===true,south:world?.userData.southFidelityV294===true,dining:world?.userData.parliamentaryDiningV296===true,waterfront:world?.userData.waterfrontV296===true,wallGallery:world?.userData.wallGalleryV298===true};
}

function currentNorthernV309(runtime: Runtime, x?: number, z?: number, radius = 0): NorthernFidelityBundleV309 | undefined {
  if (x !== undefined && z !== undefined && !northernNavigationNearV309(x, z, radius)) return undefined;
  return runtime.northernV309?.current(voxelModeActive(runtime));
}

function installNorthernNavigationV309(runtime: Runtime, environment: PedestrianEnvironment): void {
  const ground = environment.groundAt, floor = environment.interiorGroundAt, solid = environment.interiorSolidAt;
  environment.groundAt = (x,z) => currentNorthernV309(runtime, x, z)?.terrainAt(x,z) ?? ground(x,z);
  environment.interiorGroundAt = (x,z,current) => {
    const world=voxelModeActive(runtime)?runtime.voxelWorld:runtime.isoWorld;
    const access=world?runtime.coreUbahnV326?.get(world):undefined;
    const uFloor=access?.groundAt(x,z,current)??runtime.surroundingCity?.interiorGroundAt(x,z,current)??null;if(uFloor!==null)return uFloor;
    const bundle = currentNorthernV309(runtime, x, z);
    if (bundle) {
      const hint = current ?? environment.groundAt(x, z) ?? 0;
      const northFloor = bundle.floorAt(x, z, hint) ?? bundle.terrainAt(x, z);
      if (northFloor !== null) return northFloor;
    }
    return floor?.(x, z, current) ?? null;
  };
  environment.interiorSolidAt = (x,y,z,radius=0) => {const world=voxelModeActive(runtime)?runtime.voxelWorld:runtime.isoWorld;return !!world&&runtime.coreUbahnV326?.get(world)?.solidAt(x,y,z,radius)===true||currentNorthernV309(runtime, x, z, radius)?.solidAt(x,y,z,radius)||solid?.(x,y,z,radius)||false;};
}

function currentGovernmentOfficesV321(runtime:Runtime,native=voxelModeActive(runtime)):GovernmentOfficesV321|undefined{
  const world=native?runtime.voxelWorld:runtime.isoWorld;
  const bundle=runtime.governmentOfficesV321?.[native?"native":"drawn"];
  const complete=bundle?.complete()===true;
  return complete&&world&&world.parent===runtime.scene&&bundle?.root.parent===world?bundle:undefined;
}
/** One strict source check supplies both office and university admission. */
function publicOfficesAdmissionV322(runtime:Runtime,native=voxelModeActive(runtime)):{government:boolean;universities:boolean}{
  const world=native?runtime.voxelWorld:runtime.isoWorld,bundle=runtime.governmentOfficesV321?.[native?"native":"drawn"];
  if(runtime.disposed||!world||world.parent!==runtime.scene||!bundle||bundle.root.parent!==world)return {government:false,universities:false};
  if(bundle.admissionV322)return bundle.admissionV322();
  const government=bundle.complete();return {government,universities:government&&bundle.universitiesReadyV322?.()===true};
}
function governmentNavigationCandidateV322(runtime:Runtime,x:number,z:number,radius=0):boolean{
  const bundle=runtime.governmentOfficesV321?.[voxelModeActive(runtime)?"native":"drawn"];
  return bundle?.navigationCandidateV322?.(x,z,radius)!==false;
}
function governmentSwapHooksV321(runtime:Runtime,family:Object3D){return{
  beforeSwap:(object:Object3D,kind:"geometry"|"instances")=>kind==="instances"
    ?runtime.gpuResidency?.retireForRebind(object as InstancedMesh)??true
    :runtime.geometryResidency?.retireForRebind(object)??true,
  afterSwap:()=>{if(!family.parent||runtime.disposed)return;runtime.gpuResidency?.enqueue(family);
    runtime.geometryResidency?.enqueue(family);runtime.gpuWarmup?.enqueue(family);runtime.scheduleGpuWarmup?.();},
};}
type GovernmentModuleV323 = typeof import("./GovernmentOfficesV321");
let governmentModuleV323: Promise<GovernmentModuleV323 | null> | undefined;
let wilhelmHousingModuleV324:typeof import("./WilhelmHousingV324Runtime")|undefined;
let wilhelmStreetModuleV325:typeof import("./WilhelmStreetFrontsV325Runtime")|undefined;
/** Fetch alongside required world inputs; admission still uses the unchanged
 * complete model transaction, and a failed optional import keeps original owners. */
function loadGovernmentModuleV323(): Promise<GovernmentModuleV323 | null> {
  return governmentModuleV323 ??= loadStartupModuleV323(()=>import("./GovernmentOfficesV321"),yieldStartupWork).then(module=>{
    wilhelmHousingModuleV324=module;wilhelmStreetModuleV325=module;return module;
  }).catch(() => {
    governmentModuleV323 = undefined;
    return null;
  });
}

/** An optional exterior correction must never block the complete original city.
 * Every failed or cancelled transfer restores its original owners first. */
function* prepareGovernmentOfficesV321Steps(runtime:Runtime,world:Object3D,options:GovernmentOfficesOptionsV321,module:GovernmentModuleV323|null):Generator<void,GovernmentOfficesV321|null>{
  let bundle:GovernmentOfficesV321|null=null,delivered=false;
  try{
    if(!module)return null;
    bundle=yield*module.createGovernmentOfficesV321Steps(options);
    if(!bundle)return null;
    world.add(bundle.root);
    if(!(yield*bundle.stagePreviousSteps(world,governmentSwapHooksV321(runtime,world))))return null;
    const pressName=options.native?"Press quarter v272 independent native architecture":"Press quarter v272 complete measured architecture";
    const pressFamilies:Object3D[]=[];world.traverse(object=>{if(object.name===pressName)pressFamilies.push(object);});
    if(pressFamilies.length!==1||!(yield*bundle.stagePressQuarterSteps(pressFamilies[0],governmentSwapHooksV321(runtime,pressFamilies[0]))))return null;
    const preview=options.native?undefined:world.getObjectByName("Startup complete building coverage");
    if(preview&&!(yield*bundle.stagePreviewSteps(preview,governmentSwapHooksV321(runtime,preview))))return null;
    delivered=true;return bundle;
  }catch{return null;}
  finally{if(bundle&&!delivered){bundle.rollback();bundle.root.removeFromParent();disposeObject3D(runtime,bundle.root);}}
}
/** New university receipts share the old office hosts. One combined transfer
 * avoids competing index owners; a rejected optional supplement retries the
 * complete unchanged office path only after exact rollback of the first pass. */
function* preparePublicOfficesV322Steps(runtime:Runtime,world:Object3D,options:GovernmentOfficesOptionsV321,module:GovernmentModuleV323|null):Generator<void,GovernmentOfficesV321|null>{
  const street=module?.getWilhelmStreetFrontsModelV325?.(world,options.native);
  const initialHousing=module?.getWilhelmHousingModelV324(world,options.native);
  if(street&&module){
    // Attach the optional street gate first. Until both gates accept, rollback
    // must preserve the already valid housing lifetime for the old fallback.
    let housingLinked=false;
    const combined=yield*prepareGovernmentOfficesV321Steps(runtime,world,{...options,includeUniversitiesV322:true,
      wilhelmStreetFrontsV325:street,onWilhelmStreetRevokeV325:()=>module.releaseWilhelmStreetFrontsRuntimeV325(world,options.native),
      ...(initialHousing?{wilhelmHousingV324:initialHousing,
        onWilhelmRevokeV324:()=>{if(housingLinked)module.releaseWilhelmHousingRuntimeV324(world,options.native);}}:{})},module);
    const gate=()=>combined?.complete()===true;
    if(combined&&module.attachWilhelmStreetFrontsCoreGateV325(world,options.native,gate)&&
      (!initialHousing||module.attachWilhelmHousingCoreGateV324(world,options.native,gate))){
      housingLinked=true;return combined;
    }
    if(combined){combined.rollback();combined.root.removeFromParent();disposeObject3D(runtime,combined.root);}
    if(options.native){
      // Both northern supplements share one actual Previous host. Reset that
      // unpublished union before releasing its optional street input, then
      // restage the unchanged housing-only recipe for the existing fallback.
      module.resetWilhelmHousingRuntimePreviousV324(world,true);
      module.releaseWilhelmStreetFrontsRuntimeV325(world,true);
      yield*module.prepareWilhelmHousingRuntimePreviousV324Steps(world,true,governmentSwapHooksV321(runtime,world));
    }
    module.releaseWilhelmStreetFrontsRuntimeV325(world,options.native);
    if(runtime.disposed||runtime.loadSignal.aborted)return null;
  }
  const housing=module?.getWilhelmHousingModelV324(world,options.native);
  if(housing&&module){
    const combined=yield*prepareGovernmentOfficesV321Steps(runtime,world,{...options,includeUniversitiesV322:true,
      wilhelmHousingV324:housing,onWilhelmRevokeV324:()=>module.releaseWilhelmHousingRuntimeV324(world,options.native)},module);
    if(combined&&module.attachWilhelmHousingCoreGateV324(world,options.native,()=>combined.complete()))return combined;
    if(combined){combined.rollback();combined.root.removeFromParent();disposeObject3D(runtime,combined.root);}
    module.releaseWilhelmHousingRuntimeV324(world,options.native);
    if(runtime.disposed||runtime.loadSignal.aborted)return null;
  }
  const combined=yield*prepareGovernmentOfficesV321Steps(runtime,world,{...options,includeUniversitiesV322:true},module);
  if(combined||runtime.disposed||runtime.loadSignal.aborted)return combined;
  return yield*prepareGovernmentOfficesV321Steps(runtime,world,{...options,includeUniversitiesV322:false},module);
}
/** One late cultural-family arrival; no recurring scene scan or frame timer. */
async function ensureWilhelmHousingLegacyV324(runtime:Runtime):Promise<void>{
  const world=runtime.isoWorld,module=wilhelmHousingModuleV324,signatures=runtime.culturalDetails;
  if(runtime.disposed||!world||!module||!module.getWilhelmHousingModelV324(world,false)||
    !runtime.culturalDetails.getObjectByName("Wilhelmstrasse Stresemannstrasse recognition facades"))return;
  try{await completeCooperatively(module.stageWilhelmHousingLegacyV324Steps(world,false,signatures,
    governmentSwapHooksV321(runtime,signatures)),{
    yieldTask:yieldStartupWork,isCancelled:()=>runtime.disposed||runtime.isoWorld!==world||runtime.culturalDetails!==signatures,
  });}catch{/* The cooperative transaction restores its original on cancellation. */}
}
function installGovernmentNavigationV321(runtime:Runtime,environment:PedestrianEnvironment):void{
  const floor=environment.interiorGroundAt,solid=environment.interiorSolidAt;
  environment.interiorGroundAt=(x,z,current)=>(governmentNavigationCandidateV322(runtime,x,z)?currentGovernmentOfficesV321(runtime)?.groundAt(x,z,current):null)??
    (runtime.outerThinOutlines?.parent === runtime.scene && runtime.outerThinOutlines.visible
      ? runtime.outerThinOutlines.userData.interiorGroundAtV322?.(x,z,current) ??
        runtime.outerThinOutlines.userData.steglitzStoresFloor?.(x,z,current)
      : null) ?? floor?.(x,z,current) ?? null;
  environment.interiorSolidAt=(x,y,z,radius=0)=>governmentNavigationCandidateV322(runtime,x,z,radius)&&currentGovernmentOfficesV321(runtime)?.solidAt(x,y,z,radius)===true||solid?.(x,y,z,radius)===true;
}
function applyGovernmentLightingV321(runtime:Runtime,mode:LightingMode,lightsOn:boolean):void{
  const bundle=currentGovernmentOfficesV321(runtime);
  if(bundle)applyLightingToRoot(bundle.root,mode,lightsOn);
  // The two privately admitted facade models are world siblings of the
  // Government bundle. The general iso pass swaps their materials, while
  // authored glazing emission must also follow this scoped light toggle.
  const native=voxelModeActive(runtime),world=native?runtime.voxelWorld:runtime.isoWorld;
  if(!bundle||runtime.disposed||!world||world.parent!==runtime.scene)return;
  const housing=wilhelmHousingModuleV324?.hasWilhelmHousingRuntimeV324(world,native)
    ?wilhelmHousingModuleV324.getWilhelmHousingModelV324(world,native):undefined;
  if(housing)applyLightingToRoot(housing,mode,lightsOn);
  const street=wilhelmStreetModuleV325?.hasWilhelmStreetFrontsRuntimeV325(world,native)
    ?wilhelmStreetModuleV325.getWilhelmStreetFrontsModelV325(world,native):undefined;
  if(street)applyLightingToRoot(street,mode,lightsOn);
}

async function ensureGovernmentCentralV321(runtime:Runtime,sourcePrisms?:readonly PrismBuilding[]):Promise<void>{
  if(runtime.disposed||runtime.loadSignal.aborted)return;
  const module=await loadGovernmentModuleV323();
  if(!module||runtime.disposed||runtime.loadSignal.aborted)return;
  const manager=runtime.governmentCentralV321??=module.createGovernmentCentralV321({scene:runtime.scene,
    activeWorld:()=>voxelModeActive(runtime)?runtime.voxelWorld:runtime.isoWorld,
    ready:()=>!!currentGovernmentOfficesV321(runtime),
  });
  if(sourcePrisms&&!manager.prepare(sourcePrisms))return;
  if(manager.sync()||!currentGovernmentOfficesV321(runtime))return;
  if(runtime.governmentCentralPendingV321){runtime.governmentCentralRetryV321=true;return runtime.governmentCentralPendingV321;}
  const root=runtime.centralDetails;
  if(root.name==="Pending central transit and civic details")return;
  const pending=completeCooperatively(manager.stageSteps(root,governmentSwapHooksV321(runtime,root)),{
    yieldTask:yieldStartupWork,
    isCancelled:()=>runtime.disposed||runtime.centralDetails!==root||!currentGovernmentOfficesV321(runtime),
  }).then(admitted=>{if(admitted&&!runtime.disposed&&runtime.centralDetails===root){
    runtime.gpuResidency?.enqueue(root);runtime.geometryResidency?.enqueue(root);invalidateScenePresentation(runtime);
  }}).catch(()=>{manager.release(root);}).finally(()=>{
    if(runtime.governmentCentralPendingV321===pending){runtime.governmentCentralPendingV321=undefined;
      if(runtime.governmentCentralRetryV321&&!runtime.disposed){runtime.governmentCentralRetryV321=false;void ensureGovernmentCentralV321(runtime);}}
  });
  runtime.governmentCentralPendingV321=pending;return pending;
}

const northernReadyMarksV310 = new WeakSet<Group>();
const pedestrianWaterReadyV326=new WeakSet<PedestrianEnvironment>();
function coreUbahnLifecycleV326(runtime:Runtime){
 return runtime.coreUbahnLifecycleV326??=createCoreUbahnLifecycleV326<Group,NorthernFidelityBundleV309>(world=>{
  const access=runtime.coreUbahnV326?.get(world);if(!access)return;
  runtime.coreUbahnV326!.delete(world);
  // Traversal must see every instance/material before private teardown unlinks it.
  try{disposeObject3D(runtime,access.root);}finally{access.dispose();}
 });
}

function ensureNorthernV309(runtime: Runtime, native: boolean): Promise<NorthernFidelityBundleV309 | undefined> {
  // The required measured Core transfer includes the settled worker surface,
  // whose real owner does not exist in the temporary preview. Keep that
  // complete predecessor until its ordinary base construction has finished.
  if (!native && !hasNorthernCoreSourceBatchesV319(runtime.isoWorld)) return Promise.resolve(undefined);
  runtime.northernV309 ??= createNorthernLoaderV309({
    beginTransition:world=>coreUbahnLifecycleV326(runtime).begin(world),
    load: async () => {
      // The small old rail and hospital owners may live in the independent
      // outline root. Its real constructor must finish before late transfer.
      await runtime.outerOutlineTaskV309;
      if (runtime.disposed || runtime.loadSignal.aborted) throw new DOMException("Northern loading cancelled", "AbortError");
      if (!runtime.outerThinOutlines) throw Error("Northern predecessor is not ready");
      // Allow WebKit to release transient loading buffers before construction.
      const mobile = runtime.mobileConstruction;
      if (mobile) await mobile.yieldTask();
      const module = await import("./NorthernFidelityV309");
      if (mobile) await mobile.yieldTask();
      return module;
    },
    build: (module, native, onCreate) => {
      const world = native ? runtime.voxelWorld : runtime.isoWorld;
      const originalGroundAt = native ? runtime.northernOriginalGroundV309?.native : runtime.northernOriginalGroundV309?.drawn;
      if (!world || !originalGroundAt) throw Error("Northern original navigation source is not ready");
      if (!native && !hasNorthernCoreSourceBatchesV319(world)) throw new DOMException("Northern Core source batches are not ready", "AbortError");
      return module.createNorthernFidelityStepsV309(native, runtime.coarsePointer, {
        world, originalGroundAt,
        props: () => native ? [world] : [world, runtime.parkDetails],
        beforeSwap: (mesh, kind) => kind === "instances"
          ? runtime.gpuResidency?.retireForRebind(mesh as InstancedMesh) ?? true
          : runtime.geometryResidency?.retireForRebind(mesh) ?? true,
        afterSwap: () => {
          runtime.gpuResidency?.enqueue(world);
          runtime.geometryResidency?.enqueue(world);
          runtime.gpuWarmup?.enqueue(world);
          runtime.scheduleGpuWarmup?.();
        },
      }, onCreate);
    },
    world: native => native ? runtime.voxelWorld : runtime.isoWorld,
    active: native => !runtime.disposed && !runtime.contextLost && !document.hidden &&
      native === (runtime.lightingMode === "minecraft") &&
      (native ? runtime.voxelWorld : runtime.isoWorld)?.parent === runtime.scene,
    publish: (bundle, world, native) => {
      if (!bundle.syncPrevious(runtime.scene, true)) throw Error("Incomplete northern predecessor transaction");
      setIsoNightPresentation(bundle.root, runtime.lightingMode === "night", runtime.nightLightsOn, runtime.lightingMode);
      if (runtime.lightingMode === "minecraft") setMinecraftMaterialPresentation(bundle.root, runtime.minecraftMaterialState, true);
      runtime.gpuResidency?.enqueue(bundle.root);
      runtime.geometryResidency?.enqueue(bundle.root);
      runtime.gpuWarmup?.enqueue(bundle.root);
      runtime.scheduleGpuWarmup?.();
      void parkCompletedGeometry(runtime, bundle.root);
      // Late terrain transfer replaces only a few retained storage objects.
      // Repark those finished copies through the same serial queue; all already
      // parked geometry remains an identity-preserving no-op.
      void parkCompletedGeometry(runtime, world, true);
      if (!native) void parkCompletedGeometry(runtime, runtime.parkDetails, true);
      invalidateScenePresentation(runtime);
    },
    rollback: bundle => { bundle.syncPrevious(runtime.scene, false); invalidateScenePresentation(runtime); },
    release: root => disposeObject3D(runtime, root),
    yieldTask: runtime.mobileConstruction?.yieldTask ?? yieldStartupWork,
    signal: runtime.loadSignal,
  });
  return runtime.northernV309.ensure(native).then(bundle => {
    if (bundle && !runtime.disposed && bundle.complete()) {
      if (!northernReadyMarksV310.has(bundle.root)) {
        northernReadyMarksV310.add(bundle.root);
        performance.mark(native ? "isometric-northern-native-ready" : "isometric-northern-drawn-ready");
        runtime.surroundingCity?.refresh();
      }
    }
    return bundle;
  });
}

/** The existing frame cadence starts one bounded late Core supplement. */
function ensureCoreUbahnV326(runtime:Runtime):void{
  const native=voxelModeActive(runtime),world=native?runtime.voxelWorld:runtime.isoWorld;
  if(runtime.disposed||!runtime.presentationReady||runtime.firstUploadParkingV323?.pending||!world||world.parent!==runtime.scene)return;
  const environment=runtime.pedestrian.environment;
  if(!environment||!pedestrianWaterReadyV326.has(environment)){runtime.ensurePedestrianWater();return;}
  const original=runtime.northernOriginalGroundV309?.[native?"native":"drawn"];if(!original)return;
  const lifecycle=coreUbahnLifecycleV326(runtime),ticket=lifecycle.start(world);if(!ticket)return;
  const alive=()=>!runtime.disposed&&!runtime.loadSignal.aborted&&world.parent===runtime.scene&&lifecycle.current(world,ticket)&&(!ticket.north||ticket.north.complete());
  const ground=(x:number,z:number)=>ticket.north?.terrainAt(x,z)??original(x,z);
  void import("./CoreUbahnAccessV326").then(async module=>{
    if(!alive())return;
    const clearance=module.createCoreUbahnClearanceV326(environment);
    if(!clearance)return;
    const steps=module.createCoreUbahnAccessV326Steps(world,native,ground,clearance);let model:UbahnGroundRuntimeV326|null=null,published=false;
    try{for(;;){if(!alive())throw new DOMException("Aborted","AbortError");const next=steps.next();if(next.done){model=next.value;break;}await yieldStartupWork();if(!alive())throw new DOMException("Aborted","AbortError");}
      if(!model)return;
      if(!alive()||!model.complete())return;
      setIsoNightPresentation(model.root,runtime.lightingMode==="night",runtime.nightLightsOn,runtime.lightingMode);
      if(native)setMinecraftMaterialPresentation(model.root,runtime.minecraftMaterialState,runtime.lightingMode==="minecraft");
      if(!alive()||!model.complete())return;
      (runtime.coreUbahnV326??=new Map()).set(world,model);
      performance.mark(native?"isometric-ubahn-core-native-ready":"isometric-ubahn-core-drawn-ready");
      runtime.gpuResidency?.enqueue(model.root);runtime.geometryResidency?.enqueue(model.root);runtime.gpuWarmup?.enqueue(model.root);runtime.scheduleGpuWarmup?.();
      void parkCompletedGeometry(runtime,model.root,true);invalidateScenePresentation(runtime);published=true;
    }finally{steps.return(null);if(model&&!published){if(runtime.coreUbahnV326?.get(world)===model)runtime.coreUbahnV326.delete(world);try{disposeObject3D(runtime,model.root);}finally{model.dispose();}}}
  }).catch(error=>{if(!runtime.disposed&&!(error instanceof DOMException&&error.name==="AbortError"))console.warn("U-Bahn accesses:",error);}).finally(()=>lifecycle.finish(world,ticket));
}

/** Existing frame cadence, no new timer or cold-start model work. */
function refreshNorthernV309(runtime: Runtime, timestamp: number): void {
  ensureCoreUbahnV326(runtime);
  if (!runtime.surroundingCity || !runtime.presentationReady || runtime.disposed || timestamp - (runtime.northernLastScanV309 ?? -Infinity) < 250) return;
  runtime.northernLastScanV309 = timestamp;
  const bundle = currentNorthernV309(runtime);
  if (bundle) { bundle.syncPrevious(runtime.scene, true); return; }
  if (!northernFidelityVisibleV309(runtime.camera)) return;
  void ensureNorthernV309(runtime, runtime.lightingMode === "minecraft").catch(error => {
    if (!runtime.disposed && !(error instanceof DOMException && error.name === "AbortError")) console.warn("Northern Berlin details:", error);
  });
}

/** These complete models replace core prisms in both the first city pass and its detailed pass. */
async function prepareSouthernCoreSquaresV383(native: boolean) {
  return Promise.all([
    import("./MehringplatzV383").then(m => m.prepareMehringplatzV383(native)),
    import("./ArbeitsministeriumQuartierV383").then(m => m.prepareArbeitsministeriumQuartierV383(native)),
  ]);
}

function releaseOpeningCastleV378(runtime: Runtime, castle: Group): void {
  runtime.gpuWarmup?.release(castle);
  runtime.geometryResidency?.release(castle);
  runtime.gpuResidency?.release(castle);
  releaseMinecraftMaterialBindings(castle, runtime.minecraftMaterialState);
}

function showOpeningCastleV378(runtime: Runtime, mode: LightingMode): void {
  const opening = runtime.openingPlaceV378;
  if (!opening?.createCastle || runtime.outerThinOutlines || runtime.disposed || runtime.loadSignal.aborted) return;
  const native = mode === "minecraft";
  if (opening.castle && opening.castleNative !== native) {
    releaseOpeningCastleV378(runtime,opening.castle);
    opening.castle.removeFromParent();
    disposeObject3D(runtime,opening.castle);
    opening.castle = undefined;
  }
  if (!opening.castle) {
    opening.castle = opening.createCastle(native);
    opening.castleNative = native;
    runtime.scene.add(opening.castle);
    runtime.gpuResidency?.enqueue(opening.castle);
    runtime.geometryResidency?.enqueue(opening.castle);
    runtime.gpuWarmup?.enqueue(opening.castle);
    runtime.scheduleGpuWarmup?.();
  }
  opening.castle.visible = !runtime.underside;
  setIsoNightPresentation(opening.castle,mode === "night",runtime.nightLightsOn,mode);
  runtime.renderInvalidated = true;
}

/** Early City West and the normal city builder share one result for this viewer. */
function prepareDrawnChurchV379(runtime: Runtime): Promise<Group> {
  const state = runtime.cityWestEarlyV379 ??= {};
  if (state.drawn) return Promise.resolve(state.drawn);
  return state.prepared ??= import("./preparedBreitscheidV379")
    .then(module => module.loadPreparedBreitscheidV379(runtime.loadSignal))
    .catch(async error => {
      if (runtime.disposed || runtime.loadSignal.aborted) throw error;
      const source = await import("./CityWestDetails");
      runtime.loadSignal.throwIfAborted();
      return source.createBreitscheidEnsembleV379("full", "omit");
    })
    .then(group => {
      if (runtime.disposed || runtime.loadSignal.aborted) {
        disposeObject3D(runtime, group);
        throw new DOMException("Viewer closed", "AbortError");
      }
      state.drawn = group;
      return group;
    });
}

/** The church is normally constructed deep in the cultural or voxel build. Give a
 * nearby camera the actual full model, then move it intact into its final owner. */
function updateEarlyCityWestV379(runtime: Runtime, timestamp: number): void {
  if (runtime.disposed || runtime.contextLost || runtime.underside) return;
  const state = runtime.cityWestEarlyV379 ??= {};
  if (timestamp - (state.lastCheck ?? -Infinity) < 350) return;
  state.lastCheck = timestamp;
  const native = runtime.lightingMode === "minecraft";
  if (state.drawn) state.drawn.visible = !native;
  if (state.native) state.native.visible = native;
  const focus = runtime.controls.target;
  if (Math.abs(focus.x + 2480) > 650 || Math.abs(focus.z - 1510) > 600 ||
      state.pending || (native ? !!runtime.voxelWorld || !!state.native : state.drawnAdopted || !!state.drawn?.parent)) return;
  state.pending = true;
  const build = native
    ? import("./MinecraftGedaechtniskirche").then(module => {
        if (runtime.disposed || runtime.contextLost || runtime.loadSignal.aborted ||
            runtime.voxelWorld || runtime.lightingMode !== "minecraft") return;
        return module.createMinecraftGedaechtniskirche();
      })
    : prepareDrawnChurchV379(runtime);
  void build.then(model => {
    if (!model || runtime.disposed || runtime.contextLost || runtime.loadSignal.aborted ||
        native !== (runtime.lightingMode === "minecraft") || (native ? !!runtime.voxelWorld : state.drawnAdopted)) return;
    if (native) state.native = model;
    runtime.scene.add(model);
    model.visible = !runtime.underside;
    setIsoNightPresentation(model,runtime.lightingMode === "night",runtime.nightLightsOn,runtime.lightingMode);
    runtime.geometryResidency?.enqueue(model);
    runtime.gpuResidency?.enqueue(model);
    runtime.gpuWarmup?.enqueue(model);
    runtime.scheduleGpuWarmup?.();
    invalidateScenePresentation(runtime);
  }).catch(error => { if (!runtime.disposed) console.warn("Gedächtniskirche:",error); })
    .finally(() => { state.pending = false; });
}

function startSurroundingCity(runtime: Runtime, reason: "ready" | "opening" | "camera" = "ready"): void {
  const opening = runtime.openingPlaceV378;
  if (reason === "ready") {
    if (!runtime.firstCityFrameRendered && !runtime.openingGalleryRequired) return;
    // onSettled re-enters here. A linked arrival can already have a city
    // object, so resume both promises before the existing-city return.
    if (!runtime.firstUploadParkingV323?.pending) {
      opening?.startOutlines?.();
      runtime.resumeSurroundingOutlinesV379?.();
    }
  }
  if (runtime.disposed || runtime.loadSignal.aborted || (reason === "ready" && runtime.firstUploadParkingV323?.pending) || runtime.surroundingCity || runtime.surroundingCityPendingV323) return;
  const manifestUrl = new URL("../surrounding-berlin-v159/manifest.json", runtime.sceneRootUrl);
  const manifestPreload = runtime.districtPreload ?? preloadSurroundingManifest(manifestUrl, runtime.loadSignal);
  runtime.districtPreload = undefined;
  const yieldConstruction = runtime.mobileConstruction?.yieldTask ?? yieldStartupWork;
  const pending = loadStartupModuleV323(()=>import("./SurroundingCity"),yieldStartupWork,()=>runtime.disposed||runtime.loadSignal.aborted).then(({ createSurroundingCity }) => {
  if (runtime.disposed || runtime.loadSignal.aborted) return;
  const city = createSurroundingCity({
    presentedFrame: () => runtime.firstCityFrameRendered && runtime.presentationReady
      ? runtime.renderer.info.render.frame : undefined,
    retireAfterJumpM: runtime.coarsePointer ? MOBILE_GPU_RESIDENCY_JUMP_METERS : undefined,
    earlyMobileCamera: runtime.coarsePointer && reason === "camera"
      ? () => runtime.firstUploadParkingV323?.pending === true : undefined,
    allotmentDetailsV360: true,
    steelRailBridgesV369: true,
    waterwayBanksV370: true,
    berlinDetailsV378: true,
    // Keep the public mobile queue during motion and after a jump.
    aerialCoverageV415: !runtime.coarsePointer,
    heritageReadyV411: owner => heritageReadyV411(runtime, owner),
    openingPlaceV378: opening ? {
      x: opening.x, z: opening.z, required: opening.required, meshName: opening.meshName,
      beforeFirstFrame: () => !runtime.firstCityFrameRendered ||
        (runtime.coarsePointer && runtime.firstUploadParkingV323?.pending === true),
      pending: () => !opening.settled,
      onGeometry: id => {
        opening.seen.add(id);
        runtime.renderInvalidated = true;
        notifyPresentationReadyWhenPossible(runtime);
      },
    } : undefined,
    groundFinishV348:true,
    riverFinishV348:(mesh,selector)=>(runtime.riverRipplesV348??=createWaterRipplesV348()).bind(mesh,selector),
    manifestUrl,
    manifestPreload,
    schlossplatzV239: true,
    stralauSisyphosV299:true,
    neighbourhoodV300:true,
    streamClusterFacadesV320: true,
    streamBerlinSenateV321: true,
    governmentOfficesV321:native=>!!currentGovernmentOfficesV321(runtime,native),
    universitiesV322:native=>publicOfficesAdmissionV322(runtime,native).universities,
    wilhelmHousingV324:native=>{
      const world=native?runtime.voxelWorld:runtime.isoWorld;
      return !runtime.disposed&&!!world&&world.parent===runtime.scene&&
        wilhelmHousingModuleV324?.hasWilhelmHousingRuntimeV324(world,native)===true;
    },
    wilhelmStreetFrontsV325:native=>{
      const world=native?runtime.voxelWorld:runtime.isoWorld;
      return !runtime.disposed&&!!world&&world.parent===runtime.scene&&
        wilhelmStreetModuleV325?.hasWilhelmStreetFrontsRuntimeV325(world,native)===true;
    },
    southWestSitesV326:native=>!runtime.disposed&&runtime.outerThinOutlines?.parent===runtime.scene&&runtime.outerThinOutlines.userData.hasSouthWestSitesV326?.(native)===true,
    publicOfficesAdmissionV322:native=>publicOfficesAdmissionV322(runtime,native),
    sourceQuartersV303:true,loadSourceQuarterSourcesV309:createNorthernQuarterLoadingV309({
      loadRecipes:loadSourceQuarterRecipesV309,
      // A closed required-model gate renders the exact original packet. The
      // existing ensure completion refresh admits only affected north residents.
      requestNorthern:native=>ensureNorthernV309(runtime,native),
      active:native=>!runtime.disposed&&!runtime.loadSignal.aborted&&!runtime.contextLost&&!document.hidden&&native===(runtime.lightingMode==="minecraft"),
      onError:error=>{if(!runtime.disposed&&!(error instanceof DOMException&&error.name==="AbortError"))console.warn("Northern Berlin details:",error);},
    }),
    northFidelityV309: native => runtime.northernV309?.current(native) !== undefined,
    treptowWaterfrontV317:native=>(native?runtime.voxelWorld:runtime.isoWorld)?.userData.hasTreptowWaterfrontV317?.()===true,
    neukoellnLandmarksV305:native=>(native?runtime.voxelWorld:runtime.isoWorld)?.userData.hasNeukoellnLandmarksV305?.()===true,
    onQuarterResidentsV303:keys=>{runtime.sourceQuarterKeysV303=keys;if(runtime.outerThinOutlines)syncQuarterLegacyFittingsV303(runtime.outerThinOutlines,keys,legacyQuartersV304.records as QuarterLegacyReceiptV303[]);},
    westKiezV302: native=>(native?runtime.voxelWorld:runtime.isoWorld)?.userData.westKiezV302===true,
    littenStadthausV297: native=>(native?runtime.voxelWorld:runtime.isoWorld)?.userData.littenStadthausV297===true,
    wallGalleryV298: native=>(native?runtime.voxelWorld:runtime.isoWorld)?.userData.wallGalleryV298===true,
    southFidelityV294: native=>(native?runtime.voxelWorld:runtime.isoWorld)?.userData.southFidelityV294===true,
    operaTheatresV274: true, staatsoperV240: true, architectureV241: true, mitteEnsembleV281: true, prenzlbergV264: true, northernSitesV266: true, chariteBridgesV265: true, golgathaV270: true, tachelesFrontsV270: true,
    camera: runtime.camera,
    mode: runtime.lightingMode,
    signal: runtime.loadSignal,
    isActive: () => !runtime.contextLost,
    onSurfaceResident: (id, resident) => runtime.districtContext?.setResident(id, resident),
    onAttach: (root) => {
      (runtime.zooAnimalsV282 ??= createZooAnimalRuntimeV282()).register(root);
      setIsoNightPresentation(root, runtime.lightingMode === "night",
        runtime.nightLightsOn, runtime.lightingMode);
      syncHeritageV411(runtime, root);
      runtime.gpuResidency?.enqueue(root);
      runtime.geometryResidency?.enqueue(root);
      runtime.gpuWarmup?.enqueue(root);
      runtime.scheduleGpuWarmup?.();
    },
    publicSitesV326:true,
    transportDetailsV334:true,
    onBeforeRelease:root=>{runtime.gpuWarmup?.release(root);runtime.geometryResidency?.release(root);runtime.gpuResidency?.release(root);releaseMinecraftMaterialBindings(root,runtime.minecraftMaterialState);},
    onRelease: root => disposeObject3D(runtime, root),
    onChange: () => {
      runtime.amenityGroundRevisionV332 = (runtime.amenityGroundRevisionV332 ?? 0) + 1;
      runtime.renderInvalidated = true;
    },
    onError: message => console.warn("Berlin surroundings:", message),
  });
  runtime.surroundingCity = city;
  city.root.visible = !runtime.underside;
  runtime.scene.add(city.root);
  if (runtime.selectedPlaceFocusV383) city.setPlaceFocusV383(runtime.selectedPlaceFocusV383);
  else if (reason !== "ready") city.refresh(performance.now(), runtime.controls.target);
  let deferOutlines = Promise.resolve();
  if (reason === "opening" && opening && !runtime.presentationReady) {
    deferOutlines = new Promise<void>(resolve => { opening.startOutlines = resolve; });
  } else if (reason === "camera" && runtime.firstUploadParkingV323?.pending) {
    // Only fetch the tiles needed for this lens. The separate citywide outline
    // supplement keeps its ordinary start after core storage has settled.
    deferOutlines = new Promise<void>(resolve => { runtime.resumeSurroundingOutlinesV379 = resolve; });
  }
  return deferOutlines.then(async () => {
    runtime.resumeSurroundingOutlinesV379 = undefined;
    const active = () => !runtime.disposed && !runtime.loadSignal.aborted;
    if (!active()) return;
    // Expensive citywide sources are independent of the visible destination.
    // Avoid parsing them in the task which presents the first touch frame.
    if (runtime.coarsePointer && !runtime.openingGalleryRequired) {
      await yieldStartupPaintV309(runtime.loadSignal, yieldConstruction);
      if (!active()) return;
    }
    return import("./OuterThinOutlines").then(async ({ createOuterThinOutlinesSteps }) => {
    if (runtime.mobileConstruction?.suspended) await yieldConstruction();
    if (!active()) return;
    const prepared = await prepareOutlineSourcesV408(
      runtime.coarsePointer, runtime.lightingMode === "minecraft", active, yieldConstruction,
      native => prepareMemorialPreviousV322(native, { keys: ["schoenholz", "treptow"] }),
      () => prepareMemorialPreviousV322(true, { keys: ["berlin", "pyramide", "cadillacs", "french", "british"] }),
      async native => {
        const { prepareYouthTheatresRuntimeV322 } = await import("./YouthTheatresRuntimeV322");
        if (active()) await prepareYouthTheatresRuntimeV322(native, true);
      },
    );
    if (!prepared) return;
    if (runtime.mobileConstruction?.suspended) await yieldConstruction();
    if(runtime.disposed||runtime.loadSignal.aborted)return;
    const outlines = await completeCooperatively(createOuterThinOutlinesSteps(runtime.lightingMode, previous => {
      runtime.gpuWarmup?.release(previous);
      runtime.geometryResidency?.release(previous);
      runtime.gpuResidency?.release(previous);
      releaseMinecraftMaterialBindings(previous, runtime.minecraftMaterialState);
    }, { regionalCharlottenburgerTor: true, reserveOpeningCastleV378: native => !!opening?.castle && opening.castle.parent === runtime.scene && opening.castleNative === native, architectureV241: true, bayerCampusV277: true,publicSitesV322:true,mobileLikeV322:runtime.coarsePointer,publicSitesHooksV322:family=>governmentSwapHooksV321(runtime,family) }), {
      // WeakRef constructor inputs cannot be collected within the same job.
      // One family per real task bounds that temporary source retention.
      budgetMs: 0,
      yieldTask: yieldConstruction,
      isCancelled: () => runtime.disposed || runtime.loadSignal.aborted,
    });
    if (runtime.disposed || runtime.loadSignal.aborted) {
      disposeObject3D(runtime, outlines);
      return;
    }
    // Drawn mode changes during construction select the latest materials.
    outlines.userData.setMode(runtime.lightingMode);
    applyRefinedCivicLightingV207(outlines, runtime.lightingMode, runtime.nightLightsOn);
    runtime.outerThinOutlines = outlines;
    syncQuarterLegacyFittingsV303(outlines,runtime.sourceQuarterKeysV303??new Set(),legacyQuartersV304.records as QuarterLegacyReceiptV303[]);
    outlines.visible = !runtime.underside;
    runtime.scene.add(outlines);
    syncHeritageV411(runtime);
    if (opening?.castle) {
      const castle = opening.castle;
      releaseOpeningCastleV378(runtime,castle);
      let retained: Object3D | undefined;
      outlines.traverse(object=>{ if (object.userData.reservedCastleV378) retained = object; });
      if (retained) {
        retained.add(castle);
        delete retained.userData.reservedCastleV378;
      } else {
        castle.removeFromParent();
        disposeObject3D(runtime,castle);
      }
      opening.castle = undefined;
      opening.createCastle = undefined;
    }
    currentNorthernV309(runtime)?.syncPrevious(runtime.scene, true);
    runtime.gpuResidency?.enqueue(outlines);
    runtime.geometryResidency?.enqueue(outlines);
    runtime.gpuWarmup?.enqueue(outlines);
    runtime.scheduleGpuWarmup?.();
    parkCompletedGeometry(runtime, outlines);
    runtime.renderInvalidated = true;
    notifyPresentationReadyWhenPossible(runtime);
  });
  }).catch(error => {
    if (!runtime.disposed && !runtime.loadSignal.aborted) {
      console.warn("Berlin outline supplement:", error);
      if (runtime.openingGalleryRequired && !runtime.presentationReady) runtime.reportWorldFailure();
    }
  });
  }).catch(error => {
    if (!runtime.disposed && !runtime.loadSignal.aborted) {
      console.warn("Berlin surroundings:", error);
      if (runtime.openingGalleryRequired && !runtime.presentationReady) runtime.reportWorldFailure();
    }
  }).finally(() => {
    manifestPreload?.discard();
    if (runtime.surroundingCityPendingV323 === pending) runtime.surroundingCityPendingV323 = undefined;
  });
  runtime.surroundingCityPendingV323 = pending;
  runtime.outerOutlineTaskV309 = pending;
}

/** Serial, cancellable CPU storage work; never holds several decode jobs. */
const geometryParkingQueues = new WeakMap<Runtime, { roots: Array<{ root: Object3D; instances: boolean; resolve: () => void }>; running: boolean }>();
function parkCompletedGeometry(runtime: Runtime, root: Object3D, instances = false): Promise<void> {
  let queue = geometryParkingQueues.get(runtime);
  if (!queue) geometryParkingQueues.set(runtime, queue = { roots: [], running: false });
  const done = new Promise<void>(resolve => queue.roots.push({ root, instances, resolve }));
  if (queue.running) return done;
  queue.running = true;
  const yieldConstruction = runtime.mobileConstruction?.yieldTask ?? yieldStartupWork;
  void (async () => {
    try {
      // onAttach registers a chunk immediately before its parent adds it.
      await yieldConstruction();
      while (queue.roots.length && !runtime.disposed && !runtime.loadSignal.aborted) {
        const task = queue.roots.shift()!;
        const isCancelled = () => !task.root.parent || runtime.disposed || runtime.loadSignal.aborted;
        try {
          // Streamed parks are already on screen. Prepare their bounds while
          // their CPU geometry is still resident, before lossless parking.
          const batch = String(task.root.userData.progressiveWorldBatchId ?? "");
          if (!isCancelled() && (batch.startsWith("surface-parks-") || batch === "surface-sand" || batch === "surface-earth"))
            await completeCooperatively(prepareParkLawnDraws(task.root, batch), {yieldTask: yieldConstruction, isCancelled, budgetMs: 4});
          // A camera turn may have already retired this complete chunk.
          if (!isCancelled()) await parkAttachedWorldBuffers(task.root,
            task.root.userData.progressiveWorldBatch === true, task.instances,
            isCancelled, yieldConstruction);
        } catch (error) {
          if (!(isCancelled() && error instanceof DOMException && error.name === "AbortError")) throw error;
        } finally { task.resolve(); }
      }
    } catch (error) {
      if (!runtime.disposed && !runtime.loadSignal.aborted) console.warn("Geometry backing storage:", error);
    } finally {
      for (const task of queue.roots) task.resolve();
      queue.roots.length = 0;
      queue.running = false;
    }
  })();
  return done;
}

function surroundingPedestrianExtension(runtime: Runtime) {
  const outlineBounds = outlineNavigationEnvelopeBounds();
  return {
    bounds: { minX: Math.min(DATA_WEST_M, outlineBounds.minX), maxX: Math.max(DATA_EAST_M, outlineBounds.maxX),
      minZ: Math.min(DATA_NORTH_M, outlineBounds.minZ), maxZ: Math.max(DATA_SOUTH_M, outlineBounds.maxZ) },
    groundAt: (x: number, z: number) => {
      const planetariumGround = prenzlbergV264TerrainAt(x, z, runtime.lightingMode === "minecraft");
      if (planetariumGround !== null) return planetariumGround;
      const botanicalGround = botanicalV230GroundAt(x, z, runtime.lightingMode === "minecraft");
      if (botanicalGround !== null) return botanicalGround;
      const industrialGround = westIndustrialV230TerrainAt(x, z, runtime.lightingMode === "minecraft");
      if (industrialGround !== null) return industrialGround;
      const courtGround = districtCourtsV229TerrainAt(x, z, runtime.lightingMode === "minecraft");
      if (courtGround !== null) return courtGround;
      const hospitalGround = currentNorthernV309(runtime, x, z)?.overridesOldHospitalAt(x,z) ? null : hospitalV228TerrainAt(x, z, runtime.lightingMode === "minecraft");
      if (hospitalGround !== null) return hospitalGround;
      const townhallGround = districtTownhallV227TerrainAt(x, z, runtime.lightingMode === "minecraft");
      if (townhallGround !== null) return townhallGround;
      const stadiumGround = westernStadiumGroundYV187(x, z);
      if (stadiumGround !== undefined) return stadiumGround;
      const siteGround = runtime.surroundingCity?.siteGroundAtV378(x,z);
      if (siteGround != null) return siteGround;
      const addedGround = runtime.outerThinOutlines?.userData.groundAt?.(x, z) ?? null;
      if (addedGround !== null) return addedGround;
      const knownGround = surroundingScopeGroundAt(x, z, runtime.lightingMode === "minecraft");
      return knownGround === null
        ? runtime.surroundingCity?.gardenGroundAtV330(x, z) ?? regionalGroundV409(x,z)
        : runtime.surroundingCity?.groundAt(x, z) ?? knownGround;
    },
    solidAt: (x: number, y: number, z: number, radius?: number) =>
      museumColonnadesV231SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      monbijouV231SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      weddingStationSolidAtV229(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      botanicalV230SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      prenzlbergV264SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      centralNamedV230SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft", true) ||
      westIndustrialV230SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      districtCourtsV229SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      ubahnV281SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      ubahnV261SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      rosenthalerV228SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      (!currentNorthernV309(runtime, x, z)?.overridesOldHospitalAt(x,z) && hospitalV228SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft")) ||
      schoolCultureV228SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      eastSquaresV163SolidAt(x,z,y,radius) ||
      prisonsMemorialsV209SolidAt(x,y,z,radius) ||
      volksbuehneV209SolidAt(x,y,z,radius) ||
      westCivicSolidAtV210(x,y,z,radius) ||
      weddingSitesV210SolidAt(x,y,z,radius) ||
      neukoellnV210SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      arenaStationV225SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      aegCampusV241SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      districtTownhallV227SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      steglitzMotorwayV226SolidAt(x,y,z,radius, runtime.lightingMode === "minecraft") ||
      (runtime.lightingMode!=="minecraft"&&runtime.isoWorld?.userData.berlinMemorialV322?.solidAt(x,y,z,radius)===true) ||
      (runtime.outerThinOutlines?.userData.solidAt?.(x, y, z, radius) ?? false) ||
      (runtime.surroundingCity?.solidAt(x, y, z, radius) ?? false),
    waterAt: (x: number, z: number) =>
      botanicalV230WaterAt(x, z, runtime.lightingMode === "minecraft") !== null ||
      (runtime.outerThinOutlines?.userData.waterAt?.(x, z) ?? false) ||
      (runtime.surroundingCity?.waterAt(x, z) ?? false),
  };
}

function setSurfacePresentation(
  runtime: Runtime,
  _interactionTierLocked: boolean,
): void {
  // The procedural drawn and voxel worlds are the only 3D surfaces. Keeping
  // the presentation switch metadata-only avoids retaining duplicate meshes
  // during interaction or after an idle timeout.
  const startupStatus = currentStartupPresentationStatus(runtime);
  if (runtime.openingPlaceV378?.castle) runtime.openingPlaceV378.castle.visible = !runtime.underside;
  if (runtime.cityWestEarlyV379?.drawn) runtime.cityWestEarlyV379.drawn.visible = !runtime.underside && runtime.lightingMode !== "minecraft";
  if (runtime.cityWestEarlyV379?.native) runtime.cityWestEarlyV379.native.visible = !runtime.underside && runtime.lightingMode === "minecraft";
  if (runtime.surroundingCity) runtime.surroundingCity.root.visible = !runtime.underside;
  if (runtime.outerThinOutlines) runtime.outerThinOutlines.visible = !runtime.underside;
  setParkSettledDetail(runtime.parkDetails, false);
  const surfaceQuality =
    startupStatus === "pending"
      ? "startup-hidden"
      : startupStatus === "ready"
        ? runtime.lightingMode === "minecraft"
          ? "voxel-world"
          : "drawn-isometric"
        : "recovery-required";
  if (surfaceQuality !== lastSurfaceQualityDataset) {
    lastSurfaceQualityDataset = surfaceQuality;
    runtime.renderer.domElement.dataset.surfaceQuality = surfaceQuality;
  }
}

/** Geometry, visibility or light changes invalidate the fixed light-space atlas. */
export function invalidateScenePresentation(
  runtime: Pick<Runtime, "renderInvalidated" | "shadowInvalidated">,
): void {
  runtime.renderInvalidated = true;
  runtime.shadowInvalidated = true;
}

function markSurfaceInteraction(
  runtime: Runtime,
  durationMs = 650,
  preserveTunnelFocus = false,
): void {
  if (runtime.tunnelPortalInteriorVisible && !preserveTunnelFocus) {
    runtime.tunnelPortalInteriorVisible = false;
    invalidateScenePresentation(runtime);
    setTunnelPortalPresentation(
      runtime.tunnelPortals,
      runtime.underside,
      voxelModeActive(runtime),
      false,
    );
  }
  if (!preserveTunnelFocus) {
    runtime.focusedCameraFov = null;
  }
  runtime.interactionUntil = Math.max(
    runtime.interactionUntil,
    performance.now() + durationMs,
  );
  runtime.renderInvalidated = true;
}

/** Authored civic signatures remain available in every surface mode. */
export function civicDetailsVisible(underside: boolean): boolean {
  return !underside;
}

function createSelectionMarker(): Group {
  const group = new Group();
  group.name = "selection marker";
  const ring = new Mesh(
    new RingGeometry(1.5, 2.25, 48),
    new MeshBasicMaterial({
      color: 0xffc45d,
      depthTest: false,
      side: DoubleSide,
      transparent: true,
      opacity: 0.94,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.renderOrder = 20;
  group.add(ring);
  return group;
}

// The cool moonlight floor every artificial-light material falls back to
// when "Licht aus" is active: no warm self-light, just enough of a flat,
// bluish-silver emissive to keep the authored geometry legible without
// reintroducing anything that reads as a lit window, lamp or sign.
const MOONLIGHT_EMISSIVE = 0x1c2636;
const MOONLIGHT_EMISSIVE_INTENSITY = 0.22;

export function applyMaterialLighting(
  material: MeshStandardMaterial,
  mode: LightingMode,
  lightsOn = true,
): void {
  if (!material.userData.appearanceCaptured) {
    material.userData.appearanceCaptured = true;
    material.userData.dayEmissive = material.emissive.getHex();
    material.userData.dayEmissiveIntensity = material.emissiveIntensity;
  }
  // Round-6: drawn building facades render UNLIT in day mode via the flat-unlit
  // shader (see installFlatUnlitShader). The shader outputs the material's own
  // albedo directly — the baked per-vertex real colour for vertex-kind tiles,
  // or the flat sampled tone for textured hero segments — so scene lights never
  // shade a building: every face is one flat tone, no gradient, no blob-shadow
  // from the lumpy photogrammetry. The albedo is preserved (never forced black),
  // so each building keeps its real colour. Night/minecraft turn the unlit
  // toggle off and light normally; the switch is lossless because it only flips
  // a uniform plus the emissive term.
  const isDrawn = material.userData.drawnFacadeApplied === true;
  const drawnKind = material.userData.drawnKind as string | undefined;
  const drawnFlat = material.userData.dayFlatColor as number | undefined;
  if (isDrawn) {
    setFlatUnlit(
      material,
      mode === "day" || mode === "flood" || mode === "snowstorm" || mode === "schwellenraum",
    );
    // Flat-kind facades restore their stored flat tone as the albedo in every
    // mode; vertex-kind facades keep the neutral white multiplier set at load
    // so the baked per-vertex colour shows through untinted.
    if (drawnKind === "flat" && typeof drawnFlat === "number") {
      material.color.setHex(drawnFlat);
    }
  }
  if (mode === "night") {
    const nightEmissive = material.userData.nightEmissive;
    if (typeof nightEmissive === "number") {
      if (lightsOn) {
        material.emissive.setHex(nightEmissive);
        material.emissiveIntensity =
          material.userData.nightEmissiveIntensity ?? 1;
      } else {
        // "Licht aus": every material carrying an authored artificial-light
        // emissive (window strips, lamp heads, lampions, dome glow, …) goes
        // dark. This is the single choke point for "alle künstlichen
        // Lichter aus" — nothing downstream needs its own lights-off branch.
        material.emissive.setHex(0x000000);
        material.emissiveIntensity = 0;
      }
    } else if (material.userData.sourceMaterial) {
      if (isDrawn) {
        // A cool, restrained self-light floor keeps the official building
        // surface legible after dark. It applies only to materials already
        // classified as drawn facades, never to terrain, vegetation or water.
        // Moonlight keeps a comparable but cooler, dimmer floor so the
        // silhouette stays legible without reading as an artificial light.
        material.emissive.setHex(lightsOn ? 0x7088a7 : MOONLIGHT_EMISSIVE);
        material.emissiveIntensity = lightsOn
          ? material.map
            ? 0.38
            : 0.34
          : MOONLIGHT_EMISSIVE_INTENSITY;
      } else {
        material.emissive.setHex(material.userData.dayEmissive ?? 0x000000);
        material.emissiveIntensity = material.map ? 0.035 : 0.015;
      }
    }
  } else {
    material.emissive.setHex(material.userData.dayEmissive ?? 0x000000);
    material.emissiveIntensity = material.userData.dayEmissiveIntensity ?? 1;
  }
  setSchwellenraumStandardMaterialTone(material, mode);
}

/**
 * Give a group of hand-authored landmark meshes the same flat-unlit day
 * treatment as the photogrammetric buildings: keep each material's authored real
 * colour as the albedo (drawnKind "vertex" → no colour rewrite) and render it
 * unlit in day mode so it shows one flat tone with no directional shading, while
 * the clean-up floor lifts near-black authored roofs into a readable dark grey.
 * Night/minecraft toggle the unlit uniform off and light normally, so window
 * emitters and the Minecraft look are untouched. Used for the civic-detail
 * landmarks (e.g. the Schweizerische Botschaft) which are authored models, not
 * photogrammetry, and would otherwise keep a shaded, near-black roof.
 */
export function markAuthoredFlatUnlit(root: Object3D): void {
  const seen = new Set<MeshStandardMaterial>();
  root.traverse((object) => {
    if (!(object instanceof Mesh)) {
      return;
    }
    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];
    for (const material of materials) {
      if (material instanceof MeshStandardMaterial && !seen.has(material)) {
        seen.add(material);
        installFlatUnlitShader(material);
        material.userData.drawnKind = "vertex";
        // Opaque stone receives the gentle ivory clean-up. Transparent hero
        // glass keeps its authored colour/transmission and only drops the
        // directional light gradient.
        material.userData.flatClean =
          material.transparent ||
          material.userData.preserveAuthoredDark === true
            ? 0
            : 1;
        material.userData.drawnFacadeApplied = true;
      }
    }
  });
}

/**
 * Walk a freshly (re)built isoWorld once and collect the two ingredient
 * lists the far-zoom anti-flicker pass needs every frame: every ink-line
 * LineSegments material (so its opacity can be dampened by projected
 * pixel width without a second scene walk) and every named fine-detail
 * object (so its visibility can follow distance with hysteresis). See
 * fineDetailFade.ts for why this is opacity/visibility, not geometry
 * resizing or LOD swapping.
 */
function collectFarZoomAntiFlickerTargets(runtime: Runtime): void {
  invalidateScenePresentation(runtime);
  restoreFarZoomDetailVisibility(runtime);
  invalidateFarZoomAntiFlickerCache(runtime);
  runtime.inkLineMaterials.clear();
  runtime.quadrigaInk = undefined;
  runtime.fineDetailObjects = [];
  runtime.microDetailObjects = [];
  runtime.berlinerEnsembleRoofSignTargets = [];
  runtime.europaCenterStarTargets = [];
  runtime.inkLineObjects = [];
  const roots: Array<Object3D | null> = [
    runtime.isoWorld,
    runtime.voxelWorld,
    runtime.signatures,
    runtime.civicDetails,
    runtime.centralDetails,
    runtime.monuments,
    runtime.culturalDetails,
    runtime.parkDetails,
    runtime.cityStaffage,
    runtime.tramCatenary,
    runtime.undergroundNetwork,
    runtime.tunnel,
    runtime.tunnelPortals,
  ];
  for (const root of roots) {
    if (root) appendFarZoomAntiFlickerTargets(runtime, root);
  }
  updateBerlinerEnsembleRoofSign(
    runtime.berlinerEnsembleRoofSignTargets,
    runtime.berlinerEnsembleRoofSignElapsedSeconds,
  );
  updateEuropaCenterStars(runtime.europaCenterStarTargets, runtime.europaCenterStarElapsedSeconds);
  assignStableInkRenderOrder(runtime.inkLineObjects);
  runtime.gpuResidency?.enqueue(runtime.scene);
  runtime.geometryResidency?.enqueue(runtime.scene);
  runtime.gpuWarmup?.enqueue(runtime.scene);
  runtime.scheduleGpuWarmup?.();
}

/** Register only the new district; movement must not rescan all landmarks. */
function appendFarZoomAntiFlickerTargets(runtime: Runtime, root: Object3D): void {
  const fineDetailNames = new Set(FINE_DETAIL_LAYER_NAMES);
  const microDetailNames = new Set(MICRO_DETAIL_LAYER_NAMES);
  root.traverse((object) => {
    if (
      object instanceof LineSegments &&
      object.material instanceof LineBasicMaterial &&
      // These two explicit map annotations must retain their authored depth
      // and opacity, rather than adopting close architectural-ink fading.
      object.userData.berlinBoundariesV200 !== true
    ) {
      stabilizeInkLineMaterial(object.material);
      registerInkDrawObject(object);
      runtime.inkLineMaterials.add(object.material);
      runtime.inkLineObjects.push(object);
      if (object.name === "Quadriga ink lines" && object.parent?.name === "Quadriga mit Victoria") {
        runtime.quadrigaInk = createQuadrigaInkTarget(object);
      }
    }
    if (fineDetailNames.has(object.name)) {
      runtime.fineDetailObjects.push(
        createDistanceDetailTarget(
          object,
          readDetailFadeRangeM(object.userData.detailFadeM) ?? [
            FINE_DETAIL_SHOW_DISTANCE_M,
            FINE_DETAIL_HIDE_DISTANCE_M,
          ],
        ),
      );
    }
    if (microDetailNames.has(object.name)) {
      runtime.microDetailObjects.push(
        createDistanceDetailTarget(
          object,
          readDetailFadeRangeM(object.userData.detailFadeM) ?? [
            MICRO_DETAIL_SHOW_DISTANCE_M,
            MICRO_DETAIL_HIDE_DISTANCE_M,
          ],
        ),
      );
    }
    if (isBerlinerEnsembleRoofSignTarget(object)) {
      runtime.berlinerEnsembleRoofSignTargets.push(object);
    }
    if (isEuropaCenterStarTarget(object)) runtime.europaCenterStarTargets.push(object);
  });
  invalidateFarZoomAntiFlickerCache(runtime);
}

/** Drop references before disposing a district, without touching retained detail. */
function forgetFarZoomAntiFlickerTargets(runtime: Runtime, root: Object3D): void {
  const retired = new Set<Object3D>();
  root.traverse((object) => retired.add(object));
  if (runtime.quadrigaInk && retired.has(runtime.quadrigaInk.line)) runtime.quadrigaInk = undefined;
  runtime.inkLineObjects = runtime.inkLineObjects.filter((object) => !retired.has(object));
  runtime.inkLineMaterials = new Set(runtime.inkLineObjects.map((object) => object.material));
  runtime.fineDetailObjects = runtime.fineDetailObjects.filter((target) => !retired.has(target.object));
  runtime.microDetailObjects = runtime.microDetailObjects.filter((target) => !retired.has(target.object));
  runtime.berlinerEnsembleRoofSignTargets = runtime.berlinerEnsembleRoofSignTargets.filter((object) => !retired.has(object));
  runtime.europaCenterStarTargets = runtime.europaCenterStarTargets.filter((object) => !retired.has(object));
  invalidateFarZoomAntiFlickerCache(runtime);
}

function invalidateFarZoomAntiFlickerCache(runtime: Runtime): void {
  runtime.farZoomAntiFlickerDistanceM = Number.NaN;
  runtime.farZoomAntiFlickerFovDegrees = Number.NaN;
  runtime.farZoomAntiFlickerViewportHeightPx = Number.NaN;
}

function restoreFarZoomDetailVisibility(runtime: Runtime): void {
  for (const material of runtime.inkLineMaterials) restoreInkDrawVisibility(material);
  for (const targets of [runtime.fineDetailObjects, runtime.microDetailObjects]) {
    for (const target of targets) {
      if (!minecraftOwnsVisibility(target.object)) {
        restoreDistanceDetailTarget(target);
      }
    }
  }
}

function registerBerlinerEnsembleRoofSignTargets(
  runtime: Runtime,
  root: Object3D,
): void {
  for (const target of collectBerlinerEnsembleRoofSignTargets(root)) {
    if (!runtime.berlinerEnsembleRoofSignTargets.includes(target)) {
      runtime.berlinerEnsembleRoofSignTargets.push(target);
    }
  }
  updateBerlinerEnsembleRoofSign(
    runtime.berlinerEnsembleRoofSignTargets,
    runtime.berlinerEnsembleRoofSignElapsedSeconds,
  );
}

// Preserve the established public viewer API; source admission uses the same
// real assignment function and its private per-line provenance.
export {STABLE_INK_RENDER_ORDER_SPAN,assignStableInkRenderOrder} from "./stableInkRenderOrderV310";

/**
 * Make a drawn line temporally stable without letting it show through walls.
 *
 * Transparent LineBasicMaterial objects are depth-sorted every frame. Leaving
 * depthWrite enabled made overlapping facade/roof strokes alternately occlude
 * one another as the camera moved. They still depth-test against opaque city
 * geometry, but no longer rewrite depth among themselves. The final SMAA pass
 * owns edge smoothing, so these materials need no extra multisample variant.
 */
export function stabilizeInkLineMaterial(material: LineBasicMaterial): void {
  if (typeof material.userData.stableInkAuthoredOpacity !== "number") {
    material.userData.stableInkAuthoredOpacity = material.opacity;
    material.userData.stableInkAppliedOpacity = null;
  }
  if (material.userData.temporallyStableInk === true) {
    return;
  }
  const previousOnBeforeCompile = material.onBeforeCompile;
  const previousProgramCacheKey = material.customProgramCacheKey();
  const urbanContrast = material.userData.urbanFacadeContrast === true;
  material.userData.temporallyStableInk = true;
  material.transparent = true;
  material.depthTest = true;
  material.depthWrite = false;
  material.alphaToCoverage = false;
  material.onBeforeCompile = (shader, renderer) => {
    previousOnBeforeCompile.call(material, shader, renderer);
    shader.vertexShader = stabilizeInkVertexShader(shader.vertexShader);
    if (urbanContrast) Object.assign(shader, urbanFacadeInkShader(shader.vertexShader, shader.fragmentShader));
  };
  registerInkShaderWrapper(previousOnBeforeCompile, material.onBeforeCompile, STABLE_INK_VIEW_BIAS_M);
  material.customProgramCacheKey = () =>
    `${previousProgramCacheKey}|stable-ink-view-bias-v1${urbanContrast ? "|urban-facade-ink-v1" : ""}`;
  material.needsUpdate = true;
}

/**
 * Pull co-planar drawing ink three centimetres towards the camera in view
 * space. EdgesGeometry shares its vertices with the facade or roof it traces;
 * without this small physical bias, depth precision can make the carrier
 * surface and its outline alternate while orbiting. A view-space metre value
 * stays constant at every zoom and remains far too small to reveal ink through
 * a real wall.
 */
export const STABLE_INK_VIEW_BIAS_M = 0.03;

export function stabilizeInkVertexShader(vertexShader: string): string {
  const projectVertex = "#include <project_vertex>";
  if (
    !vertexShader.includes(projectVertex) ||
    vertexShader.includes("stableInkViewBias")
  ) {
    return vertexShader;
  }
  return vertexShader.replace(
    projectVertex,
    `${projectVertex}
  float stableInkViewBias = ${STABLE_INK_VIEW_BIAS_M.toFixed(3)};
  mvPosition.z += stableInkViewBias;
  gl_Position = projectionMatrix * mvPosition;`,
  );
}

/**
 * Per-frame far-zoom anti-flicker update: dampens every collected ink line
 * by its own projected pixel width (mip-safe opacity fade, never a
 * geometry change) and toggles the fine-detail layers with hysteresis so
 * a camera parked at the boundary distance does not blink.
 */
function updateFarZoomAntiFlicker(
  runtime: Runtime,
  distanceM: number,
  viewportHeightPx: number,
): boolean {
  const fovDegrees = runtime.camera.fov;
  // Ink depends on the projection, while close ornaments depend on position.
  // A constant-radius pan/orbit must still update ornament visibility immediately.
  const projectionChanged = !(
    Math.abs(runtime.farZoomAntiFlickerDistanceM - distanceM) <= 1e-5 &&
    runtime.farZoomAntiFlickerViewportHeightPx === viewportHeightPx &&
    runtime.farZoomAntiFlickerFovDegrees === fovDegrees
  );
  const quadriga = runtime.quadrigaInk;
  const quadrigaChanged = quadriga && updateQuadrigaInkProjection(quadriga, runtime.camera, runtime.renderer.domElement.height);
  if (!projectionChanged && !quadrigaChanged &&
      runtime.farZoomAntiFlickerCameraPosition.equals(runtime.camera.position)) {
    return false;
  }
  runtime.farZoomAntiFlickerDistanceM = distanceM;
  runtime.farZoomAntiFlickerViewportHeightPx = viewportHeightPx;
  runtime.farZoomAntiFlickerFovDegrees = fovDegrees;
  runtime.farZoomAntiFlickerCameraPosition.copy(runtime.camera.position);
  let changed = false;
  if (projectionChanged || quadrigaChanged) {
    const px = projectedPixelSize(
      INK_LINE_REFERENCE_FEATURE_M,
      distanceM,
      viewportHeightPx,
      fovDegrees,
    );
    const opacity = inkLineFadeOpacity(px);
    const materials = projectionChanged ? runtime.inkLineMaterials : [quadriga!.line.material];
    for (const material of materials) {
      const state = nextInkLineFadeState({
        authoredOpacity: material.userData.stableInkAuthoredOpacity as number,
        currentOpacity: material.opacity,
        fadeOpacity: quadriga && material === quadriga.line.material ? quadriga.opacity : opacity,
        lastAppliedOpacity:
          typeof material.userData.stableInkAppliedOpacity === "number"
            ? material.userData.stableInkAppliedOpacity
            : null,
      });
      material.userData.stableInkAuthoredOpacity = state.authoredOpacity;
      material.userData.stableInkAppliedOpacity = state.appliedOpacity;
      if (Math.abs(material.opacity - state.appliedOpacity) > 1e-6) {
        material.opacity = state.appliedOpacity;
        changed = true;
      }
      changed = updateInkDrawVisibility(material) || changed;
    }
  }
  const fineDetailVisible = nextFineDetailVisible({
    distanceM,
    visible: runtime.fineDetailVisible,
  });
  if (runtime.fineDetailVisible !== fineDetailVisible) {
    runtime.fineDetailVisible = fineDetailVisible;
    changed = true;
  }
  for (const target of runtime.fineDetailObjects) {
    if (!minecraftOwnsVisibility(target.object)) {
      const visibilityChanged = updateDistanceDetailTarget(
        target, runtime.camera.position,
      );
      if (visibilityChanged) invalidateScenePresentation(runtime);
      changed = visibilityChanged || changed;
    }
  }
  const microDetailVisible = nextMicroDetailVisible({
    distanceM,
    visible: runtime.microDetailVisible,
  });
  if (runtime.microDetailVisible !== microDetailVisible) {
    runtime.microDetailVisible = microDetailVisible;
    changed = true;
  }
  for (const target of runtime.microDetailObjects) {
    if (!minecraftOwnsVisibility(target.object)) {
      const visibilityChanged = updateDistanceDetailTarget(
        target, runtime.camera.position,
      );
      if (visibilityChanged) invalidateScenePresentation(runtime);
      changed = visibilityChanged || changed;
    }
  }
  return changed;
}

/** Relight scoped civic/frontage additions; older outline material recipes stay intact. */
function applyRefinedCivicLightingV207(root: Object3D, mode: LightingMode, lightsOn: boolean): void {
  for (const name of [
    "Charité Bettenhochhaus facade and rooftop identity v207",
    "Kapelle-Ufer ministry green architecture v207",
    "Kapelle-Ufer ministry green architecture v207 native",
    "Northern Linden corridor architecture v208",
    "Northern Linden corridor architecture v208 native",
  ]) {
    const family = root.getObjectByName(name);
    if (family) applyLightingToRoot(family, mode, lightsOn);
  }
}

export function applyLightingToRoot(
  root: Object3D,
  mode: LightingMode,
  lightsOn = true,
): void {
  bindGroundFinishV348(root, mode === "minecraft");
  bindHbfForecourtFinishV354(root);
  const seen = new Set<MeshStandardMaterial>();
  root.traverse((object) => {
    compactStaticGeometry(object);
    // A protected memorial subtree always resolves to ordinary Day. Walking
    // the ancestry also catches unnamed meshes below a named memorial root.
    const objectMode = schwellenraumObjektmodus(mode, object);
    if (object.userData.nightOnly === true) {
      // "Licht aus" turns every night-only artificial-light prop (uplights,
      // point lights, glow cones) off along with the emissive materials
      // above — the moonlit look keeps none of them.
      object.visible = objectMode === "night" && lightsOn;
    }
    // Hero-model ink follows the shared three-level register in every surface
    // mode; purposeful glass, bronze and masonry accents retain their identity.
    if (
      object instanceof LineSegments &&
      (object.material as LineBasicMaterial).userData?.modeInk === true
    ) {
      applyArchitecturalInkMode(
        object.material as LineBasicMaterial,
        objectMode,
      );
    }
    if (!(object instanceof Mesh)) {
      return;
    }
    presentArchitecturalSheen(object, mode);
    presentKerbStoneFinish(object, mode);
    // Drawn accessory kits keep exact unlit paint for day/snow and a separate
    // lit material for night. Most of those kits live under isoWorld and are
    // switched there; expansion details are a sibling recognition layer, so
    // the scene-wide lighting pass must honour the same contract as well.
    const dayMaterial = object.userData.dayMaterial as
      MeshBasicMaterial | MeshStandardMaterial | undefined;
    const nightMaterial = object.userData.nightMaterial as
      MeshBasicMaterial | MeshStandardMaterial | undefined;
    if (dayMaterial && nightMaterial) {
      const baseMaterial = objectMode === "night"
        ? nightMaterial
        : objectMode === "schwellenraum"
          ? schwellenraumMaterialFor(object, dayMaterial)
          : dayMaterial;
      object.material = groundOverlayPresentationV329(object, baseMaterial, objectMode);
    }
    // Swap flattened building geometry between its flat day colours and the
    // original per-vertex photogrammetry colours: day = piecewise-constant flat
    // faces, night/minecraft = original lit look (lossless mode switch).
    if (object.geometry?.userData?.flatColorsBuilt === true) {
      // Flat quantised block colours in BOTH drawn day and Minecraft. Only
      // night restores the raw photogrammetry colours, where the dim blue
      // rig hides the photo grain anyway. Minecraft used to restore them
      // too, which put a warm khaki PHOTO SMEAR across every hero facade —
      // measured as 98 000 px of #b6b084 on the Chancellery, and the actual
      // source of "warum … diese hässlichen Fassaden". Flat faces are also
      // simply more minecrafty than a photograph.
      setBuildingColorMode(object.geometry, objectMode !== "night");
    }
    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];
    for (const material of materials) {
      if (material instanceof MeshStandardMaterial && !seen.has(material)) {
        seen.add(material);
        applyMaterialLighting(material, objectMode, lightsOn);
      }
    }
  });
}

/**
 * Bridge presentation owns the Day/Night material swap, so it must run before
 * the shared lighting pass captures and updates the selected material. Keeping
 * both operations behind this helper prevents a first Day -> Night transition
 * from leaving the newly selected lamp material unlit until the next relight.
 */
export function applySignatureLightingPresentation(
  signatures: Object3D,
  mode: LightingMode,
  lightsOn = true,
): void {
  setWeidendammerBridgePresentation(signatures, mode);
  setSandkrugBridgePresentation(signatures, mode);
  setCoreBridgeRoadPresentationV242(signatures, mode);
  setCoreSpreeBridgePresentationV242(signatures, mode);
  const trafficTower = signatures.getObjectByName(POTSDAMER_TOWER_ROOT_NAME);
  if (trafficTower instanceof Group) {
    setIsoNightPresentation(trafficTower, mode === "night", lightsOn, mode);
    setPotsdamerTrafficTowerPresentation(trafficTower, mode);
  }
  applyLightingToRoot(signatures, mode, lightsOn);
}

function setSceneLighting(
  runtime: Runtime,
  mode: LightingMode,
  lightsOn = true,
): void {
  // Keep only the current drawn mode's GPU shader cache on phones. Material
  // instances, their textures/uniforms and every geometry buffer stay intact;
  // the existing bounded warmup rebuilds the target mode's programs as needed.
  const sharesDayMaterials = (runtime.lightingMode === "day" || runtime.lightingMode === "flood") &&
    (mode === "day" || mode === "flood");
  const winterDaylightSwitch = runtime.coarsePointer && (
    (runtime.lightingMode === "snowstorm" && (mode === "day" || mode === "flood")) ||
    (mode === "snowstorm" && (runtime.lightingMode === "day" || runtime.lightingMode === "flood"))
  );
  const finishDaylightRetirement = winterDaylightSwitch
    ? prepareDaylightProgramRetirement(runtime.scene, runtime.renderer?.properties) : null;
  if (runtime.coarsePointer && runtime.lightingMode !== mode && !sharesDayMaterials && !winterDaylightSwitch &&
      runtime.lightingMode !== "minecraft" && mode !== "minecraft") {
    retireSceneMaterialPrograms(runtime.scene);
  }
  restoreFarZoomDetailVisibility(runtime);
  invalidateFarZoomAntiFlickerCache(runtime);
  const enteringSchwellenraum =
    mode === "schwellenraum" && runtime.lightingMode !== "schwellenraum";
  // Release only the visibility values owned by the previous voxel filter
  // before the target mode's lighting and night-only policies run.
  restoreMinecraftVisibility(minecraftVisibilityRoots(runtime));
  invalidateScenePresentation(runtime);
  runtime.lightingMode = mode;
  runtime.nightLightsOn = lightsOn;
  if(runtime.openingPlaceV378?.castle && runtime.openingPlaceV378.castleNative !== (mode==="minecraft")) {
    runtime.openingPlaceV378.seen.clear();
  }
  showOpeningCastleV378(runtime,mode);
  const earlyCityWest = runtime.cityWestEarlyV379;
  if (earlyCityWest?.drawn) {
    earlyCityWest.drawn.visible = mode !== "minecraft" && !runtime.underside;
    setIsoNightPresentation(earlyCityWest.drawn,mode === "night",lightsOn,mode);
  }
  if (earlyCityWest?.native) earlyCityWest.native.visible = mode === "minecraft" && !runtime.underside;
  runtime.districtContext?.setMode(mode);
  runtime.surroundingCity?.setMode(mode);
  const drawnLight = mode === "flood" ? DRAWN_LIGHT.flood : DRAWN_LIGHT.day;
  const isNight = mode === "night";
  const isMoonlit = isNight && !lightsOn;
  const isMinecraft = mode === "minecraft";
  const isSnowstorm = mode === "snowstorm";
  const isSchwellenraum = mode === "schwellenraum";
  if (!isMinecraft) {
    restoreMinecraftMaterialPresentation(runtime.minecraftMaterialState);
  }
  // Moonlight keeps the same dark register as ordinary night — the request
  // was for the artificial lights to disappear, not for a different sky.
  const sky = isNight
    ? 0x07131f
    : isMinecraft
      ? 0xaedaf0
      : isSnowstorm
        ? 0xc9d5dc
        : isSchwellenraum
          ? SCHWELLENRAUM_SKY_COLOR
          : 0xdcf3f9;
  runtime.scene.background = new Color(sky);
  runtime.renderer.setClearColor(sky, 1);
  // No fog in the drawn modes ("verschwindet alles in einem Nebel …
  // das will ich überhaupt nicht"): the ivory model stays crisp to the
  // horizon. Only Minecraft keeps its genre haze.
  const fogRange = presentationFogRange(mode, runtime.underside);
  runtime.scene.fog = fogRange
    ? new Fog(sky, fogRange.near, fogRange.far)
    : null;
  // Tone response per mode: the drawn modes reproduce authored paint with
  // no film curve, Minecraft keeps ACES for its lit cubes. See
  // presentationTone.ts for the measurements behind that split.
  const tone = PRESENTATION_TONE[mode];
  runtime.renderer.toneMapping = tone.toneMapping;
  runtime.renderer.toneMappingExposure = tone.exposure;
  // "Licht aus" keeps the authored-colour contract (NoToneMapping/exposure
  // 1, see presentationTone.ts) and only recolours the ambient rig itself:
  // a cooler, slightly dimmer hemisphere/key/fill so the whole city reads
  // as lit by the moon alone, while staying comfortably above black so the
  // isometric drawing (silhouettes, ink lines, isoFaceShade steps) stays
  // legible — "man sieht nur noch die Isometrie".
  runtime.hemisphere.color.setHex(
    isMoonlit
      ? 0x4a6690
      : isNight
        ? 0x5877a4
        : isMinecraft
          ? 0xeef9ff
          : isSnowstorm
            ? 0xe7eef1
            : isSchwellenraum
              ? 0xd9cedf
              : 0xffffff,
  );
  // Day's hemisphere ground half is nearly as bright as its sky half. A
  // HemisphereLight weights a VERTICAL face at the midpoint of the two, so
  // the old dark 0x8e9589 half was what dropped every lit landmark wall to
  // a mid grey while the unlit prisms beside it stayed ivory. Two different
  // brightness worlds in one drawing; now they agree.
  runtime.hemisphere.groundColor.setHex(
    isMoonlit
      ? 0x050b12
      : isNight
        ? 0x08120f
        : isMinecraft
          ? 0x8ea084
          : isSnowstorm
            ? 0xc8d1d4
            : isSchwellenraum
              ? 0x758378
              : drawnLight.ground,
  );
  // Without a film curve the drawn modes need light levels that land BELOW
  // clipping on their own: the previous 2.52/2.72 rig relied on the ACES
  // shoulder to pull an over-driven scene back into range, which is exactly
  // what greyed the ivory. Minecraft keeps strong shadow sides on its cubes.
  // Day is calibrated so a LIT up-facing surface reproduces its own paint
  // tone: (hemisphere + sun · n·l) / π ≈ 1.07 for a top face, dropping to
  // ≈ 0.76 on a shadow side. Lit content (trees, park details, monuments)
  // therefore agrees tonally with the unlit prisms and ground instead of
  // being multiplied by an arbitrary rig, and the face-to-face step reads
  // as the same axonometric plasticity `isoFaceShade` draws by hand.
  runtime.hemisphere.intensity = isMoonlit
    ? 0.4
    : isNight
      ? 0.52
      : isMinecraft
        ? 2.05
        : isSnowstorm
          ? 2.45
          : isSchwellenraum
            ? 2.38
            : drawnLight.hemisphere;
  // A near-white key: the old amber 0xffdda3 crushed the blue channel of
  // every cream facade and turned the Chancellery lemon-yellow. Moonlight
  // pushes the key further into cool silver-blue — authored colour, not a
  // curve — consistent with a single distant moon instead of city glow.
  runtime.sun.color.setHex(
    isMoonlit
      ? 0xaecbef
      : isNight
        ? 0x91b9ed
        : isMinecraft
          ? 0xfffaf0
          : isSnowstorm
            ? 0xdce8ed
            : isSchwellenraum
              ? 0xf0cfb6
              : drawnLight.sun,
  );
  // Keep a readable distinction between sunny and shaded facets while the
  // existing hemisphere and cool fill carry detail into the shadow sides.
  runtime.sun.intensity = isMoonlit
    ? 0.62
    : isNight
      ? 0.85
      : isMinecraft
        ? 2.2
        : isSnowstorm
          ? 0.24
          : isSchwellenraum
            ? 0.46
            : drawnLight.key;
  runtime.skyFill.color.setHex(
    isMoonlit
      ? 0x53699a
      : isNight
        ? 0x6c82ae
        : isMinecraft
          ? 0x9fd8f2
          : isSnowstorm
            ? 0xb9ced8
            : isSchwellenraum
              ? 0xa9b8c7
              : 0xb6dcff,
  );
  runtime.skyFill.intensity = isMoonlit
    ? 0.16
    : isNight
      ? 0.2
      : isMinecraft
        ? 0.5
        : isSnowstorm
          ? 0.28
          : isSchwellenraum
            ? 0.18
            : drawnLight.fill;
  runtime.sun.position.set(
    isMinecraft ? 760 : -760,
    980,
    isMinecraft ? -720 : 720,
  );
  applySignatureLightingPresentation(runtime.signatures, mode, lightsOn);
  // The Quadriga carries its own three palettes in one geometry (day,
  // night and the winter set the snow mode will use), so it is switched
  // by repainting vertices rather than by relighting a material. Voxel
  // mode keeps the flat day paint: the block world has its own look and
  // the toon pass leaves an unlit material alone anyway.
  const quadriga = runtime.signatures.getObjectByName("Quadriga mit Victoria");
  if (quadriga instanceof Group) {
    setQuadrigaMode(
      quadriga,
      isNight ? "night" : isSnowstorm ? "winter" : "day",
    );
  }
  applyLightingToRoot(runtime.centralDetails, mode, lightsOn);
  applyLightingToRoot(runtime.civicDetails, mode, lightsOn);
  applyLightingToRoot(runtime.monuments, mode, lightsOn);
  applyLightingToRoot(runtime.schwellenraumInteriors, mode, lightsOn);
  applyLightingToRoot(runtime.culturalDetails, mode, lightsOn);
  applyLightingToRoot(runtime.parkDetails, mode, lightsOn);
  applyLightingToRoot(runtime.cityStaffage, mode, lightsOn);
  applyLightingToRoot(runtime.tramCatenary, mode, lightsOn);
  applyGovernmentLightingV321(runtime, mode, lightsOn);
  setUndergroundPresentation(runtime.undergroundNetwork, mode);
  setParkSnowPresentation(runtime.parkDetails, isSnowstorm);
  setQueerRainbowMemorialSnow(runtime.monuments, isSnowstorm);
  setCsdAttackMemorialSnow(runtime.monuments, isSnowstorm);
  setInvalidenfriedhofSnow(runtime.culturalDetails, isSnowstorm);
  setStarbucksPariserPlatzSnow(runtime.culturalDetails, isSnowstorm);
  setMoabitPrisonMemorialSnow(runtime.culturalDetails, isSnowstorm);
  setBerlinerEnsemblePublicArtSnow(runtime.centralDetails, isSnowstorm);
  // Cloth uses one continuous low-frequency clock across mode changes. Do not
  // rewrite it to a start pose here: the next cadence tick must continue from
  // the visible pose rather than jumping Day -> Night/Snow/Minecraft.
  if (enteringSchwellenraum) {
    runtime.schwellenraumWaterElapsedSeconds =
      SCHWELLENRAUM_WATER_INITIAL_TIME_SECONDS;
    runtime.schwellenraumLastWaterFrameAt = 0;
    runtime.schwellenraumPariserPlatzElapsedSeconds =
      PARISER_PLATZ_ENTITY_INITIAL_TIME_SECONDS;
    runtime.schwellenraumLastPariserPlatzFrameAt = performance.now();
    runtime.schwellenraumLastTowerSteamFrameAt = performance.now();
  }
  refreshSchwellenraumMovingFlagCount(runtime);
  updatePotsdamerTrafficTower(runtime.potsdamerTrafficTower, performance.now() / 1000,
    runtime.reducedMotion, mode !== "night" || lightsOn);
  if (runtime.trafficSignals) {
    updateTrafficSignals(
      runtime.trafficSignals,
      performance.now() / 1000,
      runtime.reducedMotion,
      mode !== "night" || lightsOn,
    );
  }
  if (isMinecraft) {
    const completedVoxelMode = voxelModeActive(runtime);
    // The smooth city is hidden as soon as Minecraft is requested. Never walk
    // it merely to allocate toon clones. Once voxels are complete, the park
    // and cultural roots are hidden too.
    const hiddenHeavyRoots = new Set<Object3D>();
    if (runtime.isoWorld) hiddenHeavyRoots.add(runtime.isoWorld);
    if (completedVoxelMode) {
      hiddenHeavyRoots.add(runtime.parkDetails);
      hiddenHeavyRoots.add(runtime.culturalDetails);
    }
    for (const root of hiddenHeavyRoots) {
      releaseMinecraftMaterialBindings(root, runtime.minecraftMaterialState);
    }
    for (const child of runtime.scene.children) {
      if (!hiddenHeavyRoots.has(child) && child !== runtime.surroundingCity?.root && child !== runtime.districtContext?.root) {
        setMinecraftMaterialPresentation(
          child,
          runtime.minecraftMaterialState,
          true,
        );
      }
    }
  }
  // True voxel Minecraft fully replaces the smooth recognition layers: the
  // city is cubes, nothing else.
  const voxelMode = voxelModeActive(runtime);
  const isoMode = isoModeActive(runtime);
  if (runtime.voxelWorld) {
    runtime.voxelWorld.visible = voxelMode && !runtime.underside;
  }
  if (runtime.isoWorld) {
    runtime.isoWorld.visible = isoMode && !runtime.underside;
  }
  // The approaches are the sole surface portal geometry. Never draw them
  // through an underside/cutaway view, where their forced surface depth would
  // otherwise make an underground tube look like it broke through the ground.
  setTunnelPortalPresentation(
    runtime.tunnelPortals,
    runtime.underside,
    voxelMode,
    runtime.pedestrian.state?.insideTunnel === true ||
      runtime.cameraInsideTunnel,
  );
  // Drawn recognition models complement the prisms. Minecraft keeps the
  // non-building signatures, but the hero architecture below has dedicated
  // block-native replacements inside the voxel world.
  const recognitionVisible = !runtime.underside && !voxelMode;
  runtime.signatures.visible = !runtime.underside;
  runtime.centralDetails.visible = centralCivicDetailsVisible(
    runtime.underside,
  );
  runtime.cityStaffage.visible = !runtime.underside;
  setMinecraftArchitecturePresentation(
    runtime.signatures,
    runtime.centralDetails,
    voxelMode,
  );
  for (const signature of runtime.signatures.children) {
    if (
      signature.name ===
      "Measured MEININGER Hotel Hauptbahnhof recognition model"
    ) {
      signature.visible = !isMinecraft;
    }
  }
  runtime.civicDetails.visible = civicDetailsVisible(runtime.underside);
  applyRuntimeMinecraftVisibility(runtime, voxelMode);
  // Visibility restoration must happen first. Otherwise a Minecraft-saved
  // `false` can overwrite the re-enabled winter batch on Minecraft -> Snow.
  setWindFlagWinterPresentation(runtime.signatures, isSnowstorm);
  setWindFlagWinterPresentation(runtime.civicDetails, isSnowstorm);
  runtime.monuments.visible = !runtime.underside;
  setTiergartenLiteraryMemorialSmoothVisibility(runtime.monuments, !voxelMode);
  setSovietMemorialSmoothVisibility(runtime.monuments, !voxelMode);
  setComposerMemorialSmoothVisibility(runtime.monuments, !voxelMode);
  setTiergartenLiteraryMemorialsSnow(runtime.monuments, isSnowstorm);
  setWagnerMemorialSmoothVisibility(runtime.monuments, !voxelMode);
  setBerlinJunctionPresentation(runtime.monuments, voxelMode);
  setSintiRomaMemorialPresentation(runtime.monuments, voxelMode);
  setStelenfeldPresentation(runtime.monuments, voxelMode, runtime.lightingMode === "snowstorm");
  setWagnerMemorialSnow(runtime.monuments, isSnowstorm);
  setMoabitPrisonMemorialSmoothVisibility(runtime.culturalDetails, !voxelMode);
  runtime.culturalDetails.visible = recognitionVisible;
  runtime.parkDetails.visible = recognitionVisible;
  // Both drawn worlds (prisms and voxels) use the flat isometric FOV.
  const targetFov = runtime.pedestrian.enabled
    ? PEDESTRIAN_FOV_DEGREES
    : runtime.navigationRestored || runtime.presentationReady
      ? runtime.camera.fov
      : (runtime.focusedCameraFov ??
      (isoMode || voxelMode ? ISO_FOV_DEGREES : DEFAULT_FOV_DEGREES));
  if (runtime.camera.fov !== targetFov) {
    // Dolly-zoom: pull the camera back exactly as much as the narrower
    // FOV magnifies, so the framing survives the projection change.
    const scale = fovDollyScale(runtime.camera.fov, targetFov);
    const offset = runtime.navigationScratch.orbitOffset
      .copy(runtime.camera.position)
      .sub(runtime.controls.target)
      .multiplyScalar(scale);
    runtime.controls.maxDistance =
      WORLD_ORBIT_BASE_DISTANCE_M * fovDollyScale(DEFAULT_FOV_DEGREES, targetFov);
    runtime.controls.minDistance = CAMERA_TARGET_CROSSING_MIN_M;
    runtime.camera.position.copy(runtime.controls.target).add(offset);
    runtime.camera.far = worldCameraFarM(runtime.controls.maxDistance);
    runtime.camera.fov = targetFov;
    runtime.camera.updateProjectionMatrix();
  }
  if (runtime.isoWorld) {
    setIsoNightPresentation(runtime.isoWorld, isNight, lightsOn, mode);
    setBismarckMoltkeSnow(runtime.isoWorld, isSnowstorm);
  }
  if (runtime.surroundingCity) {
    runtime.surroundingCity.root.visible = !runtime.underside;
    setIsoNightPresentation(runtime.surroundingCity.root, isNight, lightsOn, mode);
  }
  if (runtime.outerThinOutlines) {
    runtime.outerThinOutlines.visible = !runtime.underside;
    runtime.outerThinOutlines.userData.setMode(mode);
    syncHeritageV411(runtime);
    syncQuarterLegacyFittingsV303(runtime.outerThinOutlines,runtime.sourceQuarterKeysV303??new Set(),legacyQuartersV304.records as QuarterLegacyReceiptV303[]);
    applyRefinedCivicLightingV207(runtime.outerThinOutlines, mode, lightsOn);
  }
  currentNorthernV309(runtime)?.syncPrevious(runtime.scene, true);
  if (runtime.underwater) {
    runtime.underwater = false;
    setUnderwaterPresentation(runtime, true);
  }
  setEnvironmentalPresentation(runtime);
  finishDaylightRetirement?.();
  runtime.gpuResidency?.enqueue(runtime.scene);
  runtime.geometryResidency?.enqueue(runtime.scene);
  // Retire hidden/previous-view copies before the newly selected mode uploads.
  runtime.gpuResidency?.refresh(performance.now(), true);
  runtime.geometryResidency?.refresh(performance.now(), true);
  runtime.gpuWarmup?.enqueue(runtime.scene);
  runtime.scheduleGpuWarmup?.();
  void ensureGovernmentCentralV321(runtime);
}

function voxelModeActive(runtime: Runtime): boolean {
  return runtime.lightingMode === "minecraft" && runtime.voxelWorld !== null;
}

function setTiergartenLiteraryMemorialSmoothVisibility(
  root: Object3D | null,
  visible: boolean,
): void {
  if (!root) return;
  for (const profile of [
    TIERGARTEN_LITERARY_MEMORIALS_PROFILE.goethe,
    TIERGARTEN_LITERARY_MEMORIALS_PROFILE.lessing,
  ]) {
    const memorial = root.getObjectByName(profile.name);
    if (memorial?.userData.tiergartenLiteraryMemorialSmooth === true) {
      memorial.visible = visible;
    }
  }
}

function voxelWorldIntentActive(runtime: Runtime): boolean {
  return runtime.lightingMode === "minecraft";
}

function isoWorldIntentActive(runtime: Runtime): boolean {
  return runtime.lightingMode !== "minecraft";
}

type MutableRootSnapshot = {
  children: Map<
    Object3D,
    { userData: Record<string, unknown>; visible: boolean }
  >;
  root: Group;
  userData: Record<string, unknown>;
  visible: boolean;
};

type PedestrianAttachmentSnapshot = {
  cameraDirty: boolean;
  cameraFar: number;
  cameraFov: number;
  cameraNear: number;
  cameraPosition: Vector3;
  cameraTarget: Vector3;
  controlsEnabled: boolean;
  controlsMaxDistance: number;
  controlsMinDistance: number;
  enabled: boolean;
  environment: PedestrianEnvironment | null;
  markerVisible: boolean;
  requested: boolean;
  savedFov: number;
  savedNear: number;
  savedPose: CameraPose | null;
  savedUnderside: boolean;
  state: PedestrianState | null;
  tunnelPortalInteriorVisible: boolean;
  underside: boolean;
};

type ProgressiveWorldSnapshot = {
  batches: Group[];
  input: ProgressiveWorldWorkerInput | undefined;
  state: ProgressiveWorldState;
  worker: CityWorker | undefined;
  roads?: MobileRoadSnapshot;
};

function captureMutableRootSnapshots(roots: Group[]): MutableRootSnapshot[] {
  return roots.map((root) => ({
    children: new Map(
      root.children.map((child) => [
        child,
        { userData: { ...child.userData }, visible: child.visible },
      ]),
    ),
    root,
    userData: { ...root.userData },
    visible: root.visible,
  }));
}

function rollbackMutableRoots(
  runtime: Runtime,
  snapshots: MutableRootSnapshot[],
): void {
  for (const snapshot of snapshots) {
    for (const child of [...snapshot.root.children]) {
      if (!snapshot.children.has(child)) {
        disposeObject3D(runtime, child);
      }
    }
    snapshot.root.userData = { ...snapshot.userData };
    snapshot.root.visible = snapshot.visible;
    for (const [child, state] of snapshot.children) {
      child.userData = { ...state.userData };
      child.visible = state.visible;
    }
  }
}

function capturePedestrianAttachment(
  runtime: Runtime,
): PedestrianAttachmentSnapshot {
  return {
    cameraDirty: runtime.pedestrian.cameraDirty,
    cameraFar: runtime.camera.far,
    cameraFov: runtime.camera.fov,
    cameraNear: runtime.camera.near,
    cameraPosition: runtime.camera.position.clone(),
    cameraTarget: runtime.controls.target.clone(),
    controlsEnabled: runtime.controls.enabled,
    controlsMaxDistance: runtime.controls.maxDistance,
    controlsMinDistance: runtime.controls.minDistance,
    enabled: runtime.pedestrian.enabled,
    environment: runtime.pedestrian.environment,
    markerVisible: runtime.marker.visible,
    requested: runtime.pedestrian.requested,
    savedFov: runtime.pedestrian.savedFov,
    savedNear: runtime.pedestrian.savedNear,
    savedPose: runtime.pedestrian.savedPose,
    savedUnderside: runtime.pedestrian.savedUnderside,
    state: runtime.pedestrian.state,
    tunnelPortalInteriorVisible: runtime.tunnelPortalInteriorVisible,
    underside: runtime.underside,
  };
}

function restorePedestrianAttachment(
  runtime: Runtime,
  snapshot: PedestrianAttachmentSnapshot,
): void {
  runtime.pedestrian.cameraDirty = snapshot.cameraDirty;
  runtime.pedestrian.enabled = snapshot.enabled;
  runtime.pedestrian.environment = snapshot.environment;
  // Rollback never revokes the visitor's walking-mode request. If no prior
  // environment existed this coherently returns to requested-but-pending.
  runtime.pedestrian.requested = snapshot.requested;
  runtime.pedestrian.savedFov = snapshot.savedFov;
  runtime.pedestrian.savedNear = snapshot.savedNear;
  runtime.pedestrian.savedPose = snapshot.savedPose;
  runtime.pedestrian.savedUnderside = snapshot.savedUnderside;
  runtime.pedestrian.state = snapshot.state;
  runtime.camera.position.copy(snapshot.cameraPosition);
  runtime.controls.target.copy(snapshot.cameraTarget);
  runtime.camera.far = snapshot.cameraFar;
  runtime.camera.fov = snapshot.cameraFov;
  runtime.camera.near = snapshot.cameraNear;
  runtime.camera.updateProjectionMatrix();
  runtime.controls.enabled = snapshot.controlsEnabled;
  runtime.controls.maxDistance = snapshot.controlsMaxDistance;
  runtime.controls.minDistance = snapshot.controlsMinDistance;
  runtime.controls.update();
  runtime.marker.visible = snapshot.markerVisible;
  runtime.tunnelPortalInteriorVisible = snapshot.tunnelPortalInteriorVisible;
  runtime.underside = snapshot.underside;
  invalidateScenePresentation(runtime);
}

function captureProgressiveWorld(runtime: Runtime): ProgressiveWorldSnapshot {
  return {
    batches: [...runtime.progressiveWorldBatches],
    input: runtime.progressiveWorldInput,
    state: runtime.progressiveWorldState,
    worker: runtime.progressiveWorldWorker,
    roads: runtime.mobileRoadSnapshot,
  };
}

function restoreProgressiveWorld(
  runtime: Runtime,
  snapshot: ProgressiveWorldSnapshot,
): void {
  cancelScheduledProgressiveWorld(runtime);
  if (
    runtime.progressiveWorldWorker &&
    runtime.progressiveWorldWorker !== snapshot.worker
  ) {
    cancelIdleWorkerRetirement(runtime);
    terminateProgressiveWorker(runtime.progressiveWorldWorker);
  }
  const retained = new Set(snapshot.batches);
  for (const batch of [...runtime.progressiveWorldBatches]) {
    if (!retained.has(batch)) {
      runtime.governmentOfficesV321?.drawn?.releaseFamily(batch);
      disposeObject3D(runtime, batch);
    }
  }
  runtime.progressiveWorldBatches = [...snapshot.batches];
  if (runtime.mobileRoadSnapshot !== snapshot.roads) runtime.mobileRoadSnapshot?.reader?.close();
  runtime.mobileRoadSnapshot = snapshot.roads;
  runtime.progressiveWorldWorker = snapshot.worker;
  runtime.progressiveWorldState = snapshot.state;
  if (snapshot.input) {
    runtime.progressiveWorldInput = snapshot.input;
  } else {
    delete runtime.progressiveWorldInput;
  }
}

function restoreWorldPresentationAfterRollback(
  runtime: Runtime,
  underside: boolean,
): void {
  try {
    setModelMaterialState(runtime, underside);
    setSceneLighting(runtime, runtime.lightingMode, runtime.nightLightsOn);
  } catch (error: unknown) {
    if (import.meta.env.DEV) {
      console.error(
        "Failed to restore world presentation after rollback",
        error,
      );
    }
  }
}

/**
 * DAY, NIGHT, SNOW and SCHWELLENRAUM share the LoD2-prism city; night simply
 * relights those same drawn prisms and brightens the ink. Minecraft owns the
 * voxel world.
 */
function isoModeActive(runtime: Runtime): boolean {
  return (
    (runtime.lightingMode === "day" ||
      runtime.lightingMode === "flood" ||
      runtime.lightingMode === "night" ||
      runtime.lightingMode === "snowstorm" ||
      runtime.lightingMode === "schwellenraum") &&
    runtime.isoWorld !== null
  );
}

/**
 * Load and attach the drawn isometric city (LoD2 prisms + shared ground
 * slabs). Idempotent; failures use the clean recovery/2D path.
 */
// Payloads are fetched and parsed exactly once per session. Drawn modes use a
// compact ground-only sibling; Minecraft's building/tree instances stay lazy.
function fetchPrismPayload(runtime: Runtime, fetcher?: FetchLike): Promise<PrismPayload> {
  runtime.prismPayloadPromise ??= fetchCityPrismsV383(
    new URL(PRISM_WORLD_FILE, runtime.sceneRootUrl),
    { signal: runtime.loadSignal, fetcher },
  ).catch((error: unknown) => {
    runtime.prismPayloadPromise = undefined;
    throw error;
  });
  return runtime.prismPayloadPromise;
}

function fetchGroundPayload(runtime: Runtime, fetcher?: FetchLike): Promise<VoxelPayload> {
  runtime.groundPayloadPromise ??= fetchJsonWithRetry<VoxelPayload>(
    new URL(GROUND_CONTEXT_FILE, runtime.sceneRootUrl),
    { signal: runtime.loadSignal, fetcher },
  ).catch((error: unknown) => {
    runtime.groundPayloadPromise = undefined;
    throw error;
  });
  return runtime.groundPayloadPromise;
}

function fetchStreetPayload(runtime: Runtime, fetcher?: FetchLike): Promise<StreetDetailsPayload> {
  runtime.streetPayloadPromise ??= fetchJsonWithRetry<StreetDetailsPayload>(
    new URL(STREET_DETAILS_FILE, runtime.sceneRootUrl),
    { signal: runtime.loadSignal, fetcher },
  ).catch((error: unknown) => {
    runtime.streetPayloadPromise = undefined;
    throw error;
  });
  return runtime.streetPayloadPromise;
}

function fetchSurfacePayload(runtime: Runtime, fetcher?: FetchLike): Promise<SurfacePayload> {
  runtime.surfacePayloadPromise ??= fetchJsonWithRetry<SurfacePayload>(
    new URL(SURFACE_WORLD_FILE, runtime.sceneRootUrl),
    { signal: runtime.loadSignal, fetcher },
  ).catch((error: unknown) => {
    runtime.surfacePayloadPromise = undefined;
    throw error;
  });
  return runtime.surfacePayloadPromise;
}

function fetchRailPayload(runtime: Runtime, fetcher?: FetchLike): Promise<RailPayload> {
  runtime.railPayloadPromise ??= fetchJsonWithRetry<RailPayload>(
    new URL(RAIL_LINES_FILE, runtime.sceneRootUrl),
    { signal: runtime.loadSignal, fetcher },
  ).catch((error: unknown) => {
    runtime.railPayloadPromise = undefined;
    throw error;
  });
  return runtime.railPayloadPromise;
}

function fetchVoxelPayload(runtime: Runtime, fetcher?: FetchLike): Promise<VoxelPayload> {
  runtime.voxelPayloadPromise ??= fetchJsonWithRetry<VoxelPayload>(
    new URL(VOXEL_WORLD_FILE, runtime.sceneRootUrl),
    { signal: runtime.loadSignal, fetcher },
  ).then(correctGardenVoxelsV358).catch((error: unknown) => {
    runtime.voxelPayloadPromise = undefined;
    throw error;
  });
  return runtime.voxelPayloadPromise;
}

/**
 * Drop fulfilled JSON promises once their constructors own compact geometry.
 * A fulfilled promise retains the complete parsed object graph, otherwise
 * doubling the lifetime of payloads that are already represented on the GPU.
 */
export type WorldPayloadLifetimeState = {
  coarsePointer: boolean;
  groundPayloadPromise?: Promise<unknown>;
  isoWorld: Object3D | null;
  prismPayloadPromise?: Promise<unknown>;
  railPayloadPromise?: Promise<unknown>;
  streetPayloadPromise?: Promise<unknown>;
  surfacePayloadPromise?: Promise<unknown>;
  voxelPayloadPromise?: Promise<unknown>;
  voxelWorld: Object3D | null;
};

export function releaseBuiltWorldPayloads(
  runtime: WorldPayloadLifetimeState,
): void {
  if (runtime.isoWorld) {
    delete runtime.groundPayloadPromise;
    delete runtime.streetPayloadPromise;
    delete runtime.surfacePayloadPromise;
    delete runtime.railPayloadPromise;
  }
  if (runtime.voxelWorld) {
    delete runtime.voxelPayloadPromise;
  }
  // A later family switch can read the unchanged HTTP-cached source again.
  // Do not pin its parsed object graph throughout a single-family visit.
  // An in-flight constructor already owns its own reference to the promise.
  if (runtime.isoWorld !== null || runtime.voxelWorld !== null) {
    delete runtime.prismPayloadPromise;
  }
}

/** A failed constructor cannot reuse parsed payloads, so release its family. */
export function releaseFailedWorldPayloads(
  runtime: WorldPayloadLifetimeState,
  family: "iso" | "voxel",
): void {
  if (family === "iso") {
    delete runtime.groundPayloadPromise;
    delete runtime.streetPayloadPromise;
    delete runtime.surfacePayloadPromise;
    delete runtime.railPayloadPromise;
  } else {
    delete runtime.voxelPayloadPromise;
  }
  // Prism data is shared, but after either constructor fails its fulfilled
  // promise is no longer part of an automatic retry. Browser HTTP caching can
  // serve a later family switch without pinning the parsed graph meanwhile.
  delete runtime.prismPayloadPromise;
}

/** Release only the exact surface request whose parsed data was consumed. */
export function releaseCompiledSurfacePayload(
  runtime: Pick<WorldPayloadLifetimeState, "surfacePayloadPromise">,
  compiledRequest: Promise<unknown>,
): boolean {
  if (runtime.surfacePayloadPromise !== compiledRequest) {
    return false;
  }
  delete runtime.surfacePayloadPromise;
  return true;
}

/**
 * Start the immutable payload transfers while the small scene manifest and
 * authored recognition geometry are being prepared. Construction still waits
 * for the manifest's tunnel course; only network and JSON parsing move
 * earlier. Failed speculative requests are swallowed here and retried through
 * the ordinary finite-retry path when the requested world is attached.
 */
function primeRequestedWorldPayloads(
  runtime: Runtime,
  mode: LightingMode,
  fetcher?: FetchLike,
): void {
  const requests =
    mode === "minecraft"
      ? [fetchVoxelPayload(runtime, fetcher), fetchPrismPayload(runtime, fetcher)]
      : [
          fetchPrismPayload(runtime, fetcher),
          fetchGroundPayload(runtime, fetcher),
          fetchStreetPayload(runtime, fetcher),
          fetchSurfacePayload(runtime, fetcher),
          fetchRailPayload(runtime, fetcher),
        ];
  for (const request of requests) {
    void request.catch(() => undefined);
  }
}

const PROGRESSIVE_WORLD_WARNING =
  "Das Nachladen der Stadtdetails pausiert. Die Stadt bleibt bedienbar.";

function cancelScheduledProgressiveAttachment(runtime: Runtime): void {
  runtime.progressiveWorldAttachCancel?.();
  runtime.progressiveWorldAttachCancel = undefined;
}

function clearProgressiveAttachmentQueue(runtime: Runtime, releaseRoadSource = false): void {
  cancelIdleWorkerRetirement(runtime);
  cancelScheduledProgressiveAttachment(runtime);
  runtime.progressiveUploadPacer?.clear();
  if (releaseRoadSource) {
    runtime.mobileRoadSnapshot?.reader?.close();
    runtime.mobileRoadSnapshot = undefined;
  }
  runtime.progressiveWorldMessages.length = 0;
}

function browserInputPending(): boolean {
  try {
    return (
      (
        navigator as unknown as {
          scheduling?: {
            isInputPending?: () => boolean;
          };
        }
      ).scheduling?.isInputPending?.() ?? false
    );
  } catch {
    return false;
  }
}

function cancelIdleWorkerRetirement(runtime: Runtime): void {
  if (runtime.progressiveWorkerIdleTimer !== undefined) clearTimeout(runtime.progressiveWorkerIdleTimer);
  runtime.progressiveWorkerIdleTimer = undefined;
}

/** All attached meshes and the verified packed district strings belong to the
 * drawn world. Release WebKit's whole construction realm while it has no work. */
function retireSettledMobileWorker(runtime: Runtime): void {
  cancelIdleWorkerRetirement(runtime);
  const input = runtime.progressiveWorldInput;
  if (runtime.progressiveWorldState !== "complete" || input?.detailProfile !== "mobile" || !input.mobileSource) return;
  terminateProgressiveWorker(runtime.progressiveWorldWorker);
  runtime.progressiveWorldWorker = undefined;
}

/** Keep bounded exact detail around the moving ground focus and its route ahead. */
function updateMobileBuildingDetails(
  runtime: Runtime,
  now: number,
  warn: (message: string) => void,
): void {
  const districts = runtime.mobileBuildingDistricts;
  const worker = runtime.progressiveWorldWorker;
  const input = runtime.progressiveWorldInput;
  const dormant = !worker && input?.detailProfile === "mobile" && input.mobileSource && input.surfacesComplete;
  const recovering = runtime.progressiveWorldState === "waiting" || runtime.progressiveWorldState === "failed";
  if (!districts || (!worker && !dormant && !(recovering && input?.detailProfile === "mobile")) || !runtime.isoWorld || !isoWorldIntentActive(runtime) ||
      document.hidden || runtime.contextLost || runtime.disposed) return;
  const previous = runtime.mobileBuildingLastView;
  if (previous && now - previous.at < 200) return;
  const focus = runtime.pedestrian.enabled ? runtime.camera.position : runtime.controls.target;
  const x = focus.x;
  const z = focus.z;
  const seconds = previous ? Math.max(0.2, (now - previous.at) / 1000) : 1;
  let leadX = previous ? (x - previous.x) / seconds * 1.5 : 0;
  let leadZ = previous ? (z - previous.z) / seconds * 1.5 : 0;
  const leadDistance = Math.hypot(leadX, leadZ);
  if (leadDistance > 900) { leadX *= 900 / leadDistance; leadZ *= 900 / leadDistance; }
  runtime.mobileBuildingLastView = { x, z, at: now };
  const profile = runtime.coarsePointer ? "mobile" : "full";
  const wanted = selectBuildingDetailDistricts(districts, [x, z], [x + leadX, z + leadZ], {
    profile,
    viewPoints: buildingDetailViewPoints(runtime.camera, focus, profile),
    retainedIds: [
      ...runtime.mobileBuildingWanted ?? [],
      ...runtime.progressiveWorldBatches.map((batch) => batch.userData.progressiveWorldBatchId),
    ],
  });
  const lastUsed = runtime.mobileBuildingLastUsed ??= new Map<string, number>();
  for (const id of wanted) lastUsed.set(id, now);
  if (wanted.join(",") === runtime.mobileBuildingWanted?.join(",")) return;
  if (runtime.progressiveWorldState === "complete" &&
      wanted.length === runtime.mobileBuildingWanted?.length &&
      wanted.every((id) => runtime.mobileBuildingWanted!.includes(id))) return;
  runtime.mobileBuildingWanted = wanted;
  runtime.mobileBuildingViewRevision = (runtime.mobileBuildingViewRevision ?? 0) + 1;
  const retained = retainedBuildingDetailIds(
    districts, wanted,
    runtime.progressiveWorldBatches.map((batch) => batch.userData.progressiveWorldBatchId),
    lastUsed, profile,
  );
  for (const batch of [...runtime.progressiveWorldBatches]) {
    const id = batch.userData.progressiveWorldBatchId as string;
    if (!id.startsWith("buildings-") || retained.has(id)) continue;
    // There is always a roof and its correct walls under the viewer. Restore
    // that source geometry before freeing the costly facade buffers.
    restoreBuildingPreview(runtime.isoWorld, id.replace("buildings-", "buildings-preview-"));
    runtime.progressiveWorldBatches.splice(runtime.progressiveWorldBatches.indexOf(batch), 1);
    forgetFarZoomAntiFlickerTargets(runtime, batch);
    runtime.governmentOfficesV321?.drawn?.releaseFamily(batch);
    disposeObject3D(runtime, batch);
    lastUsed.delete(id);
  }
  for (const id of lastUsed.keys()) {
    if (!wanted.includes(id) && !retained.has(id)) lastUsed.delete(id);
  }
  cancelIdleWorkerRetirement(runtime);
  if (!worker) {
    if (recovering) return; // Remember the latest view without bypassing the retry delay.
    const attached = new Set(runtime.progressiveWorldBatches.map(batch => batch.userData.progressiveWorldBatchId));
    if (wanted.some(id => !attached.has(id))) {
      runtime.progressiveWorldState = "idle";
      scheduleProgressiveWorld(runtime, warn);
    } else {
      cancelScheduledProgressiveWorld(runtime);
      runtime.progressiveWorldState = "complete";
    }
    return;
  }
  runtime.progressiveWorldState = "loading";
  invalidateScenePresentation(runtime);
  const posted = tryProgressiveWorkerOperation(() => worker.postMessage({
    type: "detail-view", requestedBatchIds: wanted,
    retainedBatchIds: runtime.progressiveWorldBatches.map((batch) => batch.userData.progressiveWorldBatchId),
    viewRevision: runtime.mobileBuildingViewRevision!,
  }));
  if (!posted.ok) failProgressiveWorld(runtime, worker, warn);
}

function progressiveVisibilityBatch(
  message: ProgressiveWorldAttachMessage,
): boolean {
  return (
    message.type === "complete" || message.type === "settled" ||
    (message.type === "batch" &&
      (message.kind === "buildings" ||
      message.id === "buildings-distant" ||
      message.id.startsWith("buildings-preview-")))
  );
}

function failProgressiveWorld(
  runtime: Runtime,
  worker: CityWorker,
  warn: (message: string) => void,
): void {
  if (worker !== runtime.progressiveWorldWorker) return;
  terminateProgressiveWorker(worker);
  markProgressiveWorldUnavailable(runtime, warn);
}

function terminateProgressiveWorker(worker: CityWorker | undefined): void {
  if (!worker) return;
  worker.onmessage = null;
  setWorkerMessageErrorHandler(worker, null);
  worker.onerror = null;
  worker.terminate();
}

function cancelProgressiveRetry(runtime: Runtime): void {
  clearTimeout(runtime.progressiveRetryTimer);
  runtime.progressiveRetryTimer = undefined;
}

function scheduleProgressiveRetry(runtime: Runtime, warn: (message: string) => void): void {
  const input = runtime.progressiveWorldInput;
  const attempts = runtime.progressiveRetryAttempts ?? 0;
  if (!input || runtime.progressiveWorldState !== "waiting" || runtime.progressiveRetryTimer !== undefined ||
      runtime.disposed || runtime.contextLost || document.hidden || !isoWorldIntentActive(runtime)) return;
  const timer = setTimeout(() => {
    if (runtime.progressiveRetryTimer !== timer) return;
    runtime.progressiveRetryTimer = undefined;
    if (runtime.progressiveWorldInput !== input || runtime.progressiveWorldState !== "waiting" ||
        runtime.disposed || runtime.contextLost || document.hidden || !isoWorldIntentActive(runtime)) return;
    runtime.progressiveRetryAttempts = attempts + 1;
    runtime.progressiveWorldState = "idle";
    startProgressiveWorld(runtime, warn);
  }, PROGRESSIVE_RETRY_DELAYS_MS[attempts]);
  runtime.progressiveRetryTimer = timer;
}

/** Restore an exhausted retry budget only after an actual browser lifecycle change. */
function resumeProgressiveRetry(runtime: Runtime, warn: (message: string) => void): void {
  if (runtime.progressiveWorldState === "failed" && runtime.progressiveWorldInput) {
    runtime.progressiveRetryAttempts = 0;
    runtime.progressiveWorldState = "waiting";
  }
  scheduleProgressiveRetry(runtime, warn);
}

function markProgressiveWorldUnavailable(
  runtime: Runtime,
  warn: (message: string) => void,
): void {
  clearProgressiveAttachmentQueue(runtime, true);
  runtime.progressiveWorldWorker = undefined;
  // Only release uncommitted transfers and the failed realm. The next worker
  // gets the exact original input plus the IDs already attached to this city,
  // including a batch whose acknowledgement failed after it became visible.
  releaseBuiltWorldPayloads(runtime);
  runtime.renderInvalidated = true;
  if (runtime.progressiveWorldInput && (runtime.progressiveRetryAttempts ?? 0) < PROGRESSIVE_RETRY_DELAYS_MS.length) {
    runtime.progressiveWorldState = "waiting";
    scheduleProgressiveRetry(runtime, warn);
    return;
  }
  runtime.progressiveWorldState = progressiveWorldStopPolicy("error").nextState;
  if (runtime.coarsePointer) runtime.startDeferredDetails();
  warn(PROGRESSIVE_WORLD_WARNING);
}

function cancelScheduledProgressiveWorld(runtime: Runtime): void {
  runtime.progressiveWorldStartCancel?.();
  runtime.progressiveWorldStartCancel = undefined;
}

function stopProgressiveWorld(runtime: Runtime): void {
  cancelScheduledProgressiveWorld(runtime);
  clearProgressiveAttachmentQueue(runtime);
  terminateProgressiveWorker(runtime.progressiveWorldWorker);
  runtime.progressiveWorldWorker = undefined;
  runtime.progressiveWorldState = progressiveWorldStopPolicy("pause").nextState;
  // Keep completed geometry and its GPU buffers resident. Restarting passes
  // these batch IDs to the Worker, so returning never restores coarse shapes
  // or repeats construction/upload for already visible buildings and surfaces.
  runtime.renderInvalidated = true;
}

async function attachProgressiveWorldMessage(
  runtime: Runtime,
  worker: CityWorker | undefined,
  message: ProgressiveWorldAttachMessage | (ArrivalRoadV376 & { type: "arrival"; kind: "surfaces"; replaces?: undefined }),
  warn: (message: string) => void,
): Promise<void> {
  if (message.type === "settled") {
    const input = runtime.progressiveWorldInput;
    // A camera change invalidates the selected districts, but the retained
    // world's verified source remains valid for every subsequent revision.
    if (input?.detailProfile === "mobile" && message.mobileSource) input.mobileSource = message.mobileSource;
    if (message.viewRevision !== runtime.mobileBuildingViewRevision) return;
    runtime.arrivalRoadViewV376?.stop();
    runtime.arrivalRoadViewV376 = undefined;
    // This receipt follows every surface ACK. Keep that ownership fact with
    // this drawn world so a resumed worker need not reload its finished terrain.
    if (input) {
      input.surfacesComplete = true;
      if (input.detailProfile === "mobile") delete input.surfaceTerrain;
    }
    runtime.progressiveWorldState = "complete";
    runtime.progressiveRetryAttempts = 0;
    if (input?.detailProfile === "mobile" && input.mobileSource) {
      cancelIdleWorkerRetirement(runtime);
      // The first settled city immediately hands memory to the pending park
      // build. A short grace on later camera updates reuses a moving Worker.
      if (message.mobileSource) retireSettledMobileWorker(runtime);
      else runtime.progressiveWorkerIdleTimer = setTimeout(() => retireSettledMobileWorker(runtime), 4000);
    }
    releaseBuiltWorldPayloads(runtime);
    invalidateScenePresentation(runtime);
    performance.clearMarks("isometric-city-exact-ready");
    performance.mark("isometric-city-exact-ready");
    runtime.startDeferredDetails();
    return;
  }
  if (message.type === "complete") {
    terminateProgressiveWorker(worker);
    runtime.arrivalRoadViewV376?.stop();
    runtime.arrivalRoadViewV376 = undefined;
    runtime.progressiveWorldWorker = undefined;
    runtime.progressiveWorldState =
      progressiveWorldStopPolicy("complete").nextState;
    runtime.progressiveRetryAttempts = 0;
    delete runtime.progressiveWorldInput;
    releaseBuiltWorldPayloads(runtime);
    collectFarZoomAntiFlickerTargets(runtime);
    invalidateScenePresentation(runtime);
    performance.mark("isometric-city-exact-ready");
    if (runtime.coarsePointer) runtime.startDeferredDetails();
    return;
  }

  if (runtime.isoWorld && ((runtime.mobileBuildingWanted && message.kind === "buildings" &&
      !runtime.mobileBuildingWanted.includes(message.id)) ||
      runtime.progressiveWorldBatches.some((batch) => batch.userData.progressiveWorldBatchId === message.id))) {
    // The camera moved while this district was building. Its complete source
    // envelope (or an already attached exact batch) is still visible. Decline
    // the transfer before allocating Three objects or arrays; no scene/GPU
    // resources exist to dispose, and ACK still unblocks the bounded worker.
    if (message.type === "arrival") { disposeObject3D(runtime, message.root); return; }
    runtime.arrivalRoadViewV376?.adopt(message.id);
    if (!worker) return;
    const acknowledged = tryProgressiveWorkerOperation(() =>
      worker.postMessage({ id: message.id, type: "batch-attached" }),
    );
    if (!acknowledged.ok) failProgressiveWorld(runtime, worker, warn);
    return;
  }
  let object: Object3D;
  try {
    if (message.type === "arrival") {
      object = message.root;
      object.traverse(compactStaticGeometry);
    } else object = deserializeTransferredObject3D(message.object);
  } catch (error) {
    if (!worker) throw error;
    failProgressiveWorld(runtime, worker, warn);
    return;
  }
  if (!(object instanceof Group) || !runtime.isoWorld) {
    disposeObject3D(runtime, object);
    if (worker) failProgressiveWorld(runtime, worker, warn);
    return;
  }
  // Materialise against the mode active at ATTACH time. Day ↔ Night ↔ Snow
  // ↔ Schwellenraum changes therefore never flash a stale batch.
  if (message.kind === "surfaces") {
    cutRosenthalerPresentationV228(object, false);
    cutUbahnPresentationV261(object, false);
    cutUbahnPresentationV281(object, false);
    if (runtime.isoWorld.userData.potsdamerSouthPublicAccess) cutPotsdamerSouthGround(object, false, false);
    if (runtime.isoWorld.userData.potsdamerPassarellePublicAccess) cutPotsdamerPassarelleGround(object, false);
    potsdamerRoutesByWorld.get(runtime.isoWorld)?.cutGround(object);
    const nordbahnhof = currentNordbahnhofPlan(runtime.isoWorld);
    if (nordbahnhof) nordbahnhof.cutGround(object);
  }
  bindGroundFinishV348(object);
  bindHbfForecourtFinishV354(object);
  if (message.kind === "surfaces") object.traverse(child => (runtime.riverRipplesV348 ??= createWaterRipplesV348()).bind(child));
  setIsoNightPresentation(
    object,
    runtime.lightingMode === "night",
    runtime.nightLightsOn,
    runtime.lightingMode,
  );
  if (runtime.coarsePointer) interleaveStaticGeometry(object);
  // The worker's completed terrain/road batches have finished all draping.
  // Their presentation changes materials, never these vertex/index arrays.
  if (message.kind === "surfaces") object.traverse(child => {
    if (child instanceof Mesh || child instanceof Line || child instanceof Points) {
      child.geometry.userData.losslessStaticBacking = true;
    }
  });
  let governmentForBatchV321:GovernmentOfficesV321|undefined;
  if(message.kind==="buildings"){
    const government=runtime.governmentOfficesV321?.drawn;
    if(government?.complete()){
      const ownerWorld=runtime.isoWorld;
      const stale=()=>runtime.disposed||worker!==runtime.progressiveWorldWorker||runtime.isoWorld!==ownerWorld||runtime.governmentOfficesV321?.drawn!==government||!isoWorldIntentActive(runtime);
      try{
        const admitted=await completeCooperatively(government.stagePreviousSteps(object,governmentSwapHooksV321(runtime,object)),{
          yieldTask:yieldStartupWork,
          isCancelled:stale,
        });
        // Promise continuations can run after the last generator cancellation
        // check. Recheck before any scene/residency publication.
        if(stale()){government.releaseFamily(object);disposeObject3D(runtime,object);return;}
        if(admitted)governmentForBatchV321=government;else government.releaseFamily(object);
      }catch{
        government.releaseFamily(object);
        if(stale()){
          disposeObject3D(runtime,object);return;
        }
        // A rejected office replacement preserves this complete original
        // ordinary city batch; it never stops unrelated refinement.
      }
      setIsoNightPresentation(object,runtime.lightingMode==="night",runtime.nightLightsOn,runtime.lightingMode);
    }
  }
  object.userData.progressiveWorldBatch = true;
  object.userData.progressiveWorldBatchId = message.id;
  runtime.progressiveWorldBatches.push(object);
  runtime.isoWorld.add(object);
  let removedPathPreview = false;
  if (message.type === "arrival") {
    showArrivalPavingPreviewV376(runtime.isoWorld, message.id, false);
  } else {
    const pathPreview = takeMittePathPreviewV375(runtime.isoWorld, message.id);
    if (pathPreview) {
      removedPathPreview = true;
      disposeObject3D(runtime, pathPreview);
    }
  }
  if(governmentForBatchV321&&!governmentForBatchV321.activateFamily(object))governmentForBatchV321.releaseFamily(object);
  const backingReady = parkCompletedGeometry(runtime, object);
  hideReplacedBuildingPreview(runtime.isoWorld, message.replaces);
  runtime.gpuResidency?.enqueue(object);
  runtime.geometryResidency?.enqueue(object);
  runtime.gpuWarmup?.enqueue(object);
  runtime.scheduleGpuWarmup?.();
  const offscreen = worker && message.type === "batch" && message.kind === "surfaces" && !message.replaces && !removedPathPreview &&
    runtime.outsideCurrentRoadView?.(object, message.id);
  if (!offscreen) {
    appendFarZoomAntiFlickerTargets(runtime, object);
    assignStableInkRenderOrder(runtime.inkLineObjects);
    updateBerlinerEnsembleRoofSign(
      runtime.berlinerEnsembleRoofSignTargets,
      runtime.berlinerEnsembleRoofSignElapsedSeconds,
    );
  }
  // Water is commonly the first exact progressive surface batch. Install the
  // light-only Schwellenraum veil in this task, before a frame exposes an
  // uninitialised or day-bright overlay.
  if (message.id === "surface-water") {
    setEnvironmentalPresentation(runtime);
  }
  if (!offscreen) invalidateScenePresentation(runtime);
  // Keep the existing two worker lanes bounded through CPU compaction too.
  // The complete batch is already visible; ACK permits the next allocation.
  if (!worker) return backingReady;
  acknowledgeParkedBatch(runtime, worker, warn, message.id,
    message.type === "batch" ? message.transferBytes : undefined, backingReady, offscreen ? object : undefined);
}

// Isolate the delayed receipt from the attachment's async activation. WebKit
// can otherwise retain the entire received packet, including the original
// arrays superseded by interleaving or parking, through a sibling closure.
function acknowledgeParkedBatch(
  runtime: Runtime, worker: CityWorker, warn: (message: string) => void,
  id: string, transferBytes: number | undefined, backingReady: Promise<void>, offscreenRoad?: Group,
): void {
  // Capture the next real city frame here, while the newly attached batch is
  // dirty. CPU parking may finish before or after that frame reaches the GPU.
  const pacer = runtime.firstCityFrameRendered && runtime.presentationReady ? runtime.progressiveUploadPacer : undefined;
  const frame = pacer?.nextFrame;
  const acknowledge = () => {
    if (runtime.disposed || worker !== runtime.progressiveWorldWorker) return;
    const acknowledged = tryProgressiveWorkerOperation(() =>
      worker.postMessage({ id, type: "batch-attached" }),
    );
    if (!acknowledged.ok) failProgressiveWorld(runtime, worker, warn);
  };
  void backingReady.then(() => {
    if (runtime.disposed || worker !== runtime.progressiveWorldWorker) return;
    if (pacer && offscreenRoad) {
      pacer.afterOffscreenParking(() => {
        if (runtime.disposed || worker !== runtime.progressiveWorldWorker) return;
        if (runtime.outsideCurrentRoadView?.(offscreenRoad, id)) return acknowledge();
        // The camera or mode changed during parking. The road is already in
        // the scene; preserve normal visible upload pacing for this new view.
        invalidateScenePresentation(runtime);
        pacer.afterParking(pacer.nextFrame, transferBytes, acknowledge);
      });
    } else if (pacer && frame !== undefined) pacer.afterParking(frame, transferBytes, acknowledge);
    else acknowledge();
  });
}

function scheduleProgressiveAttachment(
  runtime: Runtime,
  worker: CityWorker,
  warn: (message: string) => void,
): void {
  if (
    runtime.progressiveWorldAttachCancel ||
    runtime.progressiveWorldAttachingV321 ||
    runtime.progressiveWorldMessages.length === 0 ||
    runtime.disposed ||
    worker !== runtime.progressiveWorldWorker
  ) {
    return;
  }
  const entry = runtime.progressiveWorldMessages[0];
  const critical = progressiveVisibilityBatch(entry.message);
  let cancelled = false;
  let cancel = (): void => undefined;
  const run = (idleBudgetMs: number): void => {
    if (cancelled) return;
    if (runtime.progressiveWorldAttachCancel === cancel) {
      runtime.progressiveWorldAttachCancel = undefined;
    }
    if (
      runtime.disposed ||
      worker !== runtime.progressiveWorldWorker ||
      document.hidden
    ) {
      return;
    }
    const now = performance.now();
    if (
      !progressiveAttachmentReady({
        critical,
        idleBudgetMs,
        inputPending: browserInputPending(),
        interactionActive: now < runtime.interactionUntil,
        queuedForMs: now - entry.enqueuedAt,
      })
    ) {
      scheduleProgressiveAttachment(runtime, worker, warn);
      return;
    }
    if (runtime.progressiveWorldMessages.shift() !== entry) {
      scheduleProgressiveAttachment(runtime, worker, warn);
      return;
    }
    runtime.progressiveWorldAttachingV321=true;
    void attachProgressiveWorldMessage(runtime,worker,entry.message,warn).catch(()=>{
      if(!runtime.disposed&&worker===runtime.progressiveWorldWorker)failProgressiveWorld(runtime,worker,warn);
    }).finally(()=>{
      runtime.progressiveWorldAttachingV321=false;
      if(!runtime.disposed&&runtime.progressiveWorldWorker)scheduleProgressiveAttachment(runtime,runtime.progressiveWorldWorker,warn);
    });
  };

  const remainingMs = progressiveAttachmentRemainingMs(
    performance.now() - entry.enqueuedAt,
  );
  const interactionActiveNow =
    performance.now() < runtime.interactionUntil || browserInputPending();
  if (critical || !interactionActiveNow || remainingMs === 0) {
    // Every packet still gets its own cancellable browser task. An idle
    // viewer needs no extra frame delay for each of hundreds of small road
    // packets; the worker's per-lane acknowledgement bounds construction.
    // Keep the existing spacing when busy input has exhausted its deadline.
    const handle = window.setTimeout(
      () => run(Number.POSITIVE_INFINITY),
      critical || !interactionActiveNow ? 0 : 16,
    );
    cancel = () => {
      cancelled = true;
      window.clearTimeout(handle);
    };
  } else {
    const idleWindow = window as unknown as {
      cancelIdleCallback?: (handle: number) => void;
      requestIdleCallback?: (
        callback: IdleRequestCallback,
        options?: IdleRequestOptions,
      ) => number;
    };
    if (typeof idleWindow.requestIdleCallback === "function") {
      const handle = idleWindow.requestIdleCallback(
        (deadline) => run(deadline.timeRemaining()),
        { timeout: Math.max(1, remainingMs) },
      );
      cancel = () => {
        cancelled = true;
        idleWindow.cancelIdleCallback?.(handle);
      };
    } else {
      const handle = window.setTimeout(() => run(5), 32);
      cancel = () => {
        cancelled = true;
        window.clearTimeout(handle);
      };
    }
  }
  runtime.progressiveWorldAttachCancel = cancel;
}

function startProgressiveWorld(
  runtime: Runtime,
  warn: (message: string) => void,
): void {
  const input = runtime.progressiveWorldInput;
  if (
    runtime.disposed ||
    runtime.contextLost ||
    document.hidden ||
    !isoWorldIntentActive(runtime) ||
    !input ||
    runtime.firstUploadParkingV323?.pending ||
    runtime.progressiveWorldState !== "idle"
  ) {
    return;
  }
  const retained = () => runtime.progressiveWorldBatches
    .filter(batch => batch.parent === runtime.isoWorld)
    .map(batch => batch.userData.progressiveWorldBatchId as string);
  const fullWorker = () => {
    const worker = new Worker(new URL("./progressiveWorld.worker.ts", import.meta.url), {
      name: "isometric-progressive-world", type: "module",
    });
    return input.detailProfile === "mobile" && input.mobileSource
      ? resumedBuildingWorker(worker, input.mobileSource) : worker;
  };
  const construction = tryProgressiveWorkerOperation(() => {
    if (input.detailProfile !== "mobile" || !input.surfaceTerrain || input.surfacesComplete) return fullWorker();
    if (runtime.mobileRoadSnapshot?.owner !== input) {
      runtime.mobileRoadSnapshot?.reader?.close();
      runtime.mobileRoadSnapshot = {owner: input};
    }
    const demand = createMobileRoadDemand(input.surfaceTerrain);
    const identity = new Matrix4();
    const untransformed = (part: Object3D) => part.matrixWorldAutoUpdate && (part.matrixAutoUpdate
      ? part.position.lengthSq() === 0 && part.quaternion.x === 0 && part.quaternion.y === 0 &&
        part.quaternion.z === 0 && Math.abs(part.quaternion.w) === 1 &&
        part.scale.x === 1 && part.scale.y === 1 && part.scale.z === 1
      : part.matrix.equals(identity));
    const wantedRoads = () => {
      if (!runtime.isoWorld || !runtime.presentationReady || !runtime.firstCityFrameRendered || runtime.underside ||
          runtime.lightingMode !== "day" || runtime.columbiahalleV257?.entered || runtime.renderer.xr.isPresenting ||
          runtime.renderer.shadowMap.enabled || runtime.scene.overrideMaterial || runtime.scene.parent ||
          runtime.isoWorld.parent !== runtime.scene || runtime.camera.parent ||
          !untransformed(runtime.scene) || !untransformed(runtime.isoWorld)) return undefined;
      const focus = runtime.pedestrian.enabled ? runtime.camera.position : runtime.controls.target;
      return demand(runtime.camera, focus.x, focus.z);
    };
    return createMobileProgressiveWorker(runtime.mobileRoadSnapshot, fullWorker,
      () => new Worker(new URL("./restoredRoads.worker.ts", import.meta.url), {
        name: "isometric-restored-roads", type: "module",
      }), url => new ProgressiveRoadFrameSource(url), retained,
      // A producer discards the original for each completed road. The arrival
      // view must release ownership before a camera move can remove that road.
      () => claimAttachedArrivalRoads(retained(), runtime.arrivalRoadViewV376), wantedRoads,
      () => runtime.startDeferredDetails());
  });
  if (!construction.ok) {
    markProgressiveWorldUnavailable(runtime, warn);
    return;
  }
  const worker = construction.value;
  runtime.progressiveWorldWorker = worker;
  runtime.progressiveWorldState = "loading";
  worker.onmessage = (
    event: MessageEvent<CityWorkerOutput>,
  ): void => {
    if (runtime.disposed || worker !== runtime.progressiveWorldWorker) return;
    if (document.hidden) {
      stopProgressiveWorld(runtime);
      return;
    }
    const message = event.data;
    if (message.type === "error") {
      failProgressiveWorld(runtime, worker, warn);
      return;
    }
    runtime.progressiveWorldMessages.push({
      enqueuedAt: performance.now(),
      message,
    });
    scheduleProgressiveAttachment(runtime, worker, warn);
  };
  worker.onerror = (error): void => {
    error.preventDefault();
    failProgressiveWorld(runtime, worker, warn);
  };
  setWorkerMessageErrorHandler(worker, () => failProgressiveWorld(runtime, worker, warn));
  const completedBatchIds = retained();
  const posted = tryProgressiveWorkerOperation(() =>
    worker.postMessage({ ...input, completedBatchIds,
        requestedBatchIds: runtime.mobileBuildingWanted,
        viewRevision: runtime.mobileBuildingViewRevision,
    }),
  );
  if (!posted.ok) failProgressiveWorld(runtime, worker, warn);
  else claimAttachedArrivalRoads(completedBatchIds, runtime.arrivalRoadViewV376);
}

/**
 * Let the committed mobile preview paint and release constructor temporaries
 * before another realm starts building exact batches. Mobile carries only a
 * source URL, so this scheduler never clones the decoded building graph.
 */
function scheduleProgressiveWorld(
  runtime: Runtime,
  warn: (message: string) => void,
): void {
  if (
    runtime.disposed ||
    runtime.contextLost ||
    document.hidden ||
    !isoWorldIntentActive(runtime) ||
    !runtime.progressiveWorldInput ||
    runtime.progressiveWorldState !== "idle" ||
    runtime.progressiveWorldStartCancel
  ) {
    return;
  }
  let cancelled = false;
  let cancelScheduled = (): void => undefined;
  const start = (): void => {
    if (cancelled) return;
    if (runtime.progressiveWorldStartCancel === cancelScheduled) {
      runtime.progressiveWorldStartCancel = undefined;
    }
    startProgressiveWorld(runtime, warn);
  };
  const requestIdle = (
    window as unknown as {
      requestIdleCallback?: (
        callback: IdleRequestCallback,
        options?: IdleRequestOptions,
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    }
  ).requestIdleCallback;
  if (typeof requestIdle === "function") {
    const handle = requestIdle(start, {
      timeout: PROGRESSIVE_WORLD_IDLE_TIMEOUT_MS,
    });
    cancelScheduled = () => {
      cancelled = true;
      (
        window as unknown as {
          cancelIdleCallback?: (handle: number) => void;
        }
      ).cancelIdleCallback?.(handle);
    };
  } else {
    const handle = window.setTimeout(
      start,
      PROGRESSIVE_WORLD_FALLBACK_DELAY_MS,
    );
    cancelScheduled = () => {
      cancelled = true;
      window.clearTimeout(handle);
    };
  }
  runtime.progressiveWorldStartCancel = cancelScheduled;
}

function applyProgressiveWorldMode(
  runtime: Runtime,
  mode: LightingMode,
  warn: (message: string) => void,
): void {
  if(runtime.firstUploadParkingV323?.pending)return;
  if (runtime.progressiveWorldState === "waiting") {
    if (mode === "minecraft") cancelProgressiveRetry(runtime);
    else scheduleProgressiveRetry(runtime, warn);
    return;
  }
  const transition = progressiveWorldTransition(
    mode,
    runtime.progressiveWorldState,
  );
  if (transition === "resume") {
    if (runtime.coarsePointer) {
      scheduleProgressiveWorld(runtime, warn);
    } else {
      startProgressiveWorld(runtime, warn);
    }
    return;
  }
  if (transition === "pause") {
    stopProgressiveWorld(runtime);
  } else if (mode === "minecraft") {
    cancelScheduledProgressiveWorld(runtime);
  }
}

const completedPedestrianWater = (): void => undefined;

function parliamentWorldReadyV295(runtime:Runtime):boolean {
  return (voxelModeActive(runtime)?runtime.voxelWorld:runtime.isoWorld)?.userData.parliamentInteriorsV295 === true;
}

function europacityRoadFloor(runtime: Runtime, x: number, z: number, currentY?: number): number | null {
  const native = voxelModeActive(runtime);
  const world = native ? runtime.voxelWorld : runtime.isoWorld;
  const floor = world?.userData.perlebergerRoadFloorAtV313 as typeof import("./EuropacityRailV313").perlebergerRoadFloorAtV313 | undefined;
  return floor?.(x, z, native, currentY) ?? null;
}

function northContextSolid(runtime: Runtime, x: number, y: number, z: number, radius = 0): boolean {
  const native = voxelModeActive(runtime);
  const world = native ? runtime.voxelWorld : runtime.isoWorld;
  const solid = world?.userData.northContextSolidAtV312 as typeof import("./NorthContextV312").northContextSolidAtV312 | undefined;
  return solid?.(x, y, z, radius, native) === true;
}

/** Keep long-lived navigation callbacks out of the asynchronous construction
 * scope. Otherwise their shared lexical context pins the consumed JSON payloads
 * and generator inputs even after the fulfilled request promises are released. */
function prepareIsoNavigation(
  runtime: Runtime,
  ground: VoxelPayload,
  surfaces: SurfacePayload,
  prisms: PrismPayload,
  monuments: StreetDetailsPayload["monuments"],
  corePrismChecks: CorePrismChecksV383,
): { environment: PedestrianEnvironment; installWorldDetails: () => void } {
  (runtime.northernOriginalGroundV309 ??= {}).drawn = worldGroundSampler(ground);
  const memorialProtection = createSchwellenraumMemorialProtectionIndex(monuments);
  const pedestrianEnvironment = createPedestrianEnvironment(
    ground,
    surfaces,
    runtime.tunnelPortalCourse,
    prisms,
    surroundingPedestrianExtension(runtime),
    { corePrismChecks, universitiesPreviousV322: universitiesPreviousPrismV322, universitiesReadyV322: () => publicOfficesAdmissionV322(runtime).universities, governmentPreviousV321: governmentPreviousPrismV321, governmentReadyV321: () => !!currentGovernmentOfficesV321(runtime), treptowWaterfrontV317: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.hasTreptowWaterfrontV317?.()===true, neukoellnLandmarksV305: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.hasNeukoellnLandmarksV305?.()===true, moabitMitteV300: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.moabitMitteV300 === true, westKiezV302: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.westKiezV302 === true, chancelleryCanopySourceV289: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.chancelleryCanopySourceV289 === true, klosterruineV288: () => runtime.outerThinOutlines?.userData.hasKlosterruineV288?.(publishedNavigationMode(runtime.lightingMode, voxelModeActive(runtime))) === true, historicDomV288: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.historicDomV288 === true, potsdamerCorridorV288: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.potsdamerCorridorV288 === true, requiredSitesV281: true, potsdamerStationPhoto: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.potsdamerStationPhoto === true, northCultureV274: true, tiergartenWerkhofV275: true, steppengartenShelterV283: true, bayerCampusV277: true, lehrterV277: true, rkiMoabitV277: true, verkehrskanzelV276: true, charlottenburgerTorV379: true, zooWestV276: true, zooHousesV282: true, operaTheatresV274: true, includeAuguststrasseMuralV270: true, golgathaV270: true, includeSchlesischesTorV267: true, replaceCampusCanopy: true, replaceTachelesFrontPrisms: true, replaceTechnikmuseumPrisms: true, replaceMoabitLandmarkPrisms: true, replaceAnhalterPrism: true, replaceChariteBridges: true, replaceAEGCampusPrisms: true, replaceTownhallPrisms: true, replaceDistrictCourtPrisms: true, replaceColonnadesPrisms: true, replaceSchlossplatzPrisms: true },
  );
  pedestrianWaterReadyV326.add(pedestrianEnvironment);
  // Compile the future owners now, but keep their authored solids/floors
  // inactive until the required models finish in the same unpublished transaction.
  pedestrianEnvironment.requiredSitesV281 = false;
  const spreebogenLawnGroundAt = createSpreebogenLawnGroundAt(ground);
  configureNeueNationalgalerieObstaclesV217(pedestrianEnvironment.obstacles);
  pedestrianEnvironment.visualMode = () =>
    publishedNavigationMode(runtime.lightingMode, voxelModeActive(runtime));
  const coreSpreeBridges = createCoreSpreeBridgeNavigationV242(ground, pedestrianEnvironment.visualMode, runtime.signatures);
  if (runtime.mitteTreesV375) {
    addFirstParkTreeObstacles(pedestrianEnvironment, earlyCanopiesV376().flat(), runtime.tunnelPortalCourse);
  }
  pedestrianEnvironment.parkTreeSolidAt =
    createPedestrianParkTreeSolidTester(
      ground.cell_m,
      runtime.coarsePointer ? "mobile" : "full",
      () => voxelModeActive(runtime),
      runtime.mitteTreesV375 ? retainMitteCanopyCellV376 : undefined,
    );
  const ardRoofCollision = createArdHauptstadtstudioRoofCollision(prisms);
  const historicParkBridgeCollision =
    createHistoricParkBridgeCollision(ground);
  const staticPropSolidAt = createSchwellenraumStaticPropCollision(
    pedestrianEnvironment.groundAt,
    memorialProtection,
  );
  pedestrianEnvironment.walkableInteriorAt = (x, y, z, sourceId) => {
    if (parliamentWorldReadyV295(runtime) && parliamentWalkableInteriorV295(x,y,z,sourceId)) return true;
    if (eastCinemasWalkableInteriorV260(x, y, z, sourceId, runtime.lightingMode === "minecraft")) return true;
    if (neueNationalgalerieWalkableAtV217(x, y, z, sourceId)) return true;
    if (runtime.tunnelInteriorAt?.(x, y, z) === true) {
      return true;
    }
    return zooStationV165PassageAt(x,y,z,sourceId) || grosserSternGatehousePassageAt(x,y,z,sourceId) || hackescherHoefePassageAt(x,y,z,sourceId) || bendlerblockV202PassageAt(x,y,z,sourceId) || pergamonPanoramaV202PassageAt(x,y,z,sourceId) || palacesUdlWalkableAt(x,y,z,sourceId) || jamesSimonTerraceVoidAt(x,y,z,sourceId) || neueWacheWalkableAt(x,y,z,sourceId) || musicMuseumEntranceCanopyWalkableAt(x,y,z,sourceId) || nationalgaleriePorticoWalkableAt(x,y,z,sourceId) || sovietMemorialWalkableAt(x,y,z,sourceId) || visualModeWalkableInteriorAt(
      runtime.lightingMode,
      x,
      y,
      z,
      sourceId,
      parliamentWorldReadyV295(runtime),
    );
  };
  pedestrianEnvironment.protectedVolumeAt = (x, y, z) =>
    runtime.tunnelInteriorAt?.(x, y, z) !== true &&
    !hauptbahnhofCirculationBoundsAt(x, y, z) &&
    runtime.lightingMode === "schwellenraum" &&
    (schwellenraumProtectedAt(x, y, z) ||
      schwellenraumProtectedMemorialAt(memorialProtection, x, y, z));
  pedestrianEnvironment.interiorSolidAt = (x, y, z, radius) => {
    if (runtime.namedGravesSolidAtV347?.(x,y,z,radius ?? 0,voxelModeActive(runtime))) return true;
    if ((voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.openSitesNavigationV346?.solidAt(x,y,z,radius)) return true;
    if (northContextSolid(runtime, x, y, z, radius)) return true;
    if ((voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.karlMarxPlacesSolidAtV316?.(x,y,z,radius,voxelModeActive(runtime))) return true;
    if (parliamentWorldReadyV295(runtime) && parliamentSolidAtV295(publishedNavigationMode(runtime.lightingMode,voxelModeActive(runtime)),x,y,z,0)) return true;
    if (eastCinemasSolidAtV260(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (coreSpreeBridges.solidAt(x, y, z, radius)) return true;
    if (museumColonnadesV231SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (monbijouV231SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (weddingStationSolidAtV229(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (botanicalV230SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (prenzlbergV264SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (centralNamedV230SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft", true)) return true;
    if (westIndustrialV230SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (districtCourtsV229SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (!currentNorthernV309(runtime, x, z)?.overridesOldHospitalAt(x,z) && hospitalV228SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (schoolCultureV228SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (ubahnV281SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (ubahnV261SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (rosenthalerV228SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (runtime.tunnelInteriorAt?.(x, y, z) === true) {
      return false;
    }
    if (
      neueNationalgalerieSolidAtV217(x, y, z, radius) ||
      zooStationV165SolidAt(x, y, z, radius) ||
      grosserSternGatehouseSolidAt(x, y, z, radius) ||
      fernsehturmPavilionSolidAt(x, z, y, radius) ||
      alexanderPublicRealmSolidAt(x, z, y, radius) ||
      friedrichMonumentSolidAt(x, z, y, 0) ||
      palacesUdlSupportSolidAt(x,z,y,0) ||
      pergamonPanoramaV202SolidAt(x,y,z,radius) ||
      jamesSimonExtraSolidAt(x,y,z,radius) ||
      schillerMonumentSolidAt(x, y, z, radius) ||
      weidendammerBridgeSolidAt(x, y, z, radius) ||
      berlinJunctionSolidAt(x, y, z, radius) ||
      gripsHansaplatzSolidAt(x, y, z, radius) ||
      handMitUhrSolidAt(x, y, z, radius) ||
      neueWacheSolidAt(x, y, z, radius, runtime.lightingMode === "minecraft") ||
      csdAttackMemorialSolidAt(x, y, z, radius) ||
      berlinerEnsemblePublicArtSolidAt(x, y, z, radius) ||
      tiergartenLiteraryMemorialSolidAt(x, y, z, radius) ||
      stelenfeldSolidAtV385(x,y,z,radius) ||
      sovietMemorialSolidAt(x,y,z,radius) ||
      bismarckMoltkeSolidAt(x,y,z,radius) ||
      fiftyHertzExtensionSolidAt(x,y,z,1.8,radius) ||
      nationalgaleriePorticoSolidAt(x,z,y) ||
      domAltesExtraSolidAt(x,y,z,radius) ||
      // pedestrianPointIsBlocked already supplies seven capsule body
      // samples; do not expand these analytical memorials a second time.
      wagnerMemorialSolidAt(x, y, z, 0) ||
      moabitPrisonMemorialSolidAt(x, y, z, 0) ||
      invalidenfriedhofPedestrianSolidAt(x, y, z, radius) ||
      hauptbahnhofSolidAt(runtime.lightingMode, x, y, z, 0)
    ) {
      return true;
    }
    if (runtime.lightingMode === "schwellenraum") {
      return (
        (!hauptbahnhofCirculationBoundsAt(x, y, z) && schwellenraumInteriorSolidAt(x, y, z, radius, parliamentWorldReadyV295(runtime))) ||
        staticPropSolidAt(x, y, z, radius) ||
        federalStateRepresentationSolidAt(x, y, z, radius) ||
        reichstagspraesidentenpalaisDetailSolidAt(x, y, z, radius) ||
        historicParkBridgeCollision.solidAt(x, y, z, radius) ||
        ardRoofCollision?.solidAt(x, y, z, radius) === true
      );
    }
    return (
      minecraftHeroCollisionEnabled(runtime.lightingMode) &&
      !(parliamentWorldReadyV295(runtime)&&parliamentDomePortalAirV295(x,y,z)) &&
      minecraftHeroSolidAt(x, y, z, radius)
    );
  };
  const formerBridgeGround = pedestrianEnvironment.bridgeGroundAt;
  pedestrianEnvironment.bridgeGroundAt = (x, z) => landwehrDeckFloorV378(x, z, runtime.lightingMode === "minecraft") ?? monbijouV231DeckAt(x, z, runtime.lightingMode === "minecraft") ?? formerBridgeGround?.(x, z) ?? null;
  pedestrianEnvironment.interiorGroundAt = (x, z, currentGroundY) => {
    const openSiteRoof = (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.openSitesNavigationV346?.groundAt(x,z,currentGroundY) ?? null;
    if (openSiteRoof !== null) return openSiteRoof;
    const perlebergerFloor = europacityRoadFloor(runtime, x, z, currentGroundY);
    if (perlebergerFloor !== null) return perlebergerFloor;
    if (parliamentWorldReadyV295(runtime)) { const floor=parliamentGroundAtV295(publishedNavigationMode(runtime.lightingMode,voxelModeActive(runtime)),x,z,currentGroundY); if(floor!==null)return floor; }
    const piazzettaFloor = kulturforumPiazzettaFloorAt(x, z, runtime.lightingMode === "minecraft");
    if (piazzettaFloor !== null) return piazzettaFloor;
    const groundHint = currentGroundY ?? pedestrianEnvironment.groundAt(x, z) ?? 0;
    const colonnadeFloor = museumColonnadesV231GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (colonnadeFloor !== null) return colonnadeFloor;
    const monbijouFloor = monbijouV231GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (monbijouFloor !== null) return monbijouFloor;
    const sledSlope = fritzRodelbahnGroundAtV229(x, z, runtime.lightingMode === "minecraft");
    if (sledSlope !== null) return sledSlope;
    const weddingFloor = weddingStationFloorAtV229(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (weddingFloor !== null) return weddingFloor;
    const botanicalFloor = botanicalV230FloorAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (botanicalFloor !== null) return botanicalFloor;
    const planetariumFloor = prenzlbergV264GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (planetariumFloor !== null) return planetariumFloor;
    const centralFloor = centralNamedV230GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft", true);
    if (centralFloor !== null) return centralFloor;
    const industrialFloor = westIndustrialV230GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (industrialFloor !== null) return industrialFloor;
    const courtFloor = districtCourtsV229GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (courtFloor !== null) return courtFloor;
    const hospitalFloor = currentNorthernV309(runtime, x, z)?.overridesOldHospitalAt(x,z) ? null : hospitalV228GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (hospitalFloor !== null) return hospitalFloor;
    const schoolFloor = schoolCultureV228GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (schoolFloor !== null) return schoolFloor;
    const v281Floor = ubahnV281FloorAt(x, z, runtime.lightingMode === "minecraft");
    if (v281Floor !== null) return v281Floor;
    const v261Floor = ubahnV261FloorAt(x, z, runtime.lightingMode === "minecraft");
    if (v261Floor !== null) return v261Floor;
    const rosenthalerFloor = rosenthalerV228FloorAt(x, z, runtime.lightingMode === "minecraft");
    if (rosenthalerFloor !== null) return rosenthalerFloor;
    const aegFloor = aegCampusV241GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (aegFloor !== null) return aegFloor;
    const townhallFloor = districtTownhallV227GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (townhallFloor !== null) return townhallFloor;
    const motorwayFloor = steglitzMotorwayV226GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (motorwayFloor !== null) return motorwayFloor;
    const arenaStationFloor = arenaStationV225GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft");
    if (arenaStationFloor !== null) return arenaStationFloor;
    const neueFloor = neueNationalgalerieGroundAtV217(x, z, groundHint);
    if (neueFloor !== null) return neueFloor;
    const zooFloor = zooStationV165FloorAt(x,z,currentGroundY ?? 5.2);
    if (zooFloor !== null) return zooFloor;
    const pavilionFloor = fernsehturmPavilionSupportHeightAt(x,z,currentGroundY ?? 5.2);
    if (pavilionFloor !== null) return pavilionFloor;
    const alexanderFloor = alexanderPublicRealmSupportHeightAt(x,z,currentGroundY ?? 5.2);
    if (alexanderFloor !== null) return alexanderFloor;
    const udlFloor = unterDenLindenEntranceFloorAt(x,z);
    if (udlFloor !== null) return udlFloor;
    const wacheFloor = neueWacheGroundAt(x,z,currentGroundY);
    if (wacheFloor !== null) return wacheFloor;
    const promenade = spreebogenWalkSurfaceAt(x,z,groundHint,voxelModeActive(runtime),runtime.coarsePointer);
    if (promenade !== null) return promenade;
    const parkLawn = spreebogenLawnGroundAt(x,z);
    if (parkLawn !== null) return parkLawn;
    const bendlerFloor = bendlerblockV202GroundAt(x,z,groundHint);
    if (bendlerFloor !== null) return bendlerFloor;
    const panoramaFloor = pergamonPanoramaV202GroundAt(x,z,groundHint);
    if (panoramaFloor !== null) return panoramaFloor;
    const jamesFloor = jamesSimonWalkSurfaceAt(x,z,groundHint);
    if (jamesFloor !== null) return jamesFloor;
    const altesFloor = domAltesExtraGroundAt(x,z,groundHint);
    if (altesFloor !== null) return altesFloor;
    const museumFloor = nationalgalerieWalkSurfaceAt(x,z);
    if (museumFloor !== null) return museumFloor;
    const memorialFloor = sovietMemorialGroundAt(x,z);
    if (memorialFloor !== null) return memorialFloor;
    const stationFloor = hauptbahnhofGroundAt(runtime.lightingMode, x, z, currentGroundY);
    if (stationFloor !== null) return stationFloor;
    if (minecraftHeroCollisionEnabled(runtime.lightingMode)) {
      return minecraftHeroGroundAt(x, z);
    }
    if (runtime.lightingMode !== "schwellenraum") {
      return null;
    }
    const hint = Number.isFinite(currentGroundY)
      ? currentGroundY!
      : (currentGroundY == null ? groundHint : pedestrianEnvironment.groundAt(x, z) ?? 0);
    return schwellenraumInteriorGroundAt(x, z, hint);
  };
  const terrainSample = smoothGroundTopSampler(ground);
  const { cell_m: terrainCell, grid: { min_x_idx: terrainMinX, min_z_idx: terrainMinZ } } = ground;
  const unterDenLindenMedianSamples =
    deriveUnterDenLindenMedianSamples(surfaces);
  const installWorldDetails = () => {
    installSchwellenraumStaticProps(
      runtime.schwellenraumPraesentation,
      pedestrianEnvironment.groundAt,
    );
    installUnterDenLindenMedianSamples(
      runtime.schwellenraumPraesentation,
      unterDenLindenMedianSamples,
      (x, z) =>
        terrainSample(
          x / terrainCell - terrainMinX,
          z / terrainCell - terrainMinZ,
        ),
    );
    if (
      setSchwellenraumDatenSchutz(
        runtime.schwellenraumPraesentation,
        memorialProtection,
      )
    ) {
      invalidateScenePresentation(runtime);
    }
  };
  installFidelityNavigationV296(pedestrianEnvironment,()=>fidelityAdmissionV296(runtime));
  installNorthernNavigationV309(runtime,pedestrianEnvironment);
  installGovernmentNavigationV321(runtime,pedestrianEnvironment);
  installConnectedPotsdamerNavigation(runtime, pedestrianEnvironment);
  installNordbahnhofNavigation(pedestrianEnvironment, () => nordbahnhofPlan(runtime));
  return { environment: pedestrianEnvironment, installWorldDetails };
}

function prepareDistrictPathTerrain(
  ground: VoxelPayload,
  tunnel: Runtime["tunnelPortalCourse"],
): ParkPathTerrainAt {
  const roadTerrainAt = districtStreetTerrainSampler(ground);
  const parkTerrainAt = createCoreParkPathTerrainSampler(roadTerrainAt);
  const portalAt = tunnel ? createTunnelPortalApproachTester(tunnel) : null;
  return (path, x, z, sourceY) => {
    const parkY = parkTerrainAt(path, x, z, sourceY);
    if (parkY !== sourceY && districtPathMayFollowTerrain(path.id) && !portalAt?.(x, z)) return parkY;
    return path.kind !== "steps" && districtPathMayFollowTerrain(path.id) &&
    pointInDistrictStreetScope(x, z) && !portalAt?.(x, z)
      ? Math.max(sourceY, roadTerrainAt(x, z)) : sourceY;
  };
}

function attachCoreAllotmentsV360(runtime: Runtime, world: Group, ground: VoxelPayload, native: boolean): void {
  const active = () => !runtime.disposed && !runtime.loadSignal.aborted && !runtime.contextLost &&
    (native ? runtime.voxelWorld === world : runtime.isoWorld === world);
  void (async () => {
    await yieldStartupPaintV309(runtime.loadSignal);
    if (!active()) return;
    const { loadCoreAllotmentsV360 } = await import("./CoreAllotmentDetailsV360");
    const build = await loadCoreAllotmentsV360(runtime.loadSignal);
    if (!active()) return;
    const slabs = world.getObjectByName(native ? "Voxel ground runs" : "Drawn ground slabs");
    const details = await completeCooperatively(
      build(ground, slabs instanceof InstancedMesh ? slabs : undefined, native),
      { yieldTask: yieldStartupWork, isCancelled: () => !active() },
    );
    if (!active()) {
      disposeObject3D(runtime, details);
      return;
    }
    world.add(details);
    if (!native) setIsoNightPresentation(details, runtime.lightingMode === "night", runtime.nightLightsOn, runtime.lightingMode);
    invalidateScenePresentation(runtime);
  })().catch((error: unknown) => {
    if (active()) console.warn("Mapped allotment detail could not be loaded:", error);
  });
}

function prepareArrivalRoadViewV376(
  runtime: Runtime, source: VoxelPayload, invalidenGround: boolean, warn: (message: string) => void,
): ReturnType<typeof createArrivalRoadViewV376> {
  // Roads need only the checked height grid throughout later camera moves.
  // Avoid pinning the full voxel tree, ground runs and building payload.
  const ground: VoxelPayload = {
    schema_version: source.schema_version, cell_m: source.cell_m, classes: source.classes,
    grid: source.grid, ground_height: source.ground_height, ground_rows: [], water_top_y_m: source.water_top_y_m,
  };
  const visibleRoads = runtime.coarsePointer ? createVisibleArrivalRoads() : undefined;
  return createArrivalRoadViewV376({
    signal: runtime.loadSignal,
    active: () => !runtime.disposed && !runtime.contextLost && !document.hidden && isoWorldIntentActive(runtime),
    attached: () => new Set(runtime.isoWorld?.children.flatMap(child => {
      const id = child.userData.progressiveWorldBatchId;
      return typeof id === "string" ? [id] : [];
    })),
    visibleIds: (x, z) => runtime.presentationReady && runtime.firstCityFrameRendered
      ? visibleRoads?.(runtime.camera, x, z) : undefined,
    async *load(x, z, completed, signal, ids) {
      const { loadArrivalRoadBatchesV376 } = await import("./restoredRoadSurfaces");
      if (!signal.aborted) yield* loadArrivalRoadBatchesV376(ground, x, z, completed, signal, invalidenGround, ids);
    },
    attach: road => attachProgressiveWorldMessage(runtime, undefined, { ...road, type: "arrival", kind: "surfaces" }, warn),
    adopt: id => {
      if (!runtime.isoWorld) return;
      const preview = takeMittePathPreviewV375(runtime.isoWorld, id);
      if (preview) disposeObject3D(runtime, preview);
    },
    remove: root => {
      if (root.parent) {
        showArrivalPavingPreviewV376(root.parent, root.userData.progressiveWorldBatchId, true);
        forgetFarZoomAntiFlickerTargets(runtime, root);
        const index = runtime.progressiveWorldBatches.indexOf(root);
        if (index !== -1) runtime.progressiveWorldBatches.splice(index, 1);
        invalidateScenePresentation(runtime);
      }
      disposeObject3D(runtime, root);
    },
  });
}

function ensureIsoWorld(
  runtime: Runtime,
  warn: (message: string) => void,
): void {
  if (runtime.isoWorldState !== "idle") {
    return;
  }
  const yieldWorldTask = runtime.mobileConstruction?.yieldTask ?? yieldStartupWork;
  runtime.isoWorldState = "loading";
  let loadedParts = 0;
  runtime.reportStartupWork?.({ phase: "sources", completed: 0, total: 5 });
  const tracked = async <T,>(task: Promise<T>): Promise<T> => {
    try {
      return await task;
    } finally {
      loadedParts += 1;
      if (isoWorldIntentActive(runtime)) {
        runtime.reportStartupWork?.({ phase: "sources", completed: loadedParts, total: 5 });
      }
    }
  };
  const governmentDetailsV323=loadGovernmentModuleV323();
  let provisionalParkingV323:FirstUploadParkingV323|undefined;
  let publishedParkingV323:FirstUploadScheduleV323|undefined;
  let provisionalGovernmentV321:GovernmentOfficesV321|null=null;
  const previousGovernmentV321=runtime.governmentOfficesV321?.drawn;
  let openingRoadViewV376: Runtime["arrivalRoadViewV376"];
  let provisionalIsoWorld: Group | null = null;
  let provisionalIsoAddons: Group | null = null;
  let provisionalPedestrianEnvironment: PedestrianEnvironment | null = null;
  let mutableRootSnapshots: MutableRootSnapshot[] | null = null;
  let pedestrianSnapshot: PedestrianAttachmentSnapshot | null = null;
  let progressiveSnapshot: ProgressiveWorldSnapshot | null = null;
  let originalIsoWorld: Group | null = null;
  let originalTowerSteam: Mesh | null = null;
  let pendingTowerSteam: Mesh | null = null;
  let originalTrafficSignals: Group | null | undefined;
  let originalPathTerrainAt: ParkPathTerrainAt | undefined;
  let originalWorldDetailsInstaller: (() => void) | null = null;
  // Keep the source profiles and their repeated facade instances out of the
  // core viewer parse; these small modules download beside the five data files.
  const spreeDetails = import("./SpreeMuseumDetails");
  const unterDenLindenDetails = import("./UnterDenLindenDetails");
  const northCorridorDetails = import("./NorthCorridorV208");
  const requiredSites = import("./RequiredSiteEnvelopesV209?required-family=drawn");
  const potsdamerStationPhoto = import("./PotsdamerStationDrawn");
  const mitteStreetFrontsV340 = Promise.all([
    import("./MitteHistoricFrontsV340"), import("./MoabitStreetFrontsV340"),
    import("./GendarmenSecondRowV344"), import("./SchlossplatzContextV344"), import("./SchlossQuartierV383"), import("./PetriExteriorV344"), import("./BauakademieExteriorV344"), import("./TiergartenPathsV345"), import("./NordbahnhofFrontsV345"), import("./OpenSitesV346"),
  ]);
  const abgeordnetenhausDetails = import("./AbgeordnetenhausDetails");
  const gropiusBauDetails = import("./GropiusBauDetails");
  const perimeterDetails = import("./GendarmenmarktPerimeterShells");
  const palacesDetails = import("./PalacesAndFriedrich");
  const jamesSimonDetails = import("./JamesSimonArchitecture");
  const komischeOperDetails = import("./KomischeOperSourceGeometry");
  const udlEntrances = import("./UnterDenLindenEntrances");
  const civicEastDetails = import("./EastCivicArchitecture");
  const dhmDetails = import("./DhmArchitecture");
  const embassyDetails = import("./RussianEmbassySourceGeometry");
  const eastOutlines = import("./SchlossEastOutlines");
  const eastStreets = import("./SchlossEastStreets");
  const towerDetails = import("./FernsehturmArchitecture");
  const alexanderCivicDetails = import("./AlexanderCivicArchitecture");
  const alexanderPublicDetails = import("./AlexanderPublicRealm");
  const leipzigerShells = import("./LeipzigerPlatzSourceShells");
  const potsdamerMinistryDetails = import("./PotsdamerMinistryArchitecture");
  const leipzigerPerimeterDetails = import("./LeipzigerPerimeterFacades");
  const bikiniDetails = import("./BikiniBerlin");
  const ulapDetails = import("./UlapPark");
  const ulapQuarterDetails = import("./UlapQuarter");
  const moabitHouseDetails = import("./MoabitGuardHouses");
  const concertDetails = import("./ConcertHalls");
  const kulturforumPavingDetailsV343 = import("./KulturforumPavingV343");
  const kulturforumPlazaDetailsV343 = import("./KulturforumPlazaV343");
  const roadGroundDetailsV343 = import("./RoadGroundV343");
  const kulturforumMuseumDetails = import("./KulturforumMuseums");
  const northRailDetails = import("./HbfNorthApproach");
  const northContextDetails = import("./NorthContextV312");
  const lindenContextV315Details = import("./LindenEastContextV315");
  const karlMarxV316Details = import("./KarlMarxPlacesV316");
  const treptowV317Details = import("./TreptowWaterfrontV317");
  const domEastHousingV318Details = import("./DomEastHousingV318");
  const europacityRailDetails = import("./EuropacityRailV313");
  const breitscheidDetails = import("./BreitscheidTowers");
  const westSquaresDetails = import("./WestSquaresV163");
  const eastSquaresDetails = import("./EastSquaresV163");
  const hackescherDetails = import("./HackescherMarktV163");
  const cafeNeuerSeeDetails = import("./CafeNeuerSeeV164");
  const spanishEmbassyDetails = import("./SpanishEmbassyV164");
  const gatehouseDetails = import("./GrosserSternGatehousesV164");
  const upbeatV166Details = import("./UpbeatV166FacadeDetails");
  const alexanderNorthV166Details = import("./AlexanderNorthV166");
  const cityWestCinemasV166Details = import("./CityWestCinemasV166");
  const moabitJusticeV166Details = import("./MoabitJusticeV166");
  const mitteHeritageV166Details = import("./MitteHeritageV166");
  const kosmosV166Details = import("./KosmosV166");
  const neueSynagogeV167Details = import("./NeueSynagogeV167");
  const tachelesV167Details = import("./TachelesV167");
  const monbijouBathV167Details = import("./MonbijouBathV167");
  const humboldtMainV168Details = import("./HumboldtMainV168Details");
  const teehausRuinV168Details = import("./TeehausRuinV168");
  const tuWaterV168Details = import("./TuWaterV168");
  const altMitteCoreV169Details = import("./AltMitteDrawnCoreV169");
  const bndV174Details = import("./BndHeadquartersV174");
  const weinbergV174Details = import("./WeinbergPlaygroundV174");
  const zionV174Details = import("./ZionskircheV174");
  const zionFrontagesV175Details = import("./ZionskirchplatzV175");
  const wallV174Details = import("./BerlinWallMemorialV174");

  const zooGroundsDetails = import("./ZooGroundsV165");
  const kranzlerDetails = import("./KranzlerV165");
  const zooStationDetails = import("./ZooStationV165");
  const huthmacherDetails = import("./HuthmacherHaus");
  void Promise.all([
    tracked(fetchPrismPayload(runtime)),
    tracked(fetchGroundPayload(runtime)).catch(() => null),
    tracked(fetchStreetPayload(runtime)).catch(() => null),
    tracked(fetchSurfacePayload(runtime)).catch(() => null),
    tracked(fetchRailPayload(runtime)).catch(() => null),
    spreeDetails,
    unterDenLindenDetails,
    abgeordnetenhausDetails,
    gropiusBauDetails,
    perimeterDetails,
    palacesDetails,
    jamesSimonDetails,
    komischeOperDetails,
    udlEntrances, civicEastDetails, dhmDetails, embassyDetails, eastOutlines, eastStreets,
    towerDetails, alexanderCivicDetails, alexanderPublicDetails,
    leipzigerShells, potsdamerMinistryDetails, leipzigerPerimeterDetails, bikiniDetails, ulapDetails, ulapQuarterDetails, moabitHouseDetails,
    concertDetails,
    kulturforumPavingDetailsV343,
    kulturforumPlazaDetailsV343,
    roadGroundDetailsV343,
    kulturforumMuseumDetails,
    northRailDetails,
    northContextDetails, lindenContextV315Details, karlMarxV316Details, treptowV317Details, domEastHousingV318Details, europacityRailDetails,
    breitscheidDetails, westSquaresDetails, eastSquaresDetails, hackescherDetails,
    cafeNeuerSeeDetails, spanishEmbassyDetails, gatehouseDetails, zooGroundsDetails, kranzlerDetails, zooStationDetails, huthmacherDetails, upbeatV166Details, alexanderNorthV166Details, cityWestCinemasV166Details, moabitJusticeV166Details, mitteHeritageV166Details, kosmosV166Details, neueSynagogeV167Details, tachelesV167Details, monbijouBathV167Details, humboldtMainV168Details, teehausRuinV168Details, tuWaterV168Details, altMitteCoreV169Details, bndV174Details, weinbergV174Details, zionV174Details, wallV174Details, zionFrontagesV175Details, northCorridorDetails, requiredSites, potsdamerStationPhoto, mitteStreetFrontsV340,
  ])
    .then(async ([prisms, ground, street, surfaces, rail, spree, unterDenLinden, abgeordnetenhaus, gropiusBau, perimeter, palaces, jamesSimon, komischeOper, entrances, civicEast, dhm, embassy, outlines, streetsEast, tower, alexanderCivic, alexanderPublic, leipziger, potsdamerMinistry, leipzigerPerimeter, bikini, ulap, ulapQuarter, moabitHouses, concert, kulturforumPavingV343, kulturforumPlazaV343, roadGroundV343, kulturforumMuseums, northRail, northContext, lindenContextV315, karlMarxV316, treptowV317, domEastHousingV318, europacityRail, breitscheid, westSquares, eastSquares, hackescher, cafeNeuerSee, spanishEmbassy, gatehouses, zooGrounds, kranzler, zooStation, huthmacher, upbeatV166, alexanderNorthV166, cityWestCinemasV166, moabitJusticeV166, mitteHeritageV166, kosmosV166, neueSynagogeV167, tachelesV167, monbijouBathV167, humboldtMainV168, teehausRuinV168, tuWaterV168, altMitteCoreV169, bndV174, weinbergV174, zionV174, wallV174, zionFrontagesV175, northCorridorV208, sitesV209, stationPhoto, [mitteFrontsV340, moabitFrontsV340, gendarmenV344, schlossplatzV344, schlossQuartierV383, petriV344, bauakademieV344, tiergartenPathsV345, nordbahnhofV345, openSitesV346]]) => {
      if (runtime.disposed) {
        return;
      }
      // Day can be left while the shared payloads are still in flight. The
      // fulfilled promises stay cached, but Minecraft must not pay the smooth
      // city's construction/worker peak for a world it will keep hidden.
      if (!isoWorldIntentActive(runtime)) {
        runtime.isoWorldState = "idle";
        return;
      }
      const governmentV323=await governmentDetailsV323;
      if (runtime.mobileConstruction?.suspended) await yieldWorldTask();
      if(runtime.disposed||runtime.loadSignal.aborted||!isoWorldIntentActive(runtime))throw new DOMException("World construction cancelled","AbortError");
      if(!governmentV323)throw Error("Required architecture module could not be loaded");
      if(street&&ground)await prepareMemorialPreviousV322(false,{keys:["berlin","pyramide","cadillacs","french","british"],street,ground});
      if(runtime.disposed||runtime.loadSignal.aborted||!isoWorldIntentActive(runtime))throw new DOMException("World construction cancelled","AbortError");
      const pendingSignatures = new Group();
      runtime.reportStartupWork?.({ phase: "owners", completed: 0 });
      await yieldStartupPaintV309(runtime.loadSignal, yieldWorldTask);
      if (runtime.disposed || runtime.loadSignal.aborted || !isoWorldIntentActive(runtime)) throw new DOMException("World construction cancelled", "AbortError");
      const fidelityV288 = prepareRequiredFidelityV288(prisms, ground, false, admitsChancelleryCanopyLegacyV289(runtime.signatures),runtime.coarsePointer,true,true);
      provisionalIsoWorld = fidelityV288.root;
      if (!runtime.presentationReady && !runtime.coarsePointer) {
        queueOpeningShaderProgramsV383(runtime.renderer, runtime.camera, runtime.scene, fidelityV288.root, runtime.composer.readBuffer);
      }
      const stationPhotoAdmitted = canReplacePotsdamerSouthStationPhoto(prisms.buildings);
      const potsdamerNorthPavilion = stationPhotoAdmitted && Boolean(surfaces) &&
        canReplacePotsdamerNorthPavilion(prisms.buildings) && potsdamerPavilionTerrainAdmitted(ground);
      const invalidenSurveyAvailable = ground?.cell_m === 4 && ground.grid.min_x_idx === -975 &&
        ground.grid.min_z_idx === -905 && ground.grid.cols === 1578 && ground.grid.rows === 1633;
      const [nordbahnhofModule, mittePlazaEdgesV367, invalidenGround, invalidenPark] = ground && surfaces
        ? await Promise.all([
            import("./NordbahnhofPublicAccess"), import("./MittePlazaEdgesV367"),
            invalidenSurveyAvailable ? import("./InvalidenGroundV371") : null,
            invalidenSurveyAvailable ? import("./InvalidenParkGroundV371") : null,
          ])
        : [null, null, null, null];
      const squareModelsV383 = await prepareSouthernCoreSquaresV383(false);
      if (runtime.mobileConstruction?.suspended) await yieldWorldTask();
      if (runtime.disposed || runtime.loadSignal.aborted || !isoWorldIntentActive(runtime)) throw new DOMException("World construction cancelled", "AbortError");
      const nordbahnhof = nordbahnhofModule?.prepareNordbahnhofDrawn(prisms.buildings, ground) ?? null;
      const hbfCirculationV291 = runtime.signatures.children.some(model => model.userData.hbfMotionFrameV291?.native === false);
      const parliamentInteriorsV295 = runtime.signatures.children.some(model=>model.userData.parliamentInteriorsV295 === true && model.userData.native === false) && parliamentSourceOwnersAdmittedV295(prisms.buildings);
      let berlinMonumentsV322:Group|null=null;
      const pendingStaffage = new Group();
      const pendingUnderground = new Group();
      const pendingCatenary = new Group();
      provisionalIsoAddons = new Group();
      provisionalIsoAddons.add(pendingSignatures, pendingStaffage, pendingUnderground, pendingCatenary);
      provisionalIsoAddons.add(fidelityV288.root);
      let pendingWorldDetailsInstaller: (() => void) | null = null;
      let pendingPathTerrainAt: ParkPathTerrainAt | undefined;
      let pendingTrafficSignals: Group | null | undefined;
      if (ground && surfaces) {
        runtime.reportStartupWork?.({ phase: "navigation", completed: 0 });
        await yieldStartupPaintV309(runtime.loadSignal, yieldWorldTask);
        if (runtime.disposed || runtime.loadSignal.aborted || !isoWorldIntentActive(runtime)) throw new DOMException("World construction cancelled", "AbortError");
        const navigation = prepareIsoNavigation(runtime, ground, surfaces, prisms, street?.monuments, fidelityV288.corePrismChecks);
        provisionalPedestrianEnvironment = navigation.environment;
        pendingWorldDetailsInstaller = navigation.installWorldDetails;
      }
      // The existing required-sites import has already loaded this source.
      // Prove only Drawn's immutable fitting field before its optional swap.
      await prepareFederalMinistryPressQuarterSourceV321(false);
      if (runtime.mobileConstruction?.suspended) await yieldWorldTask();
      if(runtime.disposed||runtime.loadSignal.aborted||runtime.worldFailureReported||!isoWorldIntentActive(runtime))throw new DOMException("World construction cancelled","AbortError");
      const initialBuildingCount = runtime.coarsePointer
        ? MOBILE_INITIAL_BUILDING_COUNT
        : DESKTOP_INITIAL_BUILDING_COUNT;
      const detailProfile = runtime.coarsePointer ? "mobile" : "full";
      const buildingPartition = splitProgressiveBuildings(
        prisms.buildings,
        initialBuildingCount,
        buildingDetailProfile(detailProfile).batchSize,
        Number.POSITIVE_INFINITY,
      );
      runtime.mobileBuildingDistricts = buildingDetailDistricts(buildingPartition.remaining);
      runtime.mobileBuildingWanted = selectBuildingDetailDistricts(
        runtime.mobileBuildingDistricts,
        [runtime.controls.target.x, runtime.controls.target.z], undefined,
        { profile: detailProfile,
          viewPoints: buildingDetailViewPoints(runtime.camera, runtime.controls.target, detailProfile) },
      );
      runtime.mobileBuildingViewRevision = 1;
      const initialBuildings = buildingPartition.initial;
      const progressiveInput: ProgressiveWorldWorkerInput | null =
        runtime.coarsePointer
          ? buildingPartition.remaining.length > 0 ||
            buildingPartition.omitted.length > 0
            ? {
                detailProfile: "mobile",
                surfaceTerrain: ground ? packSurfaceTerrain(ground) : undefined,
                nordbahnhofCuts: nordbahnhof?.cuts,
                potsdamerNorthPavilion,
                moabitMitteV300:fidelityV288.moabitMitte, westKiezV302:fidelityV288.westKiez, hbfCirculationV291, parliamentInteriorsV295, parliamentaryDiningV296:fidelityV288.parliamentaryDining, waterfrontV296:fidelityV288.waterfront, potsdamerStationPhoto: stationPhotoAdmitted, historicDomV288: fidelityV288.historicDom, potsdamerCorridorV288: fidelityV288.potsdamerCorridor, chancelleryCanopySourceV289: fidelityV288.chancelleryCanopy,
                groundUrl: new URL(GROUND_CONTEXT_FILE, runtime.sceneRootUrl).toString(),
                surfacesUrl: new URL(SURFACE_WORLD_FILE, runtime.sceneRootUrl).toString(),
                requestedBatchIds: runtime.mobileBuildingWanted,
                viewRevision: runtime.mobileBuildingViewRevision,
                initialBuildingCount,
                prismUrl: new URL(
                  PRISM_WORLD_FILE,
                  runtime.sceneRootUrl,
                ).toString(),
                type: "build",
              }
            : null
          : ground && surfaces
            ? {
                detailProfile: "full",
                nordbahnhofCuts: nordbahnhof?.cuts,
                potsdamerNorthPavilion,
                moabitMitteV300:fidelityV288.moabitMitte, westKiezV302:fidelityV288.westKiez, hbfCirculationV291, parliamentInteriorsV295, parliamentaryDiningV296:fidelityV288.parliamentaryDining, waterfrontV296:fidelityV288.waterfront, potsdamerStationPhoto: stationPhotoAdmitted, historicDomV288: fidelityV288.historicDom, potsdamerCorridorV288: fidelityV288.potsdamerCorridor, chancelleryCanopySourceV289: fidelityV288.chancelleryCanopy,
                groundUrl: new URL(
                  GROUND_CONTEXT_FILE,
                  runtime.sceneRootUrl,
                ).toString(),
                initialBuildingCount,
                prismUrl: new URL(
                  PRISM_WORLD_FILE,
                  runtime.sceneRootUrl,
                ).toString(),
                surfacesUrl: new URL(
                  SURFACE_WORLD_FILE,
                  runtime.sceneRootUrl,
                ).toString(),
                tunnel: runtime.tunnelPortalCourse,
                type: "build",
              }
            : null;
      if (progressiveInput && invalidenGround) progressiveInput.invalidenGroundV371 = true;
      if (ground && surfaces && progressiveInput) {
        openingRoadViewV376 = prepareArrivalRoadViewV376(runtime, ground, Boolean(invalidenGround), warn);
        const focus = runtime.pedestrian.enabled ? runtime.camera.position : runtime.controls.target;
        openingRoadViewV376.update(focus.x, focus.z, performance.now());
      }
      // Keep the old scene intact until every exact layer is ready. Task
      // boundaries release constructor scratch space and let context loss or
      // a mode switch cancel remaining work before it allocates.
      const reportDetailStep = (completed: number) => {
        if (isoWorldIntentActive(runtime)) runtime.reportStartupWork?.({ phase: "details", completed, total: 6 });
      };
      const isoWorld = await completeCooperatively((function* () {
        const isoWorld = yield* createIsometricCityStepsV309(
          prisms,
          ground,
          runtime.tunnelPortalCourse,
          surfaces,
          {
            buildings: initialBuildings,
            surveyedGateInk: ground ? gateGroundInkV374(ground) : undefined,
            nordbahnhofCuts: nordbahnhof?.cuts,
            potsdamerNorthPavilion,
            federalStateFittingsV321: (site, style) => createStateRepresentationFittingsV321(site, prisms.buildings, style),
            moabitMitteV300:fidelityV288.moabitMitte, westKiezV302:fidelityV288.westKiez, hbfCirculationV291, parliamentInteriorsV295, parliamentaryDiningV296:fidelityV288.parliamentaryDining, waterfrontV296:fidelityV288.waterfront, potsdamerStationPhoto: stationPhotoAdmitted, historicDomV288: fidelityV288.historicDom, potsdamerCorridorV288: fidelityV288.potsdamerCorridor, chancelleryCanopySourceV289: fidelityV288.chancelleryCanopy,
            includeLegacyChariteFacade: false,
            includeLegacyMuseumFront: false, northernSitesV266: true, chariteBridgesV265: true, golgathaV270: true, tachelesFrontsV270: true, technikmuseumV272: true, tiergartenWerkhofV275: true, steppengartenShelterV283: true, bayerCampusV277: true, lehrterV277: true, rkiMoabitV277: true, verkehrskanzelV276: true, charlottenburgerTorV379: true, zooWestV276: true, zooHousesV282: true, operaTheatresV274: true, moabitLandmarksV269: true, tempodromAnhalterV266: true,
            includeLegacyHungarianEnvelope: false,
            architectureV241: true, includeLegacySchlossplatzEnvelopes: false, includeLegacyColonnadesEnvelopes: false, includeLegacyMonbijou: false, includeLegacyWeddingStationRoof: false, includeLegacyDistrictCourtEnvelopes: false, includeLegacyTownhallEnvelopes: false,
            includeKulturforumAndNorthRail: false,
            includeBreitscheidTowers: false,
            includeCityWestV165: false,
            includeCityRefinementsV166: false,
            includeOranienV167: false,
            includeUniversitiesV168: false,
            includeAltMitteCoreV169: false,
            detailProfile: runtime.coarsePointer ? "mobile" : "full",
            bridgeStructures: !runtime.signatures.getObjectByName("drawn bridge structures"),
            bridgeStructureGroundV369: rail && ground && hasDrawnHumboldthafenV369(rail) ? restoreHumboldthafenWaterV369(ground, false) : undefined,
            coreSpreeBridgeFactoryV242: createCoreSpreeBridgesV242,
            retainRasterAsphalt: false,
            invalidenGroundV371: Boolean(invalidenGround),
            restoreRoadGroundV343: function* (slabs, sourceGround) {
              const plaza = kulturforumPlazaV343.createKulturforumPlazaV343(sourceGround);
              roadGroundV343.restoreRoadGroundV343(slabs, sourceGround, plaza);
              yield;
              if (surfaces) tiergartenPathsV345.restoreTiergartenPathsV345(slabs, sourceGround, surfaces);
              if (mittePlazaEdgesV367) {
                yield* mittePlazaEdgesV367.attachMittePlazaEdgesV367(slabs, sourceGround, ISO_GROUND_SHADES);
                yield;
                mittePlazaEdgesV367.attachMitteSquareStreetsV367(slabs, sourceGround);
                yield;
                mittePlazaEdgesV367.restoreMittePathGroundV375(slabs, sourceGround, ISO_GROUND_SHADES.grass);
                if (admitsSimsonGroundV375(sourceGround)) {
                  applySimsonCutsV375(slabs,"woodRaster");
                  cutSimsonWoodGroundV375(slabs,sourceGround);
                }
              }
              if (invalidenGround && invalidenPark) {
                const sample = smoothGroundTopSampler(sourceGround);
                const {cell_m: cell, grid} = sourceGround;
                const height = (x: number, z: number) => sample(x / cell - grid.min_x_idx, z / cell - grid.min_z_idx);
                const streets = invalidenGround.createInvalidenGroundV371(height);
                const park = invalidenPark.createInvalidenParkGroundV371(height);
                cutInvalidenGroundRunsV371(slabs);
                slabs.traverse(o => {
                  if (!(o instanceof Mesh) || o instanceof InstancedMesh) return;
                  if (o.userData.roadGroundV343 || o.userData.tiergartenPathsV345 ||
                      o.name.startsWith("Alt-Mitte retained grass complement") ||
                      // This tile holds only the 36 former land cells along the basin.
                      (o.userData.exactWaterBoundaryLand && o.name === "Exact water-edge land 1:-5") ||
                      o.name === mittePlazaEdgesV367?.MITTE_PLAZA_EDGES_V367 ||
                      o.name === "Measured Mitte sidewalks, verges and roads at squares v367") trimInvalidenSurfaceV371(o);
                });
                slabs.add(streets, park);
              }
            },
            retainRasterWater: runtime.coarsePointer && !surfaces,
            smoothSurfaces:
              runtime.coarsePointer || progressiveInput ? null : undefined,
          },
          root => { provisionalIsoWorld = root; },
          work => {
            if (isoWorldIntentActive(runtime)) runtime.reportStartupWork?.(work);
          },
        );
        reportDetailStep(0);
        provisionalIsoWorld = isoWorld;
        isoWorld.userData.invalidenGroundV371 = Boolean(invalidenGround);
        isoWorld.add(fidelityV288.root);
        const mustafaFront = createMustafaFrontV356(prisms.buildings);
        if (mustafaFront) isoWorld.add(mustafaFront);
        isoWorld.add(createCoreVenueFrontsV357(prisms.buildings));
        const aokTower = createAokTowerV357(prisms.buildings);
        if (aokTower) isoWorld.add(aokTower);
        if (ground) {
          const gardenGround = isoWorld.getObjectByName("Drawn ground slabs");
          isoWorld.add(createLehrterGardensV358(
            ground, false, gardenGround instanceof InstancedMesh ? gardenGround : undefined));
        }
        isoWorld.add(createLesserUryFrontsV358(prisms.buildings));
        yield*governmentV323.createWilhelmHousingRuntimeV324Steps(isoWorld,prisms.buildings,ground??undefined,false,runtime.coarsePointer);
        yield*governmentV323.createWilhelmStreetFrontsRuntimeV325Steps(isoWorld,prisms.buildings,ground??undefined,false,runtime.coarsePointer);
        let neukoellnAdmissionV305=applyNeukoellnLegacyV227V305(isoWorld,false,true,fidelityV288.neukoellnModel);
        isoWorld.userData.hasNeukoellnLandmarksV305=()=>{
          const live=!!fidelityV288.neukoellnModel&&fidelityV288.neukoellnModel.parent===fidelityV288.root&&fidelityV288.root.parent===isoWorld&&fidelityV288.root.visible&&fidelityV288.neukoellnModel.visible&&hasCompleteNeukoellnLandmarksV305(fidelityV288.neukoellnModel,false);
          if(live!==neukoellnAdmissionV305){applyNeukoellnLegacyV227V305(isoWorld,false,live,fidelityV288.neukoellnModel);neukoellnAdmissionV305=live;}
          return live;
        };
        applyWaterfrontAuthoredOpeningsV296(isoWorld,false,fidelityV288.waterfront);
        isoWorld.userData.courtsParkV293=fidelityV288.courtsPark;
        isoWorld.userData.southFidelityV294=fidelityV288.southFidelity;
        isoWorld.userData.moabitMitteV300=fidelityV288.moabitMitte;isoWorld.userData.westKiezV302=fidelityV288.westKiez;
        isoWorld.userData.littenStadthausV297=fidelityV288.littenStadthaus;
        isoWorld.userData.wallGalleryV298=fidelityV288.wallGallery;
        isoWorld.userData.parliamentaryDiningV296=fidelityV288.parliamentaryDining;
        isoWorld.userData.waterfrontV296=fidelityV288.waterfront;
        const diningFacadeV296=prepareViewerDiningFacadeV296(runtime,fidelityV288.parliamentaryDining);
        if(fidelityV288.parliamentaryDining&&!diningFacadeV296)throw new Error("Missing complete retained parliamentary dining facade owner");
        if(diningFacadeV296)isoWorld.add(diningFacadeV296.group);
        isoWorld.userData.parliamentaryDiningFacadeV296=Boolean(diningFacadeV296);
        isoWorld.userData.parliamentInteriorsV295 = parliamentInteriorsV295;
        isoWorld.userData.chancelleryCanopySourceV289 = fidelityV288.chancelleryCanopy;
        isoWorld.userData.historicDomV288 = fidelityV288.historicDom;
        isoWorld.userData.potsdamerCorridorV288 = fidelityV288.potsdamerCorridor;
        // The exact south-hall prism yields only inside this unpublished
        // transaction. Construct and attach its complete replacement before
        // yielding; cancellation disposes it with the provisional city.
        if (stationPhotoAdmitted) {
          const southHall = stationPhoto.createPotsdamerSouthStationPhotoDrawn(prisms.buildings, potsdamerNorthPavilion);
          if (!southHall) throw new Error("Required Potsdamer south-hall source changed during construction");
          isoWorld.add(southHall);
          isoWorld.userData.potsdamerStationPhoto = true;
        }
        if (potsdamerNorthPavilion) {
          const northHall = stationPhoto.createPotsdamerNorthPavilionDrawn(prisms.buildings);
          if (!northHall) throw Error("Required Potsdamer north pavilion source changed during construction");
          isoWorld.add(northHall);
        }
        yield;
        // A complete measured Hungarian envelope replaces six exact proxies.
        // Attach it in the required transaction before publishing the city;
        // optional facade imports must never leave a source-building hole.
        isoWorld.add(northCorridorV208.createHungarianEnvelopeV208());
        yield;
        isoWorld.userData.districtCourtDetailsV333=true;
        yield* sitesV209.addRequiredSiteEnvelopesV209Steps(isoWorld);
        const petri = petriV344.createPetriExteriorV344(prisms.buildings);
        if (petri) isoWorld.add(petri);
        const openSites = openSitesV346.createOpenSitesV346(prisms.buildings);
        isoWorld.add(openSites);
        isoWorld.userData.openSitesNavigationV346 = openSitesV346.createOpenSitesNavigationV346(isoWorld, openSites, false);
        isoWorld.add(bauakademieV344.createBauakademieExteriorV344(prisms.buildings));
        for (const create of squareModelsV383) {
          isoWorld.add(create());
          yield;
        }
        yield;
        isoWorld.add(mitteFrontsV340.createMitteHistoricFrontsV340(prisms.buildings));
        const moabitFronts = moabitFrontsV340.createMoabitStreetFrontsV340(prisms.buildings, false);
        if (moabitFronts) isoWorld.add(moabitFronts);
        // All exact v227 batches exist before the first index/mode pass.
        neukoellnAdmissionV305=applyNeukoellnLegacyV227V305(isoWorld,false,true,fidelityV288.neukoellnModel);
        if (provisionalPedestrianEnvironment) provisionalPedestrianEnvironment.requiredSitesV281 = true;
        yield* compactStaticGeometrySteps(isoWorld);
        const initialWater = createInitialDrawnWater(ground, surfaces, runtime.coarsePointer,
          Boolean(invalidenGround && (runtime.coarsePointer || progressiveInput)));
        if (initialWater) isoWorld.add(initialWater);
        reportDetailStep(1);
        yield;
        isoWorld.add(createGendarmenmarktShells());
        yield;
        isoWorld.add(createGendarmenmarktArchitecture());
        yield;
        isoWorld.add(perimeter.createGendarmenmarktPerimeterShells());
        yield;
        isoWorld.add(perimeter.createGendarmenmarktPerimeterFacades(false, { includeLegacyQuartier206Facade: false }));
        yield;
        isoWorld.add(leipziger.createLeipzigerPlatzSourceShells());
        yield;
        isoWorld.add(leipzigerPerimeter.createLeipzigerPerimeterFacades());
        yield;
        isoWorld.add(potsdamerMinistry.createPotsdamerMinistryArchitecture());
        yield;
        isoWorld.add(bikini.createBikiniBerlin());
        yield;
        isoWorld.add(breitscheid.createBreitscheidTowers());
        yield;
        isoWorld.add(westSquares.createWestSquaresV163());
        yield;
        isoWorld.add(eastSquares.createEastSquaresV163());
        yield;
        isoWorld.add(hackescher.createHackescherMarktV163());
        yield;
        isoWorld.add(cafeNeuerSee.createCafeNeuerSeeV164());
        yield;
        isoWorld.add(upbeatV166.createUpbeatV166FacadeDetails());
        yield;
        isoWorld.add(alexanderNorthV166.createAlexanderNorthWithJonassV378());
        yield;
        isoWorld.add(cityWestCinemasV166.createCityWestCinemasV166());
        yield;
        isoWorld.add(moabitJusticeV166.createMoabitJusticeV166());
        yield;
        isoWorld.add(mitteHeritageV166.createMitteHeritageV166(true));
        yield;
        isoWorld.add(kosmosV166.createKosmosV166());
        yield;
        isoWorld.add(neueSynagogeV167.createNeueSynagogeV167());
        yield;
        isoWorld.add(tachelesV167.createTachelesV167());
        yield;
        isoWorld.add(monbijouBathV167.createMonbijouBathV167());
        yield;
        isoWorld.add(humboldtMainV168.createHumboldtMainV168Details());
        yield;
        isoWorld.add(teehausRuinV168.createTeehausRuinV168());
        yield;
        isoWorld.add(tuWaterV168.createTuWaterV168());
        yield;
        isoWorld.add(bndV174.createBndHeadquartersV174(), createBndPublicArtV314());
        if (ground) {
          isoWorld.add(createReichstagLawnV318(worldGroundSampler(ground)));
          const plazaHeight = districtStreetTerrainSampler(ground);
          isoWorld.add(createCivicGardenReliefV341(worldGroundSampler(ground), false, gateSurveyAdmitsV374(ground)
            ? (x,z,i) => gateGardenLawnV374(x,z,i) ? plazaHeight(x,z)+.28 : null : undefined));
        }
        yield;
        isoWorld.add(northContext.createNorthContextV312());
        isoWorld.userData.northContextSolidAtV312 = northContext.northContextSolidAtV312;
        yield;
        const treptowModelV317 = treptowV317.createTreptowWaterfrontV317();
        isoWorld.add(treptowModelV317);
        isoWorld.userData.hasTreptowWaterfrontV317 = () => treptowModelV317.parent === isoWorld && treptowV317.hasCompleteTreptowWaterfrontV317(treptowModelV317, false);
        yield;
        isoWorld.add(lindenContextV315.createLindenEastContextV315());
        yield;
        isoWorld.add(domEastHousingV318.createDomEastHousingV318());
        yield;
        isoWorld.add(karlMarxV316.createKarlMarxPlacesV316());
        isoWorld.userData.karlMarxPlacesSolidAtV316 = karlMarxV316.karlMarxPlacesSolidAtV316;
        yield;
        isoWorld.add(weinbergV174.createWeinbergPlaygroundV174());
        yield;
        isoWorld.add(zionFrontagesV175.createZionskirchplatzV175());
        yield;
        isoWorld.add(zionV174.createZionskircheV174());
        yield;
        isoWorld.add(wallV174.createBerlinWallMemorialV174());
        yield;
        // Complete source envelopes stay resident before the first interactive
        // frame. Only additional facade detail uses camera-following residency.
        isoWorld.add(yield* altMitteCoreV169.buildAltMitteCoreV169Steps({ gateWingsV374: true, bndPublicArtV314: true, neighbourhoodV300:true,westKiezV302:fidelityV288.westKiez, golgathaV270: true, tachelesFrontsV270: true, northernSitesV266: true, chariteBridgesV265: true, schlossplatzV239: true, staatsoperV240: true, architectureV241: true }));
        isoWorld.add(gendarmenV344.createGendarmenSecondRowV344(isoWorld));
        isoWorld.add(gendarmenV344.createMitteDetailsV414());
        isoWorld.add(schlossplatzV344.createSchlossplatzContextV344(isoWorld, false));
        isoWorld.add(schlossQuartierV383.createSchlossQuartierV383(isoWorld, false));
        isoWorld.add(nordbahnhofV345.createNordbahnhofFrontsV345(isoWorld, false));
        reportDetailStep(2);
        yield;

        isoWorld.add(zooGrounds.createZooGroundsV165(true));
        yield;
        isoWorld.add(kranzler.createKranzlerV165());
        yield;
        isoWorld.add(zooStation.createZooStationV165());
        yield;
        isoWorld.add(huthmacher.createHuthmacherHaus());
        yield;
        isoWorld.add(spanishEmbassy.createSpanishEmbassyV164());
        yield;
        isoWorld.add(gatehouses.createGrosserSternGatehousesV164());
        yield;
        isoWorld.add(moabitHouses.createMoabitGuardHouses());
        isoWorld.add(ulapQuarter.createUlapQuarter());
        yield;
        isoWorld.add(concert.createConcertHalls());
        yield;
        isoWorld.add(kulturforumMuseums.createKulturforumMuseums());
        if (ground) {
          const sample = smoothGroundTopSampler(ground);
          isoWorld.add(kulturforumPavingV343.createKulturforumPavingV343(
            (x, z) => sample(x / ground.cell_m - ground.grid.min_x_idx, z / ground.cell_m - ground.grid.min_z_idx)));
          yield;
          isoWorld.add(ulap.createUlapPark((x, z) => sample(x / ground.cell_m - ground.grid.min_x_idx, z / ground.cell_m - ground.grid.min_z_idx)));
          yield;
          isoWorld.add(northRail.createHbfNorthApproach((x, z) => sample(x / ground.cell_m - ground.grid.min_x_idx, z / ground.cell_m - ground.grid.min_z_idx)));
        }
        yield;
        isoWorld.add(createGorkiBuilding());
        yield;
        isoWorld.add(createGripsHansaplatz());
        yield;
        isoWorld.add(createGymnasiumTiergartenNeubau());
        yield;
        isoWorld.add(createBehren42Architecture());
        yield;
        isoWorld.add(createNeueWache());
        yield;
        isoWorld.add(createSchlossNaturkundeShells());
        isoWorld.add(createSchlossNaturkundeFacades());
        yield;
        isoWorld.add(createBebelplatzBuildingShells());
        reportDetailStep(3);
        yield;
        if (ground) {
          const streets = createDistrictStreets(ground, new Set(altMitteTransportCorrectionsV206.suppressedMarkingIndices), true, true);
          isoWorld.add(streets);
          if (invalidenGround) {
            const oldSurfaces: Array<Mesh | LineSegments> = [];
            streets.traverse(o => {
              if ((o instanceof Mesh || o instanceof LineSegments) && (
                o.name === "District asphalt carriageways" || o.name === "District mapped paved walkways" ||
                o.name === "District raised kerbstones" || o.name === "District kerb ink"
              )) oldSurfaces.push(o);
            });
            // This root remains staged through each cooperative checkpoint.
            for (const surface of oldSurfaces) {
              trimInvalidenSurfaceV371(surface);
              yield;
            }
          }
          cutUbahnPresentationV261(isoWorld, false);
          cutUbahnPresentationV281(isoWorld, false);
          if (potsdamerNorthPavilion) attachPotsdamerPavilions(isoWorld, false);
          else if (stationPhotoAdmitted) cutPotsdamerSouthGround(isoWorld, false, true);
          addPotsdamerPassarelle(isoWorld, false, potsdamerNorthPavilion);
          if (nordbahnhof && nordbahnhofModule) {
            const model = nordbahnhofModule.buildNordbahnhofPublicAccess(nordbahnhof.plan);
            if (!nordbahnhof.plan.cutGround(isoWorld)) {
              disposeObject3D(runtime, model);
              throw new Error("Nordbahnhof source ground aperture was not created");
            }
            registerNordbahnhofPublicAccess(isoWorld, model, nordbahnhof.plan);
          }
          yield;
          isoWorld.add(createSpreeRailings(ground));
          yield;
          isoWorld.add(createRosengarten());
          yield;
          isoWorld.add(createBebelplatzMemorial(ground));
          isoWorld.add(createBebelplatzFacades(ground));
          yield;
          isoWorld.add(createHedwigCathedral(ground));
          yield;
          pendingPathTerrainAt = prepareDistrictPathTerrain(ground, runtime.tunnelPortalCourse);
        }
        yield* createProgressiveBuildingCoverageSteps(prisms, buildingPartition, { nordbahnhofCuts: nordbahnhof?.cuts, potsdamerNorthPavilion, moabitMitteV300:fidelityV288.moabitMitte, westKiezV302:fidelityV288.westKiez, hbfCirculationV291, parliamentInteriorsV295, parliamentaryDiningV296:fidelityV288.parliamentaryDining, waterfrontV296:fidelityV288.waterfront, potsdamerStationPhoto: stationPhotoAdmitted, historicDomV288: fidelityV288.historicDom, potsdamerCorridorV288: fidelityV288.potsdamerCorridor, chancelleryCanopySourceV289: fidelityV288.chancelleryCanopy, golgathaV270: true, tachelesFrontsV270: true, technikmuseumV272: true, tiergartenWerkhofV275: true, steppengartenShelterV283: true, bayerCampusV277: true, lehrterV277: true, rkiMoabitV277: true, verkehrskanzelV276: true, charlottenburgerTorV379: true, zooWestV276: true, zooHousesV282: true, operaTheatresV274: true, moabitLandmarksV269: true, tempodromAnhalterV266: true, northernSitesV266: true, chariteBridgesV265: true, architectureV241: true, includeLegacySchlossplatzEnvelopes: false, includeLegacyColonnadesEnvelopes: false, includeLegacyWeddingStationRoof: false, includeLegacyDistrictCourtEnvelopes: false, includeLegacyTownhallEnvelopes: false }, coverage => isoWorld.add(coverage));
        yield;
        isoWorld.add(komischeOper.createKomischeOperSourceGeometry());
        yield;
        isoWorld.add(civicEast.createEastCivicArchitecture({ refineForeignOffice: true }));
        yield;
        isoWorld.add(dhm.createDhmArchitecture());
        yield;
        isoWorld.add(embassy.createRussianEmbassySourceGeometry());
        yield;
        isoWorld.add(outlines.createSchlossEastOutlines(false, ["stationBase", "stationHall"]));
        yield;
        isoWorld.add(tower.createFernsehturmArchitecture());
        // One fixed-capacity field belongs to this drawn world transaction.
        pendingTowerSteam = createSchwellenraumTowerSteam();
        isoWorld.add(pendingTowerSteam);
        yield;
        isoWorld.add(alexanderCivic.createAlexanderCivicArchitecture());
        yield;
        isoWorld.add(alexanderPublic.createAlexanderPublicRealm());
        yield;
        if (ground) isoWorld.add(streetsEast.createSchlossEastStreets(ground));
        yield;
        isoWorld.add(entrances.createUnterDenLindenEntrances());
        yield;
        isoWorld.add(palaces.createPalacesAndFriedrich());
        yield;
        isoWorld.add(jamesSimon.createJamesSimonArchitecture());
        yield;
        isoWorld.add(spree.createSpreeMuseumDetails());
        yield;
        isoWorld.add(unterDenLinden.createUnterDenLindenDetails({ includeLegacyAeroflot: false }));
        yield;
        const civicDetailProfile = runtime.coarsePointer ? "mobile" : "full";
        isoWorld.add(abgeordnetenhaus.createAbgeordnetenhausDetails(civicDetailProfile, { parliamentInteriorsV295 }));
        yield;
        isoWorld.add(gropiusBau.createGropiusBauDetails(civicDetailProfile));
        reportDetailStep(4);
        yield;
        // Metric bridge profiles are recognition geometry, not a soft surface
        // layer. Keep them beside the hero signatures so Golda-Meir, Moltke,
        // Gustav-Heinemann and Sandkrug retain their real proportions in the
        // block mode as well as in Day/Night/Snow/Schwellenraum.
        const bridges = isoWorld.getObjectByName("drawn bridge structures");
        if (bridges) {
          setWeidendammerBridgePresentation(bridges, runtime.lightingMode);
          setSandkrugBridgePresentation(bridges, runtime.lightingMode);
          setCoreBridgeRoadPresentationV242(bridges, runtime.lightingMode);
          setCoreSpreeBridgePresentationV242(bridges, runtime.lightingMode);
          pendingSignatures.add(bridges);
        }
        if (ground && street) {
          // Task 07: the real OSM traffic signals join the drawn city, so
          // they inherit its day/night/voxel/underside visibility.
          const signals = createTrafficSignals(withAltMitteTrafficV206(street), ground);
          if (signals) {
            isoWorld.add(signals);
            pendingTrafficSignals = signals;
            updateTrafficSignals(
              signals,
              0,
              false,
              runtime.lightingMode !== "night" || runtime.nightLightsOn,
            );
          }
          yield;
          // Every OSM monument in the quarter, drawn ("alle Denkmäler").
          const monuments = createTiergartenMonuments(street, ground, {
            externallyModelledSourceKeys: new Set([...drawnWaterMonumentKeys(surfaces), ...peopleSourceKeysV411]),
          });
          if (monuments) {
            isoWorld.add(monuments);
            berlinMonumentsV322=monuments;
          }
          yield;
          // The quarter's three filling stations, canopy and all.
          const fuel = createFuelStations(street, ground);
          if (fuel) {
            isoWorld.add(fuel);
          }
          yield;
          // Capital Beach on the Ludwig-Erhard-Ufer and the beer gardens.
          const venues = createRiversideVenues(street, ground);
          if (venues) {
            isoWorld.add(venues);
          }
        }
        if (ground) {
          // Two source-bound Berlin passenger-vessel envelopes on committed OSM
          // waterway axes. Their positions are explicit static display
          // compositions, not live vessel observations or AIS tracks.
          isoWorld.add(createVessels(ground.water_top_y_m ?? undefined));
          yield;
          // The 2026 interim seat of the Bundespräsidialamt, too new for LoD2.
          // Like the surveyed bridge signatures it remains visible in Minecraft,
          // where the old LoD2/voxel mass cannot represent its new bent outline.
          const office = createSpreebogenOffice(ground);
          if (office) {
            pendingSignatures.add(office);
          }
          yield;
          const spreebogenPark = createSpreebogenPark(ground);
          applyWaterfrontParkOpeningsV296(spreebogenPark,false,fidelityV288.waterfront);
          markAuthoredFlatUnlit(spreebogenPark);
          pendingSignatures.add(spreebogenPark);
          applyLightingToRoot(
            spreebogenPark,
            runtime.lightingMode,
            runtime.nightLightsOn,
          );
          if (runtime.lightingMode === "minecraft") {
            setMinecraftMaterialPresentation(
              spreebogenPark,
              runtime.minecraftMaterialState,
              true,
            );
          }
          yield;
          // Current OSM footprints and the installed South Bridge define the
          // western Kanzlerpark extension; temporary site detail stays labelled.
          const extension = createChancelleryExtension(ground);
          if (extension) {
            markAuthoredFlatUnlit(extension);
            pendingSignatures.add(extension);
          }
          yield;
          // The hotel's exact LoD2 shell is suppressed from the generic prism
          // batch and rebuilt with its current OSM ten-storey facade plus the
          // owner-photographed entrance. Minecraft retains the source voxels.
          const meininger = createMeiningerHotel(ground);
          markAuthoredFlatUnlit(meininger);
          pendingSignatures.add(meininger);
          yield;
          // Source-audited micro-architecture for the wider presentation radius:
          // landmark facades, Tiergarten bridges/memorials and exact mapped shop
          // fronts. The four merged batches stay visible in all surface modes;
          // Minecraft applies its own material presentation below.
          const refinements = createCityRecognitionRefinements(ground, isoWorld);
          markAuthoredFlatUnlit(refinements);
          pendingSignatures.add(refinements);
          yield;
          const staffage = createCityStaffage(ground);
          if (staffage) {
            pendingStaffage.add(staffage);
          }
        }
        if (ground && rail) {
          // The Stadtbahn viaduct carries the tracks off both ends of the
          // Hauptbahnhof instead of letting them stop in mid-air.
          const retainedRail = europacityRail.replaceEuropacityRailPayloadV313(rail);
          if (retainedRail) {
            isoWorld.add(europacityRail.createEuropacityRailV313(ground));
            isoWorld.userData.perlebergerRoadFloorAtV313 = europacityRail.perlebergerRoadFloorAtV313;
          }
          const railway = createRailNetwork(retainedRail ?? rail, ground);
          if (railway) {
            isoWorld.add(railway);
          }
          yield;
          // Task 37: the stationary ICE used to stand on the Hauptbahnhof
          // model's own stub track, which pointed off the east gable at
          // open water over the Humboldthafen. It now rides a real
          // viaduct_tracks centreline near the station, in the same
          // world-space frame as the railway above (not nested inside the
          // rotated/translated station model group).
          const ice = createIceOnRails(rail);
          if (ice) {
            isoWorld.add(ice);
          }
          yield;
          // OSM node/2231321435 fixes the small Grillstand HBF beneath the
          // western Stadtbahn approach. It stays beside the architectural
          // signatures so its photo-bounded recognition details survive every
          // surface mode while still disappearing in the underground cutaway.
          const grillstand = createHauptbahnhofGrillstand(ground, rail);
          if (grillstand) {
            markAuthoredFlatUnlit(grillstand);
            pendingSignatures.add(grillstand);
          }
          yield;
          const underground = createUndergroundNetwork(rail);
          if (underground) {
            pendingUnderground.add(underground);
          }
          yield;
          const catenary = createTramCatenary(rail, ground);
          if (catenary) {
            pendingCatenary.add(catenary);
          }
        }
        reportDetailStep(5);
        yield* compactStaticGeometrySteps(isoWorld);
        yield* compactStaticGeometrySteps(provisionalIsoAddons!);
        if (runtime.coarsePointer) {
          yield* interleaveStaticGeometrySteps(isoWorld);
          yield* interleaveStaticGeometrySteps(provisionalIsoAddons!);
        }
        if(berlinMonumentsV322){
          const memorial=yield*createMemorialRuntimeV322Steps(berlinMonumentsV322,false,{keys:["berlin","pyramide","cadillacs","french","british"],mobileLike:runtime.coarsePointer,hooks:governmentSwapHooksV321(runtime,berlinMonumentsV322)});
          if(memorial?.activate(isoWorld)){
            isoWorld.userData.berlinMemorialV322=memorial;
            isoWorld.userData.releasePublicSitesV322=()=>{
              runtime.gpuWarmup?.release(memorial.root);runtime.geometryResidency?.release(memorial.root);runtime.gpuResidency?.release(memorial.root);
              releaseMinecraftMaterialBindings(memorial.root,runtime.minecraftMaterialState);memorial.release();
            };
          }
        }
        yield*governmentV323.prepareWilhelmHousingRuntimePreviousV324Steps(isoWorld,false,governmentSwapHooksV321(runtime,isoWorld));
        yield*governmentV323.prepareWilhelmStreetFrontsRuntimePreviousV325Steps(isoWorld,false,governmentSwapHooksV321(runtime,isoWorld));
        provisionalGovernmentV321=yield*preparePublicOfficesV322Steps(runtime,isoWorld,{sourcePrisms:prisms.buildings,voxels:ground??undefined,native:false,mobileLike:runtime.coarsePointer},governmentV323);
        // A non-streamed desktop city already owns its final, resident lawn.
        yield* prepareParkLawnDraws(isoWorld);
        // The first GPU pass needs these exact original arrays. Park every
        // other field now; avoid deflating then immediately inflating this
        // camera subset before its first upload. Gallery arrival retains its
        // existing full supplement gate and original eager storage sequence.
        if(!runtime.presentationReady&&!runtime.openingGalleryRequired&&!runtime.contextLost){
          provisionalParkingV323=collectFirstUploadParkingV323([isoWorld,provisionalIsoAddons!],runtime.camera);
          if(!provisionalParkingV323.count){provisionalParkingV323.release();provisionalParkingV323=undefined;}
        }
        return isoWorld;
      })(), {
        yieldTask: yieldWorldTask,
        isCancelled: () => runtime.disposed || runtime.loadSignal.aborted ||
          runtime.worldFailureReported || !isoWorldIntentActive(runtime),
      });
      prepareGroundDrawRangesV383(isoWorld);
      if (!runtime.presentationReady && !runtime.coarsePointer && !runtime.contextLost) {
        // The real opening model and its companion roots now have their final
        // geometry. Link visible programs during CPU parking, before a draw
        // needs uniforms; retain the final-camera pass for late arrivals.
        queueOpeningShaderProgramsV383(runtime.renderer, runtime.camera, runtime.scene,
          isoWorld, runtime.composer.readBuffer, true, provisionalIsoAddons!);
      }
      await parkOpeningWorldBuffers(isoWorld, provisionalIsoAddons!, provisionalParkingV323?.shouldPark,
        () => runtime.disposed || runtime.loadSignal.aborted || runtime.worldFailureReported || !isoWorldIntentActive(runtime),
        yieldWorldTask);
      reportDetailStep(6);
      if (openingRoadViewV376) {
        await openingRoadViewV376.opening();
      }
      if (runtime.mobileConstruction?.suspended) await yieldWorldTask();
      if (runtime.disposed || runtime.loadSignal.aborted || runtime.worldFailureReported || !isoWorldIntentActive(runtime))
        throw new DOMException("World construction cancelled", "AbortError");
      mutableRootSnapshots = captureMutableRootSnapshots([
        runtime.signatures,
        runtime.cityStaffage,
        runtime.undergroundNetwork,
        runtime.tramCatenary,
        runtime.schwellenraumPraesentation,
      ]);
      pedestrianSnapshot = capturePedestrianAttachment(runtime);
      progressiveSnapshot = captureProgressiveWorld(runtime);
      originalIsoWorld = runtime.isoWorld;
      originalTowerSteam = runtime.schwellenraumTowerSteam;
      originalTrafficSignals = runtime.trafficSignals;
      originalPathTerrainAt = runtime.districtPathTerrainAt;
      originalWorldDetailsInstaller = runtime.schwellenraumWorldDetailsInstaller;
      // Move the prepared children only inside the synchronous commit. The
      // staging roots never become visible or enter GPU warmup themselves.
      for (const [pending, target] of [
        [pendingSignatures, runtime.signatures],
        [pendingStaffage, runtime.cityStaffage],
        [pendingUnderground, runtime.undergroundNetwork],
        [pendingCatenary, runtime.tramCatenary],
      ]) {
        while (pending.children.length) target.add(pending.children[0]);
      }
      if (pendingPathTerrainAt) runtime.districtPathTerrainAt = pendingPathTerrainAt;
      if (pendingTrafficSignals) runtime.trafficSignals = pendingTrafficSignals;
      if (pendingWorldDetailsInstaller) {
        runtime.schwellenraumWorldDetailsInstaller = pendingWorldDetailsInstaller;
        runSchwellenraumWorldDetailsInstaller(runtime);
      }
      // Publish the complete preview root atomically. The progressive worker
      // is deliberately started only after this pointer and scene attachment
      // exist; any later failure rolls both it and its batches back below.
      bindGroundFinishV348(isoWorld);
      bindHbfForecourtFinishV354(isoWorld);
      isoWorld.traverse(child => (runtime.riverRipplesV348 ??= createWaterRipplesV348()).bind(child));
      runtime.isoWorld = isoWorld;
      syncPotsdamerLegacyNorth(runtime);
      (runtime.governmentOfficesV321??={}).drawn=provisionalGovernmentV321??undefined;
      setDiningLegacyVisibilityV296(runtime);
      if (fidelityV288.chancelleryCanopy && !setChancelleryCanopyLegacyV289(runtime.signatures, true)) throw new Error("Incomplete Chancellery canopy predecessor transaction");
      runtime.schwellenraumTowerSteam = pendingTowerSteam;
      if (pendingTowerSteam) {
        updateSchwellenraumTowerSteam(
          pendingTowerSteam, runtime.schwellenraumTowerSteamElapsedSeconds,
        );
      }
      runtime.scene.add(isoWorld);
      syncHeritageV411(runtime);
      void ensureWilhelmHousingLegacyV324(runtime);
      (runtime.hbfStationV291 ??= createHbfStationRuntimeV291()).register(runtime.signatures);
      runtime.hbfStationV291.register(isoWorld);
      (runtime.zooAnimalsV282 ??= createZooAnimalRuntimeV282()).register(isoWorld);
      runtime.progressiveWorldInput = progressiveInput ?? undefined;
      runtime.arrivalRoadViewV376 = openingRoadViewV376;
      openingRoadViewV376?.activate();
      collectFarZoomAntiFlickerTargets(runtime);
      runtime.reportStartupWork?.({ phase: "presentation", completed: 0 });
      performance.mark("isometric-city-preview-ready");
      setSceneLighting(runtime, runtime.lightingMode, runtime.nightLightsOn);
      if (provisionalPedestrianEnvironment) {
        runtime.pedestrian.environment = provisionalPedestrianEnvironment;
        runtime.ensurePedestrianWater = completedPedestrianWater;
        if (runtime.pedestrian.requested) {
          activatePedestrianMode(runtime);
        }
      }
      markSurfaceInteraction(runtime, 400, true);
      if(provisionalParkingV323){
        provisionalParkingV323.reparent([isoWorld,runtime.signatures,runtime.cityStaffage,runtime.undergroundNetwork,runtime.tramCatenary]);
        performance.mark("isometric-first-upload-parking-deferred",{detail:{bytes:provisionalParkingV323.bytes,count:provisionalParkingV323.count}});
        const task=createFirstUploadScheduleV323(provisionalParkingV323,{
          yieldTask:yieldWorldTask,yieldAfterPaint:()=>yieldStartupPaintV309(runtime.loadSignal, yieldWorldTask),
          isCancelled:()=>runtime.disposed||runtime.loadSignal.aborted||runtime.isoWorld!==isoWorld,
          onSettled:()=>{
            if(runtime.firstUploadParkingV323!==task)return;
            runtime.firstUploadParkingV323=undefined;
            if(runtime.disposed||runtime.loadSignal.aborted||runtime.isoWorld!==isoWorld)return;
            performance.mark("isometric-first-upload-parking-complete");
            startSurroundingCity(runtime);
            applyProgressiveWorldMode(runtime,runtime.lightingMode,warn);
            runtime.startDeferredDetails();
          },
          onError:error=>{if(!runtime.disposed&&!runtime.loadSignal.aborted)console.warn("Static geometry storage:",error);},
        });
        runtime.firstUploadParkingV323=publishedParkingV323=task;
        provisionalParkingV323=undefined;
      }
      if (!runtime.coarsePointer) {
        runtime.startDeferredDetails();
        applyProgressiveWorldMode(runtime, runtime.lightingMode, warn);
      } else {
        applyProgressiveWorldMode(runtime, runtime.lightingMode, warn);
      }
      if (runtime.coarsePointer && !progressiveInput) {
        runtime.startDeferredDetails();
      }
      releaseBuiltWorldPayloads(runtime);
      provisionalGovernmentV321=null;
      provisionalIsoWorld = null;
      provisionalIsoAddons = null;
      provisionalPedestrianEnvironment = null;
      mutableRootSnapshots = null;
      pedestrianSnapshot = null;
      progressiveSnapshot = null;
      void ensureGovernmentCentralV321(runtime,prisms.buildings);
      // Open the startup curtain only after every synchronous attachment
      // hook has succeeded and the rollback transaction has been committed.
      // A consumer callback must never turn a ready world into a rollback.
      try {
        notifyPresentationReadyWhenPossible(runtime);
        if (ground) attachCoreAllotmentsV360(runtime, isoWorld, ground, false);
      } catch (error: unknown) {
        if (import.meta.env.DEV) {
          console.error("Failed to notify drawn-world readiness", error);
        }
      }
    })
    .catch((error: unknown) => {
      openingRoadViewV376?.stop();
      if (runtime.arrivalRoadViewV376 === openingRoadViewV376) runtime.arrivalRoadViewV376 = undefined;
      provisionalParkingV323?.release();provisionalParkingV323=undefined;
      publishedParkingV323?.release();
      if(runtime.firstUploadParkingV323===publishedParkingV323)runtime.firstUploadParkingV323=undefined;
      provisionalGovernmentV321?.rollback();
      if(runtime.governmentOfficesV321?.drawn===provisionalGovernmentV321)runtime.governmentOfficesV321.drawn=previousGovernmentV321;
      provisionalGovernmentV321=null;
      const transactionStarted = pedestrianSnapshot !== null;
      const rollbackUnderside =
        pedestrianSnapshot?.underside ?? runtime.underside;
      if (progressiveSnapshot) {
        restoreProgressiveWorld(runtime, progressiveSnapshot);
        progressiveSnapshot = null;
      }
      if (provisionalIsoWorld && runtime.isoWorld === provisionalIsoWorld) {
        runtime.isoWorld = originalIsoWorld;
        syncHeritageV411(runtime);
        syncPotsdamerLegacyNorth(runtime);
        setChancelleryCanopyLegacyV289(runtime.signatures, originalIsoWorld?.userData.chancelleryCanopySourceV289 === true);
        runtime.schwellenraumTowerSteam = originalTowerSteam;
      }
      setDiningLegacyVisibilityV296(runtime);
      if (mutableRootSnapshots) {
        rollbackMutableRoots(runtime, mutableRootSnapshots);
        mutableRootSnapshots = null;
      }
      if (provisionalIsoWorld) {
        wilhelmStreetModuleV325?.releaseWilhelmStreetFrontsRuntimeV325(provisionalIsoWorld,false);
        wilhelmHousingModuleV324?.releaseWilhelmHousingRuntimeV324(provisionalIsoWorld,false);
        disposeObject3D(runtime, provisionalIsoWorld);
        provisionalIsoWorld = null;
      }
      if (provisionalIsoAddons) {
        disposeObject3D(runtime, provisionalIsoAddons);
        provisionalIsoAddons = null;
      }
      if (transactionStarted) {
        runtime.trafficSignals = originalTrafficSignals;
        runtime.districtPathTerrainAt = originalPathTerrainAt;
        runtime.schwellenraumWorldDetailsInstaller = originalWorldDetailsInstaller;
      }
      if (pedestrianSnapshot) {
        restorePedestrianAttachment(runtime, pedestrianSnapshot);
        pedestrianSnapshot = null;
      }
      provisionalPedestrianEnvironment = null;
      if (transactionStarted) {
        collectFarZoomAntiFlickerTargets(runtime);
      }
      if (import.meta.env.DEV) {
        console.error("Failed to attach drawn isometric world", error);
      }
      if (runtime.disposed) {
        return;
      }
      invalidateScenePresentation(runtime);
      if (!isoWorldIntentActive(runtime)) {
        runtime.isoWorldState = "idle";
        restoreWorldPresentationAfterRollback(runtime, rollbackUnderside);
        notifyPresentationReadyWhenPossible(runtime);
        return;
      }
      runtime.isoWorldState = "failed";
      restoreWorldPresentationAfterRollback(runtime, rollbackUnderside);
      releaseFailedWorldPayloads(runtime, "iso");
      runtime.reportWorldFailure();
      notifyPresentationReadyWhenPossible(runtime);
      warn(
        "Die gezeichnete Isometrie konnte nicht geladen werden; Wiederherstellung oder 2D-Karte ist verfügbar.",
      );
    });
}

/**
 * Lazy-load and attach the LoD2 block world for Minecraft mode.
 * Idempotent and called both on mode switches and at scene init, so a fresh
 * `?theme=minecraft` load gets blocks too.
 */
/** Native navigation must not retain the world constructor's async context. */
function prepareVoxelNavigation(runtime: Runtime, payload: VoxelPayload, prisms: PrismPayload): PedestrianEnvironment {
  (runtime.northernOriginalGroundV309 ??= {}).native = worldGroundSampler(payload);
  const environment = createPedestrianEnvironment(
    payload,
    { water: [] },
    runtime.tunnelPortalCourse,
    prisms,
    surroundingPedestrianExtension(runtime),
    { universitiesPreviousV322: universitiesPreviousPrismV322, universitiesReadyV322: () => publicOfficesAdmissionV322(runtime).universities, governmentPreviousV321: governmentPreviousPrismV321, governmentReadyV321: () => !!currentGovernmentOfficesV321(runtime), treptowWaterfrontV317: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.hasTreptowWaterfrontV317?.()===true, neukoellnLandmarksV305: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.hasNeukoellnLandmarksV305?.()===true, moabitMitteV300: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.moabitMitteV300 === true, westKiezV302: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.westKiezV302 === true, chancelleryCanopySourceV289: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.chancelleryCanopySourceV289 === true, klosterruineV288: () => runtime.outerThinOutlines?.userData.hasKlosterruineV288?.(publishedNavigationMode(runtime.lightingMode, voxelModeActive(runtime))) === true, historicDomV288: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.historicDomV288 === true, potsdamerCorridorV288: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.potsdamerCorridorV288 === true, requiredSitesV281: true, potsdamerStationPhoto: () => (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.potsdamerStationPhoto === true, northCultureV274: true, tiergartenWerkhofV275: true, steppengartenShelterV283: true, bayerCampusV277: true, lehrterV277: true, rkiMoabitV277: true, verkehrskanzelV276: true, charlottenburgerTorV379: true, zooWestV276: true, zooHousesV282: true, operaTheatresV274: true, includeAuguststrasseMuralV270: true, golgathaV270: true, includeSchlesischesTorV267: true, replaceCampusCanopy: true, replaceTachelesFrontPrisms: true, replaceTechnikmuseumPrisms: true, replaceMoabitLandmarkPrisms: true, replaceAnhalterPrism: true, replaceChariteBridges: true, replaceAEGCampusPrisms: true, replaceTownhallPrisms: true, replaceDistrictCourtPrisms: true, replaceColonnadesPrisms: true, replaceSchlossplatzPrisms: true },
  );
  environment.visualMode = () =>
    publishedNavigationMode(runtime.lightingMode, voxelModeActive(runtime));
  const coreSpreeBridges = createCoreSpreeBridgeNavigationV242(payload, environment.visualMode, runtime.signatures);
  const spreebogenLawnGroundAt = createSpreebogenLawnGroundAt(payload);
  configureNeueNationalgalerieObstaclesV217(environment.obstacles);
  if (runtime.mitteTreesV375) {
    addFirstParkTreeObstacles(environment, earlyCanopiesV376().flat(), runtime.tunnelPortalCourse);
  }
  environment.parkTreeSolidAt =
    createPedestrianParkTreeSolidTester(
      payload.cell_m,
      runtime.coarsePointer ? "mobile" : "full",
      () => voxelModeActive(runtime),
      runtime.mitteTreesV375 ? retainMitteCanopyCellV376 : undefined,
    );
  environment.walkableInteriorAt = (x, y, z, sourceId) =>
    parliamentWorldReadyV295(runtime) && parliamentWalkableInteriorV295(x,y,z,sourceId) ||
    eastCinemasWalkableInteriorV260(x, y, z, sourceId, runtime.lightingMode === "minecraft") ||
    neueNationalgalerieWalkableAtV217(x, y, z, sourceId) ||
    runtime.tunnelInteriorAt?.(x, y, z) === true ||
    bendlerblockV202PassageAt(x,y,z,sourceId) || pergamonPanoramaV202PassageAt(x,y,z,sourceId) || palacesUdlWalkableAt(x,y,z,sourceId) || jamesSimonTerraceVoidAt(x,y,z,sourceId) || neueWacheWalkableAt(x,y,z,sourceId) ||
    musicMuseumEntranceCanopyWalkableAt(x,y,z,sourceId) ||
    nationalgaleriePorticoWalkableAt(x,y,z,sourceId) ||
    zooStationV165PassageAt(x,y,z,sourceId) || grosserSternGatehousePassageAt(x,y,z,sourceId) || hackescherHoefePassageAt(x,y,z,sourceId) || sovietMemorialWalkableAt(x,y,z,sourceId) || visualModeWalkableInteriorAt(runtime.lightingMode, x, y, z, sourceId, parliamentWorldReadyV295(runtime));
  environment.interiorSolidAt = (x, y, z, radius) => {
    if (runtime.namedGravesSolidAtV347?.(x,y,z,radius ?? 0,voxelModeActive(runtime))) return true;
    if ((voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.openSitesNavigationV346?.solidAt(x,y,z,radius)) return true;
    if (northContextSolid(runtime, x, y, z, radius)) return true;
    if ((voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.karlMarxPlacesSolidAtV316?.(x,y,z,radius,voxelModeActive(runtime))) return true;
    if (parliamentWorldReadyV295(runtime) && parliamentSolidAtV295(publishedNavigationMode(runtime.lightingMode,voxelModeActive(runtime)),x,y,z,0)) return true;
    if (eastCinemasSolidAtV260(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (coreSpreeBridges.solidAt(x, y, z, radius)) return true;
    if (museumColonnadesV231SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (monbijouV231SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (weddingStationSolidAtV229(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (botanicalV230SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (prenzlbergV264SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (centralNamedV230SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft", true)) return true;
    if (westIndustrialV230SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (districtCourtsV229SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (!currentNorthernV309(runtime, x, z)?.overridesOldHospitalAt(x,z) && hospitalV228SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (schoolCultureV228SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (ubahnV281SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (ubahnV261SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (rosenthalerV228SolidAt(x, y, z, radius, runtime.lightingMode === "minecraft")) return true;
    if (runtime.tunnelInteriorAt?.(x, y, z) === true) {
      return false;
    }
    return (
      neueNationalgalerieSolidAtV217(x, y, z, radius) ||
      zooStationV165SolidAt(x, y, z, radius) ||
      grosserSternGatehouseSolidAt(x, y, z, radius) ||
      fernsehturmPavilionSolidAt(x, z, y, radius) ||
      alexanderPublicRealmSolidAt(x, z, y, radius) ||
      friedrichMonumentSolidAt(x, z, y, 0) ||
      palacesUdlSupportSolidAt(x,z,y,0) ||
      pergamonPanoramaV202SolidAt(x,y,z,radius) ||
      jamesSimonExtraSolidAt(x,y,z,radius) ||
      schillerMonumentSolidAt(x, y, z, radius) ||
      weidendammerBridgeSolidAt(x, y, z, radius) ||
      berlinJunctionSolidAt(x, y, z, radius) ||
      gripsHansaplatzSolidAt(x, y, z, radius) ||
      handMitUhrSolidAt(x, y, z, radius) ||
      neueWacheSolidAt(x, y, z, radius, runtime.lightingMode === "minecraft") ||
      csdAttackMemorialSolidAt(x, y, z, radius) ||
      berlinerEnsemblePublicArtSolidAt(x, y, z, radius) ||
      tiergartenLiteraryMemorialSolidAt(x, y, z, radius) ||
      stelenfeldSolidAtV385(x,y,z,radius) ||
      sovietMemorialSolidAt(x,y,z,radius) ||
      bismarckMoltkeSolidAt(x,y,z,radius) ||
      fiftyHertzExtensionSolidAt(x,y,z,1.8,radius) ||
      nationalgaleriePorticoSolidAt(x,z,y) ||
      domAltesExtraSolidAt(x,y,z,radius) ||
      // The navigation sampler already carries the capsule radius.
      wagnerMemorialSolidAt(x, y, z, 0) ||
      moabitPrisonMemorialSolidAt(x, y, z, 0) ||
      invalidenfriedhofPedestrianSolidAt(x, y, z, radius) ||
      hauptbahnhofSolidAt(runtime.lightingMode, x, y, z, 0) ||
      (minecraftHeroCollisionEnabled(runtime.lightingMode) &&
        !(parliamentWorldReadyV295(runtime)&&parliamentDomePortalAirV295(x,y,z)) &&
        minecraftHeroSolidAt(x, y, z, radius))
    );
  };
  const formerBridgeGround = environment.bridgeGroundAt;
  environment.bridgeGroundAt = (x, z) => landwehrDeckFloorV378(x, z, runtime.lightingMode === "minecraft") ?? monbijouV231DeckAt(x, z, runtime.lightingMode === "minecraft") ?? formerBridgeGround?.(x, z) ?? null;
  environment.interiorGroundAt = (x, z, currentGroundY) => {
    const priorityFloor = (voxelModeActive(runtime) ? runtime.voxelWorld : runtime.isoWorld)?.userData.openSitesNavigationV346?.groundAt(x,z,currentGroundY) ??
    europacityRoadFloor(runtime, x, z, currentGroundY) ??
    (parliamentWorldReadyV295(runtime) ? parliamentGroundAtV295(publishedNavigationMode(runtime.lightingMode,voxelModeActive(runtime)),x,z,currentGroundY) : null) ??
    kulturforumPiazzettaFloorAt(x, z, runtime.lightingMode === "minecraft");
    if (priorityFloor != null) return priorityFloor;
    const groundHint = currentGroundY ?? environment.groundAt(x, z) ?? 0;
    return museumColonnadesV231GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    monbijouV231GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    fritzRodelbahnGroundAtV229(x, z, runtime.lightingMode === "minecraft") ??
    weddingStationFloorAtV229(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    botanicalV230FloorAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    prenzlbergV264GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    centralNamedV230GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft", true) ??
    westIndustrialV230GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    districtCourtsV229GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    (currentNorthernV309(runtime, x, z)?.overridesOldHospitalAt(x,z) ? null : hospitalV228GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft")) ??
    schoolCultureV228GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    ubahnV281FloorAt(x, z, runtime.lightingMode === "minecraft") ??
    ubahnV261FloorAt(x, z, runtime.lightingMode === "minecraft") ??
    rosenthalerV228FloorAt(x, z, runtime.lightingMode === "minecraft") ??
    aegCampusV241GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    districtTownhallV227GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    steglitzMotorwayV226GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    arenaStationV225GroundAt(x, z, groundHint, runtime.lightingMode === "minecraft") ??
    neueNationalgalerieGroundAtV217(x, z, groundHint) ??
    zooStationV165FloorAt(x,z,currentGroundY ?? 5.2) ??
    fernsehturmPavilionSupportHeightAt(x,z,currentGroundY ?? 5.2) ??
    alexanderPublicRealmSupportHeightAt(x,z,currentGroundY ?? 5.2) ??
    unterDenLindenEntranceFloorAt(x,z) ??
    neueWacheGroundAt(x,z,currentGroundY) ??
    spreebogenWalkSurfaceAt(x,z,groundHint,voxelModeActive(runtime),runtime.coarsePointer) ??
    spreebogenLawnGroundAt(x,z) ??
    bendlerblockV202GroundAt(x,z,groundHint) ??
    pergamonPanoramaV202GroundAt(x,z,groundHint) ??
    jamesSimonWalkSurfaceAt(x,z,groundHint) ??
    domAltesExtraGroundAt(x,z,groundHint) ??
    nationalgalerieWalkSurfaceAt(x,z) ??
    sovietMemorialGroundAt(x,z) ??
    hauptbahnhofGroundAt(runtime.lightingMode, x, z, currentGroundY) ??
    (minecraftHeroCollisionEnabled(runtime.lightingMode)
      ? minecraftHeroGroundAt(x, z)
      : null);
  };
  installFidelityNavigationV296(environment,()=>fidelityAdmissionV296(runtime));
  installNorthernNavigationV309(runtime,environment);
  installGovernmentNavigationV321(runtime,environment);
  installConnectedPotsdamerNavigation(runtime, environment);
  installNordbahnhofNavigation(environment, () => nordbahnhofPlan(runtime));
  return environment;
}

function createDeferredPedestrianWater(runtime: Runtime, environment: PedestrianEnvironment): () => void {
  let waterRequestStarted = false;
  return () => {
    if (
      waterRequestStarted ||
      runtime.disposed ||
      runtime.pedestrian.environment !== environment
    ) {
      return;
    }
    waterRequestStarted = true;
    const surfacePayloadPromise = fetchSurfacePayload(runtime);
    void surfacePayloadPromise
      .then((surfaces) => {
        if (
          !runtime.disposed &&
          runtime.pedestrian.environment === environment
        ) {
          environment.water = compilePedestrianWater(surfaces);
          pedestrianWaterReadyV326.add(environment);
        }
      })
      // Building, portal and terrain collision are already live; only
      // the solid shoreline waits for a later drawn-world retry.
      .catch(() => undefined)
      .finally(() => {
        releaseCompiledSurfacePayload(runtime, surfacePayloadPromise);
      });
  };
}

function ensureVoxelWorld(
  runtime: Runtime,
  warn: (message: string) => void,
): void {
  // Drain the same first-upload storage before allocating a second world,
  // even when the visitor changes mode before the first Drawn render.
  if(runtime.firstUploadParkingV323?.pending){
    void runtime.firstUploadParkingV323.finish().then(()=>{
      if(!runtime.disposed&&!runtime.loadSignal.aborted&&voxelWorldIntentActive(runtime))ensureVoxelWorld(runtime,warn);
    }).catch(error=>{if(!runtime.disposed&&!runtime.loadSignal.aborted)warn(String(error));});
    return;
  }
  // The portal cut is part of the voxel world's immutable instance layout.
  // Wait for scene.json instead of constructing a Minecraft deep-link frame
  // without the tunnel course and permanently roofing both approaches.
  if (
    runtime.tunnelPortalCourse === null ||
    runtime.voxelWorldState !== "idle"
  ) {
    return;
  }
  const yieldWorldTask = runtime.mobileConstruction?.yieldTask ?? yieldStartupWork;
  runtime.voxelWorldState = "loading";
  runtime.reportStartupWork?.({ phase: "sources", completed: 0, total: 5, native: true });
  let loadedParts = 0;
  const tracked = async <T,>(task: Promise<T>): Promise<T> => {
    try {
      return await task;
    } finally {
      loadedParts += 1;
      if (voxelWorldIntentActive(runtime)) {
        runtime.reportStartupWork?.({ phase: "sources", completed: loadedParts, total: 5, native: true });
      }
    }
  };
  const governmentDetailsV323=loadGovernmentModuleV323();
  let provisionalGovernmentNativeV321:GovernmentOfficesV321|null=null;
  const previousGovernmentNativeV321=runtime.governmentOfficesV321?.native;
  let provisionalVoxelWorld: Group | null = null;
  let provisionalBridges: Group | null = null;
  let provisionalLootBoxes: MinecraftLootBoxField | null = null;
  let provisionalMinecraftMobs: MinecraftMobField | null = null;
  let provisionalEnvironment: PedestrianEnvironment | null = null;
  let pedestrianSnapshot: PedestrianAttachmentSnapshot | null = null;
  void Promise.all([
    tracked(fetchVoxelPayload(runtime)),
    // The prism payload carries each building's sampled real colour;
    // the block city snaps those onto the Minecraft palette so it
    // stops being one cream-coloured mass.
    tracked(fetchPrismPayload(runtime)).catch(() => null),
  ])
    .then(async ([payload, prisms]) => {
      if (runtime.disposed) {
        return;
      }
      // A visitor can leave Minecraft while these cached payload requests are
      // in flight. Do not turn that quick switch into a synchronous multi-
      // million-instance allocation hidden behind Day; a later Minecraft
      // entry retries immediately from the fulfilled fetch promises.
      if (!voxelWorldIntentActive(runtime)) {
        runtime.voxelWorldState = "idle";
        return;
      }
      // Native source packets are large and are irrelevant to a Day visit.
      // Preload only after confirming intent, then recheck after the await:
      // imports may finish after a mode switch or context retirement.
      const governmentV323=await governmentDetailsV323;
      if (runtime.mobileConstruction?.suspended) await yieldWorldTask();
      if(runtime.disposed||runtime.loadSignal.aborted||!voxelWorldIntentActive(runtime))throw new DOMException("World construction cancelled","AbortError");
      if(!governmentV323)throw Error("Required architecture module could not be loaded");
      // Fetch independent modules together. The native packet preloader still
      // decodes its pinned source in its existing order before construction.
      const [{ buildColumnToneLookup, buildMinecraftVoxelWorldSteps }, sitesV209] = await Promise.all([
        tracked(import("./MinecraftVoxelWorld")),
        tracked(import("./RequiredSiteEnvelopesV209?required-family=minecraft")),
        tracked(preloadAltMitteNativeV169Source()),
        prepareFederalMinistryPressQuarterSourceV321(true),
      ]);
      if (runtime.disposed || runtime.loadSignal.aborted || runtime.worldFailureReported) return;
      if (!voxelWorldIntentActive(runtime)) {
        runtime.voxelWorldState = "idle";
        return;
      }

      const [kulturforumPavingV343, squareModelsV383, sourceFronts] = await Promise.all([
        import("./KulturforumPavingV343"),
        prepareSouthernCoreSquaresV383(true),
        prisms ? Promise.all([
          import("./NordbahnhofPublicAccess"),
          import("./MitteHistoricFrontsV340"), import("./MoabitStreetFrontsV340"),
          import("./GendarmenSecondRowV344"), import("./SchlossplatzContextV344"),
          import("./SchlossQuartierV383"), import("./PetriExteriorV344"),
          import("./BauakademieExteriorV344"), import("./NordbahnhofFrontsV345"), import("./OpenSitesV346"),
        ]) : [null, null, null, null, null, null, null, null, null, null] as const,
      ]);
      const [nordbahnhofModule, mitteFrontsV340, moabitFrontsV340, gendarmenV344, schlossplatzV344,
        schlossQuartierV383, petriV344, bauakademieV344, nordbahnhofV345, openSitesV346] = sourceFronts;
      if (runtime.mobileConstruction?.suspended) await yieldWorldTask();
      if (runtime.disposed || runtime.loadSignal.aborted || runtime.worldFailureReported) return;
      if (!voxelWorldIntentActive(runtime)) {
        runtime.voxelWorldState = "idle";
        return;
      }
      const nordbahnhof = nordbahnhofModule?.prepareNordbahnhofNative(prisms?.buildings, payload) ?? null;
      const treePayload = runtime.mitteTreesV375 ? withCanopyVoxelsV376(payload) : payload;
      provisionalVoxelWorld = new Group();
      await completeCooperatively(
        buildMinecraftVoxelWorldSteps(
          provisionalVoxelWorld,
          treePayload,
          prisms ? buildColumnToneLookup(prisms) : null,
          runtime.tunnelPortalCourse,
          {
            refineForeignOffice: true,
            reserveBreitscheidChurch: !!runtime.cityWestEarlyV379?.native,
            detailProfile: runtime.coarsePointer ? "mobile" : "full",
            nordbahnhofCuts: nordbahnhof?.cuts,
            potsdamerPavilions: potsdamerPavilionTerrainAdmitted(payload),
            sourcePrisms: prisms?.buildings,
            neighbourhoodV300: true,
            districtCourtDetailsV333: true,
            wilhelmHousingV324: true,
            wilhelmStreetFrontsV325: true,
            currentSitesV311: true,
            onBuildProgress: (completed, total) => {
              if (voxelWorldIntentActive(runtime)) runtime.reportStartupWork?.({ phase: "buildings", completed, total, native: true });
            },
            parliamentInteriorsV295: true,
            includeLegacyMuseumFront: false, northernSitesV266: true, chariteBridgesV265: true, golgathaV270: true, tachelesFrontsV270: true, technikmuseumV272: true, tiergartenWerkhofV275: true, steppengartenShelterV283: true, bayerCampusV277: true, lehrterV277: true, rkiMoabitV277: true, verkehrskanzelV276: true, charlottenburgerTorV379: true, zooWestV276: true, zooHousesV282: true, operaTheatresV274: true, moabitLandmarksV269: true, tempodromAnhalterV266: true,
            staatsoperV240: true, architectureV241: true, includeLegacySchlossplatzEnvelopes: false, includeLegacyColonnadesEnvelopes: false, includeLegacyMonbijou: false, includeLegacyWeddingStationRoof: false, includeLegacyDistrictCourtEnvelopes: false, includeLegacyTownhallEnvelopes: false,
          },
        ),
        {
          yieldTask: yieldWorldTask,
          isCancelled: () => runtime.disposed || !voxelWorldIntentActive(runtime),
        },
      );
      for (const create of squareModelsV383) provisionalVoxelWorld.add(create());
      const mustafaFront = prisms && createMustafaFrontV356(prisms.buildings, payload);
      if (mustafaFront) provisionalVoxelWorld.add(mustafaFront);
      if (prisms) {
        provisionalVoxelWorld.add(createCoreVenueFrontsV357(prisms.buildings, payload));
        const aokTower = createAokTowerV357(prisms.buildings, payload);
        if (aokTower) provisionalVoxelWorld.add(aokTower);
        provisionalVoxelWorld.add(createLesserUryFrontsV358(prisms.buildings, payload));
      }
      const nativePavingGroundV343 = provisionalVoxelWorld.getObjectByName("Voxel ground runs");
      provisionalVoxelWorld.add(createLehrterGardensV358(
        payload, true, nativePavingGroundV343 instanceof InstancedMesh ? nativePavingGroundV343 : undefined));
      if (nativePavingGroundV343 instanceof InstancedMesh) {
        provisionalVoxelWorld.add(kulturforumPavingV343.createKulturforumPavingV343(
          () => { throw new Error("Native paving must use actual source block tops"); }, true, nativePavingGroundV343));
      }
      const connectedPavilions = provisionalVoxelWorld.userData.potsdamerPavilionShells === true;
      if (connectedPavilions) attachPotsdamerPavilions(provisionalVoxelWorld, true);
      else if (provisionalVoxelWorld.userData.potsdamerStationPhoto) cutPotsdamerSouthGround(provisionalVoxelWorld, true, true);
      addPotsdamerPassarelle(provisionalVoxelWorld, true, connectedPavilions);
      if (nordbahnhof && nordbahnhofModule) {
        const model = nordbahnhofModule.buildNordbahnhofPublicAccess(nordbahnhof.plan);
        if (provisionalVoxelWorld.userData.nordbahnhofOpenedColumns !== nordbahnhof.expectedColumns ||
            !nordbahnhof.plan.cutGround(provisionalVoxelWorld)) {
          disposeObject3D(runtime, model);
          throw new Error("Nordbahnhof native source openings were incomplete");
        }
        registerNordbahnhofPublicAccess(provisionalVoxelWorld, model, nordbahnhof.plan);
      }
      prepareGroundDrawRangesV383(provisionalVoxelWorld);
      // Finish source-bound matrix corrections, then retire the complete
      // immutable backing before navigation and companion fields allocate.
      await completeCooperatively(sitesV209.addRequiredSiteEnvelopesV209Steps(provisionalVoxelWorld, true), {
        yieldTask: yieldWorldTask,
        isCancelled: () => runtime.disposed || !voxelWorldIntentActive(runtime),
        onCheckpoint: completed => {
          if (voxelWorldIntentActive(runtime)) runtime.reportStartupWork?.({ phase: "architecture", completed, native: true });
        },
      });
      provisionalVoxelWorld.userData.prepareNeukoellnLegacyV305?.();
      if (prisms && mitteFrontsV340 && moabitFrontsV340 && gendarmenV344 && schlossplatzV344 && schlossQuartierV383 && petriV344 && bauakademieV344) {
        provisionalVoxelWorld.add(gendarmenV344.createGendarmenSecondRowV344(provisionalVoxelWorld, true));
        provisionalVoxelWorld.add(gendarmenV344.createMitteDetailsV414(true));
        provisionalVoxelWorld.add(schlossplatzV344.createSchlossplatzContextV344(provisionalVoxelWorld, true));
        provisionalVoxelWorld.add(schlossQuartierV383.createSchlossQuartierV383(provisionalVoxelWorld, true));
        if (nordbahnhofV345) provisionalVoxelWorld.add(nordbahnhofV345.createNordbahnhofFrontsV345(provisionalVoxelWorld, true));
        const petri = petriV344.createPetriExteriorV344(prisms.buildings, payload);
        if (petri) provisionalVoxelWorld.add(petri);
        if (openSitesV346) {
          const openSites = openSitesV346.createOpenSitesV346(prisms.buildings, payload);
          provisionalVoxelWorld.add(openSites);
          provisionalVoxelWorld.userData.openSitesNavigationV346 = openSitesV346.createOpenSitesNavigationV346(provisionalVoxelWorld, openSites, true);
        }
        provisionalVoxelWorld.add(bauakademieV344.createBauakademieExteriorV344(prisms.buildings, payload));
        provisionalVoxelWorld.add(mitteFrontsV340.createMitteHistoricFrontsV340(prisms.buildings, payload));
        const moabitFronts = moabitFrontsV340.createMoabitStreetFrontsV340(prisms.buildings, true, payload);
        if (moabitFronts) provisionalVoxelWorld.add(moabitFronts);
      }
      provisionalVoxelWorld.add(createRosengartenMinecraft());
      const streetPreviousWorldV325=provisionalVoxelWorld;
      const streetPreviousV325=governmentV323.getWilhelmStreetFrontsPreviousInputV325(streetPreviousWorldV325,true);
      await completeCooperatively(governmentV323.prepareWilhelmHousingRuntimePreviousV324Steps(provisionalVoxelWorld,true,governmentSwapHooksV321(runtime,provisionalVoxelWorld),streetPreviousV325),{
        yieldTask:yieldWorldTask,isCancelled:()=>runtime.disposed||!voxelWorldIntentActive(runtime),
      });
      if(streetPreviousV325&&!governmentV323.attachWilhelmStreetFrontsPreviousGateV325(provisionalVoxelWorld,true,
        ()=>governmentV323.hasWilhelmHousingRuntimePreviousV324(streetPreviousWorldV325,true))){
        governmentV323.resetWilhelmHousingRuntimePreviousV324(provisionalVoxelWorld,true);
        governmentV323.releaseWilhelmStreetFrontsRuntimeV325(provisionalVoxelWorld,true);
        await completeCooperatively(governmentV323.prepareWilhelmHousingRuntimePreviousV324Steps(provisionalVoxelWorld,true,governmentSwapHooksV321(runtime,provisionalVoxelWorld)),{
          yieldTask:yieldWorldTask,isCancelled:()=>runtime.disposed||!voxelWorldIntentActive(runtime),
        });
      }
      provisionalGovernmentNativeV321=prisms?await completeCooperatively(preparePublicOfficesV322Steps(runtime,provisionalVoxelWorld,{sourcePrisms:prisms.buildings,voxels:payload,native:true,mobileLike:runtime.coarsePointer},governmentV323),{
        yieldTask:yieldWorldTask,isCancelled:()=>runtime.disposed||!voxelWorldIntentActive(runtime),
      }):null;
      await completeCooperatively(parkStaticInstancesSteps(provisionalVoxelWorld), {
        yieldTask: yieldWorldTask,
        isCancelled: () => runtime.disposed || !voxelWorldIntentActive(runtime),
        onCheckpoint: completed => {
          if (voxelWorldIntentActive(runtime)) runtime.reportStartupWork?.({ phase: "details", completed, native: true });
        },
      });
      pedestrianSnapshot = capturePedestrianAttachment(runtime);
      provisionalMinecraftMobs = createMinecraftMobs(
        treePayload,
        !runtime.coarsePointer,
        runtime.coarsePointer ? "mobile" : "full",
      );
      provisionalLootBoxes = createMinecraftLootBoxes(
        payload,
        provisionalMinecraftMobs,
        {
          castShadows: !runtime.coarsePointer,
          detailProfile: runtime.coarsePointer ? "mobile" : "full",
        },
      );
      // Minecraft can be the cold-start mode, in which case the drawn-world
      // builder has not yet created the shared navigation environment. Load
      // only the water polygons in the background; block presentation stays
      // on the existing fast voxel+prism critical path.
      // A warm Day visit already owns the shared walking environment. Native
      // terrain still needs its own original source grid before publication.
      (runtime.northernOriginalGroundV309 ??= {}).native = worldGroundSampler(payload);
      if (prisms && runtime.pedestrian.environment === null) {
        provisionalEnvironment = prepareVoxelNavigation(runtime, payload, prisms);
      }

      // Commit only after every expensive constructor succeeds. Anything
      // below that can still throw is guarded by the chain's rollback, so a
      // partial group can never masquerade as a ready voxel world.
      if (!runtime.signatures.getObjectByName("drawn bridge structures")) {
        // A cold Minecraft visit needs the same public bridge decks as a
        // warm visit. Their source geometry must exist before walking starts.
        provisionalBridges = createBridgeStructures(
          restoreHumboldthafenWaterV369(payload), runtime.coarsePointer ? "mobile" : "full", true, createCoreSpreeBridgesV242,
        );
      }
      const earlyChurch = runtime.cityWestEarlyV379?.native;
      if (earlyChurch && runtime.cityWestEarlyV379) {
        const mount = provisionalVoxelWorld.getObjectByName("Breitscheidplatz early church mount");
        releaseOpeningCastleV378(runtime,earlyChurch);
        if (mount) { earlyChurch.visible=true; mount.add(earlyChurch); }
        else { earlyChurch.removeFromParent(); disposeObject3D(runtime,earlyChurch); }
        runtime.cityWestEarlyV379.native=undefined;
      }
      runtime.voxelWorld = provisionalVoxelWorld;
      (runtime.governmentOfficesV321??={}).native=provisionalGovernmentNativeV321??undefined;
      runtime.minecraftLootBoxes = provisionalLootBoxes;
      runtime.minecraftMobs = provisionalMinecraftMobs;
      runtime.scene.add(provisionalVoxelWorld);
      syncHeritageV411(runtime);
      (runtime.hbfStationV291 ??= createHbfStationRuntimeV291()).register(provisionalVoxelWorld);
      (runtime.zooAnimalsV282 ??= createZooAnimalRuntimeV282()).register(provisionalVoxelWorld);
      runtime.scene.add(provisionalLootBoxes.group);
      runtime.scene.add(provisionalMinecraftMobs.group);
      if (provisionalBridges) runtime.signatures.add(provisionalBridges);
      registerBerlinerEnsembleRoofSignTargets(runtime, provisionalVoxelWorld);
      provisionalVoxelWorld.traverse((object) => {
        if (isEuropaCenterStarTarget(object) && !runtime.europaCenterStarTargets.includes(object)) {
          runtime.europaCenterStarTargets.push(object);
        }
      });
      updateEuropaCenterStars(runtime.europaCenterStarTargets, runtime.europaCenterStarElapsedSeconds);
      runtime.reportStartupWork?.({ phase: "presentation", completed: 0, native: true });
      setSceneLighting(runtime, runtime.lightingMode, runtime.nightLightsOn);
      if (provisionalEnvironment) {
        runtime.pedestrian.environment = provisionalEnvironment;
        runtime.ensurePedestrianWater = createDeferredPedestrianWater(runtime, provisionalEnvironment);
        if (runtime.pedestrian.requested) {
          runtime.ensurePedestrianWater();
          activatePedestrianMode(runtime);
        }
      }
      markSurfaceInteraction(runtime, 400, true);
      releaseBuiltWorldPayloads(runtime);
      // A Minecraft-only visit never renders the smooth park layer. Day's
      // successful loader calls the same idempotent hook later, so cold voxel
      // starts must not download/build a large group merely to hide it.
      const completedNativeWorld = provisionalVoxelWorld;
      provisionalGovernmentNativeV321=null;
      provisionalVoxelWorld = null;
      provisionalBridges = null;
      provisionalLootBoxes = null;
      provisionalMinecraftMobs = null;
      provisionalEnvironment = null;
      pedestrianSnapshot = null;
      void ensureGovernmentCentralV321(runtime,prisms?.buildings);
      // As above, readiness is the final, non-transactional publication step.
      try {
        notifyPresentationReadyWhenPossible(runtime);
        attachCoreAllotmentsV360(runtime, completedNativeWorld, payload, true);
      } catch (error: unknown) {
        if (import.meta.env.DEV) {
          console.error("Failed to notify voxel-world readiness", error);
        }
      }
    })
    .catch((error: unknown) => {
      provisionalGovernmentNativeV321?.rollback();
      if(runtime.governmentOfficesV321?.native===provisionalGovernmentNativeV321)runtime.governmentOfficesV321.native=previousGovernmentNativeV321;
      provisionalGovernmentNativeV321=null;
      const rollbackUnderside =
        pedestrianSnapshot?.underside ?? runtime.underside;
      if (provisionalBridges) {
        disposeObject3D(runtime, provisionalBridges);
        provisionalBridges = null;
      }
      if (provisionalLootBoxes) {
        if (runtime.minecraftLootBoxes === provisionalLootBoxes) {
          runtime.minecraftLootBoxes = null;
        }
        disposeObject3D(runtime, provisionalLootBoxes.group);
        provisionalLootBoxes = null;
      }
      if (provisionalMinecraftMobs) {
        if (runtime.minecraftMobs === provisionalMinecraftMobs) {
          runtime.minecraftMobs = null;
        }
        disposeObject3D(runtime, provisionalMinecraftMobs.group);
        provisionalMinecraftMobs = null;
      }
      if (provisionalVoxelWorld) {
        wilhelmStreetModuleV325?.releaseWilhelmStreetFrontsRuntimeV325(provisionalVoxelWorld,true);
        wilhelmHousingModuleV324?.releaseWilhelmHousingRuntimeV324(provisionalVoxelWorld,true);
        if (runtime.voxelWorld === provisionalVoxelWorld) {
          runtime.voxelWorld = null;
          syncHeritageV411(runtime);
        }
        forgetFarZoomAntiFlickerTargets(runtime, provisionalVoxelWorld);
        disposeObject3D(runtime, provisionalVoxelWorld);
        provisionalVoxelWorld = null;
      }
      if (pedestrianSnapshot) {
        restorePedestrianAttachment(runtime, pedestrianSnapshot);
        pedestrianSnapshot = null;
      }
      provisionalEnvironment = null;
      if (runtime.disposed) {
        return;
      }
      invalidateScenePresentation(runtime);
      if (!voxelWorldIntentActive(runtime)) {
        // Keep the cached request and retry when this optional world is active.
        runtime.voxelWorldState = "idle";
        restoreWorldPresentationAfterRollback(runtime, rollbackUnderside);
        notifyPresentationReadyWhenPossible(runtime);
        return;
      }
      if (import.meta.env.DEV) {
        console.error("Failed to attach Minecraft voxel world", error);
      }
      runtime.voxelWorldState = "failed";
      restoreWorldPresentationAfterRollback(runtime, rollbackUnderside);
      releaseFailedWorldPayloads(runtime, "voxel");
      runtime.reportWorldFailure();
      notifyPresentationReadyWhenPossible(runtime);
      warn(
        "Die Voxel-Welt konnte nicht geladen werden; Wiederherstellung oder 2D-Karte ist verfügbar.",
      );
    });
}

// Narrower FOV flattens the perspective toward a true isometric look
// while the drawn city is active; the default camera keeps 39°.
const DEFAULT_FOV_DEGREES = 39;
// 16° with dolly compensation: the drawn city reads near-axonometric —
// verticals stay vertical-ish, blocks stop looking "gedrückt" — while
// the perspective camera machinery (controls, fly, focus) stays.
const ISO_FOV_DEGREES = 16;

/** Dolly factor that keeps the framed view identical across FOVs. */
function fovDollyScale(fromDegrees: number, toDegrees: number): number {
  return (
    Math.tan(MathUtils.degToRad(fromDegrees) / 2) /
    Math.tan(MathUtils.degToRad(toDegrees) / 2)
  );
}

function segmentMesh(
  geometry: BufferGeometry,
  material: MeshPhysicalMaterial | MeshBasicMaterial,
  start: Vector3,
  end: Vector3,
  offset: number,
): Mesh {
  const delta = end.clone().sub(start);
  const length = Math.hypot(delta.x, delta.z) || 1;
  const normal = new Vector3(-delta.z / length, 0, delta.x / length);
  const mesh = new Mesh(geometry, material);
  mesh.scale.z = length;
  mesh.position
    .copy(start)
    .add(end)
    .multiplyScalar(0.5)
    .addScaledVector(normal, offset);
  mesh.rotation.y = Math.atan2(delta.x, delta.z);
  return mesh;
}

/** Longitudinal shell with no front/back face that could close the bore. */
function openEndedBoxGeometry(width: number, height: number): BoxGeometry {
  const geometry = new BoxGeometry(width, height, 1);
  const index = geometry.index;
  if (index) {
    // BoxGeometry orders +/-Z after the four longitudinal faces.
    geometry.setIndex(Array.from(index.array).slice(0, 24));
  }
  geometry.clearGroups();
  geometry.addGroup(0, 24, 0);
  geometry.userData.openEndedAlongLocalZ = true;
  return geometry;
}

function addInstancedMeshes(
  group: Group,
  name: string,
  geometry: BufferGeometry,
  material: Material,
  matrices: Matrix4[],
  renderOrder = 0,
): void {
  if (matrices.length === 0) {
    return;
  }
  const mesh = new InstancedMesh(geometry, material, matrices.length);
  mesh.name = name;
  matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.renderOrder = renderOrder;
  group.add(mesh);
}

export function createTunnel(payload: TunnelPayload): Group {
  const group = new Group();
  group.name = "Tiergartentunnel cutaway";
  const width = payload.clear_width_each_direction_m;
  const height = payload.clear_height_m;
  const casingMaterial = tunnelMaterial(
    new MeshPhysicalMaterial({
      color: 0x5e98aa,
      emissive: 0x246f84,
      emissiveIntensity: 1.25,
      metalness: 0.12,
      roughness: 0.72,
      side: DoubleSide,
    }),
    0.19,
    0.58,
  );
  const roadMaterial = tunnelMaterial(
    new MeshPhysicalMaterial({
      color: 0x30464f,
      emissive: 0x162d35,
      emissiveIntensity: 0.72,
      roughness: 0.9,
      side: DoubleSide,
    }),
    0.16,
    0.82,
  );
  const lightMaterial = tunnelMaterial(
    new MeshBasicMaterial({ color: 0xffe59b }),
    0.46,
    1,
  );
  const lightStripMaterial = tunnelMaterial(
    new MeshBasicMaterial({ color: 0xffe3a1 }),
    0.3,
    0.82,
  );
  const casingGeometry = openEndedBoxGeometry(width, height);
  const roadGeometry = openEndedBoxGeometry(width - 0.7, 0.28);
  const lightStripGeometry = new BoxGeometry(0.12, 0.1, 1);
  const lampGeometry = new BoxGeometry(1.55, 0.12, 0.36);
  const laneMarkGeometry = new BoxGeometry(0.16, 0.06, 1);
  const laneMarkMaterial = tunnelMaterial(
    new MeshBasicMaterial({ color: 0xe8e4d4 }),
    0.22,
    0.92,
  );
  const shaftGeometry = new CylinderGeometry(2.4, 2.4, 12, 20, 1, true);
  const shaftMaterial = tunnelMaterial(
    new MeshPhysicalMaterial({
      color: 0x85949c,
      metalness: 0.36,
      roughness: 0.5,
      side: DoubleSide,
    }),
    0.22,
    0.74,
  );
  const fanGeometry = new TorusGeometry(0.82, 0.12, 8, 20);
  const fanMaterial = tunnelMaterial(
    new MeshBasicMaterial({ color: 0xb8c3c8, side: DoubleSide }),
    0.25,
    0.96,
  );
  const bladeGeometry = new BoxGeometry(0.68, 0.08, 0.18);
  const bladeMaterial = tunnelMaterial(
    new MeshBasicMaterial({ color: 0xa5b1b7, side: DoubleSide }),
    0.25,
    0.96,
  );
  // Portal headwall: a rectangular concrete frame around each tube mouth so
  // the entrance reads as a real portal instead of an abruptly cut-open box
  // (requirement #5). The frame is one extruded ring (outer rectangle with a
  // tube-sized hole) instanced once per tube per visible endpoint.
  const portalJamb = 1.4;
  const portalOuterW = width + portalJamb * 2;
  const portalOuterH = height + portalJamb * 2;
  const portalShape = new Shape();
  portalShape.moveTo(-portalOuterW / 2, -portalOuterH / 2);
  portalShape.lineTo(portalOuterW / 2, -portalOuterH / 2);
  portalShape.lineTo(portalOuterW / 2, portalOuterH / 2);
  portalShape.lineTo(-portalOuterW / 2, portalOuterH / 2);
  portalShape.lineTo(-portalOuterW / 2, -portalOuterH / 2);
  const portalHole = new Shape();
  portalHole.moveTo(-width / 2, -height / 2);
  portalHole.lineTo(width / 2, -height / 2);
  portalHole.lineTo(width / 2, height / 2);
  portalHole.lineTo(-width / 2, height / 2);
  portalHole.lineTo(-width / 2, -height / 2);
  portalShape.holes.push(portalHole);
  const portalGeometry = new ExtrudeGeometry(portalShape, {
    depth: 1.6,
    bevelEnabled: false,
    steps: 1,
  });
  portalGeometry.translate(0, 0, -0.8);
  const portalMaterial = tunnelMaterial(
    new MeshPhysicalMaterial({
      color: 0x74797f,
      emissive: 0x2c3237,
      emissiveIntensity: 0.6,
      metalness: 0.18,
      roughness: 0.82,
      side: DoubleSide,
    }),
    0.24,
    0.86,
  );
  const portalMatrices: Matrix4[] = [];
  const points = payload.points.map((point) => new Vector3(...point));
  const lampMatrices: Matrix4[] = [];
  const laneMarkMatrices: Matrix4[] = [];
  const shaftMatrices: Matrix4[] = [];
  const fanMatrices: Matrix4[] = [];
  const bladeMatrices: Matrix4[] = [];
  const instance = new Object3D();

  for (let index = 0; index < points.length - 1; index += 1) {
    const start = points[index];
    const end = points[index + 1];
    const delta = end.clone().sub(start);
    const segmentLength = Math.hypot(delta.x, delta.z);
    for (const side of [-1, 1]) {
      const offset = side * (width / 2 + 0.85);
      const casing = segmentMesh(
        casingGeometry,
        casingMaterial,
        start,
        end,
        offset,
      );
      casing.name = "Tiergartentunnel open-ended casing segment";
      group.add(casing);
      const road = segmentMesh(roadGeometry, roadMaterial, start, end, offset);
      road.name = "Tiergartentunnel open-ended road segment";
      road.position.y -= height / 2 - 0.26;
      group.add(road);
      for (const wallSide of [-1, 1]) {
        const strip = segmentMesh(
          lightStripGeometry,
          lightStripMaterial,
          start,
          end,
          offset + wallSide * (width / 2 - 0.55),
        );
        strip.name = "Tiergartentunnel continuous safety-light strip";
        strip.position.y += height / 2 - 0.48;
        strip.renderOrder = 12;
        group.add(strip);
      }

      const lampCount = Math.max(1, Math.floor(segmentLength / 15));
      const normal = new Vector3(
        -delta.z / segmentLength,
        0,
        delta.x / segmentLength,
      );
      for (let lamp = 1; lamp <= lampCount; lamp += 1) {
        const position = start.clone().lerp(end, lamp / (lampCount + 1));
        position
          .addScaledVector(normal, offset)
          .add(new Vector3(0, height / 2 - 0.35, 0));
        instance.position.copy(position);
        instance.rotation.set(0, Math.atan2(delta.x, delta.z), 0);
        instance.scale.set(1, 1, 1);
        instance.updateMatrix();
        lampMatrices.push(instance.matrix.clone());
      }
      const markCount = Math.max(1, Math.floor(segmentLength / 16));
      for (let mark = 1; mark <= markCount; mark += 1) {
        instance.position
          .copy(start)
          .lerp(end, mark / (markCount + 1))
          .addScaledVector(normal, offset)
          .add(new Vector3(0, -height / 2 + 0.46, 0));
        instance.rotation.set(0, Math.atan2(delta.x, delta.z), 0);
        instance.scale.set(
          1,
          1,
          Math.min(5.5, segmentLength / (markCount + 1) / 2),
        );
        instance.updateMatrix();
        laneMarkMatrices.push(instance.matrix.clone());
      }
    }
  }

  addInstancedMeshes(
    group,
    "Tiergartentunnel instanced ceiling lights",
    lampGeometry,
    lightMaterial,
    lampMatrices,
    12,
  );
  addInstancedMeshes(
    group,
    "Tiergartentunnel instanced dashed lane markings",
    laneMarkGeometry,
    laneMarkMaterial,
    laneMarkMatrices,
    11,
  );

  for (let pointIndex = 0; pointIndex < points.length; pointIndex += 2) {
    const point = points[pointIndex];
    const before = points[Math.max(0, pointIndex - 1)];
    const after = points[Math.min(points.length - 1, pointIndex + 1)];
    const direction = after.clone().sub(before);
    const routeLength = Math.hypot(direction.x, direction.z) || 1;
    const routeNormal = new Vector3(
      -direction.z / routeLength,
      0,
      direction.x / routeLength,
    );
    const yaw = Math.atan2(direction.x, direction.z);
    instance.position.copy(point).add(new Vector3(0, 6, 0));
    instance.rotation.set(0, 0, 0);
    instance.scale.set(1, 1, 1);
    instance.updateMatrix();
    shaftMatrices.push(instance.matrix.clone());

    for (const side of [-1, 1]) {
      const fanPosition = point
        .clone()
        .addScaledVector(routeNormal, side * (width / 2 + 0.85))
        .add(new Vector3(0, height / 2 - 1.05, 0));
      instance.position.copy(fanPosition);
      instance.rotation.set(0, yaw, 0);
      instance.updateMatrix();
      fanMatrices.push(instance.matrix.clone());
      for (let bladeIndex = 0; bladeIndex < 4; bladeIndex += 1) {
        const angle = (bladeIndex / 4) * Math.PI * 2;
        instance.position
          .copy(fanPosition)
          .addScaledVector(routeNormal, Math.cos(angle) * 0.34)
          .add(new Vector3(0, Math.sin(angle) * 0.34, 0));
        instance.rotation.set(0, yaw, angle);
        instance.updateMatrix();
        bladeMatrices.push(instance.matrix.clone());
      }
    }
  }
  // Portal frames at the two visible endpoints (north/south mouths), one per
  // tube. The terminal segment gives the facing direction so the headwall
  // sits square across each tube opening.
  if (points.length >= 2) {
    const endpoints: { point: Vector3; delta: Vector3 }[] = [
      { point: points[0], delta: points[1].clone().sub(points[0]) },
      {
        point: points[points.length - 1],
        delta: points[points.length - 1].clone().sub(points[points.length - 2]),
      },
    ];
    for (const { point, delta } of endpoints) {
      const length = Math.hypot(delta.x, delta.z) || 1;
      const yaw = Math.atan2(delta.x, delta.z);
      const normal = new Vector3(-delta.z / length, 0, delta.x / length);
      for (const side of [-1, 1]) {
        const offset = side * (width / 2 + 0.85);
        instance.position.copy(point).addScaledVector(normal, offset);
        instance.rotation.set(0, yaw, 0);
        instance.scale.set(1, 1, 1);
        instance.updateMatrix();
        portalMatrices.push(instance.matrix.clone());
      }
    }
  }
  addInstancedMeshes(
    group,
    "Tiergartentunnel instanced portal frames",
    portalGeometry,
    portalMaterial,
    portalMatrices,
    13,
  );
  addInstancedMeshes(
    group,
    "Tiergartentunnel instanced ventilation shafts",
    shaftGeometry,
    shaftMaterial,
    shaftMatrices,
  );
  addInstancedMeshes(
    group,
    "Tiergartentunnel instanced ventilation fan rings",
    fanGeometry,
    fanMaterial,
    fanMatrices,
  );
  addInstancedMeshes(
    group,
    "Tiergartentunnel instanced ventilation fan blades",
    bladeGeometry,
    bladeMaterial,
    bladeMatrices,
  );
  setTunnelPresentation(group, false);
  return group;
}

function tunnelMaterial<T extends Material>(
  material: T,
  surfaceOpacity: number,
  undersideOpacity: number,
): T {
  material.depthTest = false;
  material.depthWrite = false;
  material.opacity = surfaceOpacity;
  material.transparent = true;
  material.userData.tunnelSurfaceOpacity = surfaceOpacity;
  material.userData.tunnelUndersideOpacity = undersideOpacity;
  material.userData.tunnelInteriorOpacity = 1;
  return material;
}

export function setTunnelPresentation(
  tunnel: Group,
  underside: boolean,
  interior = false,
): void {
  tunnel.visible = underside || interior;
  tunnel.traverse((object) => {
    if (!(object instanceof Mesh)) {
      return;
    }
    if (typeof object.userData.tunnelLayerOrder !== "number") {
      object.userData.tunnelLayerOrder = object.renderOrder;
    }
    object.renderOrder =
      (interior ? 0 : underside ? 14 : 10) + object.userData.tunnelLayerOrder;
    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];
    for (const material of materials) {
      const opacity = interior
        ? material.userData.tunnelInteriorOpacity
        : underside
          ? material.userData.tunnelUndersideOpacity
          : material.userData.tunnelSurfaceOpacity;
      if (typeof opacity === "number") {
        material.opacity = opacity;
        material.depthTest = interior;
        material.depthWrite = interior && opacity >= 0.99;
        material.needsUpdate = true;
      }
    }
  });
}

function setModelMaterialState(runtime: Runtime, underside: boolean): void {
  runtime.underside = underside;
  if (runtime.districtContext) runtime.districtContext.root.visible = !underside;
  invalidateScenePresentation(runtime);
  const fogRange = presentationFogRange(runtime.lightingMode, underside);
  setAboveWaterFog(runtime.scene,
    runtime.underwater ? runtime.aboveWaterAppearance : null, fogRange);
  if (underside) {
    runtime.marker.visible = false;
  }
  setTunnelPresentation(
    runtime.tunnel,
    underside,
    runtime.pedestrian.state?.insideTunnel === true ||
      runtime.cameraInsideTunnel,
  );
  const voxelMode = voxelModeActive(runtime);
  const isoMode = isoModeActive(runtime);
  if (runtime.voxelWorld) {
    runtime.voxelWorld.visible = voxelMode && !underside;
  }
  if (runtime.isoWorld) {
    runtime.isoWorld.visible = isoMode && !underside;
  }
  runtime.undergroundNetwork.visible = underside;
  runtime.cityStaffage.visible = !underside;
  runtime.tramCatenary.visible = !underside;
  setTunnelPortalPresentation(
    runtime.tunnelPortals,
    underside,
    voxelMode,
    runtime.pedestrian.state?.insideTunnel === true ||
      runtime.cameraInsideTunnel,
  );
  const recognitionVisible = !underside && !voxelMode;
  runtime.signatures.visible = !underside;
  runtime.centralDetails.visible = centralCivicDetailsVisible(underside);
  setMinecraftArchitecturePresentation(
    runtime.signatures,
    runtime.centralDetails,
    voxelMode,
  );
  runtime.civicDetails.visible = civicDetailsVisible(underside);
  applyRuntimeMinecraftVisibility(runtime, voxelMode);
  runtime.monuments.visible = !underside;
  setTiergartenLiteraryMemorialSmoothVisibility(runtime.monuments, !voxelMode);
  setSovietMemorialSmoothVisibility(runtime.monuments, !voxelMode);
  setComposerMemorialSmoothVisibility(runtime.monuments, !voxelMode);
  setWagnerMemorialSmoothVisibility(runtime.monuments, !voxelMode);
  setBerlinJunctionPresentation(runtime.monuments, voxelMode);
  setSintiRomaMemorialPresentation(runtime.monuments, voxelMode);
  setStelenfeldPresentation(runtime.monuments, voxelMode, runtime.lightingMode === "snowstorm");
  setMoabitPrisonMemorialSmoothVisibility(runtime.culturalDetails, !voxelMode);
  runtime.culturalDetails.visible = recognitionVisible;
  runtime.parkDetails.visible = recognitionVisible;
  setEnvironmentalPresentation(runtime);
}

function notifyView(
  runtime: Runtime,
  callback: (angles: ViewAngles) => void,
): void {
  const pedestrian = runtime.pedestrian.state;
  callback({
    azimuthDegrees:
      runtime.pedestrian.enabled && pedestrian
        ? MathUtils.radToDeg(-pedestrian.yaw)
        : MathUtils.radToDeg(runtime.controls.getAzimuthalAngle()),
    polarDegrees:
      runtime.pedestrian.enabled && pedestrian
        ? 90 - MathUtils.radToDeg(pedestrian.pitch)
        : MathUtils.radToDeg(runtime.controls.getPolarAngle()),
    underside: runtime.pedestrian.enabled ? false : runtime.underside,
  });
}

function markerHeightForLandmark(name: string): number {
  switch (name) {
    case "Reichstagsgebäude":
      return 62;
    case "Berlin Hauptbahnhof":
      return 58;
    case "Bundeskanzleramt":
      return 50;
    case "Carillon im Tiergarten":
      return 46;
    case "TIPI am Kanzleramt":
      return 23;
    case "Brandenburger Tor":
      return 34;
    case "WELT Balloon":
      return 104;
    case "DKB Campus Upbeat":
      return 76;
    case "KPMG Europacity":
      return 42;
    case "Siegessäule":
      return 72;
    case "Queer Rainbow Memorial Berlin":
      return 7.2;
    case MOABIT_PRISON_MEMORIAL_PROFILE.name:
      return MOABIT_PRISON_MEMORIAL_MARKER_Y;
    case WEIDENDAMMER_BRIDGE_PROFILE.name:
      return WEIDENDAMMER_BRIDGE_MARKER_Y;
    case BERLINER_ENSEMBLE_PUBLIC_ART_PROFILE.brecht.name:
      return BERLINER_ENSEMBLE_PUBLIC_ART_PROFILE.brecht.focus.markerY;
    case INVALIDENFRIEDHOF_DETAIL_PROFILE.graves.scharnhorst.landmarkName:
      return INVALIDENFRIEDHOF_DETAIL_PROFILE.graves.scharnhorst.focus.markerY;
    case "Goethe-Denkmal":
      return (
        TIERGARTEN_LITERARY_MEMORIALS_PROFILE.goethe.worldM[1] +
        TIERGARTEN_LITERARY_MEMORIALS_PROFILE.goethe.totalHeightM +
        1.2
      );
    case "Lessing-Denkmal":
      return (
        TIERGARTEN_LITERARY_MEMORIALS_PROFILE.lessing.worldM[1] +
        TIERGARTEN_LITERARY_MEMORIALS_PROFILE.lessing.totalHeightM +
        1.2
      );
    case WAGNER_MEMORIAL_PROFILE.name:
      return (
        WAGNER_MEMORIAL_PROFILE.worldM[1] +
        WAGNER_MEMORIAL_PROFILE.canopy.ridgeHeightM +
        1.2
      );
    default:
      return 18;
  }
}

function wagnerMemorialFocusCamera(mode: LightingMode): FocusCamera {
  const focus = wagnerMemorialFocusForMode(mode);
  return {
    azimuth_degrees: focus.azimuthDegrees,
    distance_m: focus.distanceM,
    fov_degrees: focus.fovDegrees,
    polar_degrees: focus.polarDegrees,
    target_height_m: focus.targetHeightM,
    target_world: [...WAGNER_MEMORIAL_PROFILE.worldM],
  };
}

function composerMemorialFocusCamera(): FocusCamera {
  const focus = BEETHOVEN_HAYDN_MOZART_PROFILE.presentationFocus;
  return {
    azimuth_degrees: focus.azimuthDegrees,
    distance_m: focus.distanceM,
    fov_degrees: focus.fovDegrees,
    polar_degrees: focus.polarDegrees,
    target_height_m: focus.targetHeightM,
    target_world: [...focus.targetWorldM],
  };
}

function moabitPrisonMemorialFocusCamera(mode: LightingMode): FocusCamera {
  const focus = moabitPrisonMemorialFocusForMode(mode);
  return {
    azimuth_degrees: focus.azimuthDegrees,
    distance_m: focus.distanceM,
    polar_degrees: focus.polarDegrees,
    target_height_m: focus.targetHeightM,
    target_world: [...moabitPrisonMemorialFocusTarget()],
  };
}

function setOrbitAngles(
  runtime: Runtime,
  azimuth?: number,
  polar?: number,
): void {
  const scratch = runtime.navigationScratch;
  const previousCamera = scratch.previousCamera.copy(runtime.camera.position);
  const previousTarget = scratch.previousTarget.copy(runtime.controls.target);
  const offset = scratch.orbitOffset
    .copy(runtime.camera.position)
    .sub(runtime.controls.target);
  const spherical = scratch.orbitSpherical.setFromVector3(offset);
  if (azimuth !== undefined) {
    spherical.theta = azimuth;
  }
  if (polar !== undefined) {
    updateSurfaceOrbitLimit(runtime);
    spherical.phi = MathUtils.clamp(polar, 0.06, runtime.controls.maxPolarAngle);
  }
  offset.setFromSpherical(spherical);
  runtime.camera.position.copy(runtime.controls.target).add(offset);
  reconcileMinecraftCameraRig(runtime, previousCamera, previousTarget);
  runtime.controls.update();
}

function disposeObject3D(runtime: Runtime, root: Object3D): void {
  const publicSiteReleasesV322:(()=>void)[]=[];
  root.traverse(object=>{if(typeof object.userData.releasePublicSitesV322==="function")publicSiteReleasesV322.push(object.userData.releasePublicSitesV322);});
  for(const release of publicSiteReleasesV322)release();
  runtime.hbfStationV291?.release(root);
  runtime.gpuWarmup?.release(root);
  runtime.geometryResidency?.release(root);
  runtime.gpuResidency?.release(root);
  releaseMinecraftMaterialBindings(root, runtime.minecraftMaterialState);
  const geometries = new Set<Mesh["geometry"]>();
  const materials = new Set<Material>();
  const textures = new Set<Texture>();
  const closeableImages = new Set<{ close: () => void }>();
  root.traverse((object) => {
    // Permanent root retirement is distinct from reusable GPU-buffer eviction.
    object.userData.disposePressehausV272?.();
    object.userData.disposeZooAnimalsV282?.();
    if (object === runtime.schwellenraumTowerSteam) {
      runtime.schwellenraumTowerSteam = null;
    }
    if (!(object instanceof Mesh) && !(object instanceof Line) && !(object instanceof Points)) {
      return;
    }
    if (object instanceof InstancedMesh) {
      // Releases instanceMatrix/instanceColor GPU buffers explicitly.
      object.dispose();
    }
    geometries.add(object.geometry);
    // Assigned and every serializer-supported alternate (including the dark
    // moonlit water) share one Set, so Minecraft pause/resume cycles dispose
    // each material and its textures exactly once.
    for (const material of objectMaterialsIncludingTransferredAlternates(
      object,
    )) {
      materials.add(material);
      for (const value of Object.values(
        material as unknown as Record<string, unknown>,
      )) {
        if (value instanceof Texture) {
          textures.add(value);
          if (unpaintedCanvas(value)) continue;
          const image = value.source.data as { close?: () => void } | undefined;
          if (typeof image?.close === "function") {
            closeableImages.add(image as { close: () => void });
          }
        }
      }
    }
  });
  root.removeFromParent();
  root.clear();
  for (const geometry of geometries) {
    geometry.dispose();
  }
  for (const texture of textures) {
    texture.dispose();
  }
  for (const image of closeableImages) {
    image.close();
  }
  for (const material of materials) {
    material.dispose();
  }
}

let startupYieldChannel: MessageChannel | undefined;
const startupYieldWaiters: Array<() => void> = [];

function yieldStartupWork(): Promise<void> {
  const scheduler = (
    window as unknown as { scheduler?: { yield?: () => Promise<void> } }
  ).scheduler;
  if (typeof scheduler?.yield === "function") {
    return scheduler.yield();
  }
  if (typeof window.MessageChannel !== "function") {
    return new Promise((resolve) => window.setTimeout(resolve, 0));
  }
  // Queue a browser task without accumulating nested timer delays.
  if (!startupYieldChannel) {
    startupYieldChannel = new window.MessageChannel();
    startupYieldChannel.port1.onmessage = () => startupYieldWaiters.shift()?.();
  }
  const channel = startupYieldChannel;
  return new Promise((resolve) => {
    startupYieldWaiters.push(resolve);
    channel.port2.postMessage(null);
  });
}

/** Separate paint opportunities from geometry-construction checkpoints. */
function yieldStartupPaintV309(signal?: AbortSignal, yieldTask = yieldStartupWork): Promise<void> {
  return new Promise((resolve, reject) => {
    let frame = 0;
    const abort = () => {
      if (frame) window.cancelAnimationFrame(frame);
      signal?.removeEventListener("abort", abort);
      reject(signal?.reason ?? new DOMException("World construction cancelled", "AbortError"));
    };
    if (signal?.aborted) { abort(); return; }
    signal?.addEventListener("abort", abort, { once: true });
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      signal?.removeEventListener("abort", abort);
      // Resume in a new task, after this frame's React commit and paint.
      yieldTask().then(resolve, reject);
    });
  });
}

export const ThreeViewer = forwardRef<ThreeViewerHandle, ThreeViewerProps>(
  function ThreeViewer(
    {
      active,
      canvasAriaLabel,
      lightingMode,
      floodDepth = DEFAULT_FLOOD_DEPTH,
      nightLightsOn,
      pedestrianMode,
      precipitationEnabled,
      progressLabel,
      publicAmenitiesOn = false,
      startupLanguage = "de",
      sceneUrl,
      startupSources,
      selectedLandmark,
      openingLandmark = null,
      initialNavigation = null,
      initialWalkingStart = false,
      initialFlightStart = false,
      initialFlightView = null,
      reichstagSectionOpen = false,
      reichstagSectionView = "longitudinal",
      onReichstagSectionViewChange,
      onReichstagSectionChange,
      pergamonRevealed = false,
      onPergamonRevealChange,
      onConcertInteriorChange,
      onError,
      onPedestrianPoseChange,
      onPedestrianRespawn,
      onReady,
      onWarning,
      onViewChange,
    },
    ref,
  ) {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const runtimeRef = useRef<Runtime | null>(null);
    const selectedRef = useRef(selectedLandmark);
    const openingLandmarkRef = useRef(openingLandmark);
    const initialNavigationRef = useRef(initialNavigation);
    const initialWalkingStartRef = useRef(initialWalkingStart);
    const initialFlightStartRef = useRef(initialFlightStart);
    const initialFlightViewRef = useRef(initialFlightView ?? GALLERY_FLIGHT_START_V223);
    const activeRef = useRef(active);
    const publicAmenitiesOnRef = useRef(publicAmenitiesOn);
    publicAmenitiesOnRef.current = publicAmenitiesOn;
    const amenityLanguageRef = useRef(startupLanguage);
    amenityLanguageRef.current = startupLanguage;
    // Continuous flight input (x = strafe, y = vertical, z = forward),
    // integrated per frame in the animate loop with velocity smoothing.
    const flightInputRef = useRef(new Vector3());
    const flightSpeedMultiplierRef = useRef(1);
    // Desktop arrows/buttons use screen-plane pan, while Alt/Option and the
    // orbit joystick feed a separate angular input. Keeping these distinct
    // preserves direct movement without turning key-repeat into camera jumps.
    const panInputRef = useRef(new Vector2());
    const orbitInputRef = useRef(new Vector2());
    const pedestrianInputRef = useRef<PedestrianInput>({
      ...PEDESTRIAN_IDLE_INPUT,
    });
    const lightingModeRef = useRef(lightingMode);
    const floodDepthRef = useRef(floodDepth);
    const pedestrianModeRef = useRef(pedestrianMode);
    const nightLightsOnRef = useRef(nightLightsOn);
    const precipitationEnabledRef = useRef(precipitationEnabled);
    const onErrorRef = useRef(onError);
    const onPedestrianPoseChangeRef = useRef(onPedestrianPoseChange);
    const onPedestrianRespawnRef = useRef(onPedestrianRespawn);
    const onReadyRef = useRef(onReady);
    const onWarningRef = useRef(onWarning);
    const onViewChangeRef = useRef(onViewChange);
    const [sectionOpenV318, setSectionOpenV318] = useState(reichstagSectionOpen);
    const [sectionViewV319, setSectionViewV319] = useState<ReichstagSectionViewV319>(reichstagSectionView);
    const [startupWork, setStartupWork] = useState<StartupWorkV309 | null>(null);
    const [presentationReady, setPresentationReady] = useState(false);
    const [waitingForGraphics, setWaitingForGraphics] = useState(false);
    const [liftPanel, setLiftPanel] = useState<HbfLiftPanel | null>(null);
    const liftPanelRef = useRef<HbfLiftPanel | null>(null);
    const lastLiftCabinY = useRef<number | null>(null);

    const showLiftPanel = (next: HbfLiftPanel | null): void => {
      const current = liftPanelRef.current;
      if (current?.shaftIndex === next?.shaftIndex && current?.levelIndex === next?.levelIndex &&
        current?.ride === next?.ride && current?.destination === next?.destination) return;
      liftPanelRef.current = next;
      setLiftPanel(next);
    };

    const chooseLiftFloor = (levelIndex: number): void => {
      const runtime = runtimeRef.current;
      const motion = runtime?.hbfStationV291;
      const state = runtime?.pedestrian.state;
      if (!runtime?.pedestrian.enabled || !state?.grounded || !motion || motion.liftRide ||
        !motion.hasLiftCabins(voxelModeActive(runtime))) return;
      const landing = hbfLiftLandingNear(state.x, state.groundY, state.z);
      if (!landing || !stationLiftExit(runtime, landing.shaftIndex, levelIndex) ||
        !motion.requestLiftRide(landing.shaftIndex, landing.levelIndex, levelIndex)) return;
      pedestrianInputRef.current = { ...PEDESTRIAN_IDLE_INPUT };
      showLiftPanel({ ...landing, ride: "waiting", destination: levelIndex });
    };
    const pedestrianPoseEmissionRef = useRef({
      active: false,
      heading: 0,
      insideTunnel: false,
      lastAt: Number.NEGATIVE_INFINITY,
      x: 0,
      z: 0,
    });

    const emitPedestrianPose = (
      runtime: Runtime,
      force = false,
      timestamp = performance.now(),
    ): void => {
      const state = runtime.pedestrian.state;
      const emission = pedestrianPoseEmissionRef.current;
      if (!runtime.pedestrian.enabled || !state) {
        if (emission.active || force) {
          emission.active = false;
          emission.lastAt = timestamp;
          onPedestrianPoseChangeRef.current(null);
        }
        return;
      }
      const headingDegrees = MathUtils.euclideanModulo(
        MathUtils.radToDeg(state.yaw),
        360,
      );
      const x = Math.round(state.x * 2);
      const z = Math.round(state.z * 2);
      const heading = Math.round(headingDegrees);
      const samePose =
        emission.active &&
        emission.x === x &&
        emission.z === z &&
        emission.heading === heading &&
        emission.insideTunnel === state.insideTunnel;
      if (
        !force &&
        samePose &&
        timestamp - emission.lastAt < 700
      ) {
        return;
      }
      if (
        !force &&
        !samePose &&
        timestamp - emission.lastAt < 140
      ) {
        return;
      }
      emission.active = true;
      emission.heading = heading;
      emission.insideTunnel = state.insideTunnel;
      emission.lastAt = timestamp;
      emission.x = x;
      emission.z = z;
      onPedestrianPoseChangeRef.current({
        headingDegrees,
        insideTunnel: state.insideTunnel,
        x: state.x,
        z: state.z,
        surroundingTiles: runtime.surroundingCity?.navigationTiles,
        outlineTiles: runtime.outerThinOutlines?.userData.navigationTiles,
      });
    };

    useEffect(() => {
      activeRef.current = active;
      const runtime = runtimeRef.current;
      if (active && runtime) {
        runtime.schwellenraumLastPariserPlatzFrameAt = performance.now();
        runtime.schwellenraumLastWaterFrameAt = performance.now();
        runtime.schwellenraumLastTowerSteamFrameAt = performance.now();
        runtime.renderInvalidated = true;
      }
    }, [active]);

    useEffect(() => {
      pedestrianModeRef.current = pedestrianMode;
      const runtime = runtimeRef.current;
      if (!runtime) {
        return;
      }
      flightInputRef.current.set(0, 0, 0);
      panInputRef.current.set(0, 0);
      orbitInputRef.current.set(0, 0);
      pedestrianInputRef.current = { ...PEDESTRIAN_IDLE_INPUT };
      if (pedestrianMode) {
        runtime.reichstagSectionV319?.setOpen(false);
        runtime.ensurePedestrianWater();
        activatePedestrianMode(runtime);
      } else {
        deactivatePedestrianMode(runtime);
      }
      emitPedestrianPose(runtime, true);
    }, [pedestrianMode]);

    useEffect(() => {
      runtimeRef.current?.renderer.domElement.setAttribute(
        "aria-label",
        canvasAriaLabel,
      );
    }, [canvasAriaLabel]);

    useEffect(() => {
      lightingModeRef.current = lightingMode;
      nightLightsOnRef.current = nightLightsOn;
      const runtime = runtimeRef.current;
      if (!runtime) {
        return;
      }
      if (lightingMode === "schwellenraum") {
        ensureSchwellenraumContent(runtime);
      }
      if (
        (lightingMode === "day" ||
          lightingMode === "flood" ||
          lightingMode === "night" ||
          lightingMode === "snowstorm" ||
          lightingMode === "schwellenraum") &&
        runtime.tunnelPoints !== null
      ) {
        // Before the scene manifest has delivered the tunnel centreline
        // we wait: the manifest handler calls ensureIsoWorld itself, and
        // starting early would permanently miss the tunnel trace.
        ensureIsoWorld(runtime, onWarningRef.current);
      }
      if (lightingMode === "minecraft" && runtime.tunnelPoints !== null) {
        ensureVoxelWorld(runtime, onWarningRef.current);
      }
      applyProgressiveWorldMode(runtime, lightingMode, onWarningRef.current);
      if (
        runtime.coarsePointer &&
        isoWorldIntentActive(runtime) &&
        (runtime.progressiveWorldState === "complete" || runtime.mobileRoadSnapshot?.viewReady ||
          runtime.progressiveWorldState === "failed" ||
          !runtime.progressiveWorldInput)
      ) {
        runtime.startDeferredDetails();
      }
      setSceneLighting(runtime, lightingMode, nightLightsOn);
      notifyPresentationReadyWhenPossible(runtime);
    }, [lightingMode, nightLightsOn]);

    useEffect(() => {
      floodDepthRef.current = floodDepth;
      const runtime = runtimeRef.current;
      if (!runtime) return;
      runtime.floodDepth = floodDepth;
      if (runtime.floodWater) setFloodWaterDepth(runtime.floodWater, floodDepth);
      invalidateScenePresentation(runtime);
    }, [floodDepth]);

    useEffect(() => {
      precipitationEnabledRef.current = precipitationEnabled;
      const runtime = runtimeRef.current;
      if (!runtime) {
        return;
      }
      runtime.precipitationEnabled = precipitationEnabled;
      setEnvironmentalPresentation(runtime);
    }, [precipitationEnabled]);

    useEffect(() => {
      onErrorRef.current = onError;
      onPedestrianPoseChangeRef.current = onPedestrianPoseChange;
      onPedestrianRespawnRef.current = onPedestrianRespawn;
      onReadyRef.current = onReady;
      onWarningRef.current = onWarning;
      onViewChangeRef.current = onViewChange;
    }, [
      onError,
      onPedestrianPoseChange,
      onPedestrianRespawn,
      onReady,
      onWarning,
      onViewChange,
    ]);

    const focusLandmark = (name: string, immediate = false, openingView = false): void => {
      if (!openingView) openingLandmarkRef.current = null;
      const runtime = runtimeRef.current;
      if (!runtime) {
        return;
      }
      const extraStartCamera = startupOnlySight(name) ? startupFlightCamera(name, runtime.lightingMode === "minecraft") : null;
      const landmark = runtime.landmarkByName.get(name) ?? (extraStartCamera
        ? { world: extraStartCamera.target_world! } : undefined);
      if (!landmark) {
        return;
      }
      runtime.hbfStationV291?.cancelLiftRide();
      markSurfaceInteraction(runtime);
      // A leftover glide would drift the camera off the fresh focus.
      runtime.cancelPanGlide?.();
      setParkDetailsFocus(runtime.parkDetails, name);
      invalidateScenePresentation(runtime);
      const cameraPreset = extraStartCamera ?? (openingView ? simulationStartCamera(name) : null) ?? (
        name === WAGNER_MEMORIAL_PROFILE.name
          ? wagnerMemorialFocusCamera(runtime.lightingMode)
          : name === "Beethoven-Haydn-Mozart-Denkmal"
            ? composerMemorialFocusCamera()
            : name === MOABIT_PRISON_MEMORIAL_PROFILE.name
              ? moabitPrisonMemorialFocusCamera(runtime.lightingMode)
              : name === "Oggi's Gemüsekebab" && voxelModeActive(runtime)
                ? funboxEntranceFocusCamera()
                : runtime.focusCameraByName.get(name));
      const target = new Vector3(
        ...(cameraPreset?.target_world ?? landmark.world),
      );
      const desiredFov =
        cameraPreset?.fov_degrees ??
        (isoModeActive(runtime) || voxelModeActive(runtime)
          ? ISO_FOV_DEGREES
          : DEFAULT_FOV_DEGREES);
      runtime.focusedCameraFov = cameraPreset?.fov_degrees ?? null;
      if (runtime.camera.fov !== desiredFov) {
        runtime.camera.fov = desiredFov;
        runtime.camera.updateProjectionMatrix();
      }
      let cameraOffset: Vector3;
      if (cameraPreset) {
        target.y += cameraPreset.target_height_m;
        cameraOffset = new Vector3().setFromSpherical(
          new Spherical(
            cameraPreset.distance_m,
            MathUtils.degToRad(cameraPreset.polar_degrees),
            MathUtils.degToRad(cameraPreset.azimuth_degrees),
          ),
        );
      } else {
        const currentDirection = runtime.camera.position
          .clone()
          .sub(runtime.controls.target)
          .normalize();
        const distance = name.includes("Tiergartentunnel")
          ? 460
          : (parkDetailFocusDistance(name) ??
            memorialFocusDistance(name) ??
            190);
        cameraOffset = currentDirection.multiplyScalar(distance);
      }
      // Focus distances are authored for the 39° default lens. The narrow
      // axonometric lens needs the same dolly compensation as the mode switch,
      // except for an explicit close-up such as a tunnel mouth.
      if (cameraPreset?.fov_degrees === undefined) {
        cameraOffset.multiplyScalar(
          fovDollyScale(DEFAULT_FOV_DEGREES, runtime.camera.fov),
        );
      }
      const touchJump = runtime.coarsePointer && runtime.presentationReady && !openingView &&
        !runtime.disposed && !runtime.contextLost &&
        (target.x - runtime.controls.target.x) ** 2 + (target.z - runtime.controls.target.z) ** 2 >=
          MOBILE_GPU_RESIDENCY_JUMP_METERS ** 2;
      runtime.controls.target.copy(target);
      runtime.camera.position.copy(target).add(cameraOffset);
      runtime.tunnelPortalInteriorVisible = isTunnelPortalFocus(name);
      setTunnelPortalPresentation(
        runtime.tunnelPortals,
        runtime.underside,
        voxelModeActive(runtime),
        runtime.tunnelPortalInteriorVisible ||
          runtime.pedestrian.state?.insideTunnel === true ||
          runtime.cameraInsideTunnel,
      );
      const markerHeight = markerHeightForLandmark(name);
      runtime.marker.position.copy(target).setY(markerHeight);
      // A floating selection halo above a road portal reads as a stray object
      // in the sky. The framed mouth itself is the unambiguous focus target.
      runtime.marker.visible = !runtime.tunnelPortalInteriorVisible;
      if (runtime.markerTimer !== null) {
        window.clearTimeout(runtime.markerTimer);
      }
      runtime.markerTimer = window.setTimeout(() => {
        if (!runtime.disposed) {
          runtime.marker.visible = false;
          runtime.renderInvalidated = true;
        }
        runtime.markerTimer = null;
      }, 2400);
      updateSurfaceOrbitLimit(runtime);
      runtime.controls.update(immediate ? 1 : undefined);
      if (touchJump) {
        // A named jump has no travel velocity. Do not extrapolate the old
        // view into a 900 m speculative lead past the new building.
        runtime.mobileBuildingLastView = undefined;
        // Match the mode switch: retire only unused GPU copies against the
        // final lens before the destination starts fetching and decoding.
        const now = performance.now();
        runtime.gpuResidency?.refresh(now, true);
        runtime.geometryResidency?.refresh(now, true);
      }
      if (runtime.sceneRootUrl.pathname.endsWith("/mesh/regierungsviertel/")) {
        const { x, z } = target;
        const { required } = openingSiteOwnerV379(name, x, z);
        // The async importer reads this same selection when its city is ready.
        runtime.selectedPlaceFocusV383 = { x, z, required };
        const opening = runtime.openingPlaceV378;
        if (opening && !opening.settled && opening.name !== name) {
          clearTimeout(opening.timer);
          opening.settled = true;
          notifyPresentationReadyWhenPossible(runtime);
        }
        if (runtime.surroundingCity) runtime.surroundingCity.setPlaceFocusV383(runtime.selectedPlaceFocusV383);
        else if (required.length) startSurroundingCity(runtime, "camera");
      }
      notifyView(runtime, onViewChangeRef.current);
    };

    useImperativeHandle(
      ref,
      () => ({
        captureNavigation: () => {
          const runtime = runtimeRef.current;
          return runtime && !runtime.disposed &&
            (runtime.presentationReady || runtime.navigationRestored)
            ? captureNavigationSnapshot(runtime) : null;
        },
        recoverPedestrian: () => {
          const runtime = runtimeRef.current;
          const environment = runtime?.pedestrian.environment;
          if (!runtime || !environment || !runtime.presentationReady) return "unavailable";
          runtime.hbfStationV291?.cancelLiftRide();
          runtime.cancelPanGlide?.();
          flightInputRef.current.set(0, 0, 0);
          panInputRef.current.set(0, 0);
          orbitInputRef.current.set(0, 0);
          pedestrianInputRef.current = { ...PEDESTRIAN_IDLE_INPUT };
          const pedestrian = runtime.pedestrian;
          if (pedestrian.enabled && pedestrian.state) {
            const result = recoverPedestrian(pedestrian.state, environment, pedestrian.recoveryHistory);
            if (result.recovered) {
              pedestrian.state = result.state;
              applyPedestrianCamera(runtime);
              syncPedestrianTunnelPresentation(runtime, result.state.insideTunnel);
              emitPedestrianPose(runtime, true);
              notifyView(runtime, onViewChangeRef.current);
              runtime.renderer.domElement.focus({ preventScroll: true });
              return result.source as "checkpoint" | "nearby";
            }
          }
          const exit = findPedestrianFlightRecoveryPosition(runtime.camera.position, environment);
          if (!exit) return "unavailable";
          // An explicit rescue may rise over a solid, but never returns to
          // the old landmark/orbit pose saved when walking was entered.
          const rise = exit.y - runtime.camera.position.y;
          runtime.camera.position.y = exit.y;
          runtime.controls.target.y += rise;
          pedestrian.enabled = false;
          pedestrian.requested = false;
          pedestrian.state = null;
          pedestrian.savedPose = null;
          pedestrian.cameraDirty = false;
          pedestrianModeRef.current = false;
          runtime.controls.enabled = true;
          runtime.focusedCameraFov = runtime.camera.fov;
          setModelMaterialState(runtime, false);
          syncPedestrianTunnelPresentation(runtime, false);
          runtime.controls.update();
          runtime.camera.updateMatrixWorld();
          runtime.renderInvalidated = true;
          emitPedestrianPose(runtime, true);
          notifyView(runtime, onViewChangeRef.current);
          runtime.renderer.domElement.focus({ preventScroll: true });
          return "flight";
        },
        flyBy: (horizontal, vertical) => {
          const runtime = runtimeRef.current;
          if (!runtime) {
            return;
          }
          if (runtime.pedestrian.enabled) {
            nudgePedestrian(
              runtime,
              MathUtils.clamp(horizontal, -1, 1),
              MathUtils.clamp(vertical, -1, 1),
            );
            notifyView(runtime, onViewChangeRef.current);
            return;
          }
          markSurfaceInteraction(runtime);
          flyCameraRigInViewPlane(runtime, horizontal, vertical);
          runtime.controls.update();
          notifyView(runtime, onViewChangeRef.current);
        },
        flyForwardBy: (strafe, forward) => {
          const runtime = runtimeRef.current;
          if (!runtime) {
            return;
          }
          if (runtime.pedestrian.enabled) {
            nudgePedestrian(runtime, strafe, forward);
            emitPedestrianPose(runtime, true);
            notifyView(runtime, onViewChangeRef.current);
            return;
          }
          markSurfaceInteraction(runtime);
          flyCameraRigAlongViewHeading(runtime, strafe, forward);
          runtime.controls.update();
          notifyView(runtime, onViewChangeRef.current);
        },
        focusLandmark,
        reset: () => {
          const runtime = runtimeRef.current;
          if (!runtime) {
            return;
          }
          runtime.hbfStationV291?.cancelLiftRide();
          if (runtime.pedestrian.enabled && runtime.pedestrian.environment) {
            runtime.pedestrian.state = createPedestrianState(
              runtime.pedestrian.environment,
            );
            runtime.pedestrian.cameraDirty = true;
            applyPedestrianCamera(runtime);
            emitPedestrianPose(runtime, true);
            notifyView(runtime, onViewChangeRef.current);
            return;
          }
          markSurfaceInteraction(runtime);
          runtime.controls.target.copy(DEFAULT_TARGET);
          runtime.camera.position
            .copy(DEFAULT_TARGET)
            .add(DEFAULT_CAMERA_OFFSET);
          setModelMaterialState(runtime, false);
          runtime.controls.update();
          notifyView(runtime, onViewChangeRef.current);
        },
        rotateBy: (degrees) => {
          const runtime = runtimeRef.current;
          if (!runtime) {
            return;
          }
          if (runtime.pedestrian.enabled && runtime.pedestrian.state) {
            runtime.pedestrian.state = lookPedestrian(
              runtime.pedestrian.state,
              MathUtils.degToRad(degrees),
              0,
            );
            runtime.pedestrian.cameraDirty = true;
            applyPedestrianCamera(runtime);
            emitPedestrianPose(runtime, true);
            notifyView(runtime, onViewChangeRef.current);
            return;
          }
          markSurfaceInteraction(runtime);
          setOrbitAngles(
            runtime,
            runtime.controls.getAzimuthalAngle() - MathUtils.degToRad(degrees),
          );
          notifyView(runtime, onViewChangeRef.current);
        },
        setFlightInput: (strafe, forward, vertical, speedMultiplier = 1) => {
          const runtime = runtimeRef.current;
          const movementSpeedMultiplier = MathUtils.clamp(
            Number.isFinite(speedMultiplier) ? speedMultiplier : 1, 1, 3,
          );
          flightSpeedMultiplierRef.current = movementSpeedMultiplier;
          if (runtime?.pedestrian.enabled) {
            pedestrianInputRef.current = {
              ...pedestrianInputRef.current,
              forward: MathUtils.clamp(forward, -1, 1),
              strafe: MathUtils.clamp(strafe, -1, 1),
              movementSpeedMultiplier,
            };
            flightInputRef.current.set(0, 0, 0);
            if (Math.abs(strafe) > 1e-6 || Math.abs(forward) > 1e-6) {
              markSurfaceInteraction(runtime, 220);
            }
            return;
          }
          if (
            runtime &&
            (Math.abs(strafe) > 1e-6 ||
              Math.abs(forward) > 1e-6 ||
              Math.abs(vertical) > 1e-6)
          ) {
            markSurfaceInteraction(runtime, 220);
          }
          flightInputRef.current.set(
            MathUtils.clamp(strafe, -1, 1),
            MathUtils.clamp(vertical, -1, 1),
            MathUtils.clamp(forward, -1, 1),
          );
        },
        setOrbitInput: (horizontal, vertical) => {
          const runtime = runtimeRef.current;
          if (runtime?.pedestrian.enabled) {
            pedestrianInputRef.current = {
              ...pedestrianInputRef.current,
              look: MathUtils.clamp(vertical, -1, 1),
              turn: MathUtils.clamp(horizontal, -1, 1),
            };
            orbitInputRef.current.set(0, 0);
            if (Math.abs(horizontal) > 1e-6 || Math.abs(vertical) > 1e-6) {
              markSurfaceInteraction(runtime, 220);
            }
            return;
          }
          if (
            runtime &&
            (Math.abs(horizontal) > 1e-6 || Math.abs(vertical) > 1e-6)
          ) {
            markSurfaceInteraction(runtime, 220);
          }
          orbitInputRef.current.set(
            MathUtils.clamp(horizontal, -1, 1),
            MathUtils.clamp(vertical, -1, 1),
          );
        },
        setPanInput: (horizontal, vertical) => {
          const runtime = runtimeRef.current;
          if (runtime?.pedestrian.enabled) {
            panInputRef.current.set(0, 0);
            return;
          }
          if (
            runtime &&
            (Math.abs(horizontal) > 1e-6 || Math.abs(vertical) > 1e-6)
          ) {
            markSurfaceInteraction(runtime, 220);
          }
          panInputRef.current.set(
            MathUtils.clamp(horizontal, -1, 1),
            MathUtils.clamp(vertical, -1, 1),
          );
        },
        setAzimuth: (degrees) => {
          const runtime = runtimeRef.current;
          if (!runtime) {
            return;
          }
          if (runtime.pedestrian.enabled && runtime.pedestrian.state) {
            runtime.pedestrian.state = setPedestrianYaw(
              runtime.pedestrian.state,
              -MathUtils.degToRad(degrees),
            );
            runtime.pedestrian.cameraDirty = true;
            applyPedestrianCamera(runtime);
            emitPedestrianPose(runtime, true);
            notifyView(runtime, onViewChangeRef.current);
            return;
          }
          markSurfaceInteraction(runtime);
          setOrbitAngles(runtime, MathUtils.degToRad(degrees));
          notifyView(runtime, onViewChangeRef.current);
        },
        focusNavigation: () => {
          runtimeRef.current?.renderer.domElement.focus({ preventScroll: true });
        },
        setPedestrianMode: (enabled) => {
          const runtime = runtimeRef.current;
          pedestrianModeRef.current = enabled;
          flightInputRef.current.set(0, 0, 0);
          panInputRef.current.set(0, 0);
          orbitInputRef.current.set(0, 0);
          pedestrianInputRef.current = { ...PEDESTRIAN_IDLE_INPUT };
          if (!runtime) {
            return false;
          }
          if (enabled) {
            runtime.ensurePedestrianWater();
          }
          const changed = enabled
            ? activatePedestrianMode(runtime)
            : deactivatePedestrianMode(runtime);
          if (enabled) {
            // The walking button otherwise keeps focus and consumes Space as
            // a button activation, switching walking off instead of jumping.
            runtime.renderer.domElement.focus({ preventScroll: true });
          }
          if (changed) {
            emitPedestrianPose(runtime, true);
            notifyView(runtime, onViewChangeRef.current);
          }
          if (!changed) {
            emitPedestrianPose(runtime, true);
          }
          return changed;
        },
        setPedestrianFastRun: (enabled) => {
          pedestrianInputRef.current = {
            ...pedestrianInputRef.current,
            fastRun: enabled,
          };
        },
        setPedestrianSprint: (enabled) => {
          pedestrianInputRef.current = {
            ...pedestrianInputRef.current,
            sprint: enabled,
          };
        },
        setUnderside: (enabled) => {
          const runtime = runtimeRef.current;
          if (!runtime) {
            return;
          }
          if (runtime.pedestrian.enabled) {
            deactivatePedestrianMode(runtime);
            pedestrianInputRef.current = { ...PEDESTRIAN_IDLE_INPUT };
          }
          markSurfaceInteraction(runtime);
          setModelMaterialState(runtime, enabled);
          if (enabled) {
            // The old button first focused the south road-tunnel portal, so
            // the underside opened inside one bore and the wider U-/S-Bahn
            // cutaway was effectively undiscoverable. Frame the central
            // underground network from below; tunnel travel itself is manual.
            const theta = runtime.controls.getAzimuthalAngle();
            // Brandenburg Gate is where the U5 and the North-South S-Bahn
            // cross; centring just west of it puts both source routes, their
            // stations and the Tiergartentunnel in one readable cutaway.
            runtime.controls.target.set(430, -8, 360);
            const offset = new Vector3().setFromSpherical(
              new Spherical(2_150, MathUtils.degToRad(128), theta),
            );
            runtime.camera.position.copy(runtime.controls.target).add(offset);
            updateSurfaceOrbitLimit(runtime);
            runtime.controls.update();
          } else {
            runtime.controls.target.copy(DEFAULT_TARGET);
            runtime.camera.position
              .copy(DEFAULT_TARGET)
              .add(DEFAULT_CAMERA_OFFSET);
            runtime.controls.update();
          }
          notifyView(runtime, onViewChangeRef.current);
        },
        tiltBy: (degrees) => {
          const runtime = runtimeRef.current;
          if (!runtime) {
            return;
          }
          if (runtime.pedestrian.enabled && runtime.pedestrian.state) {
            runtime.pedestrian.state = lookPedestrian(
              runtime.pedestrian.state,
              0,
              MathUtils.degToRad(degrees),
            );
            runtime.pedestrian.cameraDirty = true;
            applyPedestrianCamera(runtime);
            emitPedestrianPose(runtime, true);
            notifyView(runtime, onViewChangeRef.current);
            return;
          }
          markSurfaceInteraction(runtime);
          const polar = MathUtils.clamp(
            runtime.controls.getPolarAngle() + MathUtils.degToRad(degrees),
            0.08,
            runtime.controls.maxPolarAngle,
          );
          setOrbitAngles(runtime, undefined, polar);
          const underside = cameraUnderside(runtime);
          setModelMaterialState(runtime, underside);
          notifyView(runtime, onViewChangeRef.current);
        },
        zoomBy: (factor) => {
          const runtime = runtimeRef.current;
          if (!runtime || runtime.pedestrian.enabled) {
            return;
          }
          markSurfaceInteraction(runtime);
          const scratch = runtime.navigationScratch;
          const previousCamera = scratch.previousCamera.copy(
            runtime.camera.position,
          );
          const previousTarget = scratch.previousTarget.copy(
            runtime.controls.target,
          );
          const offset = scratch.orbitOffset
            .copy(runtime.camera.position)
            .sub(runtime.controls.target);
          offset.multiplyScalar(1 / factor);
          offset.clampLength(
            runtime.controls.minDistance,
            runtime.controls.maxDistance,
          );
          runtime.camera.position.copy(runtime.controls.target).add(offset);
          reconcileMinecraftCameraRig(runtime, previousCamera, previousTarget);
          runtime.controls.update();
        },
        jumpPedestrian: (higher = false) => {
          const runtime = runtimeRef.current;
          return runtime ? triggerPedestrianJump(runtime, higher) : false;
        },
      }),
      [],
    );

    useEffect(() => {
      selectedRef.current = selectedLandmark;
      focusLandmark(selectedLandmark, false, openingLandmarkRef.current === selectedLandmark);
    }, [selectedLandmark]);

    useEffect(() => {
      const host = hostRef.current;
      if (!host) {
        return;
      }
      setPresentationReady(false);
      setWaitingForGraphics(false);
      setStartupWork(null);
      let disposed = false;
      let frame: number | null = null;
      let resizeObserver: ResizeObserver | null = null;
      const loadController = new AbortController();
      const coarsePointer = browserUsesMobileViewerProfile();
      const webglMemoryProfile = stableWebglMemoryProfile(coarsePointer);
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      let renderer: WebGLRenderer;
      try {
        renderer = new WebGLRenderer({
          antialias: webglMemoryProfile.antialias,
          // Geometry uses the composer's own depth attachment. The canvas
          // receives only the final fullscreen SMAA image and needs no depth.
          depth: false,
          powerPreference: "high-performance",
          // The viewer intentionally stops drawing once a still scene is
          // settled. Safari/iOS may discard an unpreserved WebGL backbuffer;
          // preserve it there, while other browsers can release that buffer.
          preserveDrawingBuffer: preservedBackbufferRequired(
            navigator.userAgent,
          ),
        });
      } catch (error: unknown) {
        loadController.abort();
        startupSources?.discard();
        onErrorRef.current(
          error instanceof Error
            ? `WebGL 2 konnte nicht gestartet werden: ${error.message}`
            : "WebGL 2 konnte nicht gestartet werden.",
        );
        return;
      }
      installDistrictDrawCullingV383(renderer);
      installGroundDrawCullingV383(renderer);
      renderer.outputColorSpace = SRGBColorSpace;
      renderer.toneMapping = PRESENTATION_TONE.day.toneMapping;
      renderer.toneMappingExposure = PRESENTATION_TONE.day.exposure;
      renderer.shadowMap.enabled = !coarsePointer;
      // The light and scene are static between authored mutations. Rebuilding
      // the same 1536px shadow atlas on every camera frame wasted the largest
      // desktop GPU pass and could stall integrated graphics.
      renderer.shadowMap.autoUpdate = false;
      renderer.shadowMap.needsUpdate = !coarsePointer;
      // PCF filtering removes the hard one-texel shadow crawl that otherwise
      // reads as a second outline while the camera moves across detailed roofs.
      renderer.shadowMap.type = PCFShadowMap;
      renderer.setPixelRatio(1);
      renderer.setClearColor(0xdcf3f9, 1);
      renderer.domElement.className = "three-canvas";
      renderer.domElement.tabIndex = 0;
      renderer.domElement.setAttribute("aria-label", canvasAriaLabel);
      host.append(renderer.domElement);

      const scene = new Scene();
      // The world origin is fixed. Re-composing it on every render forces a
      // full matrixWorld update even for the immutable city and park layers.
      scene.matrixAutoUpdate = false;
      scene.background = new Color(0xdcf3f9);
      scene.fog = new Fog(0xdcf3f9, 1100, 2550);
      // Day levels; setSceneLighting re-applies the per-mode rig on the
      // first frame. Kept in range on their own — no film curve compresses
      // an over-driven scene back down any more.
      const hemisphere = new HemisphereLight(0xffffff, DRAWN_LIGHT.day.ground, DRAWN_LIGHT.day.hemisphere);
      scene.add(hemisphere);
      const sun = new DirectionalLight(DRAWN_LIGHT.day.sun, DRAWN_LIGHT.day.key);
      sun.position.set(-760, 980, 720);
      sun.castShadow = !coarsePointer;
      sun.shadow.mapSize.set(1536, 1536);
      sun.shadow.camera.left = -1100;
      sun.shadow.camera.right = 1100;
      sun.shadow.camera.top = 1300;
      sun.shadow.camera.bottom = -1300;
      sun.shadow.bias = -0.00035;
      sun.shadow.normalBias = 0.018;
      scene.add(sun);
      const skyFill = new DirectionalLight(0xb6dcff, DRAWN_LIGHT.day.fill);
      skyFill.position.set(620, 430, -680);
      scene.add(skyFill);

      const camera = new PerspectiveCamera(39, 1, 0.25, worldCameraFarM(WORLD_ORBIT_BASE_DISTANCE_M));
      camera.position.copy(DEFAULT_TARGET).add(DEFAULT_CAMERA_OFFSET);
      // One compact byte target is enough for the authored flat palette. The
      // final SMAA pass below owns edge smoothing on every device, avoiding
      // renderer MSAA and two multisampled half-float targets that could
      // otherwise consume hundreds of MiB and trigger WebGL context loss.
      const composerTarget = new WebGLRenderTarget(1, 1, {
        samples: webglMemoryProfile.composerSamples,
        type: UnsignedByteType,
      });
      const composer = new EffectComposer(renderer, composerTarget);
      composer.addPass(new SpreeWaveRenderPass(scene, camera));
      // Keep one identical edge-smoothing pass during movement and at rest.
      // Navigation must not trade authored detail for a faster blurry frame.
      const smaaPass = new SMAAPass();
      configureSmaaEdgeTarget(smaaPass, renderer);
      smaaPass.enabled = true;
      // This is the final pass and writes directly to the canvas. Swapping
      // afterward made RenderPass alternate between two full-size city
      // framebuffers even though the second image was never consumed.
      // Keep the same scene input, SMAA shaders, precision and resolution.
      smaaPass.needsSwap = false;
      composer.addPass(smaaPass);
      // All three programs are required by the first frame in every mode.
      // The pass still owns its 1×1 construction targets here. Queue its
      // driver links while the city arrives, including on touch devices.
      if (!document.hidden) queueOpeningSmaaProgramsV383(renderer,camera,smaaPass);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.copy(DEFAULT_TARGET);
      // Direct orbiting stops on the exact pointer-up frame. OrbitControls'
      // exponential damping kept changing the camera by sub-pixel amounts for
      // several seconds after the visitor had stopped, so dense ink appeared
      // to flicker in an otherwise still view. Touch panning keeps its bounded
      // custom momentum below; mouse/pen rotation remains strictly 1:1.
      controls.enableDamping = false;
      controls.zoomToCursor = true;
      controls.rotateSpeed = 1.45;
      controls.zoomSpeed = 1.38;
      controls.panSpeed = 1.5;
      controls.minDistance = CAMERA_TARGET_CROSSING_MIN_M;
      controls.maxDistance = WORLD_ORBIT_BASE_DISTANCE_M;
      controls.minPolarAngle = 0.06;
      controls.maxPolarAngle = Math.PI - 0.06;
      controls.screenSpacePanning = true;
      controls.mouseButtons = THREE_MOUSE_GESTURE_SETTINGS;
      controls.touches = { ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_ROTATE };
      controls.update();

      const marker = createSelectionMarker();
      marker.visible = false;
      scene.add(marker);
      const signatures = new Group();
      signatures.name = "Dimensioned architectural signatures";
      // This fixed identity wrapper must not force all immutable landmark
      // descendants to recompute their world matrices on every render pass.
      signatures.matrixAutoUpdate = false;
      scene.add(signatures);
      const potsdamerTrafficTower = createPotsdamerTrafficTower(undefined, { mobileLike: coarsePointer });
      signatures.add(potsdamerTrafficTower);
      const civicDetails = new Group();
      civicDetails.name = "Pending civic landmark details";
      scene.add(civicDetails);
      const centralDetails = new Group();
      centralDetails.name = "Pending central transit and civic details";
      scene.add(centralDetails);
      const monuments = new Group();
      monuments.name = "Verified memorial detail models";
      scene.add(monuments);
      const culturalDetails = new Group();
      culturalDetails.name = "Pending cultural and Spree details";
      scene.add(culturalDetails);
      const parkDetails = new Group();
      parkDetails.name = "Pending OSM park details";
      scene.add(parkDetails);
      const cityStaffage = new Group();
      cityStaffage.name = "Sparse city life presentation layer";
      scene.add(cityStaffage);
      const tramCatenary = new Group();
      tramCatenary.name = "Mapped tram overhead layer";
      scene.add(tramCatenary);
      const undergroundNetwork = new Group();
      undergroundNetwork.name = "Underground passenger cutaway layer";
      undergroundNetwork.visible = false;
      scene.add(undergroundNetwork);
      const rain = createModerateRain(coarsePointer);
      scene.add(rain.group);
      const snowstorm = createSnowstorm(coarsePointer);
      scene.add(snowstorm.group);
      const schwellenraumPraesentation = createDeferredSchwellenraumRoot(
        "Deferred Schwellenraum light presentation",
      );
      scene.add(schwellenraumPraesentation);
      const schwellenraumInteriors = createDeferredSchwellenraumRoot(
        "Deferred Schwellenraum accessible architecture",
      );
      scene.add(schwellenraumInteriors);
      let startupWorkFrameV309: number | null = null;
      let pendingStartupWorkV309: StartupWorkV309 | null = null;
      const runtime: Runtime = {
        camera,
        centralDetails,
        cityStaffage,
        civicDetails,
        coarsePointer,
        composer,
        controls,
        culturalDetails,
        disposed: false,
        floodWater: null,
        floodDepth: floodDepthRef.current,
        floodElapsedSeconds: 0,
        floodLastFrameAt: 0,
        focusCameraByName: new Map(),
        hemisphere,
        interactionUntil: 0,
        landmarkByName: new Map(),
        marker,
        markerTimer: null,
        navigationScratch: {
          applied: new Vector3(),
          boundedRequest: new Vector3(),
          boundedTarget: new Vector3(),
          delta: new Vector3(),
          flightCollision: createSchwellenraumFlightScratch(),
          heading: new Vector3(),
          minecraftPreviousRig: {
            camera: new Vector3(),
            target: new Vector3(),
          },
          minecraftProposedRig: {
            camera: camera.position,
            target: controls.target,
          },
          minecraftRigCollision: createMinecraftHeroCameraRigScratch(),
          orbitOffset: new Vector3(),
          orbitSpherical: new Spherical(),
          previousCamera: new Vector3(),
          previousTarget: new Vector3(),
          right: new Vector3(),
          up: new Vector3(),
          zoom: createScreenAnchoredZoomScratch(),
        },
        minecraftMaterialState: createMinecraftMaterialState(),
        minecraftLootBoxes: null,
        minecraftMobs: null,
        monuments,
        potsdamerTrafficTower,
        schwellenraumContentReady: false,
        schwellenraumInteriors,
        schwellenraumPraesentation,
        schwellenraumWorldDetailsInstaller: null,
        berlinerEnsembleRoofSignElapsedSeconds: 0.9,
        berlinerEnsembleRoofSignLastFrameAt: 0,
        berlinerEnsembleRoofSignTargets: [],
        europaCenterStarTargets: [],
        europaCenterStarElapsedSeconds: 0.9,
        europaCenterStarLastFrameAt: 0,
        schwellenraumFlagElapsedSeconds: 0.9,
        schwellenraumLastFlagFrameAt: 0,
        schwellenraumLastPariserPlatzFrameAt: 0,
        schwellenraumLastWaterFrameAt: 0,
        schwellenraumLastTowerSteamFrameAt: 0,
        schwellenraumTowerSteamElapsedSeconds: SCHWELLENRAUM_TOWER_STEAM_INITIAL_TIME,
        schwellenraumTowerSteam: null,
        schwellenraumMovingFlagCount: 0,
        civicWindFlagTargets: [],
        schwellenraumPariserPlatzElapsedSeconds:
          PARISER_PLATZ_ENTITY_INITIAL_TIME_SECONDS,
        schwellenraumPariserPlatzLoop: null,
        schwellenraumWaterElapsedSeconds:
          SCHWELLENRAUM_WATER_INITIAL_TIME_SECONDS,
        schwellenraumWaterLightCount: 0,
        schwellenraumMovingRootsScratch: [],
        schwellenraumWaterRootsScratch: [],
        parkDetails,
        pedestrian: {
          recoveryHistory: createPedestrianRecoveryHistory(),
          cameraDirty: false,
          enabled: false,
          environment: null,
          requested: pedestrianModeRef.current,
          savedFov: camera.fov,
          savedNear: camera.near,
          savedPose: null,
          savedUnderside: false,
          state: null,
        },
        presentationReady: false,
        navigationRestored: false,
        openingDetailReady: initialNavigationRef.current !== null || openingLandmarkRef.current !== "Berliner Philharmonie",
        openingGalleryRequired: (initialWalkingStartRef.current ||
          (initialFlightStartRef.current && initialFlightViewRef.current.landmarkName === "Neue Nationalgalerie")) && initialNavigationRef.current === null,
        openingWalkingPending: initialWalkingStartRef.current && initialNavigationRef.current === null,
        notifyPresentationReady: () => {
          if (disposed) {
            return;
          }
          setPresentationReady(true);
          onReadyRef.current();
        },
        rain,
        reducedMotion,
        precipitationEnabled: precipitationEnabledRef.current,
        loadSignal: loadController.signal,
        mobileConstruction: coarsePointer ? createMobileConstructionTasks(yieldStartupWork, loadController.signal, !document.hidden) : undefined,
        reportWorldFailure: () => {
          if (runtime.disposed || runtime.worldFailureReported) return;
          runtime.worldFailureReported = true;
          onErrorRef.current(
            "Die prozedurale 3D-Welt konnte nicht stabil geladen werden.",
          );
        },
        ensurePedestrianWater: () => undefined,
        worldFailureReported: false,
        contextLost: false,
        progressiveWorldBatches: [],
        progressiveWorldMessages: [],
        progressiveWorldState: "idle",
        reportStartupWork: (() => {
          let last: StartupWorkV309 | undefined;
          let lastPosition = -1;
          return (work: StartupWorkV309) => {
            if (disposed || Boolean(work.native) !== (lightingModeRef.current === "minecraft")) return;
            const position = startupWorkPositionV309(work);
            if (work.phase === last?.phase && work.native === last.native && position === lastPosition) return;
            pendingStartupWorkV309 = work;
            if (startupWorkFrameV309 !== null) return;
            startupWorkFrameV309 = window.requestAnimationFrame(() => {
              startupWorkFrameV309 = null;
              const pending = pendingStartupWorkV309;
              pendingStartupWorkV309 = null;
              if (disposed || !pending || Boolean(pending.native) !== (lightingModeRef.current === "minecraft")) return;
              last = pending;
              lastPosition = startupWorkPositionV309(pending);
              // Commit only a visible change, after a real work checkpoint.
              flushSync(() => setStartupWork(pending));
            });
          };
        })(),
        startDeferredDetails: () => undefined,
        snowstorm,
        renderer,
        renderInvalidated: true,
        shadowInvalidated: true,
        scene,
        sceneRootUrl: new URL(".", new URL(sceneUrl, window.location.href)),
        signatures,
        skyFill,
        sun,
        tunnel: new Group(),
        cameraInsideTunnel: false,
        tunnelPortals: new Group(),
        tunnelInteriorAt: null,
        tunnelPoints: null,
        tunnelPortalCourse: null,
        tunnelPortalInteriorVisible: false,
        tramCatenary,
        isoWorld: null,
        isoWorldState: "idle",
        inkLineMaterials: new Set(),
        inkLineObjects: [],
        fineDetailObjects: [],
        fineDetailVisible: true,
        microDetailObjects: [],
        microDetailVisible: false,
        farZoomAntiFlickerDistanceM: Number.NaN,
        farZoomAntiFlickerFovDegrees: Number.NaN,
        farZoomAntiFlickerViewportHeightPx: Number.NaN,
        farZoomAntiFlickerCameraPosition: new Vector3(
          Number.NaN, Number.NaN, Number.NaN,
        ),
        focusedCameraFov: null,
        voxelWorld: null,
        voxelWorldState: "idle",
        lightingMode: lightingModeRef.current,
        nightLightsOn: nightLightsOnRef.current,
        underside: false,
        undergroundNetwork,
        underwater: false,
        aboveWaterAppearance: null,
      };
      runtimeRef.current = runtime;
      const tiergartenArrival = runtime.sceneRootUrl.pathname.endsWith("/mesh/regierungsviertel/")
        ? createTiergartenTreeArrivalV379(scene, runtime.coarsePointer) : undefined;
      const treeArrivalState = { native:false, hidden:false, nativeComplete:false, drawnComplete:false, legacyDrawn:false, snow:false };
      let earlyEasternStand: Object3D | undefined;
      if (runtime.sceneRootUrl.pathname.endsWith("/mesh/regierungsviertel/")) {
        runtime.districtContext = createDistrictContext(() => { runtime.renderInvalidated = true; });
        runtime.districtContext.setMode(runtime.lightingMode);
        runtime.districtContext.root.visible = !runtime.underside;
        scene.add(runtime.districtContext.root);
      }
      runtime.pergamonReveal = createPergamonReveal({
        scene, camera, canvas: renderer.domElement, reducedMotion,
        initiallyRevealed: pergamonRevealed, onChange: onPergamonRevealChange,
        invalidate: () => { setEnvironmentalPresentation(runtime); invalidateScenePresentation(runtime); },
        disposeObject: (root) => disposeObject3D(runtime, root),
        onError: (error) => {
          console.warn("Pergamon altar could not be opened", error);
          onWarningRef.current("Pergamon altar could not be opened. Please try again.");
        },
      });
      const frameReichstagSectionV319 = (view: ReichstagSectionViewV319) => {
        if (runtime.pedestrian.enabled) return;
        const framing = reichstagSectionCameraV319(view);
        camera.position.set(...framing.eye); controls.target.set(...framing.target);
        camera.fov = framing.fov; camera.updateProjectionMatrix(); controls.update();
      };
      runtime.reichstagSectionV319 = createReichstagSectionV319({
        scene, camera, canvas: renderer.domElement, renderer,
        initiallyOpen: reichstagSectionOpen,
        initialView: reichstagSectionView,
        onViewChange: view => { setSectionViewV319(view); onReichstagSectionViewChange?.(view); frameReichstagSectionV319(view); },
        ready: () => parliamentWorldReadyV295(runtime) && !runtime.pedestrian.enabled,
        native: () => voxelModeActive(runtime),
        floodMaterial: () => runtime.floodWater?.material,
        presentRooms: root => applyLightingToRoot(root, runtime.lightingMode, runtime.nightLightsOn),
        createRooms: native => {
          const rooms = createReichstagSectionRoomsV319(native);
          markAuthoredFlatUnlit(rooms);
          applyLightingToRoot(rooms, runtime.lightingMode, runtime.nightLightsOn);
          runtime.gpuResidency?.enqueue(rooms); runtime.geometryResidency?.enqueue(rooms);
          return rooms;
        },
        disposeObject: root => disposeObject3D(runtime, root),
        onChange: open => {
          setSectionOpenV318(open); onReichstagSectionChange?.(open);
          if (open) frameReichstagSectionV319(runtime.reichstagSectionV319!.view);
        },
        invalidate: () => { setEnvironmentalPresentation(runtime); invalidateScenePresentation(runtime); },
      });
      const pergamonGesture = new PergamonRevealGesture();
      // Every device retires only unused offscreen GPU copies. The identical
      // CPU arrays remain available for the next draw; visible detail is never
      // budget-capped. Install observers before desktop speculative warmup.
      if (coarsePointer) interleaveStaticGeometry(scene);
      runtime.gpuResidency = createSceneGpuResidency(renderer, camera);
      runtime.geometryResidency = createSceneGeometryGpuResidency(renderer, camera,{reservedBytes:()=>{let bytes=(runtime.surroundingCity?.residentMaskBytesV326??0)+(runtime.districtContext?.textureBytes??0);for(const access of runtime.coreUbahnV326?.values()??[])bytes+=access.residentMaskBytes;return bytes;}});
      runtime.gpuResidency.enqueue(scene);
      runtime.geometryResidency.enqueue(scene);
      if (!coarsePointer) {
        runtime.gpuWarmup = createSceneGpuWarmup(renderer, scene, camera, {
          viewLocal: true,
          invalidateAfterPreparation: () => { runtime.renderInvalidated = true; },
        });
      }
      const cityContext = renderer.getContext();
      const cityFrames = "fenceSync" in cityContext ? createCityFrameSubmission(cityContext) : undefined;
      if (cityFrames) {
        // On desktop, let an idle GPU keep both producers running. Apply the
        // existing bounded mobile gate when a previous draw is still in flight.
        runtime.progressiveUploadPacer = createProgressiveUploadPacer(
          cityFrames, undefined, coarsePointer ? undefined : () => cityFrames.deferWarmup());
      }
      // Only a different view may use the second GPU slot. A deferred frame
      // retains its invalidation, including at a still camera as details arrive.
      const submittedPosition = camera.position.clone();
      const submittedRotation = camera.quaternion.clone();
      const submittedProjection = camera.projectionMatrix.clone();
      const submittedRoadClip = runtime.progressiveUploadPacer ? new Matrix4() : undefined;
      let submittedMode: typeof runtime.lightingMode | undefined;
      let gpuWarmupTimer: number | null = null;
      let gpuWarmupInteractionUntil = 0;
      runtime.scheduleGpuWarmup = () => {
        if (disposed || runtime.contextLost || document.hidden || !activeRef.current || runtime.columbiahalleV257?.entered ||
          gpuWarmupTimer !== null || !runtime.gpuWarmup?.pending) return;
        gpuWarmupTimer = window.setTimeout(() => {
          gpuWarmupTimer = null;
          if (disposed || runtime.contextLost || document.hidden || !activeRef.current || runtime.columbiahalleV257?.entered) return;
          // Ordinary rendering always uploads visible data. Speculative
          // preparation should use pauses, not compete with a held joystick.
          if (performance.now() < gpuWarmupInteractionUntil || browserInputPending() || cityFrames?.deferWarmup()) {
            runtime.scheduleGpuWarmup?.();
            return;
          }
          try {
            runtime.gpuWarmup?.warmNext();
          } catch (error: unknown) {
            // First-view preparation is optional; an upload error must not
            // replace the ordinary renderer's existing recovery behavior.
            runtime.gpuWarmup?.dispose();
            runtime.gpuWarmup = undefined;
            if (import.meta.env.DEV) console.warn("GPU preparation stopped", error);
          }
          runtime.scheduleGpuWarmup?.();
        }, 16);
      };
      if (lightingModeRef.current === "schwellenraum") {
        ensureSchwellenraumContent(runtime);
      }
      setSceneLighting(
        runtime,
        lightingModeRef.current,
        nightLightsOnRef.current,
      );
      if (initialNavigationRef.current) {
        restoreNavigationSnapshot(runtime, initialNavigationRef.current);
        runtime.navigationRestored = true;
        runtime.marker.visible = false;
        setModelMaterialState(runtime, runtime.underside);
        setEnvironmentalPresentation(runtime);
        applyPedestrianCamera(runtime);
        notifyView(runtime, onViewChangeRef.current);
      } else if (initialFlightStartRef.current) {
        runtime.camera.position.fromArray(initialFlightViewRef.current.pose.position);
        runtime.controls.target.fromArray(initialFlightViewRef.current.pose.target);
        runtime.focusedCameraFov = initialFlightViewRef.current.fov;
        runtime.camera.fov = initialFlightViewRef.current.fov;
        runtime.camera.updateProjectionMatrix();
        runtime.camera.lookAt(runtime.controls.target);
        runtime.camera.updateMatrixWorld();
        runtime.marker.visible = false;
      } else if (initialWalkingStartRef.current) {
        runtime.camera.position.fromArray(GALLERY_STARTUP_V220.position);
        runtime.controls.target.fromArray(GALLERY_STARTUP_V220.target);
        runtime.camera.lookAt(runtime.controls.target);
        runtime.camera.updateMatrixWorld();
        runtime.marker.visible = false;
      }

      // The parent may apply the shared URL before this lazy viewer mounts.
      // Use the actual initial flight and its selected destination here. The
      // transient focus ref is also cleared by later interactive camera moves.
      const linkedPlace = initialFlightStartRef.current && initialNavigationRef.current === null &&
        selectedRef.current === initialFlightViewRef.current.landmarkName ? selectedRef.current : null;
      if (linkedPlace && isSurveyedOpeningV378(linkedPlace)) {
        const {x,z} = runtime.controls.target;
        const {required,meshName,waitForAll} = openingSiteOwnerV379(linkedPlace,x,z);
        const opening: NonNullable<Runtime["openingPlaceV378"]> = {
          name: linkedPlace, x, z, required, meshName, waitForAll, seen: new Set(), settled: false,
        };
        runtime.openingPlaceV378 = opening;
        startSurroundingCity(runtime, "opening");
        if (linkedPlace === "Schloss Tegel") {
          void import("./WestLakesV194").then(({createOpeningCastleV378})=>{
            if (runtime.disposed || runtime.loadSignal.aborted || runtime.outerThinOutlines) return;
            opening.createCastle = createOpeningCastleV378;
            showOpeningCastleV378(runtime,runtime.lightingMode);
            notifyPresentationReadyWhenPossible(runtime);
          }).catch(error=>{if (!runtime.disposed) console.warn("Berlin opening castle:",error);});
        }
      }

      type TouchPoint = { x: number; y: number };
      type TwoFingerGesture = {
        center: TouchPoint;
        distance: number;
      };
      const touchPoints = new Map<number, TouchPoint>();
      let customTouchGestureActive = false;
      const currentTwoFingerGesture: TwoFingerGesture = {
        center: { x: 0, y: 0 },
        distance: 1,
      };
      const previousTwoFingerGestureStorage: TwoFingerGesture = {
        center: { x: 0, y: 0 },
        distance: 1,
      };
      let previousTwoFingerGesture: TwoFingerGesture | null = null;
      // Gesture lock ("jeder Blödmann sofort bedienen"): a two-finger
      // gesture is EITHER a pan OR a zoom, decided once with hysteresis
      // and held until the fingers lift. Mixing the two on every move
      // made panning zoom whenever the finger distance jittered.
      let twoFingerMode: "undecided" | "pan" | "zoom" = "undecided";
      const twoFingerStartStorage: TwoFingerGesture = {
        center: { x: 0, y: 0 },
        distance: 1,
      };
      let twoFingerStart: TwoFingerGesture | null = null;
      const twoFingerTravel = { panTravel: 0, pinchTravel: 0 };
      let signedPinchDolly: SignedPinchDolly | null = null;
      // Pan momentum: finger velocity at release keeps the map gliding
      // with an exponential ease-out (decayPanMomentum).
      const panVelocity = { x: 0, y: 0 };
      let panVelocitySampleAt = performance.now();
      const panMomentum = { x: 0, y: 0 };
      const panFlightScratch = { forward: 0, strafe: 0 };
      // Browsers do not reliably synthesise dblclick on a touch-action:none
      // canvas. Completed taps are tracked separately for orbit zoom and the
      // pedestrian jump so switching modes cannot replay a stale gesture.
      let lastViewerTapAt = 0;
      let lastViewerTapX = 0;
      let lastViewerTapY = 0;
      let lastPedestrianTap: PedestrianTouchTap | null = null;
      const currentThreeFingerCenter: TouchPoint = { x: 0, y: 0 };
      const previousThreeFingerCenterStorage: TouchPoint = { x: 0, y: 0 };
      let previousThreeFingerCenter: TouchPoint | null = null;
      let controlsInteracting = false;
      let directControlChanged = false;
      const lastDirectControlCamera = camera.position.clone();
      const lastDirectControlTarget = controls.target.clone();
      let touchInteracting = false;
      let touchGesturePending = false;
      let lastTouchActivityAt = Number.NEGATIVE_INFINITY;
      let pedestrianLookPointer: {
        cancelled: boolean;
        id: number;
        maxTravelPx: number;
        pointerType: string;
        startedAt: number;
        startX: number;
        startY: number;
        x: number;
        y: number;
      } | null = null;
      const pendingFrameNavigation = {
        lookX: 0,
        lookY: 0,
        pedestrianForward: 0,
        trackpadX: 0,
        trackpadY: 0,
        zoomLog: 0,
        zoomX: 0,
        zoomY: 0,
      };
      let lastSafeCameraPose = captureCameraPose(camera, controls.target);
      let appliedWidth = 0;
      let appliedHeight = 0;
      let appliedPixelRatio = 0;
      let pendingViewport: { width: number; height: number; pixelRatio: number } | null = null;
      if (runtime.progressiveUploadPacer) runtime.outsideCurrentRoadView = (root, id) => {
        if (!runtime.firstCityFrameRendered || !runtime.presentationReady || runtime.contextLost || document.hidden ||
            runtime.lightingMode !== "day" || submittedMode !== "day" || runtime.underside || runtime.columbiahalleV257?.entered ||
            pendingViewport || renderer.xr.isPresenting || renderer.shadowMap.enabled || scene.overrideMaterial ||
            root.parent !== runtime.isoWorld || runtime.isoWorld?.parent !== scene ||
            !submittedRoadClip || !outsideRestoredAsphalt(root, id, camera, submittedRoadClip)) return false;
        // No line-order, distance-fade, rotating sign or preview ownership
        // changes are implied by a plain road. Preserve unrelated dirty work.
        return [root, root.children[0]].every(part => !FINE_DETAIL_LAYER_NAMES.includes(part.name) &&
          !MICRO_DETAIL_LAYER_NAMES.includes(part.name) && !isBerlinerEnsembleRoofSignTarget(part) && !isEuropaCenterStarTarget(part));
      };
      const resize = (force = false) => {
        const bounds = host.getBoundingClientRect();
        if (bounds.width < 1 || bounds.height < 1) {
          return;
        }
        const { width, height } = stableViewportSize(
          bounds.width,
          bounds.height,
        );
        const pixelRatio = renderPixelRatio({
          coarsePointer,
          devicePixelRatio: window.devicePixelRatio,
          height,
          width,
        });
        if (
          !force &&
          width === appliedWidth &&
          height === appliedHeight &&
          pixelRatio === appliedPixelRatio
        ) {
          pendingViewport = null;
          // Re-applying the same size still reallocates the composer's render
          // targets, which costs a frame. Nothing changed, so do nothing.
          return;
        }
        // Resizing a WebGL canvas clears its existing image immediately.
        // Queue the new size until the same task that draws its replacement.
        pendingViewport = { width, height, pixelRatio };
        runtime.renderInvalidated = true;
      };
      const applyPendingViewport = () => {
        if (!pendingViewport) return;
        const { width, height, pixelRatio } = pendingViewport;
        pendingViewport = null;
        appliedWidth = width;
        appliedHeight = height;
        appliedPixelRatio = pixelRatio;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        // Atomically change all three dimensions: setPixelRatio also resizes,
        // so separate calls briefly create an unnecessary intermediate size.
        renderer.setDrawingBufferSize(width, height, pixelRatio);
        // Composer stays at its initial ratio of 1; supply the exact physical
        // dimensions once instead of resizing each target/pass twice.
        composer.setSize(width * pixelRatio, height * pixelRatio);
        runtime.renderInvalidated = true;
      };
      const copyTwoFingerGesture = (
        target: TwoFingerGesture,
        source: TwoFingerGesture,
      ): TwoFingerGesture => {
        target.center.x = source.center.x;
        target.center.y = source.center.y;
        target.distance = source.distance;
        return target;
      };
      const twoFingerGesture = (): TwoFingerGesture | null => {
        const points = touchPoints.values();
        const first = points.next().value as TouchPoint | undefined;
        const second = points.next().value as TouchPoint | undefined;
        if (!first || !second) {
          return null;
        }
        const dx = second.x - first.x;
        const dy = second.y - first.y;
        currentTwoFingerGesture.center.x = (first.x + second.x) / 2;
        currentTwoFingerGesture.center.y = (first.y + second.y) / 2;
        currentTwoFingerGesture.distance = Math.max(1, Math.hypot(dx, dy));
        return currentTwoFingerGesture;
      };
      const threeFingerCenter = (): TouchPoint | null => {
        if (touchPoints.size < 3) return null;
        let x = 0;
        let y = 0;
        for (const point of touchPoints.values()) {
          x += point.x;
          y += point.y;
        }
        currentThreeFingerCenter.x = x / touchPoints.size;
        currentThreeFingerCenter.y = y / touchPoints.size;
        return currentThreeFingerCenter;
      };
      const storeThreeFingerCenter = (source: TouchPoint): TouchPoint => {
        previousThreeFingerCenterStorage.x = source.x;
        previousThreeFingerCenterStorage.y = source.y;
        return previousThreeFingerCenterStorage;
      };
      const zoomAtClientPoint = (
        x: number,
        y: number,
        factor: number,
      ): void => {
        const rect = renderer.domElement.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) {
          return;
        }
        const ndcX = ((x - rect.left) / rect.width) * 2 - 1;
        const ndcY = -((y - rect.top) / rect.height) * 2 + 1;
        const previousCamera = runtime.navigationScratch.previousCamera.copy(
          camera.position,
        );
        const previousTarget = runtime.navigationScratch.previousTarget.copy(
          controls.target,
        );
        zoomCameraAtScreenPoint(
          camera,
          controls.target,
          ndcX,
          ndcY,
          factor,
          controls.minDistance,
          controls.maxDistance,
          undefined,
          runtime.navigationScratch.zoom,
        );
        reconcileMinecraftCameraRig(runtime, previousCamera, previousTarget);
      };
      const clickTeleportRaycaster = new Raycaster();
      clickTeleportRaycaster.far = PEDESTRIAN_CLICK_TELEPORT_FAR_M;
      const clickTeleportNdc = new Vector2();
      const teleportPedestrianToClientPoint = (point: {
        x: number;
        y: number;
      }): boolean => {
        const environment = runtime.pedestrian.environment;
        const currentState = runtime.pedestrian.state;
        if (!runtime.pedestrian.enabled || !environment || !currentState || runtime.hbfStationV291?.liftRide) {
          return false;
        }
        const rect = renderer.domElement.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) {
          return false;
        }
        clickTeleportNdc.set(
          ((point.x - rect.left) / rect.width) * 2 - 1,
          -((point.y - rect.top) / rect.height) * 2 + 1,
        );
        clickTeleportRaycaster.setFromCamera(clickTeleportNdc, camera);
        const intersections = clickTeleportRaycaster.intersectObjects(
          runtime.scene.children,
          true,
        );
        for (const intersection of intersections) {
          if (
            !objectAndAncestorsVisible(intersection.object) ||
            objectHasAncestor(intersection.object, runtime.marker) ||
            objectNameMatchesAnyAncestor(
              intersection.object,
              PEDESTRIAN_CLICK_TELEPORT_IGNORED_NAME_PARTS,
            )
          ) {
            continue;
          }
          const { x, y, z } = intersection.point;
          if (
            !Number.isFinite(x) ||
            !Number.isFinite(y) ||
            !Number.isFinite(z) ||
            x < environment.bounds.minX ||
            x > environment.bounds.maxX ||
            z < environment.bounds.minZ ||
            z > environment.bounds.maxZ
          ) {
            continue;
          }
          const targetGround =
            environment.resolveGround?.(x, z, currentState.groundLayer, y) ??
            (() => {
              const groundY = environment.groundAt(x, z);
              return groundY === null
                ? null
                : ({
                    insideTunnel: false,
                    layer: "surface",
                    y: groundY,
                  } as const);
            })();
          if (targetGround === null) {
            continue;
          }
          const nextState = createPedestrianState(environment, {
            groundYHint: y,
            pitch: currentState.pitch,
            x,
            yaw: currentState.yaw,
            z,
          });
          if (
            pedestrianPointIsBlocked(
              nextState.x,
              nextState.z,
              nextState.groundY,
              environment.obstacles,
              environment,
            ) ||
            (nextState.groundLayer === "surface" &&
              pedestrianPointIsWater(
                nextState.x,
                nextState.z,
                environment.water,
              ))
          ) {
            continue;
          }
          const wasInsideTunnel = currentState.insideTunnel;
          runtime.pedestrian.state = nextState;
          runtime.pedestrian.cameraDirty = true;
          if (nextState.insideTunnel !== wasInsideTunnel) {
            syncPedestrianTunnelPresentation(runtime, nextState.insideTunnel);
          }
          applyPedestrianCamera(runtime);
          return true;
        }
        return false;
      };
      const resetPendingFrameNavigation = (): void => {
        pendingFrameNavigation.lookX = 0;
        pendingFrameNavigation.lookY = 0;
        pendingFrameNavigation.pedestrianForward = 0;
        pendingFrameNavigation.trackpadX = 0;
        pendingFrameNavigation.trackpadY = 0;
        pendingFrameNavigation.zoomLog = 0;
      };
      const frameNavigationPending = (): boolean =>
        Math.abs(pendingFrameNavigation.lookX) > 1e-6 ||
        Math.abs(pendingFrameNavigation.lookY) > 1e-6 ||
        Math.abs(pendingFrameNavigation.pedestrianForward) > 1e-6 ||
        Math.abs(pendingFrameNavigation.trackpadX) > 1e-6 ||
        Math.abs(pendingFrameNavigation.trackpadY) > 1e-6 ||
        Math.abs(pendingFrameNavigation.zoomLog) > 1e-6;
      const applyPendingFrameNavigation = (): boolean => {
        if (!frameNavigationPending()) return false;
        let moved = false;
        if (runtime.pedestrian.enabled && runtime.pedestrian.state) {
          let lookMoved = false;
          if (
            Math.abs(pendingFrameNavigation.lookX) > 1e-6 ||
            Math.abs(pendingFrameNavigation.lookY) > 1e-6
          ) {
            runtime.pedestrian.state = lookPedestrian(
              runtime.pedestrian.state,
              pendingFrameNavigation.lookX * 0.0048,
              -pendingFrameNavigation.lookY * 0.0044,
            );
            runtime.pedestrian.cameraDirty = true;
            moved = true;
            lookMoved = true;
          }
          let wheelMoved = false;
          if (Math.abs(pendingFrameNavigation.pedestrianForward) > 1e-6) {
            wheelMoved = nudgePedestrian(
              runtime,
              0,
              pendingFrameNavigation.pedestrianForward,
            );
            moved = wheelMoved || moved;
          }
          if (lookMoved && !wheelMoved) applyPedestrianCamera(runtime);
        } else {
          if (
            Math.abs(pendingFrameNavigation.trackpadX) > 1e-6 ||
            Math.abs(pendingFrameNavigation.trackpadY) > 1e-6
          ) {
            const { strafe, forward } = twoFingerPanFlight(
              pendingFrameNavigation.trackpadX,
              pendingFrameNavigation.trackpadY,
              undefined,
              panFlightScratch,
            );
            flyCameraRigAlongViewHeading(runtime, strafe, forward);
            moved = true;
          }
          if (Math.abs(pendingFrameNavigation.zoomLog) > 1e-6) {
            zoomAtClientPoint(
              pendingFrameNavigation.zoomX,
              pendingFrameNavigation.zoomY,
              Math.exp(pendingFrameNavigation.zoomLog),
            );
            moved = true;
          }
          if (moved) controls.update();
        }
        resetPendingFrameNavigation();
        if (moved) markSurfaceInteraction(runtime, 220);
        return moved;
      };
      let trackpadPanSequenceUntil = Number.NEGATIVE_INFINITY;
      let wheelEndNotifyAt = Number.POSITIVE_INFINITY;
      const onWheelNavigation = (event: WheelEvent): void => {
        event.preventDefault();
        event.stopImmediatePropagation();
        renderer.domElement.focus({ preventScroll: true });
        if (runtime.pedestrian.enabled) {
          const forward = pedestrianWheelForwardInput(event);
          if (Math.abs(forward) > 1e-6) {
            pendingFrameNavigation.pedestrianForward =
              accumulateBoundedFrameDelta(
                pendingFrameNavigation.pedestrianForward,
                forward,
                1,
              );
            markSurfaceInteraction(runtime, 220);
          }
          return;
        }
        const now = performance.now();
        const intent = wheelNavigationIntent(
          event,
          now < trackpadPanSequenceUntil,
        );
        panMomentum.x = 0;
        panMomentum.y = 0;
        if (intent === "mouse-wheel-zoom") {
          const factor = wheelZoomFactor(event);
          if (factor !== 1) {
            pendingFrameNavigation.zoomLog = accumulateBoundedFrameDelta(
              pendingFrameNavigation.zoomLog,
              Math.log(factor),
              Math.log(2.2),
            );
          }
          pendingFrameNavigation.zoomX = event.clientX;
          pendingFrameNavigation.zoomY = event.clientY;
        } else if (intent === "trackpad-pinch") {
          const factor = MathUtils.clamp(
            Math.exp(-event.deltaY * 0.021),
            0.74,
            1.34,
          );
          pendingFrameNavigation.zoomLog = accumulateBoundedFrameDelta(
            pendingFrameNavigation.zoomLog,
            Math.log(factor),
            Math.log(2.2),
          );
          pendingFrameNavigation.zoomX = event.clientX;
          pendingFrameNavigation.zoomY = event.clientY;
        } else {
          trackpadPanSequenceUntil = now + 180;
          // Pixel wheel deltas run opposite to physical finger travel under
          // natural scrolling. Invert them before applying the same direct-
          // manipulation contract as a two-finger touch pan.
          pendingFrameNavigation.trackpadX = accumulateBoundedFrameDelta(
            pendingFrameNavigation.trackpadX,
            -event.deltaX,
            480,
          );
          pendingFrameNavigation.trackpadY = accumulateBoundedFrameDelta(
            pendingFrameNavigation.trackpadY,
            -event.deltaY,
            480,
          );
        }
        markSurfaceInteraction(runtime);
        // High-resolution trackpads may emit hundreds of wheel events per
        // second. One RAF-owned deadline avoids allocating and cancelling a
        // browser timer for every event while preserving the settled view.
        wheelEndNotifyAt = now + 180;
      };
      const onPointerDown = (event: PointerEvent) => {
        pergamonGesture.down(event.pointerId, event.clientX, event.clientY,
          performance.now(), event.button === 0 && event.isPrimary);
        panMomentum.x = 0;
        panMomentum.y = 0;
        if (runtime.pedestrian.enabled) {
          if (
            pedestrianLookPointer ||
            (event.pointerType !== "touch" && event.button !== 0)
          ) {
            if (event.pointerType === "touch") {
              lastPedestrianTap = null;
              if (pedestrianLookPointer) {
                pedestrianLookPointer.cancelled = true;
              }
            }
            return;
          }
          event.preventDefault();
          event.stopImmediatePropagation();
          if (event.pointerType === "touch") {
            lastTouchActivityAt = performance.now();
          }
          renderer.domElement.focus({ preventScroll: true });
          try {
            renderer.domElement.setPointerCapture?.(event.pointerId);
          } catch {
            // Some WebKit and synthetic pointer sequences reject capture even
            // though the pointerdown itself is valid. Looking still works
            // while the pointer remains over the canvas.
          }
          pedestrianLookPointer = {
            cancelled: false,
            id: event.pointerId,
            maxTravelPx: 0,
            pointerType: event.pointerType,
            startedAt: performance.now(),
            startX: event.clientX,
            startY: event.clientY,
            x: event.clientX,
            y: event.clientY,
          };
          controlsInteracting = true;
          touchInteracting = event.pointerType === "touch";
          markSurfaceInteraction(runtime);
          return;
        }
        lastPedestrianTap = null;
        if (event.pointerType === "touch" && touchPoints.size === 0 &&
            !runtime.pergamonReveal?.hit(event.clientX, event.clientY) && !runtime.reichstagSectionV319?.hit(event.clientX, event.clientY)) {
          const now = performance.now();
          if (
            now - lastViewerTapAt < 340 &&
            Math.hypot(
              event.clientX - lastViewerTapX,
              event.clientY - lastViewerTapY,
            ) < 32
          ) {
            lastViewerTapAt = 0;
            zoomAtClientPoint(event.clientX, event.clientY, 1.5);
            controls.update();
            markSurfaceInteraction(runtime);
            notifyView(runtime, onViewChangeRef.current);
          } else {
            lastViewerTapAt = now;
            lastViewerTapX = event.clientX;
            lastViewerTapY = event.clientY;
          }
        }
        if (event.pointerType !== "touch") {
          renderer.domElement.focus({ preventScroll: true });
          return;
        }
        lastTouchActivityAt = performance.now();
        touchPoints.set(event.pointerId, {
          x: event.clientX,
          y: event.clientY,
        });
        if (touchPoints.size === 2) {
          touchGesturePending = false;
          customTouchGestureActive = true;
          controlsInteracting = false;
          touchInteracting = true;
          controls.enabled = false;
          markSurfaceInteraction(runtime);
          const gesture = twoFingerGesture();
          previousTwoFingerGesture = gesture
            ? copyTwoFingerGesture(previousTwoFingerGestureStorage, gesture)
            : null;
          twoFingerStart = gesture
            ? copyTwoFingerGesture(twoFingerStartStorage, gesture)
            : null;
          twoFingerMode = "undecided";
          signedPinchDolly = null;
          panVelocity.x = 0;
          panVelocity.y = 0;
          panVelocitySampleAt = performance.now();
          previousThreeFingerCenter = null;
          return;
        }
        if (touchPoints.size >= 3) {
          touchGesturePending = false;
          customTouchGestureActive = true;
          controlsInteracting = false;
          touchInteracting = true;
          controls.enabled = false;
          markSurfaceInteraction(runtime);
          previousTwoFingerGesture = null;
          twoFingerStart = null;
          twoFingerMode = "undecided";
          signedPinchDolly = null;
          const center = threeFingerCenter();
          previousThreeFingerCenter = center
            ? storeThreeFingerCenter(center)
            : null;
        }
      };
      const applyPendingTouchGesture = (): boolean => {
        if (!touchGesturePending) return false;
        touchGesturePending = false;
        if (touchPoints.size === 2 && previousTwoFingerGesture) {
          const current = twoFingerGesture();
          if (!current) return false;
          if (twoFingerStart && twoFingerMode === "undecided") {
            twoFingerTravel.panTravel = Math.hypot(
              current.center.x - twoFingerStart.center.x,
              current.center.y - twoFingerStart.center.y,
            );
            twoFingerTravel.pinchTravel = Math.abs(
              current.distance - twoFingerStart.distance,
            );
            twoFingerMode = classifyTwoFingerGesture(twoFingerTravel);
            // Restart the baseline after the decision dead zone; otherwise
            // its travel reappears as a visible pan/zoom jump.
            previousTwoFingerGesture = copyTwoFingerGesture(
              previousTwoFingerGestureStorage,
              current,
            );
            panVelocity.x = 0;
            panVelocity.y = 0;
            panVelocitySampleAt = performance.now();
            return false;
          }
          let moved = false;
          if (twoFingerMode === "pan") {
            const deltaX = current.center.x - previousTwoFingerGesture.center.x;
            const deltaY = current.center.y - previousTwoFingerGesture.center.y;
            if (deltaX !== 0 || deltaY !== 0) {
              const { strafe, forward } = twoFingerPanFlight(
                deltaX,
                deltaY,
                undefined,
                panFlightScratch,
              );
              flyCameraRigAlongViewHeading(runtime, strafe, forward);
              const now = performance.now();
              const dt = Math.max(1, now - panVelocitySampleAt) / 1_000;
              panVelocity.x = deltaX / dt;
              panVelocity.y = deltaY / dt;
              panVelocitySampleAt = now;
              moved = true;
            }
          } else if (twoFingerMode === "zoom") {
            const pinchRatio = MathUtils.clamp(
              current.distance / previousTwoFingerGesture.distance,
              0.86,
              1.16,
            );
            if (Math.abs(pinchRatio - 1) > 0.002) {
              if (
                !signedPinchDolly &&
                surfaceCameraTunnelExemption(runtime) &&
                pinchRatio > 1 &&
                camera.position.distanceTo(controls.target) <=
                  PINCH_TARGET_CROSSING_ZONE_M
              ) {
                signedPinchDolly = createSignedPinchDolly(
                  camera,
                  controls.target,
                );
              }
              if (signedPinchDolly) {
                const previousCamera =
                  runtime.navigationScratch.previousCamera.copy(
                    camera.position,
                  );
                const previousTarget =
                  runtime.navigationScratch.previousTarget.copy(
                    controls.target,
                  );
                advanceSignedPinchDolly(
                  camera,
                  controls.target,
                  signedPinchDolly,
                  pinchRatio,
                  controls.minDistance,
                  controls.maxDistance,
                  undefined,
                  runtime.navigationScratch.boundedTarget,
                );
                const blocked = reconcileMinecraftCameraRig(
                  runtime,
                  previousCamera,
                  previousTarget,
                );
                if (blocked) {
                  signedPinchDolly = createSignedPinchDolly(
                    camera,
                    controls.target,
                  );
                } else {
                  const underside = cameraUnderside(runtime);
                  if (underside !== runtime.underside) {
                    setModelMaterialState(runtime, underside);
                  }
                }
              } else {
                zoomAtClientPoint(
                  current.center.x,
                  current.center.y,
                  pinchRatio,
                );
              }
              moved = true;
            }
          }
          if (moved) controls.update();
          previousTwoFingerGesture = copyTwoFingerGesture(
            previousTwoFingerGestureStorage,
            current,
          );
          if (moved) markSurfaceInteraction(runtime);
          return moved;
        }
        if (touchPoints.size < 3 || !previousThreeFingerCenter) return false;
        const center = threeFingerCenter();
        if (!center) return false;
        const polar = MathUtils.clamp(
          controls.getPolarAngle() +
            (center.y - previousThreeFingerCenter.y) * 0.006,
          0.08,
          runtime.controls.maxPolarAngle,
        );
        setOrbitAngles(
          runtime,
          controls.getAzimuthalAngle() +
            (center.x - previousThreeFingerCenter.x) * 0.008,
          polar,
        );
        if (cameraUnderside(runtime) !== runtime.underside) {
          setModelMaterialState(runtime, cameraUnderside(runtime));
        }
        previousThreeFingerCenter = storeThreeFingerCenter(center);
        markSurfaceInteraction(runtime);
        return true;
      };
      const onPointerMove = (event: PointerEvent) => {
        pergamonGesture.move(event.pointerId, event.clientX, event.clientY);
        if (
          runtime.pedestrian.enabled &&
          pedestrianLookPointer?.id === event.pointerId &&
          runtime.pedestrian.state
        ) {
          event.preventDefault();
          event.stopImmediatePropagation();
          const deltaX = event.clientX - pedestrianLookPointer.x;
          const deltaY = event.clientY - pedestrianLookPointer.y;
          pedestrianLookPointer.maxTravelPx = Math.max(
            pedestrianLookPointer.maxTravelPx,
            Math.hypot(
              event.clientX - pedestrianLookPointer.startX,
              event.clientY - pedestrianLookPointer.startY,
            ),
          );
          pedestrianLookPointer.x = event.clientX;
          pedestrianLookPointer.y = event.clientY;
          if (deltaX !== 0 || deltaY !== 0) {
            pendingFrameNavigation.lookX = accumulateBoundedFrameDelta(
              pendingFrameNavigation.lookX,
              deltaX,
              320,
            );
            pendingFrameNavigation.lookY = accumulateBoundedFrameDelta(
              pendingFrameNavigation.lookY,
              deltaY,
              320,
            );
            markSurfaceInteraction(runtime, 220);
          }
          return;
        }
        if (!touchPoints.has(event.pointerId)) {
          return;
        }
        lastTouchActivityAt = performance.now();
        const point = touchPoints.get(event.pointerId);
        if (!point) return;
        point.x = event.clientX;
        point.y = event.clientY;
        if (!customTouchGestureActive || touchPoints.size < 2) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        touchGesturePending = true;
        markSurfaceInteraction(runtime);
      };
      const onPointerUp = (event: PointerEvent) => {
        const museumTap = event.type !== "pointercancel" &&
          pergamonGesture.up(event.pointerId, event.clientX, event.clientY, performance.now()) &&
          (runtime.pergamonReveal?.tap(event.clientX, event.clientY) || runtime.reichstagSectionV319?.tap(event.clientX, event.clientY));
        if (museumTap) lastPedestrianTap = null;
        if (pedestrianLookPointer?.id === event.pointerId) {
          const finishedPointer = pedestrianLookPointer;
          pedestrianLookPointer = null;
          controlsInteracting = false;
          touchInteracting = false;
          if (renderer.domElement.hasPointerCapture?.(event.pointerId)) {
            try {
              renderer.domElement.releasePointerCapture?.(event.pointerId);
            } catch {
              // A cancelled or already-released pointer needs no cleanup.
            }
          }
          if (
            finishedPointer.pointerType === "touch" &&
            !finishedPointer.cancelled && !museumTap
          ) {
            const endedAt = performance.now();
            const tap: PedestrianTouchTap = {
              at: endedAt,
              durationMs: endedAt - finishedPointer.startedAt,
              maxTravelPx: Math.max(
                finishedPointer.maxTravelPx,
                Math.hypot(
                  finishedPointer.x - finishedPointer.startX,
                  finishedPointer.y - finishedPointer.startY,
                ),
              ),
              x: finishedPointer.x,
              y: finishedPointer.y,
            };
            if (isPedestrianJumpDoubleTap(lastPedestrianTap, tap)) {
              lastPedestrianTap = null;
              triggerPedestrianJump(runtime);
            } else {
              lastPedestrianTap = isPedestrianTouchTap(tap) ? tap : null;
            }
          } else {
            lastPedestrianTap = null;
          }
          notifyView(runtime, onViewChangeRef.current);
          return;
        }
        if (!touchPoints.has(event.pointerId)) {
          return;
        }
        lastTouchActivityAt = performance.now();
        applyPendingTouchGesture();
        // A finished two-finger pan hands its velocity to the glide.
        if (
          touchPoints.size === 2 &&
          twoFingerMode === "pan" &&
          performance.now() - panVelocitySampleAt < 120
        ) {
          panMomentum.x = panVelocity.x;
          panMomentum.y = panVelocity.y;
        }
        touchPoints.delete(event.pointerId);
        if (customTouchGestureActive) {
          if (touchPoints.size >= 2) {
            previousThreeFingerCenter = null;
            const gesture = twoFingerGesture();
            previousTwoFingerGesture = gesture
              ? copyTwoFingerGesture(previousTwoFingerGestureStorage, gesture)
              : null;
            twoFingerStart = gesture
              ? copyTwoFingerGesture(twoFingerStartStorage, gesture)
              : null;
            twoFingerMode = "undecided";
            signedPinchDolly = null;
            panVelocity.x = 0;
            panVelocity.y = 0;
            panVelocitySampleAt = performance.now();
            return;
          }
          previousTwoFingerGesture = null;
          twoFingerStart = null;
          twoFingerMode = "undecided";
          signedPinchDolly = null;
          previousThreeFingerCenter = null;
          if (touchPoints.size >= 1) {
            // 2→1 finger: fingers rarely leave the glass together, so the
            // last one used to be handed straight to OrbitControls and
            // spun the view at the end of every pinch. The gesture stays
            // owned (controls disabled) until every finger has lifted;
            // touching down again re-arms the two-finger path above.
            markSurfaceInteraction(runtime);
            return;
          }
          customTouchGestureActive = false;
          controlsInteracting = false;
          if (panMomentum.x === 0 && panMomentum.y === 0) {
            touchInteracting = false;
          }
          controls.enabled = !runtime.pedestrian.enabled;
          notifyView(runtime, onViewChangeRef.current);
          return;
        }
        if (touchPoints.size < 3) {
          if (touchPoints.size === 0) {
            touchInteracting = false;
          }
          controls.enabled = !runtime.pedestrian.enabled;
          notifyView(runtime, onViewChangeRef.current);
        }
      };
      runtime.cancelPanGlide = () => {
        panMomentum.x = 0;
        panMomentum.y = 0;
        panVelocity.x = 0;
        panVelocity.y = 0;
        touchInteracting = touchInteractionAfterPanGlideCancel({
          customTouchGestureActive,
          pedestrianTouchLookActive:
            pedestrianLookPointer?.pointerType === "touch",
          touchInteracting,
          touchPointCount: touchPoints.size,
        });
      };
      const resetTouchGesture = () => {
        pergamonGesture.cancel();
        // Never retain the first half of a pedestrian double-tap across a
        // hidden tab, mode transition or cancelled browser gesture.
        lastPedestrianTap = null;
        resetPendingFrameNavigation();
        if (
          !viewerGestureResetRequired({
            controlsInteracting,
            customTouchGestureActive,
            panMomentumActive: panMomentum.x !== 0 || panMomentum.y !== 0,
            pedestrianLookPointerActive: pedestrianLookPointer !== null,
            touchInteracting,
            touchPointCount: touchPoints.size,
          })
        ) {
          return;
        }
        touchPoints.clear();
        touchGesturePending = false;
        previousTwoFingerGesture = null;
        signedPinchDolly = null;
        previousThreeFingerCenter = null;
        customTouchGestureActive = false;
        controlsInteracting = false;
        touchInteracting = false;
        panMomentum.x = 0;
        panMomentum.y = 0;
        panVelocity.x = 0;
        panVelocity.y = 0;
        pedestrianLookPointer = null;
        controls.enabled = !runtime.pedestrian.enabled;
        notifyView(runtime, onViewChangeRef.current);
      };
      runtime.columbiahalleV257 = createColumbiahalleV257({
        canvas: renderer.domElement, renderer, worldCamera: camera,
        native: () => runtime.lightingMode === "minecraft", reducedMotion,
        invalidate: () => invalidateScenePresentation(runtime),
        onChange: onConcertInteriorChange,
        resetInput: () => {
          resetTouchGesture();
          // Existing App keyboard and touch adapters clear held inputs on blur.
          window.dispatchEvent(new Event("blur"));
        },
        onError: message => onWarningRef.current(message),
      });
      let recoveryPageHidden = false;
      const onProgressiveRecovery = () => {
        if (!recoveryPageHidden && !document.hidden && !runtime.contextLost) {
          resumeProgressiveRetry(runtime, onWarningRef.current);
        }
      };
      let mobileFrameTargetsSuspended = false;
      let contextRecovery: ReturnType<typeof createViewerContextRecovery> | undefined;
      const onVisibilityChange = () => {
        const hidden = document.hidden || recoveryPageHidden;
        if (hidden || runtime.contextLost) cityFrames?.reset();
        if (contextRecovery?.setActive(!hidden)) return;
        runtime.mobileConstruction?.setActive(!hidden && !runtime.contextLost);
        if (hidden || runtime.contextLost) {
          cancelProgressiveRetry(runtime);
          runtime.arrivalRoadViewV376?.suspend();
          if (hidden && coarsePointer && !runtime.contextLost && appliedWidth > 0 && !mobileFrameTargetsSuspended) {
            // Resizing releases Three's city colour/depth and SMAA targets.
            // The displayed canvas, shaders and complete scene stay resident.
            composer.setSize(1, 1);
            mobileFrameTargetsSuspended = true;
          }
          if (gpuWarmupTimer !== null) window.clearTimeout(gpuWarmupTimer);
          gpuWarmupTimer = null;
          resetTouchGesture();
          cancelScheduledProgressiveWorld(runtime);
          retireSettledMobileWorker(runtime);
          if (
            progressiveWorldVisibilityTransition(
              true,
              runtime.progressiveWorldState,
            ) === "pause"
          ) {
            stopProgressiveWorld(runtime);
          }
        } else {
          onProgressiveRecovery();
          if (mobileFrameTargetsSuspended) {
            composer.setSize(appliedWidth * appliedPixelRatio, appliedHeight * appliedPixelRatio);
            mobileFrameTargetsSuspended = false;
          }
          runtime.scheduleGpuWarmup?.();
          runtime.berlinerEnsembleRoofSignLastFrameAt = performance.now();
          runtime.europaCenterStarLastFrameAt = performance.now();
          runtime.schwellenraumLastPariserPlatzFrameAt = performance.now();
          runtime.schwellenraumLastWaterFrameAt = performance.now();
          runtime.schwellenraumLastTowerSteamFrameAt = performance.now();
          runtime.renderInvalidated = true;
          if (
            progressiveWorldVisibilityTransition(
              false,
              runtime.progressiveWorldState,
            ) === "resume"
          ) {
            applyProgressiveWorldMode(
              runtime,
              runtime.lightingMode,
              onWarningRef.current,
            );
          }
          if (
            runtime.coarsePointer &&
            isoWorldIntentActive(runtime) &&
            (runtime.progressiveWorldState === "complete" || runtime.mobileRoadSnapshot?.viewReady ||
              runtime.progressiveWorldState === "failed" ||
              !runtime.progressiveWorldInput)
          ) {
            runtime.startDeferredDetails();
          }
        }
      };
      const onPageHide = (event: PageTransitionEvent) => {
        recoveryPageHidden = true;
        onVisibilityChange();
        // On a definitive browser unload, React need not unmount the root.
        // Release the outgoing tab's worker and WebGL allocation before the
        // next city competes for them. A cached page must remain resumable.
        if (event?.isTrusted && event.persisted === false && !runtime.disposed) {
          runtime.disposed = true;
          contextRecovery?.dispose();
          loadController.abort();
          terminateProgressiveWorker(runtime.progressiveWorldWorker);
          runtime.progressiveWorldWorker = undefined;
          if (!runtime.contextLost) renderer.forceContextLoss();
        }
      };
      const onPageShow = (event: PageTransitionEvent) => {
        recoveryPageHidden = false;
        if (!event.persisted) return;
        resize(true);
        onVisibilityChange();
      };
      const onDoubleClick = (event: MouseEvent) => {
        if (runtime.columbiahalleV257?.entered) return;
        if (event.button !== 0) {
          return;
        }
        event.preventDefault();
        if (runtime.pergamonReveal?.hit(event.clientX, event.clientY) || runtime.reichstagSectionV319?.hit(event.clientX, event.clientY)) return;
        renderer.domElement.focus({ preventScroll: true });
        if (runtime.pedestrian.enabled) {
          // A touch double-tap is the jump gesture. Ignore the synthetic
          // mouse dblclick that some mobile browsers dispatch afterwards so
          // the same gesture stays a jump.
          if (performance.now() - lastTouchActivityAt < 700) {
            return;
          }
          if (
            teleportPedestrianToClientPoint({
              x: event.clientX,
              y: event.clientY,
            })
          ) {
            pedestrianInputRef.current = { ...PEDESTRIAN_IDLE_INPUT };
            markSurfaceInteraction(runtime, 260);
            emitPedestrianPose(runtime, true);
            notifyView(runtime, onViewChangeRef.current);
          }
          return;
        }
        zoomAtClientPoint(event.clientX, event.clientY, 1.5);
        controls.update();
        markSurfaceInteraction(runtime);
        notifyView(runtime, onViewChangeRef.current);
      };
      renderer.domElement.addEventListener("pointerdown", onPointerDown, true);
      renderer.domElement.addEventListener("pointermove", onPointerMove, true);
      const onPointerCancel = (event: PointerEvent) => {
        pergamonGesture.cancel();
        // A cancelled gesture (iOS system gesture) must not hand out
        // flick momentum — zero the sampled velocity first.
        panVelocity.x = 0;
        panVelocity.y = 0;
        if (pedestrianLookPointer?.id === event.pointerId) {
          pedestrianLookPointer.cancelled = true;
        }
        onPointerUp(event);
      };
      renderer.domElement.addEventListener("pointerup", onPointerUp, true);
      renderer.domElement.addEventListener(
        "pointercancel",
        onPointerCancel,
        true,
      );
      // NOTE deliberately no "lostpointercapture" listener: touch
      // pointers get implicit capture, so it fires on EVERY normal
      // finger lift and used to wipe the whole gesture state (killing
      // pan momentum on real devices). pointerup/pointercancel plus the
      // blur/visibility resets cover all genuine loss paths.
      renderer.domElement.addEventListener("dblclick", onDoubleClick);
      renderer.domElement.addEventListener("wheel", onWheelNavigation, {
        capture: true,
        passive: false,
      });
      window.addEventListener("pointerup", onPointerUp, true);
      window.addEventListener("pointercancel", onPointerCancel, true);
      window.addEventListener("blur", resetTouchGesture);
      window.addEventListener("pagehide", onPageHide);
      window.addEventListener("pageshow", onPageShow);
      window.addEventListener("online", onProgressiveRecovery);
      document.addEventListener("visibilitychange", onVisibilityChange);
      const onControlsStart = () => {
        lastDirectControlCamera.copy(camera.position);
        lastDirectControlTarget.copy(controls.target);
        controlsInteracting = true;
        markSurfaceInteraction(runtime);
      };
      const onControlsChange = () => {
        directControlChanged = true;
        if (controlsInteracting) {
          reconcileMinecraftCameraRig(
            runtime,
            lastDirectControlCamera,
            lastDirectControlTarget,
          );
        }
        lastDirectControlCamera.copy(camera.position);
        lastDirectControlTarget.copy(controls.target);
      };
      const onControlsEnd = () => {
        controlsInteracting = false;
        lastDirectControlCamera.copy(camera.position);
        lastDirectControlTarget.copy(controls.target);
        markSurfaceInteraction(runtime);
        notifyView(runtime, onViewChangeRef.current);
      };
      controls.addEventListener("start", onControlsStart);
      controls.addEventListener("change", onControlsChange);
      controls.addEventListener("end", onControlsEnd);
      resizeObserver = new ResizeObserver(() => resize());
      resizeObserver.observe(host);
      resize();

      contextRecovery = createViewerContextRecovery({
        initiallyActive: !document.hidden && !recoveryPageHidden,
        pause: () => {
          if (disposed) return;
          runtime.contextLost = true;
          setWaitingForGraphics(true);
          // Keep the scene, navigation and immutable backing. A second city
          // during a GPU reset would amplify the memory peak that caused it.
          onVisibilityChange();
          runtime.surroundingCity?.refresh();
          flightInputRef.current.set(0, 0, 0);
          panInputRef.current.set(0, 0);
          orbitInputRef.current.set(0, 0);
          pedestrianInputRef.current = { ...PEDESTRIAN_IDLE_INPUT };
          runtime.cancelPanGlide?.();
        },
        resume: () => {
          if (disposed || runtime.worldFailureReported) return;
          runtime.contextLost = false;
          setWaitingForGraphics(false);
          cityFrames?.reset();
          lastAnimateAt = Number.NEGATIVE_INFINITY;
          lastRenderedAt = Number.NEGATIVE_INFINITY;
          lastEvaluationAt = Number.NEGATIVE_INFINITY;
          lastOrdinaryEnvironmentFrameAt = Number.NEGATIVE_INFINITY;
          runtime.renderInvalidated = true;
          runtime.shadowInvalidated = true;
          renderer.shadowMap.needsUpdate = true;
          // Three's own restored listener has already recreated its GL state.
          // Ordinary visible draws restore the original buffers on demand.
          resize(true);
          onVisibilityChange();
          runtime.startDeferredDetails();
          runtime.surroundingCity?.refresh();
          notifyPresentationReadyWhenPossible(runtime);
          if (frame === null) frame = window.requestAnimationFrame(animate);
        },
      });
      const onContextLost = (event: Event) => contextRecovery?.lost(event);
      const onContextRestored = () => {
        configureSmaaEdgeTarget(smaaPass, renderer);
        contextRecovery?.restored();
      };
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);
      renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

      let lastRenderedAt = Number.NEGATIVE_INFINITY;
      let lastAnimateAt = Number.NEGATIVE_INFINITY;
      let lastEvaluationAt = Number.NEGATIVE_INFINITY;
      let lastOrdinaryEnvironmentFrameAt = Number.NEGATIVE_INFINITY;
      let wasFlying = false;
      let wasPanning = false;
      let wasOrbiting = false;
      let wasWalking = false;
      const flightSpeedScratch = { horizontal: 0, vertical: 0 };
      const stabilizationScratch = createCameraRigStabilizationScratch();
      const updateStationLift = (ride: HbfLiftRide | null): void => {
        const { state, environment } = runtime.pedestrian;
        const motion = runtime.hbfStationV291;
        if (!runtime.pedestrian.enabled || !runtime.presentationReady || !state || !environment || !motion) {
          showLiftPanel(null);
          return;
        }
        if (ride?.phase === "arrived") {
          motion.cancelLiftRide();
          const exit = stationLiftExit(runtime, ride.shaftIndex, ride.to);
          if (exit) {
            runtime.pedestrian.state = exit;
            rememberPedestrianRecoveryState(runtime.pedestrian.recoveryHistory, exit, environment);
          }
          applyPedestrianCamera(runtime);
          emitPedestrianPose(runtime, true);
          notifyView(runtime, onViewChangeRef.current);
        } else if (ride) {
          showLiftPanel({ shaftIndex: ride.shaftIndex, levelIndex: ride.from, ride: ride.phase, destination: ride.to });
          if (ride.phase === "riding") {
            const floor = motion.liftCabinFloor(ride.shaftIndex);
            if (floor !== lastLiftCabinY.current) {
              lastLiftCabinY.current = floor;
              applyPedestrianCamera(runtime);
            }
          }
          return;
        }
        lastLiftCabinY.current = null;
        const current = runtime.pedestrian.state;
        const landing = current?.grounded && motion.liftAvailable
          ? hbfLiftLandingNear(current.x, current.groundY, current.z) : null;
        showLiftPanel(landing && motion.hasLiftCabins(voxelModeActive(runtime)) ? landing : null);
      };
      const applyContinuousPedestrian = (dtSeconds: number): boolean => {
        // A resumed jump waits while the replacement mobile world is hidden.
        if (!runtime.presentationReady) return false;
        const pedestrian = runtime.pedestrian;
        const environment = pedestrian.environment;
        const state = pedestrian.state;
        if (!pedestrian.enabled || !environment || !state) {
          if (wasWalking) {
            wasWalking = false;
            notifyView(runtime, onViewChangeRef.current);
          }
          return false;
        }
        if (runtime.hbfStationV291?.liftRide) {
          return pedestrian.cameraDirty && applyPedestrianCamera(runtime);
        }
        const input = pedestrianInputRef.current;
        const inputActive =
          Math.abs(input.forward) > 1e-6 ||
          Math.abs(input.strafe) > 1e-6 ||
          Math.abs(input.turn) > 1e-6 ||
          Math.abs(input.look) > 1e-6;
        const result = stepPedestrian(state, input, dtSeconds, environment);
        pedestrian.state = result.state;
        if (result.changed) {
          rememberPedestrianRecoveryState(pedestrian.recoveryHistory, result.state, environment);
        }
        if (result.state.insideTunnel !== state.insideTunnel) {
          syncPedestrianTunnelPresentation(runtime, result.state.insideTunnel);
        }
        if (result.respawned) {
          onPedestrianRespawnRef.current();
        }
        const changed = result.changed || pedestrian.cameraDirty;
        if (changed) {
          applyPedestrianCamera(runtime);
          markSurfaceInteraction(runtime, 220);
        }
        if (inputActive || !result.state.grounded) {
          wasWalking = true;
        } else if (wasWalking) {
          wasWalking = false;
          notifyView(runtime, onViewChangeRef.current);
        }
        return changed;
      };
      const applyContinuousFlight = (dtSeconds: number): boolean => {
        const input = flightInputRef.current;
        if (input.lengthSq() < 1e-6) {
          if (wasFlying) {
            wasFlying = false;
            notifyView(runtime, onViewChangeRef.current);
          }
          return false;
        }
        wasFlying = true;
        const distance = camera.position.distanceTo(controls.target);
        const { horizontal: speed, vertical: verticalSpeed } =
          continuousFlightSpeeds(distance, flightSpeedScratch);
        const { delta: move, heading, right } = runtime.navigationScratch;
        heading.copy(controls.target).sub(camera.position);
        heading.y = 0;
        if (heading.lengthSq() < 1e-6) {
          camera.getWorldDirection(heading);
          heading.y = 0;
        }
        heading.normalize();
        right.crossVectors(heading, camera.up).normalize();
        move
          .copy(heading)
          .multiplyScalar(input.z * speed * dtSeconds * flightSpeedMultiplierRef.current)
          .addScaledVector(right, input.x * speed * dtSeconds * flightSpeedMultiplierRef.current);
        move.y += input.y * verticalSpeed * dtSeconds;
        applyBoundedCameraRigTranslation(runtime, move);
        markSurfaceInteraction(runtime, 220);
        return true;
      };
      const applyContinuousPan = (dtSeconds: number): boolean => {
        const input = panInputRef.current;
        if (input.lengthSq() < 1e-6) {
          if (wasPanning) {
            wasPanning = false;
            notifyView(runtime, onViewChangeRef.current);
          }
          return false;
        }
        wasPanning = true;
        camera.updateMatrixWorld();
        const distance = camera.position.distanceTo(controls.target);
        const { horizontal: speed } = continuousFlightSpeeds(
          distance,
          flightSpeedScratch,
        );
        const { delta: move, right, up } = runtime.navigationScratch;
        right.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
        up.setFromMatrixColumn(camera.matrixWorld, 1).normalize();
        move
          .copy(right)
          .multiplyScalar(input.x * speed * dtSeconds)
          .addScaledVector(up, input.y * speed * dtSeconds);
        applyBoundedCameraRigTranslation(runtime, move);
        markSurfaceInteraction(runtime, 220);
        return true;
      };
      const applyContinuousOrbit = (dtSeconds: number): boolean => {
        const input = orbitInputRef.current;
        if (input.lengthSq() < 1e-6) {
          if (wasOrbiting) {
            wasOrbiting = false;
            notifyView(runtime, onViewChangeRef.current);
          }
          return false;
        }
        wasOrbiting = true;
        const nextPolar = MathUtils.clamp(
          controls.getPolarAngle() +
            MathUtils.degToRad(input.y * 58 * dtSeconds),
          0.08,
          runtime.controls.maxPolarAngle,
        );
        setOrbitAngles(
          runtime,
          controls.getAzimuthalAngle() -
            MathUtils.degToRad(input.x * 84 * dtSeconds),
          nextPolar,
        );
        const underside = cameraUnderside(runtime);
        if (underside !== runtime.underside) {
          setModelMaterialState(runtime, underside);
        }
        markSurfaceInteraction(runtime, 220);
        return true;
      };
      const roofSignScreenScratch = new Vector3();
      const europaStarScreenScratch = new Vector3();
      const civicFlagScreenScratch = createCivicWindFlagScreenScratch();
      const pariserPlatzLoopScreenScratch =
        createPariserPlatzLoopScreenScratch();
      const renderFrameSources = {
        cameraMoving: false,
        environmentalMotion: false,
        presentationChanged: false,
        renderInvalidated: false,
      };
      const schwellenraumMotionOptions: SchwellenraumMotionOptions = {
        flagFrameIntervalMs: 0,
        lastFlagFrameAt: 0,
        lastPariserPlatzFrameAt: 0,
        lastWaterFrameAt: 0,
        lastTowerSteamFrameAt: 0,
        towerSteamOnScreen: false,
        minecraftMobsVisible: false,
        mode: runtime.lightingMode,
        movingFlagCount: 0,
        pariserPlatzEntitiesOnScreen: false,
        pariserPlatzEntityCount: 0,
        pariserPlatzFrameIntervalMs: 0,
        rainVisible: false,
        reducedMotion,
        snowVisible: false,
        timestamp: 0,
        waterLightCount: 0,
      };
      const schwellenraumMotionScratch: SchwellenraumMotionDecision = {
        animateFlags: false,
        animateOrdinaryEnvironment: false,
        animatePariserPlatzEntities: false,
        animateWaterLight: false,
        animateTowerSteam: false,
        environmentalMotion: false,
      };
      const roofSignMotionOptions: BerlinerEnsembleRoofSignMotionOptions = {
        enabled: false,
        fineDetailVisible: false,
        frameIntervalMs: 0,
        hidden: false,
        lastFrameAt: 0,
        onScreen: false,
        reducedMotion,
        timestamp: 0,
        underside: false,
      };
      const roofSignMotionScratch: BerlinerEnsembleRoofSignMotionDecision = {
        animate: false,
        environmentalMotion: false,
      };
      const underwaterPresentationOptions = {
        waterLevelY: WATER_LEVEL_Y,
        cameraY: 0,
        insideTunnel: false,
        underside: false,
      };
      const ordinaryEnvironmentFrameIntervalMs =
        environmentFrameIntervalMs(runtime.coarsePointer);
      const trafficTowerScreen = new Vector3();
      let pressehausWorldV272: Object3D | null = null;
      let pressehausUpdatesV272: Array<(t: number, c: PerspectiveCamera, reduced: boolean, hidden: boolean) => boolean> = [];
      const updatePressehausV272 = (timestamp: number, hidden: boolean) => {
        const world = runtime.lightingMode === "minecraft" ? runtime.voxelWorld : runtime.isoWorld;
        if (world !== pressehausWorldV272) {
          pressehausWorldV272 = world;
          const updates = new Set<(t: number, c: PerspectiveCamera, reduced: boolean, hidden: boolean) => boolean>();
          world?.traverse(object => {
            if (typeof object.userData.updatePressehausV272 === "function") updates.add(object.userData.updatePressehausV272);
          });
          pressehausUpdatesV272 = [...updates];
        }
        for (const update of pressehausUpdatesV272) if (update(timestamp, camera, reducedMotion, hidden || runtime.underside)) runtime.renderInvalidated = true;
      };
      let publicAmenities: PublicAmenitiesV332 | null = null;
      let amenitiesRequested = false;
      let busStops: BusStopsV334 | null = null;
      let busStopsRequested = false;
      let railAccess: RailAccessV334 | null = null;
      let railAccessRequested = false;
      let lastAmenityRefresh = -Infinity;
      const setFechterFallbackHidden = (hidden: boolean): void => {
        const owner = runtime.isoWorld?.getObjectByName("OSM Tiergarten monuments");
        if (owner instanceof Group && setFechterFallbackHiddenV352(owner, hidden)) runtime.renderInvalidated = true;
      };
      function updatePublicAmenities(timestamp: number): void {
        const environment = runtime.pedestrian.environment;
        const nearby = runtime.presentationReady && !runtime.firstUploadParkingV323?.pending &&
          !runtime.underside && camera.position.y < 380 && environment !== null;
        if (!nearby) {
          if (publicAmenities?.releaseNamedGraves()) runtime.renderInvalidated = true;
          for (const layer of [publicAmenities, busStops, railAccess]) {
            if (!layer?.root.visible) continue;
            layer.root.visible = false;
            runtime.renderInvalidated = true;
          }
          return;
        }
        if (!publicAmenities) {
          if (!amenitiesRequested) {
            amenitiesRequested = true;
            void import("./PublicAmenitiesV332").then(({ createPublicAmenitiesV332 }) => {
              if (disposed) return;
              publicAmenities = createPublicAmenitiesV332();
              runtime.namedGravesSolidAtV347 = publicAmenities.namedGravesSolidAt;
              scene.add(publicAmenities.root);
              runtime.renderInvalidated = true;
            }).catch(error => { if (!disposed) console.warn("Public amenities:", error); });
          }
        }
        if (!busStopsRequested) {
          busStopsRequested = true;
          void import("./BusStopsV334").then(({ loadBusStopsV334 }) => loadBusStopsV334(runtime.loadSignal)).then(layer => {
            if (disposed) { layer.dispose(); return; }
            busStops = layer;
            scene.add(layer.root);
            runtime.renderInvalidated = true;
          }).catch(error => { if (!disposed && !runtime.loadSignal.aborted) console.warn("Bus stops:", error); });
        }
        if (!railAccessRequested) {
          railAccessRequested = true;
          void import("./RailAccessV334").then(({ createRailAccessV334 }) => {
            if (disposed) return;
            railAccess = createRailAccessV334();
            scene.add(railAccess.root);
            runtime.renderInvalidated = true;
          }).catch(error => { if (!disposed) console.warn("Rail access:", error); });
        }
        for (const layer of [publicAmenities, busStops, railAccess]) {
          if (!layer || layer.root.visible) continue;
          layer.root.visible = true;
          runtime.renderInvalidated = true;
        }
        if (timestamp - lastAmenityRefresh < 260) return;
        lastAmenityRefresh = timestamp;
        const native = voxelModeActive(runtime);
        const focus = runtime.pedestrian.enabled || camera.position.distanceTo(controls.target) > 490
          ? camera.position : controls.target;
        const ground = runtime.northernOriginalGroundV309?.[native ? "native" : "drawn"];
        const support = {
          ground: (x: number, z: number) => ground?.(x, z) != null || runtime.surroundingCity?.hasResidentSurfaceAt(x, z)
            ? environment.groundAt(x, z) : null,
          water: (x: number, z: number) => pedestrianPointIsWater(x, z, environment.water) ||
            environment.extension?.waterAt(x, z) === true,
          blocked: (x: number, y: number, z: number) => pedestrianPointIsBlocked(x, z, y, environment.obstacles, environment),
          setFechterFallbackHidden,
          hasHost: (id: string, sha256: string) => runtime.surroundingCity?.hasResidentChunk(id, sha256) === true,
          ownsStair: (id: string) => id === NORDBAHNHOF_PUBLIC_STAIR && nordbahnhofPlan(runtime) !== null,
          landing: (x: number, z: number, hint: number) => environment.interiorGroundAt?.(x, z, hint) ?? null,
        };
        const revision = runtime.amenityGroundRevisionV332 ?? 0;
        const amenitiesChanged = publicAmenities?.refresh(timestamp, camera, focus.x, focus.z, native,
          publicAmenitiesOnRef.current, amenityLanguageRef.current, revision, support);
        const busStopsChanged = busStops?.refresh(timestamp, camera, focus.x, focus.z, native,
          publicAmenitiesOnRef.current, amenityLanguageRef.current, revision, support);
        const railAccessChanged = railAccess?.refresh(focus.x, focus.z, native, revision, support);
        if (amenitiesChanged || busStopsChanged || railAccessChanged) runtime.renderInvalidated = true;
      }
      const probeSurroundings = createSurroundingCameraProbe(runtime.coarsePointer);
      const checkEarlySurroundings = (timestamp: number, moved: boolean) => {
        if (!runtime.presentationReady || runtime.underside || !runtime.firstUploadParkingV323?.pending ||
            runtime.surroundingCity || runtime.surroundingCityPendingV323 ||
            !runtime.sceneRootUrl.pathname.endsWith("/mesh/regierungsviertel/")) return;
        const focus = runtime.pedestrian.enabled ? camera.position : controls.target;
        if (probeSurroundings(timestamp, moved, camera, focus, runtime.lightingMode === "minecraft")) {
          startSurroundingCity(runtime, "camera");
        }
      };
      const animate = (timestamp = 0) => {
        if (disposed) {
          return;
        }
        // Run the suspension hooks once, then sleep until a real context
        // restoration. The restore callback restarts this exact animation loop.
        frame = runtime.contextLost ? null : window.requestAnimationFrame(animate);
        if (!activeRef.current || document.hidden || recoveryPageHidden || runtime.contextLost) {
          cityFrames?.reset();
          runtime.hbfStationV291?.update(timestamp, camera, runtime.lightingMode === "minecraft", reducedMotion, true);
          runtime.zooAnimalsV282?.update(timestamp, camera, runtime.lightingMode === 'minecraft', true);
          runtime.columbiahalleV257?.suspend();
          updatePressehausV272(timestamp, true);
          // Hidden mobile tabs must not advance navigation or GPU work when
          // a browser still supplies occasional animation frames.
          lastAnimateAt = timestamp;
          return;
        }
        runtime.progressiveWorldWorker?.roadViewChanged?.();
        runtime.progressiveUploadPacer?.advance();
        updateEarlyCityWestV379(runtime,timestamp);
        if (runtime.columbiahalleV257?.entered) applyPendingViewport();
        if (runtime.columbiahalleV257?.update(timestamp)) {
          runtime.hbfStationV291?.update(timestamp, camera, runtime.lightingMode === "minecraft", reducedMotion, true);
          runtime.zooAnimalsV282?.update(timestamp, camera, runtime.lightingMode === 'minecraft', true);
          lastAnimateAt = timestamp;
          return;
        }
        // The unlit exhibit fade has no changing shadow casters.
        if (runtime.pergamonReveal?.update(timestamp)) runtime.renderInvalidated = true;
        updatePressehausV272(timestamp, false);
        if (runtime.hbfStationV291?.update(timestamp, camera, runtime.lightingMode === "minecraft", reducedMotion, runtime.underside)) runtime.renderInvalidated = true;
        if (runtime.surroundingCity?.updateAirportBeaconV378(timestamp, reducedMotion || runtime.underside)) runtime.renderInvalidated = true;
        updateStationLift(runtime.hbfStationV291?.liftRide ?? null);
        runtime.scheduleGpuWarmup?.();
        if (timestamp >= wheelEndNotifyAt) {
          wheelEndNotifyAt = Number.POSITIVE_INFINITY;
          notifyView(runtime, onViewChangeRef.current);
        }
        const dtSeconds = boundedMotionFrameDeltaSeconds(
          timestamp,
          lastAnimateAt,
        );
        lastAnimateAt = timestamp;
        if (!runtime.pedestrian.enabled) updateSurfaceOrbitLimit(runtime);
        const frameNavigationMoved = applyPendingFrameNavigation();
        const touchGestureMoved = applyPendingTouchGesture();
        if (tiergartenArrival) {
          // The drawn world remains the visible fallback on a warm switch. On
          // a cold block start its own source cells can draw before that world exists.
          treeArrivalState.native = runtime.lightingMode === "minecraft" && (!runtime.isoWorld || !!runtime.voxelWorld);
          treeArrivalState.nativeComplete = !!runtime.voxelWorld;
          treeArrivalState.drawnComplete = runtime.parkDetails !== parkDetails;
          treeArrivalState.hidden = runtime.underside || runtime.underwater;
          treeArrivalState.snow = runtime.lightingMode === "snowstorm";
          if (earlyEasternStand && !treeArrivalState.drawnComplete) earlyEasternStand.visible = !treeArrivalState.native;
          treeArrivalState.legacyDrawn = !!earlyEasternStand && !treeArrivalState.native && runtime.parkDetails.visible;
          if (tiergartenArrival.update(controls.target, camera.position, treeArrivalState, timestamp)) runtime.renderInvalidated = true;
        }
        const stability = minecraftStabilityPolicy(runtime.lightingMode);
        const flagFrameIntervalMs = civicFlagFrameIntervalMs(
          runtime.coarsePointer,
        );
        const documentHidden = document.visibilityState === "hidden";
        const outlineMotion = runtime.outerThinOutlines?.visible &&
          (runtime.outerThinOutlines.userData.update?.(timestamp, camera,
            reducedMotion || documentHidden || runtime.underside,
            runtime.lightingMode === "flood" ? floodWaterLevel(runtime.floodDepth) : undefined) ?? false);
        if (!runtime.underside && !documentHidden &&
            runtime.outerThinOutlines?.userData.updateTrafficSignals?.(timestamp, camera,
              reducedMotion, runtime.lightingMode !== "night" || runtime.nightLightsOn)) {
          runtime.renderInvalidated = true;
        }
        if (runtime.trafficSignals && !runtime.underside && !documentHidden &&
            updateVisibleTrafficSignals(runtime.trafficSignals, camera, timestamp,
              reducedMotion, runtime.lightingMode !== "night" || runtime.nightLightsOn)) {
          // Signal colours do not change shadow casters or the city atlas.
          runtime.renderInvalidated = true;
        }
        // Run before the passive-frame early return: a signal boundary must
        // wake a still view. Keep invalidation until the actual render so a
        // cadence limit cannot swallow the one changed phase.
        if (updateVisiblePotsdamerTrafficTower(runtime.potsdamerTrafficTower,
          camera, timestamp / 1000, reducedMotion,
          runtime.lightingMode !== "night" || runtime.nightLightsOn,
          documentHidden, runtime.underside, trafficTowerScreen)) {
          invalidateScenePresentation(runtime);
        }
        const civicFlagsVisible =
          !reducedMotion &&
          !runtime.underside &&
          !documentHidden &&
          civicWindFlagsOnScreen(
            runtime.civicWindFlagTargets,
            camera,
            renderer.domElement.clientHeight || window.innerHeight,
            civicFlagScreenScratch,
          );
        const pariserPlatzFrameIntervalMs = runtime.coarsePointer
          ? PARISER_PLATZ_ENTITY_FRAME_INTERVAL_MS.mobile
          : PARISER_PLATZ_ENTITY_FRAME_INTERVAL_MS.full;
        const pariserPlatzEntitiesOnScreen =
          !reducedMotion &&
          !documentHidden &&
          runtime.lightingMode === "schwellenraum" &&
          isPariserPlatzEntityLoopOnScreen(
            runtime.schwellenraumPariserPlatzLoop,
            camera,
            pariserPlatzLoopScreenScratch,
          );
        const towerSteamOnScreen =
          !reducedMotion &&
          !documentHidden &&
          !runtime.underside &&
          runtime.lightingMode === "schwellenraum" &&
          isSchwellenraumTowerSteamOnScreen(
            runtime.schwellenraumTowerSteam, camera,
          );
        // Inactive periods never become elapsed simulation time on re-entry.
        if (!towerSteamOnScreen) {
          runtime.schwellenraumLastTowerSteamFrameAt = timestamp;
        }
        const riverFrameDueV348 = runtime.riverRipplesV348?.update(timestamp, runtime.lightingMode, reducedMotion, documentHidden || runtime.underside) === true;
        const floodAnimating = runtime.floodWater?.visible === true && !reducedMotion;
        if (!floodAnimating) runtime.floodLastFrameAt = timestamp;
        const floodFrameDue = floodAnimating &&
          timestamp - runtime.floodLastFrameAt >= FLOOD_FRAME_INTERVAL_MS;
        const rainVisible = runtime.rain.group.visible;
        const snowVisible = snowfallAnimationActive(runtime.snowstorm);
        const minecraftEnvironmentVisible =
          runtime.minecraftMobs?.group.visible === true ||
          runtime.minecraftLootBoxes?.group.visible === true;
        const ordinaryEnvironmentVisible =
          runtime.lightingMode !== "schwellenraum" &&
          (rainVisible || snowVisible || minecraftEnvironmentVisible);
        const pedestrianInput = pedestrianInputRef.current;
        const controlsInMotion =
          touchGestureMoved ||
          directControlChanged ||
          controlsInteracting ||
          touchInteracting ||
          wasFlying ||
          wasPanning ||
          wasOrbiting ||
          wasWalking ||
          flightInputRef.current.lengthSq() > 1e-6 ||
          panInputRef.current.lengthSq() > 1e-6 ||
          orbitInputRef.current.lengthSq() > 1e-6 ||
          panMomentum.x !== 0 ||
          panMomentum.y !== 0 ||
          (runtime.pedestrian.enabled &&
            (Math.abs(pedestrianInput.forward) > 1e-6 ||
              Math.abs(pedestrianInput.strafe) > 1e-6 ||
              Math.abs(pedestrianInput.turn) > 1e-6 ||
              Math.abs(pedestrianInput.look) > 1e-6 ||
              runtime.pedestrian.state?.grounded === false));
        const continuousInputActive =
          runtime.renderInvalidated ||
          (renderer.shadowMap.enabled && runtime.shadowInvalidated) ||
          frameNavigationMoved ||
          controlsInMotion;
        // A redraw for newly arrived geometry is not a camera gesture.
        if (frameNavigationMoved || controlsInMotion) gpuWarmupInteractionUntil = timestamp + 80;
        let passiveFrameIntervalMs = floodAnimating
          ? FLOOD_FRAME_INTERVAL_MS : Number.POSITIVE_INFINITY;
        // Kite cloth and the rescue helicopter need a cadenced redraw, not a new city shadow atlas or
        // a simulated input event that would continually defer GPU warmup.
        if (outlineMotion || riverFrameDueV348) passiveFrameIntervalMs = 0;
        const europaStarOnScreen = !reducedMotion && !runtime.underside && !documentHidden &&
          isBerlinerEnsembleRoofSignOnScreen(runtime.europaCenterStarTargets, camera, europaStarScreenScratch);
        if (!europaStarOnScreen) runtime.europaCenterStarLastFrameAt = timestamp;
        if (ordinaryEnvironmentVisible) {
          passiveFrameIntervalMs = Math.min(
            passiveFrameIntervalMs,
            ordinaryEnvironmentFrameIntervalMs,
          );
        }
        if (europaStarOnScreen || civicFlagsVisible || (
          !reducedMotion &&
          !runtime.underside &&
          runtime.fineDetailVisible &&
          !documentHidden &&
          runtime.berlinerEnsembleRoofSignTargets.length > 0
        )) {
          passiveFrameIntervalMs = Math.min(
            passiveFrameIntervalMs,
            flagFrameIntervalMs,
          );
        }
        if (
          !reducedMotion &&
          runtime.lightingMode === "schwellenraum" &&
          runtime.schwellenraumWaterLightCount > 0
        ) {
          passiveFrameIntervalMs = Math.min(
            passiveFrameIntervalMs,
            SCHWELLENRAUM_WATER_FRAME_INTERVAL_MS,
          );
        }
        if (towerSteamOnScreen) {
          passiveFrameIntervalMs = Math.min(
            passiveFrameIntervalMs, SCHWELLENRAUM_TOWER_STEAM_FRAME_INTERVAL_MS,
          );
        }
        if (pariserPlatzEntitiesOnScreen) {
          passiveFrameIntervalMs = Math.min(
            passiveFrameIntervalMs,
            pariserPlatzFrameIntervalMs,
          );
        }
        if (
          !continuousInputActive &&
          timestamp - lastEvaluationAt < passiveFrameIntervalMs
        ) {
          // The offscreen grace period may expire after input stops, even
          // when this settled view does not need another rendered frame.
          runtime.gpuResidency?.refresh(timestamp);
          runtime.geometryResidency?.refresh(timestamp);
          refreshNorthernV309(runtime, timestamp);
          // A final pan or jump can settle before its coalesced phone check is due.
          if (runtime.coarsePointer) checkEarlySurroundings(timestamp, false);
          runtime.surroundingCity?.refresh(timestamp, runtime.controls.target, "idle");
          updatePublicAmenities(timestamp);
          return;
        }
        lastEvaluationAt = timestamp;
        if (
          !runtime.pedestrian.enabled &&
          !controls.enabled &&
          (!customTouchGestureActive ||
            touchPoints.size < 2 ||
            timestamp - lastTouchActivityAt > 10_000)
        ) {
          resetTouchGesture();
        }
        const pedestrianMoving = applyContinuousPedestrian(dtSeconds);
        if (runtime.pedestrian.enabled && runtime.pedestrian.state) {
          emitPedestrianPose(runtime, false, timestamp);
        }
        const panning = runtime.pedestrian.enabled
          ? false
          : applyContinuousPan(dtSeconds);
        const orbiting = runtime.pedestrian.enabled
          ? false
          : applyContinuousOrbit(dtSeconds);
        const flying =
          !runtime.pedestrian.enabled && applyContinuousFlight(dtSeconds);
        const panMomentumActive =
          !runtime.pedestrian.enabled &&
          (panMomentum.x !== 0 || panMomentum.y !== 0) &&
          touchPoints.size === 0;
        // Apply glide before the final terrain/pose checks and visibility decisions.
        // No camera movement may occur between those checks and rendering.
        if (panMomentumActive) {
          const { strafe, forward } = twoFingerPanFlight(
            panMomentum.x * dtSeconds,
            panMomentum.y * dtSeconds,
            undefined,
            panFlightScratch,
          );
          flyCameraRigAlongViewHeading(runtime, strafe, forward);
          decayPanMomentum(panMomentum, dtSeconds, panMomentum);
          if (panMomentum.x === 0 && panMomentum.y === 0 && touchInteracting) {
            touchInteracting = false;
          }
          markSurfaceInteraction(runtime, 220);
        }
        const controlsChanged = runtime.pedestrian.enabled
          ? false
          : controls.update();
        const directControlMoved = directControlChanged;
        directControlChanged = false;
        let stabilizedChanged = false;
        let stabilizedRecovered = false;
        if (!runtime.pedestrian.enabled) {
          const stabilized = stabilizeCameraRig(
            camera,
            controls.target,
            lastSafeCameraPose,
            controls.minDistance,
            controls.maxDistance,
            undefined,
            stabilizationScratch,
          );
          const surfaceChanged = constrainSurfaceCameraRig(
            camera, controls.target, runtime.pedestrian.environment?.groundAt,
            surfaceCameraTunnelExemption(runtime), runtime.navigationScratch.orbitOffset,
            runtime.underside,
          );
          if (surfaceChanged) {
            controls.update();
            stabilized.pose.position.copy(camera.position);
            stabilized.pose.target.copy(controls.target);
          }
          lastSafeCameraPose = stabilized.pose;
          stabilizedChanged = stabilized.changed || surfaceChanged;
          stabilizedRecovered = stabilized.recovered;
          if (stabilizedRecovered) resetTouchGesture();
        }
        // A still camera must let Minecraft settle to one calm frame instead
        // of re-voxelising forever (the "Flirren"); motion still drives the
        // active cadence through the terms below.
        const cameraMoving =
          frameNavigationMoved ||
          touchGestureMoved ||
          flying ||
          panning ||
          orbiting ||
          pedestrianMoving ||
          panMomentumActive ||
          directControlMoved ||
          controlsChanged ||
          stabilizedChanged;
        // Retire only old offscreen GPU copies; the exact scene stays intact.
        if (runtime.hbfStationV291?.update(timestamp, camera, runtime.lightingMode === "minecraft", reducedMotion, runtime.underside)) runtime.renderInvalidated = true;
        if (runtime.surroundingCity?.updateAirportBeaconV378(timestamp, reducedMotion || runtime.underside)) runtime.renderInvalidated = true;
        runtime.gpuResidency?.refresh(timestamp);
        runtime.geometryResidency?.refresh(timestamp);
        refreshNorthernV309(runtime, timestamp);
        if (runtime.resumeSurroundingOutlinesV379 && !runtime.firstUploadParkingV323?.pending) runtime.resumeSurroundingOutlinesV379();
        checkEarlySurroundings(timestamp, cameraMoving);
        runtime.surroundingCity?.refresh(timestamp, runtime.controls.target);
        updatePublicAmenities(timestamp);
        if (runtime.zooAnimalsV282?.update(timestamp, camera, runtime.lightingMode === 'minecraft',
          reducedMotion || runtime.underside)) runtime.renderInvalidated = true;
        runtime.gpuWarmup?.refreshView();
        updatePressehausV272(timestamp, false);
        runtime.scheduleGpuWarmup?.();
        if (runtime.arrivalRoadViewV376) {
          const focus = runtime.pedestrian.enabled ? camera.position : controls.target;
          runtime.arrivalRoadViewV376.update(focus.x, focus.z, timestamp);
        }
        updateMobileBuildingDetails(runtime, timestamp, onWarningRef.current);
        const movingFlagCount =
          stability.animateWind && civicFlagsVisible
            ? runtime.schwellenraumMovingFlagCount
            : 0;
        schwellenraumMotionOptions.flagFrameIntervalMs = flagFrameIntervalMs;
        schwellenraumMotionOptions.lastFlagFrameAt =
          runtime.schwellenraumLastFlagFrameAt;
        schwellenraumMotionOptions.lastPariserPlatzFrameAt =
          runtime.schwellenraumLastPariserPlatzFrameAt;
        schwellenraumMotionOptions.lastWaterFrameAt =
          runtime.schwellenraumLastWaterFrameAt;
        schwellenraumMotionOptions.lastTowerSteamFrameAt =
          runtime.schwellenraumLastTowerSteamFrameAt;
        schwellenraumMotionOptions.towerSteamOnScreen = towerSteamOnScreen;
        schwellenraumMotionOptions.minecraftMobsVisible =
          minecraftEnvironmentVisible;
        schwellenraumMotionOptions.mode = runtime.lightingMode;
        schwellenraumMotionOptions.movingFlagCount = movingFlagCount;
        schwellenraumMotionOptions.pariserPlatzEntitiesOnScreen =
          pariserPlatzEntitiesOnScreen;
        schwellenraumMotionOptions.pariserPlatzEntityCount =
          runtime.schwellenraumPariserPlatzLoop?.movingInstanceCount ?? 0;
        schwellenraumMotionOptions.pariserPlatzFrameIntervalMs =
          pariserPlatzFrameIntervalMs;
        schwellenraumMotionOptions.rainVisible = rainVisible;
        schwellenraumMotionOptions.reducedMotion = reducedMotion;
        schwellenraumMotionOptions.snowVisible = snowVisible;
        schwellenraumMotionOptions.timestamp = timestamp;
        schwellenraumMotionOptions.waterLightCount =
          runtime.schwellenraumWaterLightCount;
        const schwellenraumMotion = schwellenraumMotionDecision(
          schwellenraumMotionOptions,
          schwellenraumMotionScratch,
        );
        roofSignMotionOptions.enabled =
          runtime.berlinerEnsembleRoofSignTargets.length > 0;
        roofSignMotionOptions.fineDetailVisible = runtime.fineDetailVisible;
        roofSignMotionOptions.frameIntervalMs = flagFrameIntervalMs;
        roofSignMotionOptions.hidden = documentHidden;
        roofSignMotionOptions.lastFrameAt =
          runtime.berlinerEnsembleRoofSignLastFrameAt;
        roofSignMotionOptions.reducedMotion = reducedMotion;
        roofSignMotionOptions.timestamp = timestamp;
        roofSignMotionOptions.underside = runtime.underside;
        const roofSignFrameDue =
          roofSignMotionOptions.enabled &&
          roofSignMotionOptions.fineDetailVisible &&
          !roofSignMotionOptions.hidden &&
          !roofSignMotionOptions.reducedMotion &&
          !roofSignMotionOptions.underside &&
          timestamp -
            roofSignMotionOptions.lastFrameAt +
            Number.EPSILON * 1_000 >=
            flagFrameIntervalMs;
        roofSignMotionOptions.onScreen =
          roofSignFrameDue &&
          isBerlinerEnsembleRoofSignOnScreen(
            runtime.berlinerEnsembleRoofSignTargets,
            camera,
            roofSignScreenScratch,
          );
        const roofSignMotion = berlinerEnsembleRoofSignMotionDecision(
          roofSignMotionOptions,
          roofSignMotionScratch,
        );
        const europaStarMotion = europaStarOnScreen &&
          timestamp - runtime.europaCenterStarLastFrameAt + Number.EPSILON * 1_000 >= flagFrameIntervalMs;
        const ordinaryEnvironmentMotion =
          ordinaryEnvironmentVisible &&
          timestamp - lastOrdinaryEnvironmentFrameAt >=
            ordinaryEnvironmentFrameIntervalMs;
        const environmentalMotion =
          outlineMotion ||
          riverFrameDueV348 ||
          floodFrameDue ||
          schwellenraumMotion.animateFlags ||
          schwellenraumMotion.animatePariserPlatzEntities ||
          schwellenraumMotion.animateWaterLight ||
          schwellenraumMotion.animateTowerSteam ||
          ordinaryEnvironmentMotion ||
          europaStarMotion ||
          roofSignMotion.environmentalMotion;

        const isMoving =
          cameraMoving ||
          stability.forceContinuousRender ||
          environmentalMotion;
        // Resolution and official-surface tiers are fixed for a viewport and
        // mode. Input must never resize the canvas or replace the complete
        // city/tree surface underneath a moving camera.
        if (runtime.renderInvalidated) {
          setSurfacePresentation(runtime, stability.pinInteractionSurface);
        }
        // Ink retains its stable projection fade; small ornament follows its
        // actual world bounds on every pan/orbit. Complete facades and forms
        // stay present, without a movement/settling visibility switch.
        const farDetailChanged =
          cameraMoving || runtime.renderInvalidated
            ? updateFarZoomAntiFlicker(
                runtime,
                camera.position.distanceTo(controls.target),
                renderer.domElement.clientHeight || window.innerHeight,
              )
            : false;
        // The sun and its shadow camera stay fixed in world space. Orbit,
        // flight and walking redraw the view without rebuilding that atlas;
        // source/visibility/light mutations explicitly retain a refresh.
        const shadowRefresh =
          renderer.shadowMap.enabled &&
          runtime.shadowInvalidated &&
          !cameraMoving;
        // Visible civic cloth can request its own cadenced idle render in
        // every mode. Views with no screen-sized flag or other active source
        // hold their framebuffer; RAF remains alive for input and loaders.
        renderFrameSources.cameraMoving = cameraMoving;
        renderFrameSources.environmentalMotion = environmentalMotion;
        renderFrameSources.presentationChanged =
          farDetailChanged || shadowRefresh;
        renderFrameSources.renderInvalidated = runtime.renderInvalidated;
        const renderRequired = renderFrameRequired(renderFrameSources);
        if (!renderRequired) {
          return;
        }
        // Keep the already-presented framebuffer during a cold world switch.
        // Drawing while the old root is hidden and the new root is still null
        // exposes sky holes between accessory models. Loaders and input keep
        // running, without a snapshot texture or a second resident world.
        if (
          !startupCurtainMayOpen(currentStartupPresentationStatus(runtime))
        ) {
          return;
        }
        const frameIntervalMs = isMoving ? ACTIVE_MOTION_FRAME_INTERVAL_MS : 0;
        if (timestamp - lastRenderedAt < frameIntervalMs) {
          return;
        }
        // Input has already updated the camera. Retain its dirty frame, the
        // pending resize and shadow state until the previous GPU work completes.
        if (cityFrames?.deferPresentation(
          pendingViewport !== null || runtime.lightingMode !== submittedMode ||
          camera.position.distanceToSquared(submittedPosition) > 1e-6 ||
          1 - Math.abs(camera.quaternion.dot(submittedRotation)) > 1e-10 ||
          !camera.projectionMatrix.equals(submittedProjection),
        )) {
          runtime.renderInvalidated = true;
          return;
        }
        lastRenderedAt = timestamp;
        applyPendingViewport();
        // The cutaway also engages when the camera itself flies into the
        // Tiergartentunnel tube, not only when orbiting below the horizon.
        const physicallyInsideTunnel =
          runtime.pedestrian.state?.insideTunnel === true ||
          (!runtime.pedestrian.enabled &&
            runtime.tunnelInteriorAt?.(
              camera.position.x,
              camera.position.y,
              camera.position.z,
            ) === true);
        if (physicallyInsideTunnel !== runtime.cameraInsideTunnel) {
          runtime.cameraInsideTunnel = physicallyInsideTunnel;
          invalidateScenePresentation(runtime);
          if (!runtime.pedestrian.enabled) {
            setTunnelPresentation(
              runtime.tunnel,
              runtime.underside,
              physicallyInsideTunnel,
            );
            setTunnelPortalPresentation(
              runtime.tunnelPortals,
              runtime.underside,
              voxelModeActive(runtime),
              physicallyInsideTunnel,
            );
            setEnvironmentalPresentation(runtime);
          }
        }
        const framedPortal = runtime.tunnelPortalInteriorVisible;
        const underside = cameraUnderside(runtime);
        if (underside !== runtime.underside) {
          setModelMaterialState(runtime, underside);
          notifyView(runtime, onViewChangeRef.current);
        }
        underwaterPresentationOptions.waterLevelY = runtime.lightingMode === "flood"
          ? floodWaterLevel(runtime.floodDepth) : WATER_LEVEL_Y;
        underwaterPresentationOptions.cameraY = camera.position.y;
        const belowWaterInDryInterior = runtime.lightingMode !== "flood" &&
          camera.position.y < WATER_LEVEL_Y - .2 && surfaceCameraTunnelExemption(runtime);
        underwaterPresentationOptions.insideTunnel =
          physicallyInsideTunnel || framedPortal || belowWaterInDryInterior;
        underwaterPresentationOptions.underside = underside;
        setUnderwaterPresentation(
          runtime,
          shouldUseUnderwaterPresentation(underwaterPresentationOptions),
        );
        if (floodAnimating && runtime.floodWater) {
          // Bound resumption after a hidden tab or loading stall; never catch up.
          runtime.floodElapsedSeconds += Math.min(0.1, Math.max(0,
            (timestamp - runtime.floodLastFrameAt) / 1000));
          runtime.floodLastFrameAt = timestamp;
          updateFloodWater(runtime.floodWater, runtime.floodElapsedSeconds);
        }
        if (ordinaryEnvironmentMotion) {
          const ordinaryDtSeconds = Number.isFinite(
            lastOrdinaryEnvironmentFrameAt,
          )
            ? MathUtils.clamp(
                (timestamp - lastOrdinaryEnvironmentFrameAt) / 1_000,
                0,
                0.1,
              )
            : 0;
          updateModerateRain(
            runtime.rain,
            reducedMotion ? ordinaryDtSeconds * 0.45 : ordinaryDtSeconds,
            controls.target,
            runtime.lightingMode,
          );
          updateSnowstorm(
            runtime.snowstorm,
            reducedMotion ? ordinaryDtSeconds * 0.38 : ordinaryDtSeconds,
            controls.target,
          );
          if (runtime.minecraftMobs?.group.visible) {
            updateMinecraftMobs(
              runtime.minecraftMobs,
              reducedMotion ? ordinaryDtSeconds * 0.35 : ordinaryDtSeconds,
              camera.position,
            );
          }
          if (runtime.minecraftLootBoxes?.group.visible) {
            updateMinecraftLootBoxes(
              runtime.minecraftLootBoxes,
              runtime.pedestrian.enabled ? camera.position : null,
              ordinaryDtSeconds,
            );
          }
          lastOrdinaryEnvironmentFrameAt = timestamp;
        } else {
          if (schwellenraumMotion.animateWaterLight) {
            runtime.schwellenraumWaterElapsedSeconds +=
              SCHWELLENRAUM_WATER_FRAME_INTERVAL_MS / 1_000;
            updateSchwellenraumWaterAtmosphere(
              schwellenraumWaterRoots(runtime),
              runtime.schwellenraumWaterElapsedSeconds,
              reducedMotion,
            );
            runtime.schwellenraumLastWaterFrameAt = timestamp;
          }
        }
        if (schwellenraumMotion.animateFlags) {
          runtime.schwellenraumFlagElapsedSeconds += flagFrameIntervalMs / 1000;
          updateSchwellenraumMovingFlags(
            schwellenraumMovingRoots(runtime),
            runtime.schwellenraumFlagElapsedSeconds,
            runtime.civicWindFlagTargets,
          );
          runtime.schwellenraumLastFlagFrameAt = timestamp;
        }
        if (
          schwellenraumMotion.animatePariserPlatzEntities &&
          runtime.schwellenraumPariserPlatzLoop
        ) {
          runtime.schwellenraumPariserPlatzElapsedSeconds +=
            pariserPlatzFrameIntervalMs / 1_000;
          updatePariserPlatzEntityLoop(
            runtime.schwellenraumPariserPlatzLoop,
            runtime.schwellenraumPariserPlatzElapsedSeconds,
          );
          runtime.schwellenraumLastPariserPlatzFrameAt = timestamp;
        }
        if (
          schwellenraumMotion.animateTowerSteam && runtime.schwellenraumTowerSteam
        ) {
          runtime.schwellenraumTowerSteamElapsedSeconds +=
            SCHWELLENRAUM_TOWER_STEAM_FRAME_INTERVAL_MS / 1_000;
          updateSchwellenraumTowerSteam(
            runtime.schwellenraumTowerSteam,
            runtime.schwellenraumTowerSteamElapsedSeconds,
          );
          runtime.schwellenraumLastTowerSteamFrameAt = timestamp;
        }
        if (roofSignMotion.animate) {
          runtime.berlinerEnsembleRoofSignElapsedSeconds +=
            flagFrameIntervalMs / 1_000;
          updateBerlinerEnsembleRoofSign(
            runtime.berlinerEnsembleRoofSignTargets,
            runtime.berlinerEnsembleRoofSignElapsedSeconds,
          );
          runtime.berlinerEnsembleRoofSignLastFrameAt = timestamp;
        }
        if (europaStarMotion) {
          runtime.europaCenterStarElapsedSeconds += Math.min(0.25,
            Math.max(0, timestamp - runtime.europaCenterStarLastFrameAt) / 1_000);
          updateEuropaCenterStars(runtime.europaCenterStarTargets, runtime.europaCenterStarElapsedSeconds);
          runtime.europaCenterStarLastFrameAt = timestamp;
        }
        // Validate the central replacement against this frame's final model
        // and lighting. Skipped RAF callbacks keep the previous framebuffer.
        runtime.governmentCentralV321?.sync();
        if (shadowRefresh) renderer.shadowMap.needsUpdate = true;
        if (runtime.presentationReady && !runtime.firstCityFrameRendered) {
          // Submit visible materials together before the first draw requests
          // uniforms from any one program. The driver can link in parallel.
          queueOpeningShaderProgramsV383(renderer, camera, scene, scene, composer.readBuffer, true);
        }
        composer.render();
        if (cityFrames) {
          cityFrames.submitted();
          submittedPosition.copy(camera.position);
          submittedRotation.copy(camera.quaternion);
          submittedProjection.copy(camera.projectionMatrix);
          submittedRoadClip?.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
          submittedMode = runtime.lightingMode;
        }
        if (runtime.presentationReady && !runtime.firstCityFrameRendered) {
          runtime.firstCityFrameRendered = true;
          // The nearby city gets its first paint before the ordinary outer
          // supplements compete with its renderer and construction work.
          void yieldStartupPaintV309(runtime.loadSignal)
            .then(() => {
              // Transfer the bounded district index during first-upload storage.
              // Geometry still waits for the existing mobile admission gates.
              if (!runtime.disposed && !runtime.contextLost && !runtime.surroundingCity &&
                  !runtime.surroundingCityPendingV323 && runtime.firstUploadParkingV323?.pending) {
                runtime.districtPreload = preloadSurroundingManifest(
                  new URL("../surrounding-berlin-v159/manifest.json", runtime.sceneRootUrl), runtime.loadSignal);
              }
              runtime.surroundingCity?.refresh(performance.now(), runtime.pedestrian.enabled ? camera.position : controls.target);
              startSurroundingCity(runtime);
            }, () => undefined);
        }
        // A successful submission renews the district budget. Wake a blocked
        // pump here, never from a skipped animation frame or a failed draw.
        runtime.surroundingCity?.onFramePresented?.();
        if(runtime.isoWorld&&!voxelModeActive(runtime))runtime.firstUploadParkingV323?.afterRender();
        if (shadowRefresh) runtime.shadowInvalidated = false;
        runtime.renderInvalidated = false;
      };
      animate();

      const yieldSceneTask = runtime.mobileConstruction?.yieldTask ?? yieldStartupWork;
      const startupFetcher = startupSources?.adopt();
      const sceneManifestPromise = fetchJsonWithRetry<SceneManifest>(new URL(sceneUrl, window.location.href), {
        signal: loadController.signal,
        fetcher: startupFetcher,
      });
      primeRequestedWorldPayloads(runtime, lightingModeRef.current, startupFetcher);
      startupSources?.discard();
      void sceneManifestPromise
        .then(async (manifest) => {
          if (runtime.mobileConstruction?.suspended) await yieldSceneTask();
          if (disposed) {
            return;
          }
          runtime.landmarkByName = new Map(
            manifest.landmarks.map((landmark) => [landmark.name, landmark]),
          );
          // Frame the chosen arrival before construction/streaming starts,
          // so the first visible city and the first detail districts agree.
          if (!initialNavigationRef.current && !initialWalkingStartRef.current && !initialFlightStartRef.current && openingLandmarkRef.current === selectedRef.current) {
            focusLandmark(selectedRef.current, true, true);
          }
          // World payloads are the first visible content. Start them as soon
          // as the tunnel course is known, then construct secondary civic and
          // cultural detail in yielded slices instead of serialising both
          // network and geometry work behind one long main-thread task.
          runtime.tunnelPoints = manifest.tiergartentunnel.points;
          runtime.tunnelPortalCourse = manifest.tiergartentunnel;
          runtime.tunnelInteriorAt = createTunnelInteriorTester(
            manifest.tiergartentunnel,
          );
          // Build the complete station before any retained source aperture can
          // be admitted by the preview or its progressive refinement batches.
          const parliamentRooms = createParliamentInteriorsV295();
          markAuthoredFlatUnlit(parliamentRooms);
          if (runtime.coarsePointer) { parliamentRooms.traverse(compactStaticGeometry); interleaveStaticGeometry(parliamentRooms); }
          parliamentRooms.visible = runtime.lightingMode !== "minecraft";
          runtime.signatures.add(parliamentRooms);
          setSchwellenraumParliamentInteriorV295(runtime.schwellenraumInteriors,true);
          runtime.gpuResidency?.enqueue(parliamentRooms);
          runtime.geometryResidency?.enqueue(parliamentRooms);
          const hbfSignature = manifest.architectural_signatures?.find(signature => signature.id === "hauptbahnhof-model");
          if (hbfSignature) {
            const stationModel = createArchitecturalSignature(hbfSignature);
            if (stationModel) {
              markAuthoredFlatUnlit(stationModel);
              if (runtime.coarsePointer) {
                stationModel.traverse(compactStaticGeometry);
                interleaveStaticGeometry(stationModel);
              }
              runtime.signatures.add(stationModel);
              (runtime.hbfStationV291 ??= createHbfStationRuntimeV291()).register(stationModel);
              runtime.gpuResidency?.enqueue(stationModel);
              runtime.geometryResidency?.enqueue(stationModel);
            }
          }
          if (lightingModeRef.current === "minecraft") {
            ensureVoxelWorld(runtime, onWarningRef.current);
          } else {
            ensureIsoWorld(runtime, onWarningRef.current);
          }
          const hasMitteTrees = matchesMitteTreeSceneV375(manifest);
          runtime.mitteTreesV375 = hasMitteTrees;
          if (hasMitteTrees) {
            const trees = createMitteCanopiesV376(manifest.tiergartentunnel, !runtime.coarsePointer);
            earlyEasternStand = trees.children[0];
            runtime.parkDetails.add(trees);
            applyLightingToRoot(trees, runtime.lightingMode, runtime.nightLightsOn);
            setParkSnowPresentation(runtime.parkDetails, runtime.lightingMode === "snowstorm");
            runtime.parkDetails.visible = !runtime.underside && !voxelModeActive(runtime);
          }
          await yieldSceneTask();
          if (runtime.disposed) return;
          runtime.civicDetails.removeFromParent();
          runtime.civicDetails = createCivicLandmarks(manifest.landmarks);
          runtime.civicDetails.visible = civicDetailsVisible(runtime.underside);
          markAuthoredFlatUnlit(runtime.civicDetails);
          freezeStaticSceneTransform(runtime.civicDetails);
          scene.add(runtime.civicDetails);
          applyLightingToRoot(
            runtime.civicDetails,
            runtime.lightingMode,
            runtime.nightLightsOn,
          );
          if (runtime.coarsePointer) interleaveStaticGeometry(runtime.civicDetails);
          runtime.gpuResidency?.enqueue(runtime.civicDetails);
          runtime.geometryResidency?.enqueue(runtime.civicDetails);
          updateWindFlags(
            runtime.civicDetails,
            runtime.schwellenraumFlagElapsedSeconds,
          );
          refreshSchwellenraumMovingFlagCount(runtime);
          if (runtime.lightingMode === "minecraft") {
            setMinecraftMaterialPresentation(
              runtime.civicDetails,
              runtime.minecraftMaterialState,
              true,
            );
          }
          runtime.governmentCentralV321?.release(runtime.centralDetails);
          runtime.centralDetails.removeFromParent();
          runtime.centralDetails = createCentralCivicDetails(
            manifest.landmarks,
            runtime.coarsePointer ? "mobile" : "full",
            { includeLegacyResearchMinistry: false, includeLegacyHungarianFacade: false, embassiesV264: true, surveyedGate: true },
          );
          setDiningLegacyVisibilityV296(runtime);
          runtime.centralDetails.visible = centralCivicDetailsVisible(
            runtime.underside,
          );
          freezeStaticSceneTransform(runtime.centralDetails);
          scene.add(runtime.centralDetails);
          runtime.centralDetails.userData.ensembleV411 = true;
          syncHeritageV411(runtime);
          applyLightingToRoot(
            runtime.centralDetails,
            runtime.lightingMode,
            runtime.nightLightsOn,
          );
          if (runtime.coarsePointer) interleaveStaticGeometry(runtime.centralDetails);
          await ensureGovernmentCentralV321(runtime);
          if(runtime.disposed)return;
          runtime.gpuResidency?.enqueue(runtime.centralDetails);
          runtime.geometryResidency?.enqueue(runtime.centralDetails);
          setBerlinerEnsemblePublicArtSnow(
            runtime.centralDetails,
            runtime.lightingMode === "snowstorm",
          );
          if (runtime.lightingMode === "minecraft") {
            setMinecraftMaterialPresentation(
              runtime.centralDetails,
              runtime.minecraftMaterialState,
              true,
            );
          }
          setMinecraftArchitecturePresentation(
            runtime.signatures,
            runtime.centralDetails,
            voxelModeActive(runtime),
          );
          applyRuntimeMinecraftVisibility(runtime, voxelModeActive(runtime));
          setWindFlagWinterPresentation(
            runtime.civicDetails,
            runtime.lightingMode === "snowstorm",
          );
          await yieldSceneTask();
          if (runtime.disposed) return;
          runtime.focusCameraByName.set("Schweizerische Botschaft", {
            azimuth_degrees: -42,
            distance_m: 88,
            polar_degrees: 52,
            target_height_m: 9,
            target_world: [-5.21648, 3.86, -244.099765],
          });
          runtime.focusCameraByName.set("Fahne der Einheit", {
            azimuth_degrees: -40,
            distance_m: 76,
            polar_degrees: 58,
            target_height_m: 14,
            target_world: [226.039773, 4.18, 57.925456],
          });
          runtime.focusCameraByName.set("Spielplatz an der Luiseninsel", {
            azimuth_degrees: -30,
            distance_m: 82,
            polar_degrees: 38,
            target_height_m: 0,
            target_world: [-324, 4.05, 886],
          });
          // The Goldelse stands 67 m up and faces west down the Straße des
          // 17. Juni, so the camera has to come at her from the west and stay
          // near her own height; the default overhead framing shows her back.
          runtime.focusCameraByName.set("Siegessäule", {
            azimuth_degrees: -70,
            distance_m: 54,
            fov_degrees: 31,
            polar_degrees: 80,
            target_height_m: 63,
            target_world: [-1459, 2.1, 456],
          });
          // The team drives east over the attic, so a south-east three-quarter
          // view at their own height is the one that lets you count four
          // horses; the default overview reduces them to one bronze lump.
          runtime.focusCameraByName.set("Quadriga mit Victoria", {
            azimuth_degrees: 42,
            distance_m: 32,
            fov_degrees: 30,
            polar_degrees: 78,
            target_height_m: 25,
            target_world: [417.9, 4.73, 301.42],
          });
          // The generic park camera leaves the Luiseninsel buried under a
          // canopy at quarter scale. A high, close garden view reveals the
          // water ring, Schmuckbeete and paired marble figures together.
          runtime.focusCameraByName.set("Luiseninsel", {
            azimuth_degrees: 24,
            distance_m: 126,
            fov_degrees: 34,
            polar_degrees: 39,
            target_height_m: 0,
            target_world: [-495.66, 4.35, 879.81],
          });
          // South-east of the basin, looking back along the wedge: the plunge
          // face is nearest and the crown recedes to the low north entrance.
          runtime.focusCameraByName.set("Invalidenpark / Sinkende Mauer", {
            azimuth_degrees: 38,
            distance_m: 78,
            polar_degrees: 64,
            target_height_m: 3,
            target_world: [358, 5.3, -1150],
          });
          // Both Hauptbahnhof crossings are long, low structures. The generic
          // 190 m landmark framing made their construction unreadable, so use
          // stable oblique views that show deck, side girder and supports at
          // once without cropping either bank.
          runtime.focusCameraByName.set("Gustav-Heinemann-Brücke", {
            azimuth_degrees: 65,
            distance_m: 122,
            polar_degrees: 63,
            target_height_m: 0,
            target_world: [-36.9, 8, -445.17],
          });
          runtime.focusCameraByName.set("Hugo-Preuß-Brücke", {
            azimuth_degrees: 35,
            distance_m: 138,
            polar_degrees: 61,
            target_height_m: 0,
            target_world: [57.3, 8, -517.71],
          });
          runtime.focusCameraByName.set(WEIDENDAMMER_BRIDGE_PROFILE.name, {
            ...WEIDENDAMMER_BRIDGE_FOCUS_CAMERA,
            target_world: [...WEIDENDAMMER_BRIDGE_FOCUS_CAMERA.target_world],
          });
          const brechtFocus = BERLINER_ENSEMBLE_PUBLIC_ART_PROFILE.brecht.focus;
          runtime.focusCameraByName.set(
            BERLINER_ENSEMBLE_PUBLIC_ART_PROFILE.brecht.name,
            {
              azimuth_degrees: brechtFocus.azimuthDegrees,
              distance_m: brechtFocus.distanceM,
              fov_degrees: brechtFocus.fovDegrees,
              polar_degrees: brechtFocus.polarDegrees,
              target_height_m: brechtFocus.targetHeightM,
              target_world: [...brechtFocus.targetWorldM],
            },
          );
          const scharnhorstProfile =
            INVALIDENFRIEDHOF_DETAIL_PROFILE.graves.scharnhorst;
          runtime.focusCameraByName.set(scharnhorstProfile.landmarkName, {
            azimuth_degrees: scharnhorstProfile.focus.azimuthDegrees,
            distance_m: scharnhorstProfile.focus.distanceM,
            fov_degrees: scharnhorstProfile.focus.fovDegrees,
            polar_degrees: scharnhorstProfile.focus.polarDegrees,
            target_height_m: scharnhorstProfile.focus.targetHeightM,
            target_world: [...scharnhorstProfile.focus.targetWorldM],
          });
          // Source-aligned vehicles now occupy the full forecourt. Aim at
          // its centre so the 84 m-wide ensemble stays in the same frame.
          runtime.focusCameraByName.set("Sowjetisches Ehrenmal Tiergarten", {
            // Spherical azimuth 0 is +z: the Strasse des 17. Juni side.
            azimuth_degrees: 0,
            distance_m: 145,
            polar_degrees: 60,
            target_height_m: 3,
            target_world: [31, 4.79, 277],
          });
          runtime.focusCameraByName.set(
            "Beethoven-Haydn-Mozart-Denkmal",
            composerMemorialFocusCamera(),
          );
          // v0.58.0: the ensemble is three separate OSM points spread
          // across ~55 m E-W and ~125 m N-S (Koenigin Luise at the south,
          // Friedrich Wilhelm III across the water to the north-west,
          // Jung-Wilhelm on the small island to the north-east), so a
          // camera at the sight's own centroid used the generic distance
          // fallback and left all three marble figures too small and
          // half-hidden by trees to read. Pull back and look north from
          // south of Luise's own pedestal so all three read in one frame.
          runtime.focusCameraByName.set("Königin-Luise-Denkmal (Luiseninsel)", {
            azimuth_degrees: 8,
            distance_m: 95,
            polar_degrees: 62,
            target_height_m: 3.5,
            target_world: [-488.2, 5.2, 889.2],
          });
          // Keep selection and focus on the same source-bound OSM anchor as
          // the authored model; this avoids the former generic overview.
          runtime.focusCameraByName.set(
            WAGNER_MEMORIAL_PROFILE.name,
            wagnerMemorialFocusCamera("day"),
          );
          runtime.focusCameraByName.set(
            MOABIT_PRISON_MEMORIAL_PROFILE.name,
            moabitPrisonMemorialFocusCamera("day"),
          );
          for (const signature of manifest.architectural_signatures ?? []) {
            const model = signature.id === "hauptbahnhof-model" &&
              runtime.signatures.children.some(child => child.userData.hbfMotionFrameV291?.native === false)
              ? null : createArchitecturalSignature(signature, { parliamentInteriorsV295: runtime.signatures.children.some(child=>child.userData.parliamentInteriorsV295 === true && child.userData.native === false) });
            if (model) {
              markAuthoredFlatUnlit(model);
              if (runtime.coarsePointer) {
                model.traverse(compactStaticGeometry);
                interleaveStaticGeometry(model);
              }
              runtime.signatures.add(model);
              if (model.userData.hbfMotionFrameV291) {
                (runtime.hbfStationV291 ??= createHbfStationRuntimeV291()).register(model);
              }
              runtime.gpuResidency?.enqueue(model);
              runtime.geometryResidency?.enqueue(model);
            }
            const focusCamera = focusCameraForSignature(signature);
            if (focusCamera) {
              runtime.focusCameraByName.set(
                signature.landmark_name,
                focusCamera,
              );
            }
          }
          applyLightingToRoot(
            runtime.signatures,
            runtime.lightingMode,
            runtime.nightLightsOn,
          );
          updateWindFlags(
            runtime.signatures,
            runtime.schwellenraumFlagElapsedSeconds,
          );
          refreshSchwellenraumMovingFlagCount(runtime);
          if (runtime.lightingMode === "minecraft") {
            setMinecraftMaterialPresentation(
              runtime.signatures,
              runtime.minecraftMaterialState,
              true,
            );
          }
          setMinecraftArchitecturePresentation(
            runtime.signatures,
            runtime.centralDetails,
            voxelModeActive(runtime),
          );
          applyRuntimeMinecraftVisibility(runtime, voxelModeActive(runtime));
          setWindFlagWinterPresentation(
            runtime.signatures,
            runtime.lightingMode === "snowstorm",
          );
          await yieldSceneTask();
          if (runtime.disposed) return;
          runtime.monuments.removeFromParent();
          runtime.monuments = createMemorialLandmarks(manifest.landmarks);
          runtime.monuments.add(
            createKrolloperSculptureEnsemble(
              runtime.coarsePointer ? "mobile" : "full",
            ),
          );
          runtime.monuments.add(createQueerRainbowMemorial());
          runtime.monuments.add(createCsdAttackMemorial());
          runtime.monuments.add(
            createBerlinJunction(BERLIN_JUNCTION_PROFILE.groundYM),
          );
          runtime.monuments.add(createSonyCenterForumRoof());
          runtime.focusCameraByName.set(QUEER_RAINBOW_MEMORIAL_PROFILE.name, {
            azimuth_degrees: -18,
            distance_m: 20,
            fov_degrees: 39,
            polar_degrees: 72,
            target_height_m: 2.1,
            target_world: [...QUEER_RAINBOW_MEMORIAL_PROFILE.worldM],
          });
          runtime.focusCameraByName.set(CSD_ATTACK_MEMORIAL_PROFILE.name, {
            azimuth_degrees: -124,
            distance_m: 23,
            fov_degrees: 39,
            polar_degrees: 70,
            target_height_m: 2.1,
            target_world: [...CSD_ATTACK_MEMORIAL_PROFILE.worldM],
          });
          runtime.monuments.userData.modelCount =
            runtime.monuments.children.length;
          markAuthoredFlatUnlit(runtime.monuments);
          setQueerRainbowMemorialSnow(
            runtime.monuments,
            runtime.lightingMode === "snowstorm",
          );
          setCsdAttackMemorialSnow(
            runtime.monuments,
            runtime.lightingMode === "snowstorm",
          );
          setSovietMemorialSmoothVisibility(runtime.monuments, !voxelModeActive(runtime));
          setComposerMemorialSmoothVisibility(runtime.monuments, !voxelModeActive(runtime));
          setTiergartenLiteraryMemorialSmoothVisibility(
            runtime.monuments,
            !voxelModeActive(runtime),
          );
          setTiergartenLiteraryMemorialsSnow(
            runtime.monuments,
            runtime.lightingMode === "snowstorm",
          );
          setWagnerMemorialSmoothVisibility(
            runtime.monuments,
            !voxelModeActive(runtime),
          );
          setBerlinJunctionPresentation(
            runtime.monuments,
            voxelModeActive(runtime),
          );
          setSintiRomaMemorialPresentation(runtime.monuments, voxelModeActive(runtime));
          setStelenfeldPresentation(runtime.monuments, voxelModeActive(runtime), runtime.lightingMode === "snowstorm");
          setWagnerMemorialSnow(
            runtime.monuments,
            runtime.lightingMode === "snowstorm",
          );
          freezeStaticSceneTransform(runtime.monuments);
          scene.add(runtime.monuments);
          runtime.monuments.userData.literatureV411 = true;
          syncHeritageV411(runtime);
          runtime.openingDetailReady = true;
          notifyPresentationReadyWhenPossible(runtime);
          applyLightingToRoot(
            runtime.monuments,
            runtime.lightingMode,
            runtime.nightLightsOn,
          );
          if (runtime.coarsePointer) interleaveStaticGeometry(runtime.monuments);
          // The monuments arrive independently of the drawn-world/park
          // builders. Register their thin guard, offerings and bench slats
          // immediately so a cold Minecraft start receives the same stable
          // far-distance fade as Day without waiting for a later park load.
          collectFarZoomAntiFlickerTargets(runtime);
          await yieldSceneTask();
          if (runtime.disposed) return;
          const cityWestEarly = runtime.cityWestEarlyV379 ??= {};
          const church = await prepareDrawnChurchV379(runtime);
          if (runtime.disposed || runtime.loadSignal.aborted) return;
          runtime.culturalDetails.removeFromParent();
          runtime.culturalDetails = createCulturalLandmarks(manifest.landmarks);
          if (church.parent) releaseOpeningCastleV378(runtime, church);
          church.visible = true;
          cityWestEarly.drawnAdopted = true;
          const expandedDetails = createExpandedCityDetails(manifest.landmarks, {
            detailProfile: runtime.coarsePointer ? "mobile" : "full",
            includeLegacyAnhalter: false,
            includePotsdamerSouthHall: false,
            earlyBreitscheid: church,
            regionalCharlottenburgerTor: true,
            surveyedDprkEmbassy: true,
          });
          cityWestEarly.drawn = undefined;
          cityWestEarly.prepared = undefined;
          setInvalidenfriedhofSnow(
            expandedDetails,
            runtime.lightingMode === "snowstorm",
          );
          setMoabitPrisonMemorialSnow(
            expandedDetails,
            runtime.lightingMode === "snowstorm",
          );
          setMoabitPrisonMemorialSmoothVisibility(
            expandedDetails,
            !voxelModeActive(runtime),
          );
          const tillaDurieux = expandedDetails.getObjectByName(
            "Tilla-Durieux-Park lawn sculpture",
          );
          if (tillaDurieux) {
            // Terrain remains terrain in Minecraft too. Keep the authored
            // counter-slope with the mode-independent signature layer while
            // the rest of the fine cultural props can still be culled.
            tillaDurieux.removeFromParent();
            runtime.signatures.add(tillaDurieux);
            applyLightingToRoot(
              tillaDurieux,
              runtime.lightingMode,
              runtime.nightLightsOn,
            );
            if (runtime.coarsePointer) interleaveStaticGeometry(tillaDurieux);
            if (runtime.lightingMode === "minecraft") {
              setMinecraftMaterialPresentation(
                tillaDurieux,
                runtime.minecraftMaterialState,
                true,
              );
            }
          }
          runtime.culturalDetails.add(expandedDetails);
          syncPotsdamerLegacyNorth(runtime);
          freezeStaticSceneTransform(runtime.culturalDetails);
          scene.add(runtime.culturalDetails);
          setStarbucksPariserPlatzSnow(
            runtime.culturalDetails,
            runtime.lightingMode === "snowstorm",
          );
          applyLightingToRoot(
            runtime.culturalDetails,
            runtime.lightingMode,
            runtime.nightLightsOn,
          );
          if (runtime.coarsePointer) interleaveStaticGeometry(runtime.culturalDetails);
          await ensureWilhelmHousingLegacyV324(runtime);
          // Cultural details arrive after the initial anti-flicker scan. Add
          // the thin storefront mullions, lettering and Adlon facade accents
          // immediately so late-loaded close detail remains stable at range.
          collectFarZoomAntiFlickerTargets(runtime);
          if (
            runtime.lightingMode === "minecraft" &&
            !voxelModeActive(runtime)
          ) {
            setMinecraftMaterialPresentation(
              runtime.culturalDetails,
              runtime.minecraftMaterialState,
              true,
            );
          }
          applyRuntimeMinecraftVisibility(runtime, voxelModeActive(runtime));
          await yieldSceneTask();
          if (runtime.disposed) return;
          for (const landmark of manifest.landmarks) {
            const focusCamera = culturalFocusCamera(landmark.name);
            if (focusCamera) {
              runtime.focusCameraByName.set(landmark.name, focusCamera);
            }
            const expandedFocusCamera = expandedCityFocusCamera(landmark);
            if (expandedFocusCamera) {
              runtime.focusCameraByName.set(landmark.name, expandedFocusCamera);
            }
            const centralFocusCamera = centralCivicFocusCamera(landmark);
            if (centralFocusCamera) {
              runtime.focusCameraByName.set(landmark.name, centralFocusCamera);
            }
          }
          let deferredDetailsStarted = false;
          runtime.startDeferredDetails = () => {
            const parkSuspended = () => runtime.contextLost ||
              (runtime.coarsePointer && (document.hidden || recoveryPageHidden || !isoWorldIntentActive(runtime)));
            if (parkSuspended() || runtime.firstUploadParkingV323?.pending || deferredDetailsStarted || !manifest.park_details?.file) {
              return;
            }
            // Finish the required city before optional smooth park construction.
            if(!runtime.isoWorld)return;
            if (
              runtime.coarsePointer && !runtime.mobileRoadSnapshot?.viewReady &&
              (runtime.progressiveWorldState === "waiting" || runtime.progressiveWorldState === "loading" ||
                runtime.progressiveWorldStartCancel !== undefined ||
                (runtime.progressiveWorldInput !== undefined &&
                  runtime.progressiveWorldState === "idle"))
            ) {
              return;
            }
            deferredDetailsStarted = true;
            const loadParkDetails = (): void => {
              if (runtime.disposed) {
                return;
              }
              if (parkSuspended()) {
                deferredDetailsStarted = false;
                return;
              }
              const parkUrl = new URL(
                manifest.park_details!.file,
                runtime.sceneRootUrl,
              );
              void fetchJsonWithRetry<ParkDetailsPayload>(parkUrl, {
                signal: loadController.signal,
              })
                .then(async (payload) => {
                  if (runtime.disposed) {
                    return;
                  }
                  if (parkSuspended()) {
                    deferredDetailsStarted = false;
                    return;
                  }
                  const park = hasMitteTrees ? withCanopyParkV376(payload) : payload;
                  const options = {
                    fritzCourseV366: true,
                    pathTerrainAt: runtime.districtPathTerrainAt,
                    invalidenGroundV371: runtime.isoWorld?.userData.invalidenGroundV371 === true,
                    streetFurnitureTerrainAt: (x: number, z: number, sourceY: number) =>
                      runtime.pedestrian.environment?.groundAt(x, z) ?? sourceY,
                    detailProfile: runtime.coarsePointer ? "mobile" as const : "full" as const,
                    settledDetail: !runtime.coarsePointer,
                    tunnel: manifest.tiergartentunnel ?? null,
                  };
                  let staging: Group | null = null;
                  let details: Group;
                  let northPropsOwner: NorthernFidelityBundleV309 | undefined;
                  let northPropsTransaction: NorthTerrainDrapingV309Transaction | undefined;
                  const constructionCancelled = () => runtime.disposed || loadController.signal.aborted ||
                    parkSuspended();
                  try {
                    // Both input profiles keep their exact original options.
                    // Packed scratch and task boundaries also prevent desktop
                    // startup from building the whole park in one blocking task.
                    details = await createParkDetailsCooperative(park, options, {
                      yieldTask: yieldStartupWork,
                      isCancelled: constructionCancelled,
                      onRoot: (root) => { staging = root; },
                    });
                    await completeCooperatively(parkStaticInstancesSteps(details), {
                      yieldTask: yieldStartupWork, isCancelled: constructionCancelled,
                    });
                    // Pin the final mobile attribute layout before staging
                    // retained trees/paths against any live measured terrain.
                    if (runtime.coarsePointer) interleaveStaticGeometry(details);
                    if (!voxelModeActive(runtime)) {
                      northPropsOwner = currentNorthernV309(runtime);
                      if (northPropsOwner) northPropsTransaction = await completeCooperatively(northPropsOwner.preparePropsSteps(details), {
                        yieldTask: yieldStartupWork, isCancelled: constructionCancelled,
                      });
                    }
                    // Recheck after the promise boundary, before touching the
                    // scene or collision index of a possibly retired runtime.
                    if (constructionCancelled() || northPropsOwner && currentNorthernV309(runtime) !== northPropsOwner) {
                      throw new DOMException("Park construction cancelled", "AbortError");
                    }
                  } catch (error: unknown) {
                    northPropsTransaction?.rollback();
                    if (staging) disposeObject3D(runtime, staging);
                    // Hidden/cancelled work owns no published park resources.
                    // Resume through the existing visibility/mode lifecycle.
                    deferredDetailsStarted = false;
                    throw error;
                  }
                  const previousDetails = runtime.parkDetails;
                  const previousParent = previousDetails.parent;
                  let published = false;
                  try {
                    previousDetails.removeFromParent();
                    runtime.parkDetails = details;
                    const voxelMode = voxelModeActive(runtime);
                    details.visible = !runtime.underside && !voxelMode;
                    setParkDetailsFocus(details, selectedRef.current);
                    scene.add(details);
                    if (northPropsTransaction) {
                      if (!northPropsTransaction.adoptParent(scene)) throw Error("Northern park detail parent changed before publication");
                      northPropsTransaction.commit(() => currentNorthernV309(runtime) === northPropsOwner && northPropsOwner?.complete() === true);
                      if (!northPropsTransaction.complete()) throw Error("Northern park detail source changed before publication");
                    }
                    applyLightingToRoot(
                      details,
                      runtime.lightingMode,
                      runtime.nightLightsOn,
                    );
                    if (runtime.lightingMode === "minecraft" && !voxelMode) {
                      // Only the smooth fallback needs toon clones. A completed
                      // voxel world keeps this large deferred layer hidden, so
                      // cloning thousands of its materials would waste mobile
                      // memory without producing a pixel.
                      setMinecraftMaterialPresentation(
                        details,
                        runtime.minecraftMaterialState,
                        true,
                      );
                    }
                    setEnvironmentalPresentation(runtime);
                    collectFarZoomAntiFlickerTargets(runtime);
                    invalidateScenePresentation(runtime);
                    if (runtime.pedestrian.environment) {
                      addPedestrianParkObstacles(
                        runtime.pedestrian.environment,
                        park,
                        runtime.tunnelPortalCourse,
                      );
                    }
                    published = true;
                    northPropsOwner?.retireProps(previousDetails);
                    disposeObject3D(runtime, previousDetails);
                    if (northPropsTransaction) void parkCompletedGeometry(runtime, details, true);
                  } finally {
                    if (!published) {
                      northPropsTransaction?.rollback();
                      runtime.parkDetails = previousDetails;
                      previousParent?.add(previousDetails);
                      disposeObject3D(runtime, details);
                      deferredDetailsStarted = false;
                    }
                  }
                })
                .catch((error: unknown) => {
                  if (
                    !runtime.disposed &&
                    !(
                      error instanceof DOMException &&
                      error.name === "AbortError"
                    )
                  ) {
                    onWarningRef.current(
                      error instanceof Error
                        ? error.message
                        : "Optionale Parkdetails konnten nicht geladen werden.",
                    );
                  }
                });
            };
            const requestIdle = (
              window as unknown as {
                requestIdleCallback?: (
                  callback: IdleRequestCallback,
                  options?: IdleRequestOptions,
                ) => number;
              }
            ).requestIdleCallback;
            if (typeof requestIdle === "function") {
              requestIdle(loadParkDetails, { timeout: 500 });
            } else {
              window.setTimeout(loadParkDetails, 32);
            }
          };
          runtime.tunnel = createTunnel(manifest.tiergartentunnel);
          if (runtime.coarsePointer) interleaveStaticGeometry(runtime.tunnel);
          scene.add(runtime.tunnel);
          runtime.gpuResidency?.enqueue(runtime.tunnel);
          runtime.geometryResidency?.enqueue(runtime.tunnel);
          runtime.tunnelPortals.removeFromParent();
          runtime.tunnelPortals = createTunnelPortals(
            manifest.tiergartentunnel,
          );
          // Portal-mouth presets use a low exterior stand on the measured
          // approach. Entering the connected bore remains entirely manual.
          const mouthViews = tunnelMouthViews(manifest.tiergartentunnel);
          if (mouthViews) {
            runtime.focusCameraByName.set(
              "Tiergartentunnel Südeingang (Sony Center / Potsdamer Platz)",
              mouthViews.south,
            );
            runtime.focusCameraByName.set(
              "Kemperplatz / Tiergartentunnel",
              mouthViews.kemperplatz ?? mouthViews.south,
            );
          }
          markAuthoredFlatUnlit(runtime.tunnelPortals);
          scene.add(runtime.tunnelPortals);
          runtime.tunnelPortalInteriorVisible = isTunnelPortalFocus(
            selectedRef.current,
          );
          setTunnelPortalPresentation(
            runtime.tunnelPortals,
            runtime.underside,
            voxelModeActive(runtime),
            runtime.tunnelPortalInteriorVisible,
          );
          applyLightingToRoot(
            runtime.tunnelPortals,
            runtime.lightingMode,
            runtime.nightLightsOn,
          );
          if (runtime.coarsePointer) interleaveStaticGeometry(runtime.tunnelPortals);
          // Register the final storage only; offscreen portals must not pin
          // the superseded arrays from before interleaving until their first draw.
          runtime.gpuResidency?.enqueue(runtime.tunnelPortals);
          runtime.geometryResidency?.enqueue(runtime.tunnelPortals);
          // Automatic arrivals were framed before world construction. Do not
          // snap a visitor back after secondary details finish loading.
          if (!initialNavigationRef.current && !initialWalkingStartRef.current && !initialFlightStartRef.current && openingLandmarkRef.current !== selectedRef.current) {
            focusLandmark(selectedRef.current, true);
          }
          // The requested world was started immediately after manifest
          // metadata arrived. These calls are idempotent and cover a mode
          // switch that happened while secondary details were being built.
          if (lightingModeRef.current === "minecraft") {
            ensureVoxelWorld(runtime, onWarningRef.current);
          } else {
            ensureIsoWorld(runtime, onWarningRef.current);
          }
          // A warm native-to-drawn remount can finish its progressive world
          // before secondary setup installs the real park starter. Recheck now
          // so that early completion cannot leave the optional park unstarted;
          // the starter still waits for any active progressive construction.
          runtime.startDeferredDetails();
          setModelMaterialState(runtime, runtime.underside);
        })
        .catch((error: unknown) => {
          if (
            !disposed &&
            !(error instanceof DOMException && error.name === "AbortError")
          ) {
            onErrorRef.current(
              error instanceof Error ? error.message : "3D scene failed",
            );
          }
        });

      return () => {
        contextRecovery?.dispose();
        disposed = true;
        if (startupWorkFrameV309 !== null) window.cancelAnimationFrame(startupWorkFrameV309);
        startupWorkFrameV309 = null;
        pendingStartupWorkV309 = null;
        runtime.disposed = true;
        runtime.resumeSurroundingOutlinesV379?.();
        publicAmenities?.dispose();
        publicAmenities = null;
        runtime.namedGravesSolidAtV347 = undefined;
        busStops?.dispose();
        busStops = null;
        railAccess?.dispose();
        railAccess = null;
        runtime.districtPreload?.discard();
        runtime.districtPreload = undefined;
        runtime.firstUploadParkingV323?.release();
        runtime.firstUploadParkingV323=undefined;
        runtime.northernV309?.dispose();
        runtime.northernV309 = undefined;
        runtime.reichstagSectionV319?.dispose();
        runtime.reichstagSectionV319 = undefined;
        runtime.pergamonReveal?.dispose();
        runtime.pergamonReveal = undefined;
        runtime.columbiahalleV257?.dispose();
        runtime.columbiahalleV257 = undefined;
        pressehausUpdatesV272 = [];
        pressehausWorldV272 = null;
        // Minimap poses own resident navigation references. Saved navigation is
        // numeric and separate, so release the old family before rebuilding it.
        pedestrianPoseEmissionRef.current.active = false;
        onPedestrianPoseChangeRef.current(null);
        runtime.governmentCentralV321?.dispose();
        runtime.governmentCentralV321=undefined;
        runtime.governmentOfficesV321?.drawn?.rollback();
        runtime.governmentOfficesV321?.native?.rollback();
        runtime.governmentOfficesV321=undefined;
        if(runtime.isoWorld){wilhelmStreetModuleV325?.releaseWilhelmStreetFrontsRuntimeV325(runtime.isoWorld,false);wilhelmHousingModuleV324?.releaseWilhelmHousingRuntimeV324(runtime.isoWorld,false);}
        if(runtime.voxelWorld){wilhelmStreetModuleV325?.releaseWilhelmStreetFrontsRuntimeV325(runtime.voxelWorld,true);wilhelmHousingModuleV324?.releaseWilhelmHousingRuntimeV324(runtime.voxelWorld,true);}
        for (const church of [runtime.cityWestEarlyV379?.drawn,runtime.cityWestEarlyV379?.native]) {
          if (!church) continue;
          releaseOpeningCastleV378(runtime,church);
          church.removeFromParent();
          disposeObject3D(runtime,church);
        }
        if(runtime.openingPlaceV378){
          clearTimeout(runtime.openingPlaceV378.timer);
          runtime.openingPlaceV378.startOutlines?.();
          if(runtime.openingPlaceV378.castle)releaseOpeningCastleV378(runtime,runtime.openingPlaceV378.castle);
          runtime.openingPlaceV378.castle?.removeFromParent();
          if(runtime.openingPlaceV378.castle)disposeObject3D(runtime,runtime.openingPlaceV378.castle);
        }
        tiergartenArrival?.dispose();
        runtime.surroundingCity?.dispose();
        runtime.surroundingCity = undefined;
        runtime.districtContext?.dispose();
        runtime.districtContext = undefined;
        runtime.riverRipplesV348?.dispose();
        runtime.riverRipplesV348 = undefined;
        runtime.zooAnimalsV282?.dispose();
        runtime.zooAnimalsV282 = undefined;
        runtime.hbfStationV291?.dispose();
        runtime.hbfStationV291 = undefined;
        liftPanelRef.current = null;
        lastLiftCabinY.current = null;
        setLiftPanel(null);
        if (gpuWarmupTimer !== null) window.clearTimeout(gpuWarmupTimer);
        cityFrames?.reset();
        runtime.gpuWarmup?.dispose();
        runtime.gpuWarmup = undefined;
        runtime.geometryResidency?.dispose();
        runtime.gpuResidency?.dispose();
        runtime.gpuResidency = undefined;
        runtime.geometryResidency = undefined;
        runtime.scheduleGpuWarmup = undefined;
        loadController.abort();
        cancelProgressiveRetry(runtime);
        cancelScheduledProgressiveWorld(runtime);
        clearProgressiveAttachmentQueue(runtime, true);
        terminateProgressiveWorker(runtime.progressiveWorldWorker);
        runtime.progressiveWorldWorker = undefined;
        runtime.progressiveWorldState = "idle";
        runtime.progressiveWorldBatches = [];
        if (frame !== null) window.cancelAnimationFrame(frame);
        resizeObserver?.disconnect();
        renderer.domElement.removeEventListener(
          "pointerdown",
          onPointerDown,
          true,
        );
        renderer.domElement.removeEventListener(
          "pointermove",
          onPointerMove,
          true,
        );
        renderer.domElement.removeEventListener("pointerup", onPointerUp, true);
        renderer.domElement.removeEventListener(
          "pointercancel",
          onPointerCancel,
          true,
        );
        renderer.domElement.removeEventListener(
          "lostpointercapture",
          resetTouchGesture,
          true,
        );
        renderer.domElement.removeEventListener("dblclick", onDoubleClick);
        renderer.domElement.removeEventListener(
          "wheel",
          onWheelNavigation,
          true,
        );
        renderer.domElement.removeEventListener(
          "webglcontextlost",
          onContextLost,
        );
        window.removeEventListener("pointerup", onPointerUp, true);
        window.removeEventListener("pointercancel", onPointerCancel, true);
        window.removeEventListener("blur", resetTouchGesture);
        window.removeEventListener("pagehide", onPageHide);
        window.removeEventListener("pageshow", onPageShow);
        window.removeEventListener("online", onProgressiveRecovery);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
        controls.removeEventListener("start", onControlsStart);
        controls.removeEventListener("change", onControlsChange);
        controls.removeEventListener("end", onControlsEnd);
        wheelEndNotifyAt = Number.POSITIVE_INFINITY;
        if (runtime.markerTimer !== null) {
          window.clearTimeout(runtime.markerTimer);
        }
        controls.dispose();
        flightInputRef.current.set(0, 0, 0);
        panInputRef.current.set(0, 0);
        orbitInputRef.current.set(0, 0);
        pedestrianInputRef.current = { ...PEDESTRIAN_IDLE_INPUT };
        resetPendingFrameNavigation();
        disposeObject3D(runtime, scene);
        for(const access of runtime.coreUbahnV326?.values()??[])access.dispose();
        runtime.coreUbahnV326?.clear();
        smaaPass.dispose();
        composer.dispose();
        disposeMinecraftMaterialState(runtime.minecraftMaterialState);
        renderer.dispose();
        // Release the WebGL context immediately: iOS Safari's context
        // pool is tiny, and repeated map<->3D toggles could otherwise
        // exhaust it before GC runs.
        renderer.forceContextLoss();
        renderer.domElement.remove();
        runtimeRef.current = null;
      };
    }, [sceneUrl, startupSources]);

    const workPresentation = startupWork && Boolean(startupWork.native) === (lightingMode === "minecraft")
      ? startupWorkPresentationV309(startupWork, startupLanguage)
      : null;
    return (
      <div
        ref={hostRef}
        className={`${active ? "three-viewer is-active" : "three-viewer"}${presentationReady ? " is-presentation-ready" : ""}`}
        aria-hidden={!active}
      >
        {active && waitingForGraphics && (
          <p className="viewer-graphics-wait" role="status">
            {startupLanguage === "de"
              ? "Grafik pausiert. Sobald der Browser bereit ist, geht es an dieser Stelle weiter."
              : "Graphics paused. This view will resume when the browser is ready."}
          </p>
        )}
        {active && presentationReady && liftPanel && (
          <div className="hbf-lift-panel" role="group" aria-label={startupLanguage === "de" ? "Panoramaaufzug" : "Panoramic lift"}>
            {liftPanel.ride ? (
              <>
                <p role="status">
                  {liftPanel.ride === "waiting"
                    ? startupLanguage === "de" ? "Aufzug kommt" : "Lift arriving"
                    : HBF_LIFT_LEVEL_LABELS[startupLanguage][liftPanel.destination!]}
                </p>
                {liftPanel.ride === "waiting" && (
                  <button type="button" onClick={() => runtimeRef.current?.hbfStationV291?.cancelLiftRide()}>
                    {startupLanguage === "de" ? "Abbrechen" : "Cancel"}
                  </button>
                )}
              </>
            ) : (
              <>
                <p>{startupLanguage === "de" ? "Panoramaaufzug" : "Panoramic lift"}</p>
                <div className="hbf-lift-floors">
                  {HBF_LIFT_LEVEL_SHORT[startupLanguage].map((label, levelIndex) => (
                    <button key={label} type="button" aria-label={HBF_LIFT_LEVEL_LABELS[startupLanguage][levelIndex]}
                      aria-current={levelIndex === liftPanel.levelIndex ? "location" : undefined}
                      disabled={levelIndex === liftPanel.levelIndex} onClick={() => chooseLiftFloor(levelIndex)}>
                      {label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
        {presentationReady && sectionOpenV318 && (
          <div className="reichstag-section-panel" role="group" aria-label={startupLanguage === "de" ? "Reichstag Schnittansichten" : "Reichstag section views"}>
            <div className="reichstag-section-views">
              {(["longitudinal", "rooms", "basement", "connections"] as const).map(view => (
                <button key={view} aria-pressed={sectionViewV319 === view} onClick={() => runtimeRef.current?.reichstagSectionV319?.setView(view)}>
                  {startupLanguage === "de" ? ({longitudinal: "Längsschnitt", rooms: "Räume", basement: "Untergeschoss", connections: "Verbindungen"}[view]) : ({longitudinal: "Longitudinal", rooms: "Rooms", basement: "Basement", connections: "Connections"}[view])}
                </button>
              ))}
              <button className="reichstag-section-close" onClick={() => runtimeRef.current?.reichstagSectionV319?.setOpen(false)}>
                {startupLanguage === "de" ? "Schnitt schließen" : "Close section"}
              </button>
            </div>
            {sectionViewV319 === "basement" && <p>{startupLanguage === "de" ? "Archiv der Deutschen Abgeordneten · Christian Boltanski. Innenmaße und Raumaufteilung schematisch." : "Archive of German Members of Parliament · Christian Boltanski. Interior dimensions and layout are schematic."}</p>}
            {sectionViewV319 === "connections" && <p>{startupLanguage === "de" ? "Fußgängertunnel: Jakob-Kaiser-Haus · Paul-Löbe-Haus. Versorgungstunnel: zusätzlich Marie-Elisabeth-Lüders-Haus. Verlauf und Innenmaße schematisch." : "Pedestrian links: Jakob-Kaiser-Haus · Paul-Löbe-Haus. Service tunnel: also Marie-Elisabeth-Lüders-Haus. Routes and interior dimensions are schematic."}</p>}
          </div>
        )}
        <StartupPresentation
          label={progressLabel}
          percentage={presentationReady ? 100 : workPresentation?.percentage ?? 0}
          detail={workPresentation?.label}
          indeterminate={workPresentation?.indeterminate ?? true}
          showBackdrop={!presentationReady}
        />
      </div>
    );
  },
);
