import { readSourceHistoryLayer } from "./sourceHistoryLayer";
import { sourceHistoryV412 } from "./sourceHistoryV412";

const layer = readSourceHistoryLayer(
  "v411", "ce824488e2fa320d49116f086a444b5111842b69",
  new URL("../fixtures/source-history-v411.json", import.meta.url),
  "382026cd81bb9151b486fcf261bb1291e28bda8ca2be5a7504b4075d1709f832", sourceHistoryV412,
);

export const sourceHistoryV411 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // The historic scanner walks src/app/src. Include the offline extractor
    // in the proof even though it is outside the browser import graph.
    layer.verify(before, [...files, "src/app/scripts/build-museums-v411.ts"]);
  },
};
