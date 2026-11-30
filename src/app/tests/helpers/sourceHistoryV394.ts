import { readdirSync } from "node:fs";
import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV395 } from "./sourceHistoryV395";

const layer = readSourceHistoryLayer(
  "v394", "861f338934e08ea04a3d509b66301d15b18424ce",
  new URL("../fixtures/source-history-v394.json", import.meta.url),
  "375edffcdd309b3fff2a5145d6a886c810ecab9e2a5483f5f355fcbe2b6ef73f", sourceHistoryV395,
);

export const sourceHistoryV394 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // Build plugins live next to vite.config.ts, outside the historical src/ inventory.
    const buildFiles = readdirSync(new URL("../../", import.meta.url), { withFileTypes: true })
      .filter(entry => entry.isFile() && entry.name.endsWith(".ts"))
      .map(entry => "src/app/" + entry.name);
    layer.verify(before, [...files, ...buildFiles]);
  },
};
