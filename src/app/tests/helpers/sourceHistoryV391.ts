import { readSourceHistoryLayer } from "./sourceHistoryLayer";
import { sourceHistoryV392 } from "./sourceHistoryV392";

export const sourceHistoryV391 = readSourceHistoryLayer(
  "v391", "6145d4a86c9211469bed07b99a558c0a49699258",
  new URL("../fixtures/source-history-v391.json", import.meta.url),
  "c05d117d9acfab27d7508e1fb4ee6eec6ac86bc497ae3fcc65622187a04957b8", sourceHistoryV392,
);
