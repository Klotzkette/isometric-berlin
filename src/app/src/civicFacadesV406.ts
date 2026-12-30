import { Mesh, type Material } from "three";
import { rememberSurveyedFacadeMask } from "./surveyedFacadePresentation";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

// The joint and pane pattern is interpretive. The generated envelope and its
// interior courts do not change. At distance integrate the window coverage
// instead of letting the thin muntins alias to black lines.
const windows = `
  vec2 civicAA = max(.5*fwidth(civicUV),vec2(.001));
  if (civicClass < -.5) {
    vec2 joint = abs(fract(civicUV * vec2(.72,.23))-.5);
    vec2 radius = civicAA * vec2(.72,.23);
    vec2 seam = 1.-smoothstep(vec2(.025)-radius,vec2(.025)+radius,joint);
    float cover = 1.-smoothstep(.085,.45,max(radius.x,radius.y));
    diffuseColor.rgb *= 1.-cover*(.105*seam.x + .079*seam.y);
  } else if (civicClass > .5) {
    vec2 grid = floor(civicUV);
    vec2 cell = fract(civicUV);
    vec2 edge = abs(cell - .5);
    float clinic = 1.0-step(1.5,civicClass);
    float publicHall = 1.0-step(.5,abs(civicClass-2.0));
    float classroom = 1.0-step(.5,abs(civicClass-3.0));
    float arched = 1.0-step(.5,abs(civicClass-4.0));
    float sports = step(5.5,civicClass);
    vec3 stone = diffuseColor.rgb;
    float shade = fract(grid.x*.691 + grid.y*.527 + civicClass*.113);
    vec2 span = vec2(.289 + classroom*.080 + clinic*.119 - publicHall*.045,
                      .272 + publicHall*.033 + arched*.080 - sports*.143);
    float pixel = max(civicAA.x,civicAA.y);
    float coverage = smoothstep(.068,.34,pixel);
    vec3 finish = mix(stone,vec3(.16,.22,.25),4.*span.x*span.y);
    if (coverage < 1.) {
      edge.y = abs(cell.y - .51 - sports*.19);
      float arch = length(vec2(edge.x, max(0.0,cell.y-.72)*2.1));
      edge.x = mix(edge.x,arch,arched);
      vec2 reveal = 1.0-smoothstep(span - civicAA,span + civicAA,edge);
      vec2 pane = 1.0-smoothstep(span-.03-civicAA,span-.03+civicAA,edge);
      float crossbar = smoothstep(.013-civicAA.y,.013+civicAA.y,abs(cell.y-.635));
      float upright = smoothstep(.015-civicAA.x,.015+civicAA.x,abs(cell.x-.5));
      vec3 glazing = mix(vec3(.045,.077,.098),vec3(.31,.43,.48),cell.y)*(.74+shade*.36);
      vec3 surround = mix(stone*1.14,vec3(.16,.21,.23),clinic*.77 + arched*.78);
      if (pixel < .062) {
        float detail = 1.-smoothstep(.012,.062,pixel);
        vec2 inset = clamp((edge-span+.101)*13.,0.,1.);
        float shadow = max(inset.y*step(.51,cell.y),inset.x*step(cell.x,.5));
        float shadeDown = step(.78,shade)*smoothstep(.55,.614,cell.y+.2*(shade-.8));
        glazing = mix(glazing,vec3(.41,.389,.325),detail*shadeDown*.76);
        glazing *= 1.-detail*.49*shadow;
        surround *= 1.+detail*(.35*step(cell.y,.32)-.23*shadow);
      }
      vec3 paint = mix(surround,glazing,pane.x*pane.y*crossbar*upright);
      float sill = 1.0-smoothstep(.03-civicAA.y,.03+civicAA.y,abs(cell.y-.51+span.y));
      float moulding = 1.0-smoothstep(.03-civicAA.y,.03+civicAA.y,abs(cell.y-.11));
      float lip = clamp((.03-abs(cell.y-.057))/(civicAA.y+.018)+.5,0.,1.);
      vec3 plaster = stone*(1.0+.23*moulding-.22*lip-.32*sill*reveal.x);
      plaster = mix(plaster, stone*vec3(.64,.83,.88), clinic*.38*(1.-moulding));
      finish = mix(mix(plaster,paint,reveal.x*reveal.y),finish,coverage);
    }
    float plinth = 1.0-smoothstep(.205-civicAA.y,.205+civicAA.y,civicUV.y);
    diffuseColor.rgb = mix(finish,stone*.62,plinth);
  }
`;

export function bindCivicFacadesV406(material: Material, retained: boolean, hill = false) {
  const prior = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.onBeforeCompile = function(shader,renderer) {
    prior.call(this,shader,renderer);
    const varying = "varying vec4 vCivicWall;\n";
    // Only the two neutral paints of the dedicated V326 family are candidates.
    // Köpenick has purpose-modelled openings, so its packet is excluded below.
    const setup = retained ? `
      vec3 civicWorld = (modelMatrix * vec4(position,1.)).xyz;
      float publicWall = 1.-step(.008,length(color.rgb-vec3(${hill ? "177.,131.,35." : "166.,161.,139."})/255.));
      float publicRoof = 1.-step(.008,length(color.rgb-vec3(${hill ? "38.,41.,34." : "86.,79.,67."})/255.));
      vCivicWall = vec4(civicWorld.x,civicWorld.y-${hill ? "14.82" : "3."},civicWorld.z,publicWall-publicRoof);` :
      "vCivicWall = vec4(civicPanel.xyz,0.);";
    shader.vertexShader = varying + (retained ? "" : "attribute vec3 civicPanel;\n") +
      shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n"+setup);
    const mask = retained ? `
      vec3 axis = cross(dFdx(vCivicWall.xyz),dFdy(vCivicWall.xyz));
      float side = step(abs(axis.z),abs(axis.x));
      vec2 civicUV = vec2(mix(vCivicWall.x,vCivicWall.z,side)/3.12,vCivicWall.y/3.5);
      if (vCivicWall.w < -.999) civicUV = vCivicWall.xz;
      float civicClass = -step(.999,-vCivicWall.w) + 3.*step(.999,vCivicWall.w)*(1.-step(.075*length(axis),abs(axis.y)));` :
      "vec2 civicUV = vCivicWall.xy; float civicClass = vCivicWall.z;";
    shader.fragmentShader = varying +
      shader.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n" + mask + windows);
  };
  material.customProgramCacheKey = () => key + (hill ? "/hill-v407" : retained ? "/public-v406" : "/institution-v406");
  rememberSurveyedFacadeMask(material);
}

export function detailInstitutionWallsV406(entry: SurroundingChunkGeometry, hill = false) {
  const bound = new Set<Material>();
  for (const body of entry.root.children) {
    if (!(body instanceof Mesh) || !body.userData.surroundingCity) continue;
    for (const material of [body.userData.dayMaterial,body.userData.nightMaterial]) {
      if (!material || bound.has(material)) continue;
      bindCivicFacadesV406(material,true,hill);
      bound.add(material);
    }
  }
}
