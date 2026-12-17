import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV410 } from "./sourceHistoryV410";

export const sourceHistoryV409 = readSourceHistoryLayer(
  "v409", "1b96f4d03ae66d5e3be8726ef6dc6a98761f12a8",
  new URL("../fixtures/source-history-v409.json", import.meta.url),
  "726ea843452b9884f956a0623d61d7a2a43032e916185c474d0eb7a81f6fab4d", sourceHistoryV410,
);
