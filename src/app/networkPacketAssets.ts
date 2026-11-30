import { gzipSync } from "node:zlib";
import type { Plugin } from "vite";
import index from "./src/data/networkFidelityV326Index.json";

const query = "?network-packet-urls";
const sources = new Map(index.sources.map(source => [source.file, source.keys]));

/** Rollup's small directory module contains URLs only. Packet JSON is fetched as
 * data so a visited district does not pin its neighbours in the ES module map. */
export function networkPacketAssets(): Plugin {
  let build = false;
  return {
    name: "isometric-berlin-network-packet-assets",
    enforce: "pre",
    configResolved(config) { build = config.command === "build"; },
    transform(source, id) {
      if (!id.endsWith(query)) return;
      const path = id.slice(0, -query.length);
      const file = path.split("/").at(-1)!;
      const keys = sources.get(file);
      if (!keys) return;
      if (!build) {
        return { code: `export { default } from ${JSON.stringify("./" + file)};`, moduleType: "js", map: null };
      }
      const data = JSON.parse(source);
      if (data.schemaVersion !== 1 || JSON.stringify(data.keys) !== JSON.stringify(keys) ||
          Object.keys(data.packets).length !== keys.length || keys.some(key => !Object.hasOwn(data.packets, key))) {
        throw new Error(`Incomplete network packet source ${file}`);
      }
      const urls: Record<string, [string, number, number]> = {};
      for (const key of keys) {
        const json = JSON.stringify({ schemaVersion: 1, keys: [key], packets: { [key]: data.packets[key] } });
        const compressed = gzipSync(json, { level: 6 });
        const ref = this.emitFile({ type: "asset", name: `network-v326-${key.replace(":", "-")}.bin`, source: compressed });
        urls[key] = [`__VITE_ASSET__${ref}__`, Buffer.byteLength(json), compressed.byteLength];
      }
      return { code: `export default { urls: ${JSON.stringify(urls)} };`, moduleType: "js", map: null };
    },
  };
}
