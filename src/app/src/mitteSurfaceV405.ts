import type { Material } from "three";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { surroundingPacketFingerprint } from "./surroundingPacketFingerprint";
import { rememberSurveyedFacadeMask } from "./surveyedFacadePresentation";
import type { SurroundingPackedMesh } from "./SurroundingCityGeometry";
import source from "./data/mitteSurfaceV405.json";

// Interior roof samples from Berlin DOP20, spring 2025, classified by hue.
// Companion plaster tones and ground-storey details are illustration choices.
// Only exact LoD2 roof/wall runs are eligible, never authored landmark layers.
const schedules = source as Record<string, (number|string)[]>;
const roofTints = [
  [152,77,53],[88,128,112],[76,100,121],[138,116,91],[143,151,154],[76,84,86],
];
const plaster = [
  [212,180,144],[191,193,166],[200,185,158],[214,189,147],[216,201,175],[185,169,150],
];

export function* gradeMitteSurfaceV405(
  id: string, native: boolean, mesh: SurroundingPackedMesh, vertices: Uint16Array, count: number, oy: number,
): Generator<void, { changed: number; courses?: Uint8Array } | undefined> {
  const receipt = schedules[(native ? "minecraft:" : "drawn:") + id];
  if (!receipt || mesh.kind !== "alt-mitte-v169" || mesh.colorType === "u16linear" ||
      receipt[0] !== (yield* surroundingPacketFingerprint(mesh))) return;
  const bytes = decodeBase64Bytes(receipt[1] as string);
  const courses = native ? undefined : new Uint8Array(count);
  let stop = 0, changed = 0, checkpoint = 0;
  for (let at=0;at<bytes.length;) {
    const code = bytes[at++], tone = (code&7)-1, roof = (code&8)!==0;
    let gap = code>>>4;
    if (gap===15) gap = bytes[at++] | bytes[at++]<<8;
    let length = bytes[at++];
    if (length===255) length = bytes[at++] | bytes[at++]<<8;
    const start = stop+gap;
    stop = start+length;
    if (tone<0 || tone>=6 || !length || stop>count || at>bytes.length) throw new Error("Invalid Mitte surface range");
    const tint = (roof ? roofTints : plaster)[tone];
    for (let i=start;i<stop;i++) {
      const row = i*6, r = vertices[row+3], g = vertices[row+4], b = vertices[row+5];
      // Already strongly coloured, dark or independently detailed surfaces keep priority.
      if (Math.min(r,g,b)<12000 || Math.max(r,g,b)-Math.min(r,g,b)>15800) continue;
      const above = Math.max(0,oy + vertices[row+1]/100 - 5.2);
      const light = roof ? 1 : .79+.23*Math.min(1,above/21);
      const mix = roof ? .44 : .36;
      const gain = Math.min(1.09, .64 + (r+g+b)/415000);
      for (let c=0;c<3;c++) {
        const original = vertices[row+3+c];
        vertices[row+3+c] = Math.min(65535,Math.round(light * (original*(1-mix)+tint[c]*257*mix*gain)));
      }
      if (!roof && courses) courses[i] = 1;
      changed++;
    }
    if (changed-checkpoint>=3072) { checkpoint = changed; yield; }
  }
  return {changed,courses};
}

// Respect the existing 3.25 m aperture rhythm. Courses are inside masonry
// only; no projecting ribbons, coplanar decals or seams through the openings.
export function bindMitteCoursesV405(material: Material) {
  material.onBeforeCompile = shader => {
    const varyings = "varying vec2 vMitteCourse;\n";
    shader.vertexShader = varyings + "attribute float mitteWall;\n" +
      shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
        vMitteCourse = vec2(mitteWall, (modelMatrix * vec4(position,1.0)).y - 5.2);`);
    shader.fragmentShader = varyings +
      shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
        float streetHeight = vMitteCourse.y;
        float coverage = max(fwidth(streetHeight), .002);
        float masonry = smoothstep(.96,1.0,vMitteCourse.x);
        float base = 1.0 - smoothstep(.70-coverage,.70+coverage,streetHeight);
        float relief = -.23*base;
        if (coverage < .55 && masonry > 0.) {
          float offset = mod(streetHeight+.55,3.25)-.94;
          float width = 1./(.045+coverage);
          float ledge = clamp((.057-abs(offset))*width+.5,0.,1.);
          float shade = clamp((.085-abs(offset+.132))*width+.5,0.,1.);
          float bead = clamp((.024-abs(offset-.117))*width+.5,0.,1.);
          float plinth = clamp((.04-abs(streetHeight-.70))*width+.5,0.,1.);
          relief += (1.-smoothstep(.09,.55,coverage))*(.25*ledge-.24*shade+.13*bead+.24*plinth);
        }
        diffuseColor.rgb *= 1. + masonry * relief;`);
  };
  material.customProgramCacheKey = () => "mitte-masonry-v405";
  rememberSurveyedFacadeMask(material);
}
