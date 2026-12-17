import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV411 } from "./sourceHistoryV411";

export const sourceHistoryV410 = readSourceHistoryLayer(
  "v410", "b1fb23d65e4d216beaec34659c87280850083d74",
  new URL("../fixtures/source-history-v410.json", import.meta.url),
  "54a8995eb02a0a06c787acf52ea6526b837daf75948ea121f5738401fe398130", sourceHistoryV411,
);
