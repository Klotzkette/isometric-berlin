import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV397 } from "./sourceHistoryV397";

const layer = readSourceHistoryLayer(
  "v396", "84bfc5503b0c599acd4b2eb05e7bee6a109bde98",
  new URL("../fixtures/source-history-v396.json", import.meta.url),
  "0e5f0abef03e247820be80992ad04ba4657aff53b10291fd668a8f8ceb7439d7", sourceHistoryV397,
);

export const sourceHistoryV396 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // These pre-existing build and audit sources lie outside the historical
    // runtime inventory. Pin both original blobs from the verified Git tree.
    layer.verify({
      "src/app/losslessRestoredRoadSurfacesV346.ts": "1fca2380bee421527c927dd52ff4f1c8dba74741cf7a8a49d3ebd8ece0f94884",
      "src/app/scripts/audit-large-core-facades-v377.ts": "2b7337b862351d174e85b1c96e58fd1f4606dfe972dc2266a8ec0baa5c8a73f8",
      ...before,
    }, files);
  },
};
