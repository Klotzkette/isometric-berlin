import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV399 } from "./sourceHistoryV399";

export const sourceHistoryV398 = readSourceHistoryLayer(
  "v398", "9fd02f4e45d06021a0447283764db7fe2200ad74",
  new URL("../fixtures/source-history-v398.json", import.meta.url),
  "f03cd517aa291401482d4d731828023635141ea973a86b3fa644f1e8d7678c1f", sourceHistoryV399,
);
