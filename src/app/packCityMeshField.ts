import { encodeSurveyFieldV383 } from "./losslessSurveyFieldsV383";
import { isRequiredSitePacket } from "./requiredSiteFamilies";

type RecordValue = Record<string, unknown>;

const record = (value: unknown): value is RecordValue =>
  value !== null && typeof value === "object" && !Array.isArray(value);

/** Preserve every ordinary property, source string and its order. Only enter
 * well-known packet shapes. Navigation is independently compressed so reading
 * a large mesh never needs an inflated JSON copy of all its base64 strings. */
export function packCityMeshField(
  sourceName: string,
  key: string,
  value: unknown,
  exactJson: (value: unknown) => string,
  pack: (json: string) => {encoded: string},
): string | undefined {
  const bridges = key === "core" &&
    (sourceName === "spreeBridgesV242.json" || sourceName === "museumBridgesV243.json");
  const roadFront = key === "packets" && /^mainRoadFrontsV346Packets(?:[012]\d)\.json$/.test(sourceName) &&
    record(value) && record(value.append) && value.append.kind === "main-road-fronts-v346" &&
    value.append.positionType === "u16cm";
  if (!bridges && !roadFront && !((key === "drawn" || key === "minecraft") && isRequiredSitePacket(sourceName))) return;

  let frames = 0;
  function literal(item: unknown): string {
    const json = exactJson(item);
    // A computed key keeps an own "__proto__" on constructed records. A
    // nested untouched literal with that key also needs normal JSON semantics.
    return json.includes('"__proto__":') ? "JSON.parse(" + JSON.stringify(json) + ")" : json;
  }
  function object(row: RecordValue, render: (name: string, item: unknown) => string | undefined): string {
    return "{" + Object.entries(row).map(([name, item]) =>
      "[" + JSON.stringify(name) + "]:" + (render(name, item) ?? literal(item)),
    ).join(",") + "}";
  }
  function mesh(row: unknown): string {
    if (!record(row)) return literal(row);
    return object(row, (name, item) => {
      if (typeof item !== "string" || item.length < 1024) return;
      const width = name === "positions" ? 6 : name === "indices" ? 4 :
        name === "colors" ? (row.colorType === "u16linear" ? 6 : 3) : 0;
      if (!width) return;
      const encoded = encodeSurveyFieldV383(item, [width, name !== "colors"]);
      if (!encoded) return;
      frames++;
      return "__decodeLosslessGzip(" + JSON.stringify(encoded) + ")";
    });
  }
  function packets(item: unknown): string {
    if (Array.isArray(item)) return "[" + item.map(packets).join(",") + "]";
    if (!record(item) || !Array.isArray(item.meshes)) return literal(item);
    return object(item, (name, part) => {
      if (name === "meshes") return "[" + (part as unknown[]).map(mesh).join(",") + "]";
      if (name === "lines") return mesh(part);
      if (name === "nav") {
        const json = exactJson(part);
        if (json.length >= 4096) return "__decodeLosslessGzip(" + JSON.stringify(pack(json).encoded) + ")";
      }
    });
  }
  if (roadFront) {
    const code = object(value, (name, field) => name === "append" ? mesh(field) : undefined);
    return frames ? code : undefined;
  }
  const code = bridges && record(value)
    ? object(value, (name, items) => name === "drawn" || name === "minecraft" ? packets(items) : undefined)
    : packets(value);
  return frames ? code : undefined;
}
