import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV416 } from "./sourceHistoryV416";

export const sourceHistoryV415 = readSourceHistoryLayer(
  "v415", "32db2c3d4ae48f6207ad1f629369f8a12d5c56e4",
  new URL("../fixtures/source-history-v415.json", import.meta.url),
  "4eb56d8fb2eaad5a64da55a1e9b587f8503381610c7108f54c4ab56ed3c8247f", sourceHistoryV416,
);
