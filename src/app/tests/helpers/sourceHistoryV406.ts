import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV407 } from "./sourceHistoryV407";

export const sourceHistoryV406 = readSourceHistoryLayer(
  "v406", "093c7c30198928028df1cc2d307d3840b557be38",
  new URL("../fixtures/source-history-v406.json", import.meta.url),
  "294c67c1ca220abdfc19f5c245a35f28cb3d5c93b4eedd60a5acf94162a03cc9", sourceHistoryV407,
);
