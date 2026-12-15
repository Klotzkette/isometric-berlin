import { inheritHbfForecourtFinishV354 } from "../../HbfForecourtFinishV354";
import { inheritGroundFinishV348 } from "../../GroundFinishV348";
import { inheritSurveyedFacadeMask } from "../../surveyedFacadePresentation";
import { registerGroundRangeShaderWrapperV383 } from "../../groundRangeShaderProvenanceV383";
import {
  Color,
  Material,
  type MeshStandardMaterial,
  type Object3D,
  type WebGLRenderer,
} from "three";

import type { VisualMode } from "../../visualMode";
import { restoreInheritedReichstagSectionV318 } from "../../reichstagSectionMaterialV318";
import { isSceneMaterialProgramRetirementV321 } from "../../sceneMaterialPrograms";

export const SCHWELLENRAUM_MATERIAL_GRADE = {
  saturation: 0.72,
  highlightTint: [1.10, 1.01, 0.91] as const,
  shadowLift: [0.008, 0.021, 0.031] as const,
  strength: 0.74,
  tint: [0.90, 1.015, 1.055] as const,
} as const;

type PatchableShader = {
  fragmentShader: string;
};
const materialProvenance = new WeakMap<Object3D, { day: Material; grade: Material; disposed: boolean }>();

/** Exact provenance for late source-owner admission. A copied public label or
 * cloned material never acquires the receipt created by the real factory. */
export function hasSchwellenraumMaterialProvenance(object: Object3D, day: Material, candidate: unknown): candidate is Material {
  const receipt = materialProvenance.get(object);
  return !!receipt && !receipt.disposed && receipt.day === day && receipt.grade === candidate;
}

function gradeFragmentShader(source: string): string {
  const { saturation, highlightTint, shadowLift, strength, tint } =
    SCHWELLENRAUM_MATERIAL_GRADE;
  return source.replace(
    "#include <opaque_fragment>",
    `float schwellenraumLuma = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) );
    vec3 schwellenraumMuted = mix( vec3( schwellenraumLuma ), outgoingLight, ${saturation.toFixed(2)} );
    float schwellenraumHighlight = smoothstep( 0.30, 0.85, schwellenraumLuma );
    vec3 schwellenraumTemperature = mix( vec3( ${tint.map((value) => value.toFixed(3)).join(", ")} ), vec3( ${highlightTint.map((value) => value.toFixed(3)).join(", ")} ), schwellenraumHighlight );
    vec3 schwellenraumTinted = schwellenraumMuted * schwellenraumTemperature;
    float schwellenraumShadow = 1.0 - smoothstep( 0.15, 0.72, schwellenraumLuma );
    schwellenraumTinted += vec3( ${shadowLift.map((value) => value.toFixed(3)).join(", ")} ) * schwellenraumShadow;
    outgoingLight = clamp( mix( outgoingLight, schwellenraumTinted, ${strength.toFixed(2)} ), 0.0, 1.0 );
    #include <opaque_fragment>`,
  );
}

/** The material factory is also used for the independently depth-biased ground groups. */
function createSchwellenraumMaterialGrade(dayMaterial: Material): Material {
  const material = dayMaterial.clone();
  inheritSurveyedFacadeMask(dayMaterial, material);
  restoreInheritedReichstagSectionV318(dayMaterial, material);
  inheritGroundFinishV348(dayMaterial, material);
  inheritHbfForecourtFinishV354(dayMaterial, material);
  material.name = `${dayMaterial.name || dayMaterial.type} Schwellenraum grade`;
  material.userData.schwellenraumMaterialGrade = true;
  const previousOnBeforeCompile = material.onBeforeCompile;
  const previousProgramCacheKey = material.customProgramCacheKey();
  material.onBeforeCompile = (shader, renderer) => {
    previousOnBeforeCompile.call(material, shader, renderer as WebGLRenderer);
    const patchable = shader as unknown as PatchableShader;
    patchable.fragmentShader = gradeFragmentShader(patchable.fragmentShader);
  };
  registerGroundRangeShaderWrapperV383(previousOnBeforeCompile, material.onBeforeCompile);
  material.customProgramCacheKey = () =>
    `${previousProgramCacheKey}|schwellenraum-material-grade-v4`;
  material.needsUpdate = true;
  return material;
}

/**
 * Build one lazily cached material variant for the atmospheric mode.
 *
 * The grade is part of each existing material shader, so it adds no scene
 * traversal per frame, render target, full-screen pass or draw call. Flat
 * source colours remain flat. Cool shadows and warm stone highlights retain
 * more of their colour identity than the former near-monochrome grade.
 */
export function schwellenraumMaterialFor(
  object: Object3D,
  dayMaterial: Material,
): Material {
  const cached = object.userData.schwellenraumMaterial;
  if (cached instanceof Material) return cached;

  const material = createSchwellenraumMaterialGrade(dayMaterial);
  const receipt = { day: dayMaterial, grade: material, disposed: false };
  dayMaterial.addEventListener("dispose", () => {
    if (!isSceneMaterialProgramRetirementV321(dayMaterial)) receipt.disposed = true;
  });
  material.addEventListener("dispose", () => {
    if (!isSceneMaterialProgramRetirementV321(material)) receipt.disposed = true;
  });
  materialProvenance.set(object, receipt);
  object.userData.schwellenraumMaterial = material;
  return material;
}

/** Preserve the overlay group when a streamed ground mesh switches mode. */
export function groundOverlayPresentationV329(
  object: Object3D, baseMaterial: Material, mode: VisualMode,
): Material | Material[] {
  const day = object.userData.groundOverlayDayV329;
  if (!(day instanceof Material)) return baseMaterial;
  const overlay = mode === "night"
    ? object.userData.groundOverlayNightV329
    : mode === "schwellenraum"
      ? (object.userData.groundOverlaySchwellenraumV329 ??= createSchwellenraumMaterialGrade(day))
      : day;
  return [baseMaterial, overlay];
}

/** A matching no-recompile tint for ordinary lit authored materials. */
export function setSchwellenraumStandardMaterialTone(
  material: MeshStandardMaterial,
  mode: VisualMode,
): void {
  if (material.userData.schwellenraumMaterialGrade === true) return;
  const stored = material.userData.schwellenraumDayColor;
  if (mode !== "schwellenraum") {
    if (
      material.userData.schwellenraumToneActive === true &&
      typeof stored === "number"
    ) {
      const original = material.userData.schwellenraumDayRGB;
      if (Array.isArray(original)) material.color.fromArray(original);
      else material.color.setHex(stored);
      material.userData.schwellenraumToneActive = false;
      delete material.userData.schwellenraumDayRGB;
    }
    return;
  }

  // A linear-RGB source can contain more precision than its 8-bit display hex.
  if (!material.userData.schwellenraumToneActive) {
    material.userData.schwellenraumDayRGB = material.color.toArray();
    material.userData.schwellenraumDayColor = material.color.getHex();
  }
  const original = material.userData.schwellenraumDayRGB;
  const source = Array.isArray(original) ? new Color().fromArray(original) : new Color(stored);
  const luma = source.r * 0.2126 + source.g * 0.7152 + source.b * 0.0722;
  const muted = new Color(luma, luma, luma).lerp(
    source,
    SCHWELLENRAUM_MATERIAL_GRADE.saturation,
  );
  const highlightRamp = Math.min(1, Math.max(0, (luma - 0.3) / 0.55));
  const highlight = highlightRamp * highlightRamp * (3 - 2 * highlightRamp);
  const temperature = new Color()
    .setRGB(...SCHWELLENRAUM_MATERIAL_GRADE.tint)
    .lerp(
      new Color().setRGB(...SCHWELLENRAUM_MATERIAL_GRADE.highlightTint),
      highlight,
    );
  muted.multiply(temperature);
  const shadowRamp = Math.min(
    1,
    Math.max(0, (luma - 0.15) / (0.72 - 0.15)),
  );
  const shadow = 1 - shadowRamp * shadowRamp * (3 - 2 * shadowRamp);
  muted.add(
    new Color()
      .setRGB(...SCHWELLENRAUM_MATERIAL_GRADE.shadowLift)
      .multiplyScalar(shadow),
  );
  const graded = source.lerp(muted, SCHWELLENRAUM_MATERIAL_GRADE.strength);
  material.color.setRGB(
    Math.min(1, Math.max(0, graded.r)),
    Math.min(1, Math.max(0, graded.g)),
    Math.min(1, Math.max(0, graded.b)),
  );
  material.userData.schwellenraumToneActive = true;
}

export const schwellenraumGradeFragmentShaderForTest = gradeFragmentShader;
