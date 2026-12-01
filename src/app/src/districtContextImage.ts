import type { VisualMode } from "./visualMode";

const drawnUrl = new URL("./data/districtContext/district-context-drawn.webp", import.meta.url).href;
const nativeUrl = new URL("./data/districtContext/district-context-native.webp", import.meta.url).href;

export function districtContextImageUrl(mode: VisualMode): string {
  return mode === "minecraft" ? nativeUrl : drawnUrl;
}
