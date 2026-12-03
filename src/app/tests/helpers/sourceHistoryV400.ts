import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV401 } from "./sourceHistoryV401";

export const sourceHistoryV400 = readSourceHistoryLayer(
  "v400", "6c083a8b271c10ee2cde8d7842de913d8e7461c7",
  new URL("../fixtures/source-history-v400.json", import.meta.url),
  "5e8d4496a78ad7f1d6dedf02b548da20642c6a51fcbebb2bb469a56c9f915179", sourceHistoryV401,
);
