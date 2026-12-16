import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV404 } from "./sourceHistoryV404";

const layer = readSourceHistoryLayer(
  "v403", "ae0abece4c13d3776df170cad615ad0975c242b7",
  new URL("../fixtures/source-history-v403.json", import.meta.url),
  "ee6fc98d8d149ef7193724c801aabc078b00f0ee99865f97d67605d7846f02d8", sourceHistoryV404,
);

export const sourceHistoryV403 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // The older runtime inventory omitted this existing top-level build plugin.
    // The verified v1.0.283 Git blob anchors its first recorded change at v404.
    layer.verify({
      "src/app/losslessNeighbourhoodPlansV300.ts": "782eaefcc4f20bb0baad34d0f845984dae58d062eaa2f055329a599b69b4a037",
      ...before,
    }, files);
  },
};
