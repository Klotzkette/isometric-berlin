import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV408 } from "./sourceHistoryV408";

export const sourceHistoryV407 = readSourceHistoryLayer(
  "v407", "7a8da36ed255c7d1c345541494c166ede7640b95",
  new URL("../fixtures/source-history-v407.json", import.meta.url),
  "e65e17acf9f212da3982563bd16d97b5ac377f69819bdd06bdb917b0553cfe4a", sourceHistoryV408,
);
