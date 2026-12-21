import { readSourceHistoryLayer } from "./sourceHistoryLayer";
import { sourceHistoryV414 } from "./sourceHistoryV414";

const layer = readSourceHistoryLayer(
  "v413", "2dcd36b493824acfaf204aa8f004673844598113",
  new URL("../fixtures/source-history-v413.json", import.meta.url),
  "0cf8b936d222f1f2dd6d472c95b05affcc401b44b8bd3cfba8b71280cd9c2935", sourceHistoryV414,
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
