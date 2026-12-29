import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV417 } from "./sourceHistoryV417";

export const sourceHistoryV416 = readSourceHistoryLayer(
  "v416", "ab805ce0be95db91f1a03f34abf10d23592e341b",
  new URL("../fixtures/source-history-v416.json", import.meta.url),
  "f7af8c6c7785f305aa4dcfcf9a6bf5be6c6133cef52bb9f4f99fac87d0be46ec", sourceHistoryV417,
);
