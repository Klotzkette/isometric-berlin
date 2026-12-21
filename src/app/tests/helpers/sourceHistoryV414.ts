import { readSourceHistoryLayer } from "./sourceHistoryLayer";
import { sourceHistoryV415 } from "./sourceHistoryV415";

export const sourceHistoryV414 = readSourceHistoryLayer(
  "v414", "688c2e38d41bd65a4d33488d0380ee42a1975c1d",
  new URL("../fixtures/source-history-v414.json", import.meta.url),
  "7ea101ba6734a7709f1be8024a90a45536ae7580211ed177293ec378de3dadc3", sourceHistoryV415,
);
