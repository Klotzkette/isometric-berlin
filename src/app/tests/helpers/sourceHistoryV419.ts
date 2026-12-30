import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV420 } from "./sourceHistoryV420";

export const sourceHistoryV419 = readSourceHistoryLayer(
  "v419", "b21bf1bbfbe0488a6518a50636df6e042cfa46b1",
  new URL("../fixtures/source-history-v419.json", import.meta.url),
  "6b7efddafbcc3f6fa54e55252af8e3c4e74bfce049e57e548d8887f1cfb7fe9b", sourceHistoryV420,
);
