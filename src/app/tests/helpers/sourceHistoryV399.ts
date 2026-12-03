import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV400 } from "./sourceHistoryV400";

const layer = readSourceHistoryLayer(
  "v399", "acca5900dc652f8a58fa704fb1400357039ca714",
  new URL("../fixtures/source-history-v399.json", import.meta.url),
  "fefc5e35e9ef87eb67ef289173be63aa94a5688a245452cc0d16b8eaf5498715", sourceHistoryV400,
);

export const sourceHistoryV399 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // The historical TypeScript/JSON scan predates the two district atlas images.
    layer.verify(before, [...files,
      "src/app/src/data/districtContext/district-context-drawn.webp",
      "src/app/src/data/districtContext/district-context-native.webp",
    ]);
  },
};
