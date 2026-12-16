import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV401 } from "./sourceHistoryV401";

const layer = readSourceHistoryLayer(
  "v400", "6c083a8b271c10ee2cde8d7842de913d8e7461c7",
  new URL("../fixtures/source-history-v400.json", import.meta.url),
  "5e8d4496a78ad7f1d6dedf02b548da20642c6a51fcbebb2bb469a56c9f915179", sourceHistoryV401,
);

export const sourceHistoryV400 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // The original TS/JSON inventory omitted the stylesheet. Pin its complete
    // predecessor from the v400 Git base before its first recorded edit.
    layer.verify({
      "src/app/src/styles.css": "1ece184344d46b27ffc8e87111f5c4034d57c23e61fb0735299b171332b77888",
      ...before,
    }, files);
  },
};
