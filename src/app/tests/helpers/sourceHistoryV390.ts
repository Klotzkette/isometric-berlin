import { readSourceHistoryLayer } from "./sourceHistoryLayer";
import { sourceHistoryV391 } from "./sourceHistoryV391";

export const sourceHistoryV390 = readSourceHistoryLayer(
  "v390", "73c7aa3f2b463a5efce9968ab3e21b247b3d9fb7",
  new URL("../fixtures/source-history-v390.json", import.meta.url),
  "d6ffe5846efab13b0f09e45963e66e7e40b117943e86cf47dab14e58963255c0", sourceHistoryV391,
);
