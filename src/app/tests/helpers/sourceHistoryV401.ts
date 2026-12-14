import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV402 } from "./sourceHistoryV402";

export const sourceHistoryV401 = readSourceHistoryLayer(
  "v401", "3bc174baaa1e5d83c911f281b9df2efb231e109a",
  new URL("../fixtures/source-history-v401.json", import.meta.url),
  "91af9067b0490a572223b9cfd3c57d28f1c1cf287779321b31f37d0a5ae7a89a", sourceHistoryV402,
);
