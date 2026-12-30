import { readSourceHistoryLayer } from "./sourceHistoryLayer";

export const sourceHistoryV420 = readSourceHistoryLayer(
  "v420", "8fe7782646250914fb5dfe8c22370907ca5f8689",
  new URL("../fixtures/source-history-v420.json", import.meta.url),
  "a86ddd3e828a5f00c066d363bf5b962be4523d2b77b3bc820f158e2bca2df320",
);
