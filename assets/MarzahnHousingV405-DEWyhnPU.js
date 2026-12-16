import{a as e}from"./index-jl_nXxun.js";import{u as t}from"./lossless-source-codecs-BfUBppaV.js";import{It as n,Qt as r,at as i,dt as a,h as o,m as s,ot as c,x as l}from"./three-engine-BRBaHXAl.js";import{n as u}from"./surveyedFacadePresentation-D2iQk6H7.js";import{t as d}from"./surroundingTaskYield-VVw0B6Br.js";import{attachWorldSpaceDetail as f}from"./attachWorldSpaceDetail-wLzCOl2r.js";var p=`
  vec2 pitch = max(fwidth(vPanel.xy), vec2(0.001));
  if (vPanel.z > 0.0) {
    vec2 local = fract(vPanel.xy);
    float row = floor(vPanel.y);
    float bay = floor(vPanel.x);
    vec2 edge = abs(local - vec2(.5));
    vec2 aa = pitch * .5;
    float stair = 1.0 - step(.5, mod(bay + vPanel.w, 6.0));
    float loggia = (1.0 - step(1.5, mod(bay + vPanel.w + 3.0, 6.0))) * step(1.0, row);
    vec3 stucco = diffuseColor.rgb;
    vec3 enamel = mix(vec3(.26,.41,.42), vec3(.64,.35,.19), step(2.5,vPanel.w));
    vec3 plaster = mix(stucco, enamel, stair * .46);
    vec2 joint = smoothstep(vec2(.493) - aa, vec2(.493) + aa, edge);
    plaster *= 1.0 - .20 * max(joint.x, joint.y);
    vec2 size = mix(vec2(.31,.28), vec2(.44,.38), loggia);
    size.x -= stair * .12;
    vec2 reveal = 1.0 - smoothstep(size - aa, size + aa, edge);
    vec2 pane = 1.0 - smoothstep(size - .037 - aa, size - .037 + aa, edge);
    float mullion = smoothstep(.017-aa.x,.017+aa.x,abs(local.x-.47));
    float lintel = smoothstep(.015-aa.y,.015+aa.y,abs(local.y-.64));
    vec3 sky = mix(vec3(.062,.103,.139), vec3(.33,.48,.55), local.y);
    sky *= .87 + .22 * fract(bay * .389 + row * .657 + vPanel.w * .17);
    vec3 frame = mix(stucco * 1.16, vec3(.082,.104,.128), loggia);
    vec3 window = mix(frame, sky, pane.x * pane.y * mullion * lintel);
    float rail = loggia * (1.0 - smoothstep(.35-aa.y,.35+aa.y,local.y));
    window = mix(window, mix(enamel, stucco, .32), rail);
    vec3 detail = mix(plaster, window, reveal.x * reveal.y);
    // Recover integrated glass coverage where a pixel spans much of a bay.
    float subpixel = smoothstep(.16,.73,max(pitch.x,pitch.y));
    vec3 paint = mix(detail, mix(stucco, vec3(.18,.26,.30), .36), subpixel);
    float cap = 1.0 - smoothstep(.052-aa.y,.052+aa.y,vPanel.z-vPanel.y);
    float plinth = 1.0 - smoothstep(.18-aa.y,.18+aa.y,vPanel.y);
    diffuseColor.rgb = mix(paint, stucco * .58, max(cap,plinth));
  }
`;function m(e){let t=e?new a({vertexColors:!0,roughness:.91}):new c({vertexColors:!0});return t.name=`Marzahn · Fassaden aus Fertigteilen`,t.onBeforeCompile=e=>{e.vertexShader=`varying vec4 vPanel;
attribute vec4 panel;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPanel = panel;`),e.fragmentShader=`varying vec4 vPanel;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+p)},t.customProgramCacheKey=()=>`marzahn-panel-v405`,u(t),t}var h=[14930879,14933965,13945528,15325624,13950426,15192769].map(e=>new l(e)),g=new l(9016470),_=new l(10923650),v=3;async function y(a,c,l,u){u.throwIfAborted();let p=l?(await e(async()=>{let{default:e}=await import(`./marzahnHousingV405Native-CJLyaNk8.js`);return{default:e}},[],import.meta.url)).default:(await e(async()=>{let{default:e}=await import(`./marzahnHousingV405Drawn-BqK2AM2I.js`);return{default:e}},[],import.meta.url)).default;if(u.throwIfAborted(),!Object.hasOwn(p,c))return;let[y,b]=c.slice(11).split(`_`).map(e=>Number(e)*600),x=t(p[c]),S=new DataView(x.buffer),C=[],w=[],T=[],E=[],D=[],O={groundY:v,ground:[],buildings:[],water:[]},k=0,A=performance.now()+5;function j(e,t,n,r,i=0,a=0,o=0,s=0){w.push(e.x,t,e.y),T.push(Math.round(255*n.r*r),Math.round(255*n.g*r),Math.round(255*n.b*r)),E.push(i,a,o,s)}for(;k<x.length;){performance.now()>A&&(await d(),u.throwIfAborted(),A=performance.now()+5);let e=String.fromCharCode(...x.subarray(k,k+16)),t=S.getUint16(k+16,!0)/100,i=x[k+18],o=[],s=0;for(let e=0;e<16;e++)s=s*31+x[k+e]>>>0;k+=19;for(let e=0;e<i;e++){let t=S.getUint16(k,!0),i=[],a=S.getInt32(k+2,!0),s=S.getInt32(k+6,!0);k+=10,i.push(new r(Math.fround(y+a/100),Math.fround(b+s/100)));for(let e=1;e<t;e++,k+=4)a+=S.getInt16(k,!0),s+=S.getInt16(k+2,!0),i.push(new r(Math.fround(y+a/100),Math.fround(b+s/100)));n.isClockWise(i)!==(e===0)&&i.reverse(),o.push(i)}let c=w.length/3,l=v+t;for(let[e,t,r]of n.triangulateShape(o[0],o.slice(1)))D.push(c+r,c+t,c+e);let f=o.map(e=>{let n=[];for(let r of e)j(r,l,t?g:_,1),C.push(0,127,0),n.push([r.x-a.origin[0],r.y-a.origin[2]]);return n.push(n[0]),n}),p={ring:f[0],holes:f.slice(1)};if(!t){O.ground.push(p);continue}O.buildings.push({...p,height:t,minHeight:0,sourceId:e});let m=Math.max(1,Math.round((t-1.1)/2.8));for(let e of o)for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length],i=n.distanceTo(r);if(!i)continue;let a=i<1.86?0:Math.max(1,Math.round(i/3.15)),o=a?m:0,c=w.length/3,u=.86+.11*(n.y-r.y+.5*(r.x-n.x))/i,d=h[s%h.length],f=(s>>>6)%6;j(n,v,d,u,0,0,o,f),j(r,v,d,u,a,0,o,f),j(r,l,d,u,a,m,o,f),j(n,l,d,u,0,m,o,f);let p=Math.round(127*(n.y-r.y)/i),g=Math.round(127*(r.x-n.x)/i);for(let e=0;e<4;e++)C.push(p,0,g);D.push(c,c+1,c+2,c,c+2,c+3)}}u.throwIfAborted();let M=new o;M.setAttribute(`position`,new s(new Float32Array(w),3)),M.setAttribute(`color`,new s(new Uint8Array(T),3,!0)),M.setAttribute(`panel`,new s(new Uint16Array(E),4)),M.setIndex(D),M.setAttribute(`normal`,new s(new Int8Array(C),3,!0));let N=m(l),P=l?N:m(!0),F=new i(M,N);F.userData.dayMaterial=N,F.userData.nightMaterial=P,F.name=`Marzahn und Hellersdorf · Wohnblöcke bis Hönow`,a.nav=O,f(a,F)}export{y as attachMarzahnHousingV405};