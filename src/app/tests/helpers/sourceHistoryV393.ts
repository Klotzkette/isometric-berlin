import { readSourceHistoryLayer } from "./sourceHistoryLayer";
import { sourceHistoryV394 } from "./sourceHistoryV394";

export const sourceHistoryV393 = readSourceHistoryLayer(
  "v393", "a832ec44c6fb251195b6083be956f6653b9f6bf6",
  new URL("../fixtures/source-history-v393.json", import.meta.url),
  "0cb9174b2a39ebc431214dbea92a7faf7ed8c66bca3a4567bb2acb4ff1ce9b19", sourceHistoryV394,
);
