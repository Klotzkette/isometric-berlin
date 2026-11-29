import { readSourceHistoryLayer } from "./sourceHistoryLayer";
import { sourceHistoryV393 } from "./sourceHistoryV393";

const layer = readSourceHistoryLayer(
  "v392", "7204d526e4518e5e8081706f8a89ff8784ad7732",
  new URL("../fixtures/source-history-v392.json", import.meta.url),
  "c563d01ea1984c3d08558ac30321cf3fc896484fd4895fc6addaab4e8bbb2a8d", sourceHistoryV393,
);

export const sourceHistoryV392 = {
  ...layer,
  verify(before: Readonly<Record<string, string>>, files: readonly string[]) {
    // The original runtime inventory first covers the Vite configuration at v392.
    // This is its SHA-256 in the independently verified v1.0.271 Git tree.
    layer.verify({
      "src/app/vite.config.ts": "1836f83f80f95ea5f6b1d6f9676a97c5adbdf96e191781cab86ccfbd4cf5b16f",
      ...before,
    }, files);
  },
};
