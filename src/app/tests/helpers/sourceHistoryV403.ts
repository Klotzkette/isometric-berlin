import { readSourceHistoryLayer } from "./sourceHistoryLayer";

export const sourceHistoryV403 = readSourceHistoryLayer(
  "v403", "ae0abece4c13d3776df170cad615ad0975c242b7",
  new URL("../fixtures/source-history-v403.json", import.meta.url),
  "ee6fc98d8d149ef7193724c801aabc078b00f0ee99865f97d67605d7846f02d8",
);
