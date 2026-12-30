import{at as e}from"./three-engine-BRBaHXAl.js";import{n as t}from"./surveyedFacadePresentation-D2iQk6H7.js";var n=`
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
`;function r(e,r,i=!1){let a=e.onBeforeCompile,o=e.customProgramCacheKey();e.onBeforeCompile=function(e,t){a.call(this,e,t);let o=`varying vec4 vCivicWall;
`,s=r?`
      vec3 civicWorld = (modelMatrix * vec4(position,1.)).xyz;
      float publicWall = 1.-step(.008,length(color.rgb-vec3(${i?`177.,131.,35.`:`166.,161.,139.`})/255.));
      float publicRoof = 1.-step(.008,length(color.rgb-vec3(${i?`38.,41.,34.`:`86.,79.,67.`})/255.));
      vCivicWall = vec4(civicWorld.x,civicWorld.y-${i?`14.82`:`3.`},civicWorld.z,publicWall-publicRoof);`:`vCivicWall = vec4(civicPanel.xyz,0.);`;e.vertexShader=o+(r?``:`attribute vec3 civicPanel;
`)+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+s);let c=r?`
      vec3 axis = cross(dFdx(vCivicWall.xyz),dFdy(vCivicWall.xyz));
      float side = step(abs(axis.z),abs(axis.x));
      vec2 civicUV = vec2(mix(vCivicWall.x,vCivicWall.z,side)/3.12,vCivicWall.y/3.5);
      if (vCivicWall.w < -.999) civicUV = vCivicWall.xz;
      float civicClass = -step(.999,-vCivicWall.w) + 3.*step(.999,vCivicWall.w)*(1.-step(.075*length(axis),abs(axis.y)));`:`vec2 civicUV = vCivicWall.xy; float civicClass = vCivicWall.z;`;e.fragmentShader=o+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+c+n)},e.customProgramCacheKey=()=>o+(i?`/hill-v407`:r?`/public-v406`:`/institution-v406`),t(e)}function i(t,n=!1){let i=new Set;for(let a of t.root.children)if(!(!(a instanceof e)||!a.userData.surroundingCity))for(let e of[a.userData.dayMaterial,a.userData.nightMaterial])!e||i.has(e)||(r(e,!0,n),i.add(e))}export{r as bindCivicFacadesV406,i as detailInstitutionWallsV406};