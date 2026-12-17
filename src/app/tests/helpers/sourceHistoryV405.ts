import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV406 } from "./sourceHistoryV406";

export const sourceHistoryV405 = readSourceHistoryLayer(
  "v405", "1ef4de72a5e96f5ea1a090962da0bb4be25a05fa",
  new URL("../fixtures/source-history-v405.json", import.meta.url),
  "e83a328a247b34c4ccdd36013cad7ff0f563b1cc1d05f6b14a4787a60a8944df", sourceHistoryV406,
);
