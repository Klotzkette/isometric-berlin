import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV419 } from "./sourceHistoryV419";

export const sourceHistoryV418 = readSourceHistoryLayer(
  "v418", "223b1c6e52a8c7dd6a9407f4844057a8867bef30",
  new URL("../fixtures/source-history-v418.json", import.meta.url),
  "458a25f058b6afbb38f6ee94eb10902ef858a132ac1af0bee0a3793d413caf97", sourceHistoryV419,
);
