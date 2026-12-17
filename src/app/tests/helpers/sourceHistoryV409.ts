import { readdirSync } from "node:fs";
import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV410 } from "./sourceHistoryV410";

const layer = readSourceHistoryLayer(
  "v409", "1b96f4d03ae66d5e3be8726ef6dc6a98761f12a8",
  new URL("../fixtures/source-history-v409.json", import.meta.url),
  "726ea843452b9884f956a0623d61d7a2a43032e916185c474d0eb7a81f6fab4d", sourceHistoryV410,
);

export const sourceHistoryV409 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // v337 collected .bin.gz but missed the three v409 raw binary stores.
    const packets = ["horizonV409", "orbitalV409", "potsdamBaseV409"].flatMap(dir =>
      readdirSync(new URL("../../src/data/" + dir, import.meta.url), {withFileTypes:true})
        .filter(f => f.isFile() && f.name.endsWith(".bin"))
        .map(f => "src/app/src/data/" + dir + "/" + f.name));
    for (const path of packets) if (!layer.isAddition(path)) throw Error("Unregistered packet " + path);
    layer.verify(before, [...files, ...packets]);
  },
};
