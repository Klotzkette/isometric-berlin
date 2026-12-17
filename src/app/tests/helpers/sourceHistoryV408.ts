import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV409 } from "./sourceHistoryV409";

const layer = readSourceHistoryLayer(
  "v408", "81fb8204389a0e013a721b7ca20d32e671e1a614",
  new URL("../fixtures/source-history-v408.json", import.meta.url),
  "a90d7dd051131ce15d5557f1a18841c5010b4135b264cf9e68f9ee230b036047", sourceHistoryV409,
);

export const sourceHistoryV408 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // v337 predates this scripts/ entry in the production receipt. Pin
    // the unchanged v407 Git blob before applying its first recorded edit.
    layer.verify({
      "src/app/scripts/capture-core-worker-engines-v311.ts": "9d779cab36e72ac11fe75b7fe59a9f4cec4a2f9b807917661822485385407be4",
      ...before,
    }, files);
  },
};
