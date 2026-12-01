import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV398 } from "./sourceHistoryV398";

export const sourceHistoryV397 = readSourceHistoryLayer(
  "v397", "3bd4d8610a387727c1a3e5b549793b46722d11ec",
  new URL("../fixtures/source-history-v397.json", import.meta.url),
  "322c1b042d6bb5f8514281b3344ece410661bd3ad4558d586b6bfb63460f3f44", sourceHistoryV398,
);
