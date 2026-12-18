import { readSourceHistoryLayer } from "./sourceHistoryLayer";

const layer = readSourceHistoryLayer(
  "v413", "2dcd36b493824acfaf204aa8f004673844598113",
  new URL("../fixtures/source-history-v413.json", import.meta.url),
  "8a671a75d9f3bf5f8e4f9d8ee5eef387a6c234a84554280fe154d754f44a4244",
);

export const sourceHistoryV413 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // The historical scanner covers src/ but not this public credit ledger.
    // Pin the original v1.0.292 Git blob for the first edit in this chain.
    layer.verify({
      "src/app/public/dzi/regierungsviertel/wikimedia_attribution.json": "0347b82ed47df2c4bef8c42bd810c4b51455ac1af173aeba407299b02555ccfe",
      ...before,
    }, files);
  },
};
