import { readSourceHistoryLayer } from "./sourceHistoryLayer";

export const sourceHistoryV412 = readSourceHistoryLayer(
  "v412", "894747cb5a2a64f92831be55a07c17d5af68ab43",
  new URL("../fixtures/source-history-v412.json", import.meta.url),
  "96eedf855b2c217023ad4496b9bf7e95412f026133590a080cfa4e5958fa0d36",
);
