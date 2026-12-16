/** Build-only finite ownership rule for three read-only facade recipe records.
 * Each tile retains its own weak plan, rather than inflating an entire region
 * when the existing serial district decoder reads one key. */
import { packCityMeshField } from "./packCityMeshField";
import mainRoadFrontsV346Index from "./src/data/mainRoadFrontsV346Index.json";
import sacredPlacesV347Index from "./src/data/sacredPlacesV347Index.json";
import publicGreenIndexV329 from "./src/data/publicGreenV329Index.json";
import parkPathsIndexV329 from "./src/data/parkPathsV329Index.json";
import zebraCrossingsIndexV329 from "./src/data/zebraCrossingsV329Index.json";

export const NEIGHBOURHOOD_PLAN_SOURCES_V300: ReadonlySet<string> = new Set([
  ...sacredPlacesV347Index.sources.map(({ file }) => "data/" + file),
  "data/clayDahlemV347.json",
  ...mainRoadFrontsV346Index.sources.map(({file}: {file:string}) => "data/" + file),
  "data/airfieldSurfacesV346.json",
  "data/huxleysEntranceV346.json",
  "data/wollankFrontsV346.json",
  "data/schwanenwerderV346Packets.json",
  "data/neukoellnBuildingsV342Packets.json",
  ...[publicGreenIndexV329, parkPathsIndexV329, zebraCrossingsIndexV329]
    .flatMap(({ sources }) => sources.map(({ file }) => "data/" + file)),
  "data/schlossstrasseV327Packets.json",
  "data/steglitzPostV328Packets.json",
  "data/heesestrasseV328Packets.json",
  "data/albrechtstrasseV328Packets.json",
  "data/steglitzStreetsV328Packets.json",
  "data/networkFidelityV326Packets0.json",
  "data/networkFidelityV326Packets1.json",
  "data/networkFidelityV326Packets2.json",
  "data/networkFidelityV326Packets3.json",
  "data/networkFidelityV326Packets4.json",
  "data/networkFidelityV326Packets5.json",
  "data/networkFidelityV326Packets6.json",
  "data/networkFidelityV326Packets7.json",
  "data/networkFidelityV326Packets8.json",
  "data/networkFidelityV326Packets9.json",
  "data/networkFidelityV326Packets10.json",
  "data/networkFidelityV326Packets11.json",
  "data/networkFidelityV326Packets12.json",
  "data/networkFidelityV326Packets13.json",
  "data/networkFidelityV326Packets14.json",
  "data/networkFidelityV326Packets15.json",
  "data/networkFidelityV326Packets16.json",
  "data/networkFidelityV326Packets17.json",
  "data/networkFidelityV326Packets18.json",
  "data/networkFidelityV326Packets19.json",
  "data/networkFidelityV326Packets20.json",
  "data/networkFidelityV326Packets21.json",
  "data/networkFidelityV326Packets22.json",
  "data/networkFidelityV326Packets23.json",
  "data/networkFidelityV326Packets24.json",
  "data/networkFidelityV326Packets25.json",
  "data/networkFidelityV326Packets26.json",
  "data/networkFidelityV326Packets27.json",
  "data/networkFidelityV326Packets28.json",
  "data/networkFidelityV326Packets29.json",
  "data/networkFidelityV326Packets30.json",
  "data/networkFidelityV326Packets31.json",
  "data/networkFidelityV326Packets32.json",
  "data/networkFidelityV326Packets33.json",
  "data/networkFidelityV326Packets34.json",
  "data/networkFidelityV326Packets35.json",
  "data/networkFidelityV326Packets36.json",
  "data/networkFidelityV326Packets37.json",
  "data/networkFidelityV326Packets38.json",
  "data/networkFidelityV326Packets39.json",
  "data/networkFidelityV326Packets40.json",
  "data/networkFidelityV326Packets41.json",
  "data/networkFidelityV326Packets42.json",
  "data/southWestSitesV326Packets.json",
  "data/northEastPublicSitesV326Packets.json",
  "data/wilhelmStreetFrontsV325Packets.json",
  "data/wilhelmHousingV324Packets.json",
  "data/clusterFacadesV320.json",
  "data/berlinSenateV321.json",
  "data/federalMinistriesV321Packets.json",
  "data/universitiesV322Packets.json",
  "data/youthTheatreFrontsV322Packets.json",
  "data/moabitMitteV300.json", "data/ostHousingV301.json", "data/westKiezV302.json",
  "data/friedrichshainV303.json", "data/rixdorfV304.json", "data/neukoellnLandmarksV305Packets.json",
  "data/northernFidelityV309Packets.json",
  "data/weddingGesundbrunnenFrontsV340.json",
  "data/weddingRingWestV345.json",
  "data/estrelTowerV345Packets.json",
]);
type Transform = { code: string; map: null; moduleType: "js" };

export function transformNeighbourhoodPlansV300(
  data: unknown, sourcePath: string, decoder: string,
  stringify: (value: unknown) => string,
  pack: (json: string) => { encoded: string; admissionLength: number },
): Transform | undefined {
  if (!NEIGHBOURHOOD_PLAN_SOURCES_V300.has(sourcePath)) return undefined;
  const source = data as { schemaVersion?: unknown; keys?: unknown; packets?: unknown };
  if (!source || source.schemaVersion !== 1 || !Array.isArray(source.keys) ||
    source.keys.length > 512 || source.keys.some(k => typeof k !== "string" || !/^(drawn|minecraft):[A-Za-z0-9_.-]+$/.test(k)) ||
    !source.packets || typeof source.packets !== "object" || Array.isArray(source.packets)) throw Error("Invalid finite neighbourhood construction source");
  const keys = source.keys as string[], packets = source.packets as Record<string, unknown>;
  if (new Set(keys).size !== keys.length || keys.length !== Object.keys(packets).length ||
    keys.some(key => !Object.hasOwn(packets, key) || !packets[key] || typeof packets[key] !== "object")) throw Error("Neighbourhood recipe index differs from its exact record");
  // Retain the packet property's original root position while replacing only
  // its heavy value. Both root and per-packet insertion order are observable.
  const rest = { ...source, packets: null } as Record<string, unknown>;
  const lines = [`const __source = JSON.parse(${JSON.stringify(stringify(rest))});`, "const __packets = {};"];
  let compressed = false;
  for (const [index, key] of Object.keys(packets).entries()) {
    const json = stringify(packets[key]), packed = pack(json);
    const useGzip = packed.admissionLength < json.length * .8;
    let expression = useGzip ? `__decodeLosslessGzip(${JSON.stringify(packed.encoded)})` : `JSON.parse(${JSON.stringify(json)})`;
    const geometry = packCityMeshField(sourcePath.slice(5), "packets", packets[key], stringify, pack);
    if (geometry && geometry.length < expression.length) expression = geometry;
    compressed ||= useGzip || expression === geometry;
    const read = `__read${index}`, cache = `__cache${index}`, weak = `__weak${index}`, loaded = `__loaded${index}`;
    lines.push(`let ${cache}, ${weak}, ${loaded} = false;`,
      `function ${read}() {`, `  if (${loaded}) return ${cache};`, `  let value = ${weak}?.deref();`,
      "  if (value === undefined) {",
      `    value = ${expression};`,
      `    if (typeof WeakRef === "function") ${weak} = new WeakRef(value);`,
      `    else { ${cache} = value; ${loaded} = true; }`, "  }", "  return value;", "}",
      `Object.defineProperty(__packets, ${JSON.stringify(key)}, { enumerable: true, configurable: true, get: ${read}, set(value) { ${cache} = value; ${loaded} = true; ${weak} = undefined; } });`);
  }
  lines.push("__source.packets = __packets;");
  const aliases: string[] = [];
  for (const [index, key] of Object.keys({ ...rest, packets }).entries()) {
    if (key === "default" || !/^[$_\p{ID_Start}][$_\u200c\u200d\p{ID_Continue}]*$/u.test(key)) continue;
    lines.push(`const __named${index} = __source[${JSON.stringify(key)}];`); aliases.push(`__named${index} as ${key}`);
  }
  if (aliases.length) lines.push(`export { ${aliases.join(", ")} };`);
  lines.push("export default __source;");
  return { code: (compressed ? `import { decodeLosslessGzipJson as __decodeLosslessGzip } from ${JSON.stringify(decoder)};\n` : "") + lines.join("\n"), map: null, moduleType: "js" };
}
