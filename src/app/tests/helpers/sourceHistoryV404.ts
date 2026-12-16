import { readSourceHistoryLayer } from "./sourceHistoryLayer";

import { sourceHistoryV405 } from "./sourceHistoryV405";

export const sourceHistoryV404 = readSourceHistoryLayer(
  "v404", "3357882d86c72be89fcd81b4ea30477d435bb431",
  new URL("../fixtures/source-history-v404.json", import.meta.url),
  "780ae37700e773a166f5f3c17c6cc05179b4b35963f374ee975fd44d32fdb141", sourceHistoryV405,
);
