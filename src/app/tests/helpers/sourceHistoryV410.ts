import { readSourceHistoryLayer } from "./sourceHistoryLayer";

export const sourceHistoryV410 = readSourceHistoryLayer(
  "v410", "b1fb23d65e4d216beaec34659c87280850083d74",
  new URL("../fixtures/source-history-v410.json", import.meta.url),
  "91eacf3edac995e6ae7c8f3d8c659894eda01336d8ed7825605d80cd1ec15c13",
);
