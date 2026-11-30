/** Exact small catalogue only; large immutable recipes load for requested tiles.
 * A shared in-flight import has no scene lifetime and cannot publish geometry.
 * Failed imports are forgotten; the controller owns its bounded retry cadence. */
import { readNetworkPacket, type NetworkPacketDirectory } from "./networkPacketSource";
import {rykeStreetHouseV381} from "./rykeStreetHouseV381";
import type {SurroundingOwnershipOptions} from "./SurroundingCityGeometry";
import type {SourceQuarterSourceV303} from "./SourceQuarterPacketV303";
import networkIndexV326 from "./data/networkFidelityV326Index.json";
import southwestIndexV326 from "./data/southWestSitesV326PacketIndex.json";
import northeastIndexV326 from "./data/northEastPublicSitesV326PacketIndex.json";
import northernIndex from "./data/northernFidelityV309Index.json";
import federalIndexV321 from "./data/federalMinistriesV321PacketIndex.json";
import universitiesIndexV322 from "./data/universitiesV322PacketIndex.json";
import theatresIndexV322 from "./data/youthTheatreFrontsV322PacketIndex.json";
import publicGreenIndexV329 from "./data/publicGreenV329Index.json";
import parkPathsIndexV329 from "./data/parkPathsV329Index.json";
import zebraCrossingsIndexV329 from "./data/zebraCrossingsV329Index.json";
import { wollankFrontsV346 } from "./WollankFrontsV346";
import { schwanenwerderV346 } from "./SchwanenwerderV346";
import { airfieldSurfacesV346 } from "./AirfieldSurfacesV346";
import { huxleysEntranceV346 } from "./HuxleysEntranceV346";
import { mainRoadFrontsEntriesV346 } from "./MainRoadFrontsV346";
import { omanExteriorV380 } from "./omanExteriorV380";
import { clayDahlemV347 } from "./ClayDahlemV347";
import { sacredPlacesEntriesV347 } from "./SacredPlacesV347";
import { civicFacilitiesEntriesV350 } from "./CivicFacilitiesV350";
import { facilityPathsEntriesV350 } from "./FacilityPathsV350";
import { fuelStationsEntriesV351 } from "./FuelStationsV351";
import { mcdonaldsEntriesV351 } from "./McdonaldsV351";
import { sportsLeisureEntriesV352 } from "./SportsLeisureV352";
import { gastronomyEntriesV352 } from "./GastronomyV352";
import { nikolaiQuarterEntriesV353 } from "./NikolaiQuarterV353";
import { roteInselCorridorsEntriesV354 } from "./RoteInselCorridorsV354";
import { grunewaldVenuesEntriesV354 } from './GrunewaldVenuesV354';
import { museumsSouthwestV354Entries } from './MuseumsSouthwestV354';
import { railwayParksEntriesV354 } from "./RailwayParksV354";
import { venueFrontEntriesV355, venueFrontEntriesV356, venueFrontEntriesV357 } from "./VenueFrontsV355";
import { nikolaikirchePacketV353 } from "./NikolaikircheV353";
import { so36FrontV345 } from "./So36FrontV345";
import { estrelTowerPacketV345 } from "./EstrelTowerPacketV345";
import { weddingRingWestV345 } from "./WeddingRingWestV345";
import { weddingGesundbrunnenFrontsV340 } from "./WeddingGesundbrunnenFrontsV340";

export type SourceQuarterRecipesV309=NonNullable<SurroundingOwnershipOptions["sourceQuarterSourcesV303"]>;
export type SourceQuarterCatalogueEntryV309={
  keys:readonly string[];
  kind:string;
  requiredReplacement?:boolean;
  admission?:"north-v309"|"treptow-v317"|"government-v321"|"universities-v322"|"wilhelm-v324"|"wilhelm-street-v325"|"southwest-sites-v326";
  load:(signal?:AbortSignal)=>Promise<{default:unknown}>;
  transient?:boolean;
};
const families=(ids:readonly string[])=>ids.flatMap(id=>[`drawn:${id}`,`minecraft:${id}`]);
// Each production bank imports only a small URL directory. Its tile and mode
// are separate data assets, independent of the lifetime of that ES module.
type NetworkBank = NetworkPacketDirectory | SourceQuarterSourceV303;
let networkLoadersV326: Record<string, () => Promise<NetworkBank>> = {};
try {
  networkLoadersV326 = import.meta.glob<NetworkBank>("./data/networkFidelityV326Packets*.json", {
    query: "?network-packet-urls", import: "default",
  });
} catch { /* Bun reads the same authored JSON directly. */ }
async function loadNetworkV326(file: string, key: string, signal?: AbortSignal) {
  const path = "./data/" + file, load = networkLoadersV326[path];
  const bank = load ? await load() : (await import(/* @vite-ignore */ path)).default;
  return { default: await readNetworkPacket(bank, key, signal) };
}
let groundLoadersV329: Record<string, () => Promise<unknown>> = {};
try {
  groundLoadersV329 = import.meta.glob([
    "./data/publicGreenV329Packets*.json",
    "./data/parkPathsV329Packets.json",
    "./data/zebraCrossingsV329Packets*.json",
  ]);
} catch { /* Bun tests load the same immutable JSON. */ }
const groundEntriesV329 = (
  kind: string, sources: readonly { file: string; keys: readonly string[] }[],
): SourceQuarterCatalogueEntryV309[] => sources.map(({ file, keys }) => ({
  kind, keys,
  load: () => {
    const path = "./data/" + file;
    const load = groundLoadersV329[path];
    return (load ? load() : import(/* @vite-ignore */ path)) as Promise<{ default: unknown }>;
  },
}));
export const SOURCE_QUARTER_CATALOGUE_V309:readonly SourceQuarterCatalogueEntryV309[]=[
  {keys:southwestIndexV326.keys,kind:"southwest-sites-v326",requiredReplacement:true,admission:"southwest-sites-v326",load:()=>import("./data/southWestSitesV326Packets.json")},
  {keys:northeastIndexV326.keys,kind:"north-east-public-sites-v326",load:()=>import("./data/northEastPublicSitesV326Packets.json")},
  {keys:["drawn:1_0","drawn:1_1"],kind:"wilhelm-street-v325",requiredReplacement:true,admission:"wilhelm-street-v325",load:()=>import("./data/wilhelmStreetFrontsV325Packets.json")},
  {keys:["drawn:1_0","drawn:1_1"],kind:"wilhelm-housing-v324",requiredReplacement:true,admission:"wilhelm-v324",load:()=>import("./data/wilhelmHousingV324Packets.json")},
  {keys:universitiesIndexV322.keys,kind:"universities-v322",requiredReplacement:true,admission:"universities-v322",load:()=>import("./data/universitiesV322Packets.json")},
  {keys:theatresIndexV322.keys,kind:"youth-theatres-v322",requiredReplacement:true,admission:"universities-v322",load:()=>import("./data/youthTheatreFrontsV322Packets.json")},
  {keys:federalIndexV321.keys,kind:"federal-ministries-v321",requiredReplacement:true,admission:"government-v321",load:()=>import("./data/federalMinistriesV321Packets.json")},
  {keys:families(["district188-11_1","district188-11_2","district188-ring182-11_0","district188-ring182-11_1","district188-ring182-12_0","district188-ring182-12_1","ring182-11_1","ring182-12_0","ring182-12_1","ring182-12_2"]),kind:"friedrichshain-v303",load:()=>import("./data/friedrichshainV303.json")},
  {keys:families(["ring182-9_9","ring182-9_10","ring182-10_9","ring182-10_10"]),kind:"rixdorf-v304",load:()=>import("./data/rixdorfV304.json")},
  {keys:families(["ring182-7_8","ring182-8_8"]),kind:"neukoelln-landmarks-v305",requiredReplacement:true,load:()=>import("./data/neukoellnLandmarksV305Packets.json")},
  {keys:northernIndex.keys,kind:"northern-fidelity-v309",requiredReplacement:true,admission:"north-v309",load:()=>import("./data/northernFidelityV309Packets.json")},
  {keys:families(["10_4","10_5","ring182-11_5"]),kind:"treptow-waterfront-v317",requiredReplacement:true,admission:"treptow-v317",load:()=>import("./data/treptowWaterfrontV317Packets.json")},
  ...networkIndexV326.sources.flatMap(source => source.keys.map(key => ({
    keys: [key], kind: "network-fidelity-v326", transient: true,
    load: (signal?: AbortSignal) => loadNetworkV326(source.file, key, signal),
  }))),
  {
    keys: families(["ring182--7_11", "ring182--7_12"]),
    kind: "schlossstrasse-v327",
    load: () => import("./data/schlossstrasseV327Packets.json"),
  },
  {
    keys: families(["ring182--7_13"]),
    kind: "steglitz-post-v328",
    load: () => import("./data/steglitzPostV328Packets.json"),
  },
  {
    keys: families(["ring182--7_13"]),
    kind: "heesestrasse-v328",
    load: () => import("./data/heesestrasseV328Packets.json"),
  },
  {
    keys: families(["ring182--7_13"]),
    kind: "albrechtstrasse-v328",
    load: () => import("./data/albrechtstrasseV328Packets.json"),
  },
  {
    keys: families(["ring182--7_13"]),
    kind: "steglitz-streets-v328",
    load: () => import("./data/steglitzStreetsV328Packets.json"),
  },
  weddingGesundbrunnenFrontsV340,
  weddingRingWestV345,
  so36FrontV345,
  estrelTowerPacketV345,
  huxleysEntranceV346,
  wollankFrontsV346,
  schwanenwerderV346,
  ...mainRoadFrontsEntriesV346,
  airfieldSurfacesV346,
  clayDahlemV347,
  ...sacredPlacesEntriesV347,
  ...groundEntriesV329("public-green-v329", publicGreenIndexV329.sources),
  ...groundEntriesV329("park-paths-v329", parkPathsIndexV329.sources),
  ...groundEntriesV329("zebra-crossings-v329", zebraCrossingsIndexV329.sources),
  ...civicFacilitiesEntriesV350,
  ...facilityPathsEntriesV350,
  ...fuelStationsEntriesV351,
  ...mcdonaldsEntriesV351,
  ...sportsLeisureEntriesV352,
  ...gastronomyEntriesV352,
  ...nikolaiQuarterEntriesV353,
  nikolaikirchePacketV353,
  ...roteInselCorridorsEntriesV354,
  ...railwayParksEntriesV354,
  ...grunewaldVenuesEntriesV354,
  ...museumsSouthwestV354Entries,
  ...venueFrontEntriesV355,
  ...venueFrontEntriesV356,
  ...venueFrontEntriesV357,
  ...omanExteriorV380,
  ...rykeStreetHouseV381,
];

/** Separate factory permits deterministic transport/retry tests without mocks
 * of the browser module cache. Production uses the same exact loader below. */
export function createSourceQuarterRecipeLoaderV309(catalogue:readonly SourceQuarterCatalogueEntryV309[]) {
  const byKey = new Map<string, SourceQuarterCatalogueEntryV309[]>();
  for (const entry of catalogue) for (const key of entry.keys) {
    let matches = byKey.get(key);
    if (!matches) byKey.set(key, matches = []);
    matches.push(entry);
  }
  const cache=new Map<SourceQuarterCatalogueEntryV309,Promise<SourceQuarterSourceV303>>();
  function load(entry:SourceQuarterCatalogueEntryV309, signal?:AbortSignal):Promise<SourceQuarterSourceV303> {
    const prior=cache.get(entry);
    if(prior)return prior;
    const pending=Promise.resolve().then(()=>entry.load(entry.transient ? signal : undefined)).then(module=>{
      const source=module.default as SourceQuarterSourceV303;
      const keys=new Set(entry.keys);
      if(source?.schemaVersion!==1||!Array.isArray(source.keys)||source.keys.length!==keys.size||new Set(source.keys).size!==keys.size||source.keys.some(key=>!keys.has(key))||!source.packets||Object.keys(source.packets).length!==keys.size||Object.keys(source.packets).some(key=>!keys.has(key)))throw Error(`Incomplete exact source-quarter recipe ${entry.kind}`);
      return source;
    });
    if (entry.transient) return pending;
    cache.set(entry,pending);
    void pending.catch(()=>{if(cache.get(entry)===pending)cache.delete(entry);});
    return pending;
  }
  return async(id:string,native=false,signal?:AbortSignal):Promise<SourceQuarterRecipesV309>=>{
    const key=`${native?"minecraft":"drawn"}:${id}`;
    const matches=byKey.get(key);
    if(!matches)return [];
    return Promise.all(matches.map(async entry=>({source:await load(entry,signal),kind:entry.kind,...(entry.requiredReplacement?{requiredReplacement:true}:{}),...(entry.admission?{admission:entry.admission}:{})})));
  };
}
export const loadSourceQuarterRecipesV309=createSourceQuarterRecipeLoaderV309(SOURCE_QUARTER_CATALOGUE_V309);
