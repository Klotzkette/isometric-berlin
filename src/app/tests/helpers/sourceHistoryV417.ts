import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV418 } from "./sourceHistoryV418";

export const sourceHistoryV417 = readSourceHistoryLayer(
  "v417", "b662e90be587b31f1a11a034e0dbc133c5655f49",
  new URL("../fixtures/source-history-v417.json", import.meta.url),
  "97620e76b215cf7d68f4912728dd8b810ff47b5f56f06b51ac7a52901dd067ea", sourceHistoryV418,
);
