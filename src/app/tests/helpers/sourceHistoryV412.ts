import { readSourceHistoryLayer } from "./sourceHistoryLayer";
import { sourceHistoryV413 } from "./sourceHistoryV413";

export const sourceHistoryV412 = readSourceHistoryLayer(
  "v412", "894747cb5a2a64f92831be55a07c17d5af68ab43",
  new URL("../fixtures/source-history-v412.json", import.meta.url),
  "6b522a32abef0a6093f282cd9fbcd15e32c18ea6f39c90e93e50af05f995c885", sourceHistoryV413,
);
