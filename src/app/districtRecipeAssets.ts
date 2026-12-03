import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { gzipSync } from "node:zlib";
import type { Plugin } from "vite";

type Kind = "primaryColours" | "namedSite" | "roofHouse" | "stralau" | "clusterFacades" | "moabit" | "eastHousing" | "westKiez" | "berlinSenate";
type Source = { keys: string[]; schema?: number; schemaVersion?: number; packets: Record<string, unknown> };

const replacements: readonly [Kind, string][] = [
  ["namedSite", "northElevatedV238Replacement"], ["namedSite", "southElevatedV238Replacement"],
  ["namedSite", "venuesV238Replacement"], ["roofHouse", "roofHouseV233"], ["stralau", "stralauSisyphosV299Packets"],
  ["clusterFacades", "clusterFacadesV320"], ["moabit", "moabitMitteV300"],
  ["eastHousing", "ostHousingV301"], ["westKiez", "westKiezV302"], ["berlinSenate", "berlinSenateV321"],
];

/** Combine independently guarded owners for the same tile into one HTTP request.
 * Keep only serialized recipes between source files, away from the browser. */
export function districtRecipeAssets(): Plugin {
  let build = false;
  return {
    name: "isometric-berlin-district-recipes",
    enforce: "pre",
    configResolved(config) { build = config.command === "build"; },
    transform(_source, id) {
      if (!build || !id.endsWith("/src/districtRecipeSource.ts")) return;
      const dir = join(dirname(id), "data");
      const read = (name: string) => {
        const file = join(dir, name + ".json");
        this.addWatchFile(file);
        return readFileSync(file, "utf8");
      };
      const index: Record<string, number> = JSON.parse(read("primaryColoursV273Index"));
      const recipes = new Map<string, Partial<Record<Kind, string>>>();
      const add = (kind: Kind, file: string, bank?: number) => {
        const data: Source = JSON.parse(read(file));
        const schema = data.schema === 1 ? "schema" : "schemaVersion";
        if (data[schema] !== 1 || !Array.isArray(data.keys) || data.keys.length !== Object.keys(data.packets).length) {
          throw new Error("Invalid district detail source " + file);
        }
        for (const key of data.keys) {
          if (!Object.hasOwn(data.packets, key) || (bank !== undefined && index[key] !== bank)) {
            throw new Error("Invalid district detail key " + key + " in " + file);
          }
          const tile = recipes.get(key) ?? {};
          if (tile[kind]) throw new Error("Duplicate district detail " + key + " in " + file);
          tile[kind] = JSON.stringify({ [schema]: 1, keys: [key], packets: { [key]: data.packets[key] } });
          recipes.set(key, tile);
        }
      };
      for (const bank of new Set(Object.values(index))) {
        add("primaryColours", "primaryColoursV273_" + String(bank).padStart(2, "0"), bank);
      }
      if (recipes.size !== Object.keys(index).length) throw new Error("Incomplete district colour index");
      for (const [kind, name] of replacements) add(kind, name);
      const locations: Record<string, [string, number, number]> = {};
      const westKiezKeys: string[] = [];
      let firstRef: string | undefined;
      for (const [key, records] of recipes) {
        const json = "{" + Object.entries(records).map(([kind, body]) => JSON.stringify(kind) + ":" + body).join(",") + "}";
        if (records.westKiez) westKiezKeys.push(key);
        const compressed = gzipSync(json, { level: 9 });
        const hash = createHash("sha256").update(compressed).digest("hex").slice(0, 16);
        const fileName = "assets/district-" + key.replace(":", "-") + "-" + hash + ".bin";
        const ref = this.emitFile({ type: "asset", fileName, source: compressed });
        firstRef ??= ref;
        locations[key] = [hash, Buffer.byteLength(json), compressed.byteLength];
      }
      return {
        code: `import { readDistrictRecipes } from "./districtRecipeTransport";
const locations = ${JSON.stringify(locations)};
const westKiezKeys = new Set(${JSON.stringify(westKiezKeys)});
export function westKiezPacketCandidateV302(id, native = false) {
  return westKiezKeys.has((native ? "minecraft:" : "drawn:") + id);
}
const base = new URL(".", ${JSON.stringify("__VITE_ASSET__" + firstRef + "__")});
export function loadDistrictRecipes(id, native, signal) {
  const key = (native ? "minecraft:" : "drawn:") + id;
  const row = locations[key];
  if (!row) return readDistrictRecipes(undefined, key, signal);
  const path = "district-" + key.replace(":", "-") + "-" + row[0] + ".bin";
  return readDistrictRecipes([new URL(path, base).href, row[1], row[2]], key, signal);
}`,
        moduleType: "js", map: null,
      };
    },
  };
}
