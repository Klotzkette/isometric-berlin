import{at as e,en as t,et as n,x as r}from"./three-engine-BRBaHXAl.js";import{t as i}from"./sceneMaterialPrograms-DraT3fGf.js";var a=new WeakSet([n.prototype.onBeforeCompile]);function o(e,t){a.has(e)&&a.add(t)}function s(e){return a.has(e.onBeforeCompile)}var c=new WeakSet,l=new WeakMap,u=`groundFinishV348`,d={asphalt:1,paving:2,grass:3},f=new Set([`asphalt`,`paving`,`grass`,`core-drawn`,`core-native`,`canopy`]),p=e=>e.map(e=>{let t=e/255;return Math.round((t<=.04045?t/12.92:((t+.055)/1.055)**2.4)*255)/255}),m=Object.freeze([{colour:Object.freeze(p([109,112,109])),y:3.09,role:1},{colour:Object.freeze(p([124,160,105])),y:3.01,role:3},{colour:Object.freeze(p([201,190,162])),y:3.12,role:4}].map(e=>Object.freeze(e)));function h(e,t){f.has(t)&&(e.userData[u]=t)}function*g(e,t,n,r){if(e.nav.groundY!==3||!e.origin.every(Number.isFinite)||t.length%6||n.length%3||r.length!==e.meshes.length||r.length>16)return null;let i=0;for(let t=0;t<r.length;t++){let n=r[t];if(n.kind!==e.meshes[t].kind||n.indexStart!==i||n.indexCount<0||n.indexCount%3)return null;i+=n.indexCount}if(i!==n.length)return null;let a=e.nav.ground;if(!a.length||a.length>256)return null;let o=0,s=[];for(let e of a){if(o+=e.ring.length+e.holes.reduce((e,t)=>e+t.length,0),o>8192)return null;let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let[a,o]of e.ring)t=Math.min(t,a),n=Math.min(n,o),r=Math.max(r,a),i=Math.max(i,o);s.push([t,n,r,i])}let l=0,u=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){if(++l>262144)return!1;let o=e[i],s=e[a];o[1]>n!=s[1]>n&&t<(s[0]-o[0])*(n-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r},d=(e,t)=>{polygon:for(let n=0;n<a.length;n++){let r=s[n];if(!(e>=r[0]&&e<=r[2]&&t>=r[1]&&t<=r[3]))continue;let i=a[n];if(u(i.ring,e,t)){for(let n=0;n<i.holes.length;n++)if(u(i.holes[n],e,t))continue polygon;return!0}}return!1},f=m.map(t=>({y:Math.round((t.y-e.origin[1])*100),rgb:t.colour.map(e=>Math.round(e*65535))})),p=e=>{let n=t[e+1];for(let r=0;r<f.length;r++){let i=f[r];if(i.y===n&&i.rgb[0]===t[e+3]&&i.rgb[1]===t[e+4]&&i.rgb[2]===t[e+5])return r}return-1},h=[0,0,0],g=[!1,!1,!1],_=0;for(let e=0;e<n.length;e+=3){for(e%12288==0&&(yield);_<r.length&&e>=r[_].indexStart+r[_].indexCount;)_++;let i=n[e]*6,a=n[e+1]*6,o=n[e+2]*6;if(i+5>=t.length||a+5>=t.length||o+5>=t.length||_>=r.length)return null;if(i===a||a===o||i===o)continue;let s=p(i),c=p(a),l=p(o);if(s!==c||s!==l){s>=0&&(g[s]=!0),c>=0&&(g[c]=!0),l>=0&&(g[l]=!0);continue}if(s<0||g[s])continue;let u=(t[a]-t[i])*(t[o+2]-t[i+2])-(t[o]-t[i])*(t[a+2]-t[i+2]);r[_].kind!==`city`||u===0||!d((t[i]+t[a]+t[o])/300,(t[i+2]+t[a+2]+t[o+2])/300)?g[s]=!0:h[s]++}if(l>262144)return null;let v=m.filter((e,t)=>h[t]>0&&!g[t]);if(!v.length)return null;let y=Object.freeze({selectors:Object.freeze(v),triangles:h.reduce((e,t,n)=>e+(g[n]?0:t),0)});return c.add(y),y}function _(e,t){return c.has(t)?(l.set(e,t),!0):!1}var v=new WeakMap,y=Object.freeze([[1,[12830915,13028293]],[2,[15783611,15585202]],[3,[12179882,12245675,12114089]]].flatMap(([e,t])=>t.map(t=>{let n=new r(t);return Object.freeze({colour:Object.freeze([n.r,n.g,n.b]),y:-999,role:e})}))),b=`varying vec3 vGroundWorldV348;
varying vec3 vGroundPaintV348;
`,x=`
${b}
uniform vec4 uGroundSelectorsV348[8];
uniform float uGroundRolesV348[8];
uniform float uGroundKindV348;
uniform float uGroundNightV348;
float groundHashV348(vec2 p) {
 vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
float groundNoiseV348(vec2 p) {
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(groundHashV348(i),groundHashV348(i+vec2(1.,0.)),f.x),
 mix(groundHashV348(i+vec2(0.,1.)),groundHashV348(i+vec2(1.,1.)),f.x),f.y)-.5;
}
float groundRoleV348() {
 if(uGroundKindV348>0.)return uGroundKindV348;
 for(int i=0;i<8;i++){
  vec4 s=uGroundSelectorsV348[i];
  if(uGroundRolesV348[i]>0.&&max(max(abs(vGroundPaintV348.r-s.r),abs(vGroundPaintV348.g-s.g)),abs(vGroundPaintV348.b-s.b))<.000008&&
   (s.a< -900.||abs(vGroundWorldV348.y-s.a)<.002))return uGroundRolesV348[i];
 }
 return 0.;
}
vec3 groundFinishV348(vec3 paint) {
 // Derivatives belong outside the per-pixel material-eligibility branch.
 vec3 dx=dFdx(vGroundWorldV348),dy=dFdy(vGroundWorldV348);
 float role=groundRoleV348();
 if(role<.5)return paint;
 vec3 n=cross(dx,dy);
 // Only upward-facing surface effect. Existing sidewalls/kerbs retain paint.
 if(n.y*n.y<dot(n,n)*.64)return paint;
 float pixel=sqrt(max(dot(dx.xz,dx.xz),dot(dy.xz,dy.xz)));
 bool grass=role>2.5&&role<3.5;
 bool paving=role>1.5&&role<2.5;
 // Only exact core swatches: remove the synthetic colour step between
 // adjacent 4 m slab runs of the same material. Preserve light, maps and
 // authored markings. Packet colours are separately certified and untouched.
 if(uGroundKindV348<0.){
  vec3 average=grass?(uGroundSelectorsV348[4].rgb+uGroundSelectorsV348[5].rgb+uGroundSelectorsV348[6].rgb)/3.:
   paving?(uGroundSelectorsV348[2].rgb+uGroundSelectorsV348[3].rgb)*.5:
   (uGroundSelectorsV348[0].rgb+uGroundSelectorsV348[1].rgb)*.5;
  paint*=average/vGroundPaintV348;
 }
 vec2 frequency=grass?vec2(5.,.145):paving?vec2(12.,.8):vec2(12.,1.6);
 vec2 footprint=pixel*frequency;
 float modulation=1.;
 // Independently rotated world-space bands cross slab and packet boundaries.
 // Fade unresolved grain before it can sparkle during distant camera motion.
 if(footprint.y<1.){
  vec2 field=mat2(.8,.6,-.6,.8)*vGroundWorldV348.xz;
  float shade=groundNoiseV348(field*frequency.y)*(1.-smoothstep(.25,1.,footprint.y));
  modulation+=(grass?.125:paving?.048:.018)*shade;
  if(footprint.x<1.){
   vec2 fleck=mat2(.96,-.28,.28,.96)*vGroundWorldV348.xz;
   modulation+=.036*groundNoiseV348(fleck*frequency.x)*(1.-smoothstep(.25,1.,footprint.x));
  }
 }
 if(uGroundNightV348<.5){
  float luma=dot(paint,vec3(.2126,.7152,.0722));
  if(paving)paint=mix(paint,vec3(luma),.62)*.96;
  else if(grass)paint=mix(paint,vec3(luma),.18)*.84;
  else if(role<1.5)paint=mix(paint,vec3(luma),.16)*.94;
  // role4 is mapped path of unspecified material: grain only, no recolour.
 }
 return paint*modulation;
}
`;function S(e,t){if(e.includes(`vGroundWorldV348`)||t.includes(`groundFinishV348`))return{vertex:e,fragment:t};if(!e.includes(`#include <project_vertex>`)||!e.includes(`#include <color_vertex>`)||!t.includes(`#include <color_fragment>`))throw Error(`Unsupported ground material shader V348`);return e=b+e.replace(`#include <project_vertex>`,`
vec4 groundPositionV348=vec4(transformed,1.);
#ifdef USE_BATCHING
 groundPositionV348=batchingMatrix*groundPositionV348;
#endif
#ifdef USE_INSTANCING
 groundPositionV348=instanceMatrix*groundPositionV348;
#endif
vGroundWorldV348=(modelMatrix*groundPositionV348).xyz;
#include <project_vertex>`).replace(`#include <color_vertex>`,`#include <color_vertex>
vGroundPaintV348=vec3(1.);
#if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)||defined(USE_INSTANCING_COLOR)||defined(USE_BATCHING_COLOR)
 vGroundPaintV348=vColor.rgb;
#endif`),t=x+t.replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb=groundFinishV348(diffuseColor.rgb);`),{vertex:e,fragment:t}}function C(e,n){if(n.kind===`core-native`||v.has(e)||![`MeshBasicMaterial`,`MeshStandardMaterial`,`MeshLambertMaterial`,`MeshPhongMaterial`,`MeshToonMaterial`].includes(e.type))return!1;let r=e.onBeforeCompile,a=e.customProgramCacheKey,s={spec:n,dead:!1};if(v.set(e,s),n.kind===`canopy`)e.onBeforeCompile=function(e,t){r.call(this,e,t),!s.dead&&(e.vertexShader=e.vertexShader.replace(`#include <color_vertex>`,`
#include <color_vertex>
#ifdef USE_INSTANCING_COLOR
 vColor.rgb *= 1.0 + vec3(.145,.105,.055) * clamp(position.y,-1.,1.);
#endif`))},e.customProgramCacheKey=function(){return a.call(this)+`|canopy-light`};else{let i=Array.from({length:8},(e,r)=>{let i=n.selectors[r];return i?new t(i.colour[0],i.colour[1],i.colour[2],i.y):new t}),o=Array.from({length:8},(e,t)=>n.selectors[t]?.role??0);e.onBeforeCompile=function(e,t){if(r.call(this,e,t),s.dead)return;let a=S(e.vertexShader,e.fragmentShader);e.vertexShader=a.vertex,e.fragmentShader=a.fragment,e.uniforms.uGroundSelectorsV348={value:i},e.uniforms.uGroundRolesV348={value:o},e.uniforms.uGroundKindV348={value:n.kind in d?d[n.kind]:n.kind===`core-drawn`?-1:0},e.uniforms.uGroundNightV348={value:+n.night}},e.customProgramCacheKey=function(){return a.call(this)+`|semantic-ground-v348`}}return o(r,e.onBeforeCompile),e.addEventListener(`dispose`,()=>{i(e)||(s.dead=!0)}),e.needsUpdate=!0,!0}function w(e,t){let n=v.get(e);return!!n&&!n.dead&&C(t,n.spec)}function T(t,r=!1){if(r)return 0;let i=0;return t.traverse(t=>{if(!(t instanceof e))return;let r=l.get(t),a=t.userData[u];if(!r&&!f.has(a)||a===`core-native`)return;let o=r?.selectors??(a===`core-drawn`?y:[]),s=new Set;for(let[e,c]of[[t.userData.dayMaterial,!1],[t.userData.nightMaterial,!0],[t.userData.moonlitMaterial,!0],[t.userData.schwellenraumMaterial,!1],[t.material,!1]])for(let t of Array.isArray(e)?e:[e])!(t instanceof n)||s.has(t)||(s.add(t),i+=+C(t,{kind:r?`packet`:a,selectors:o,night:c}))}),i}export{_ as a,h as i,g as n,s as o,w as r,o as s,T as t};