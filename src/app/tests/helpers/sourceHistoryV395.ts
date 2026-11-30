import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV396 } from "./sourceHistoryV396";

export const sourceHistoryV395 = readSourceHistoryLayer(
  "v395", "973e4859df22a2d9a775de34a4ccdf7aa2e60ddf",
  new URL("../fixtures/source-history-v395.json", import.meta.url),
  "ea692daef77a60b7a34fae7f82bc8682e2ebbf06f7a43a883e5f6aae2687421d", sourceHistoryV396,
);
