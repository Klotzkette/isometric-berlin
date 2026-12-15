import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV403 } from "./sourceHistoryV403";

export const sourceHistoryV402 = readSourceHistoryLayer(
  "v402", "bdb4849e70b146488f480af1a48fc93aed9dfc2c",
  new URL("../fixtures/source-history-v402.json", import.meta.url),
  "065a6211f28bb4cf93b710a275f956d96f52694b80a5a5596d1d585912a7393e", sourceHistoryV403,
);
