import {
  coreHousePaintV273,
  exactCoreHouseRow,
  type CoreHousePartV273,
  type CoreHousePaintV273,
} from "./CoreHouseColoursV273";
import unpainted from "./data/coreFacadeFallback.json";
import officePrints from "./data/officePrismPaintV362.json";
import { coreResidentialDrawnTone, ORDINARY_FACADE_TONES } from "./ordinaryFacadeTones";

/** Drawn-only lookup for the source parts without an overview colour. It does
 * not join the native column-ownership or roof-allocation lookup. */
export function coreResidentialFacadeTone(
  part: CoreHousePartV273,
  paint: CoreHousePaintV273 | null = part.tone ? coreHousePaintV273(part) ?? null : null,
): number | undefined {
  if (part.tone) {
    return paint ? coreResidentialDrawnTone(paint[2]) : undefined;
  }
  if (!part.id) return;
  const rows = (unpainted as unknown as Readonly<Record<string, readonly number[][]>>)[part.id];
  const row = exactCoreHouseRow(part, rows?.[0], rows);
  return row ? ORDINARY_FACADE_TONES[row[2]] : undefined;
}

/** These exact public architecture sources are also verified by their retained
 * rendered vertex colours before the replacement facade is attached. */
export function hasOfficePrismPaintV362(part: CoreHousePartV273): boolean {
  const prints: Readonly<Record<string, readonly number[]>> = officePrints;
  return Boolean(part.id && exactCoreHouseRow(part, prints[part.id]));
}
