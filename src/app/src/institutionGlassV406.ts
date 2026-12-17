import { Color, type InstancedMesh, type Material } from "three";
import { rememberSurveyedFacadeMask } from "./surveyedFacadePresentation";

// A separate treatment for existing, individually surveyed or modelled
// openings. Select only the site's glass paint. Preserve stone and lettering.
export function refineInstitutionGlassV406(mesh: InstancedMesh, hex:number, split:boolean) {
  const match = new Color(hex).toArray().map(c=>c.toFixed(7)).join(",");
  const varying="varying vec3 vPublicPane;\n";
  const paint = mesh.instanceColor ? "instanceColor" : "color.rgb";
  for (const material of new Set<Material>([mesh.userData.dayMaterial,mesh.userData.nightMaterial])) {
    material.onBeforeCompile = shader => {
      shader.vertexShader = varying + shader.vertexShader.replace("#include <begin_vertex>",
        `#include <begin_vertex>
        float glassMatch=1.-step(.001,length(${paint}-vec3(${match})));
        vPublicPane=vec3(abs(normal.x)>.5 ? position.z : position.x,position.y,glassMatch);`);
      shader.fragmentShader = varying + shader.fragmentShader.replace("#include <color_fragment>",
        `#include <color_fragment>
        vec2 paneAA=max(vec2(.001),fwidth(vPublicPane.xy)*.5);
        vec2 paneEdge=abs(vPublicPane.xy);
        vec2 inset=1.-smoothstep(vec2(.46)-paneAA,vec2(.46)+paneAA,paneEdge);
        vec3 reflection=diffuseColor.rgb*mix(vec3(.58,.65,.69),vec3(1.38,1.48,1.58),vPublicPane.y+.5);
        float joinery=${split ? "min(smoothstep(.017-paneAA.x,.017+paneAA.x,paneEdge.x),smoothstep(.013-paneAA.y,.013+paneAA.y,abs(vPublicPane.y-.14)))" : "1."};
        vec3 gradient=mix(diffuseColor.rgb*.61,reflection,inset.x*inset.y);
        vec3 paneTint=mix(vec3(.44,.45,.415),gradient,joinery);
        float closeUp=1.-smoothstep(.065,.25,max(paneAA.x,paneAA.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,paneTint,vPublicPane.z*closeUp);`);
    };
    material.customProgramCacheKey=()=>"public-pane-v406-"+hex+"-"+paint+"-"+split;
    rememberSurveyedFacadeMask(material);
  }
}
