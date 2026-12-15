import type { Material } from "three";
import { isSceneMaterialProgramRetirementV321 } from "./sceneMaterialPrograms";

// Each surveyed quad represents a whole band. Losing its shader paints the
// gaps between windows as glass. Keep the mask with its original material
// without importing the survey catalogue into the eager mode switchers.
const masks = new WeakMap<Material, Pick<Material, "onBeforeCompile" | "customProgramCacheKey">>();

export function rememberSurveyedFacadeMask(material: Material): void {
  const { onBeforeCompile, customProgramCacheKey } = material;
  masks.set(material, { onBeforeCompile, customProgramCacheKey });
  material.addEventListener("dispose", () => {
    if (!isSceneMaterialProgramRetirementV321(material)) masks.delete(material);
  });
}

/** Called on the fresh replacement before the mode adds its own lighting. */
export function inheritSurveyedFacadeMask(source: Material, target: Material): void {
  const mask = masks.get(source);
  if (!mask || source.onBeforeCompile !== mask.onBeforeCompile ||
      source.customProgramCacheKey !== mask.customProgramCacheKey) return;
  target.onBeforeCompile = mask.onBeforeCompile;
  target.customProgramCacheKey = mask.customProgramCacheKey;
}
