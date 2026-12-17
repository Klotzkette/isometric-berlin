import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV409 } from "./sourceHistoryV409";

export const sourceHistoryV408 = readSourceHistoryLayer(
  "v408", "81fb8204389a0e013a721b7ca20d32e671e1a614",
  new URL("../fixtures/source-history-v408.json", import.meta.url),
  "a90d7dd051131ce15d5557f1a18841c5010b4135b264cf9e68f9ee230b036047", sourceHistoryV409,
);
