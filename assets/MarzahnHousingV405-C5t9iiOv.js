import{a as e}from"./index-DMdOLCqP.js";import{u as t}from"./lossless-source-codecs-CVH9aJix.js";import{It as n,Qt as r,at as i,dt as a,h as o,m as s,ot as c,x as l}from"./three-engine-BRBaHXAl.js";import{n as u}from"./surveyedFacadePresentation-D2iQk6H7.js";import{t as d}from"./surroundingTaskYield-VVw0B6Br.js";import{t as f}from"./_rolldown_dynamic_import_helper-CIAwlR2T.js";import{t as p}from"./attachWorldSpaceDetail-Cf-83Be7.js";var m=`
  vec2 pitch = max(fwidth(vPanel.xy), vec2(.001));
  if (vPanel.z > 0.0) {
    vec2 local = fract(vPanel.xy);
    vec2 edge = abs(local - .5);
    vec2 aa = pitch * .5;
    float row = floor(vPanel.y);
    float bay = floor(vPanel.x);
    float code = floor(vPanel.w + .5);
    float phase = mod(code, 6.);
    float family = floor(code / 6.);
    float stepped = float(family == 1.); // northern and western estates
    float ribbon = float(family == 2.);  // long east Berlin rows
    float tower = float(family == 3.);
    float cycle = 6. + 2. * stepped - tower;
    float offset = mod(bay + phase, cycle);
    float stair = 1. - step(.5, offset);
    float entrance = stair * (1. - step(.5, row));
    float loggia = (1. - step(1.5 + stepped, mod(offset - 3., cycle))) * step(1., row);
    float resolved = 1. - smoothstep(.08,.38,max(pitch.x,pitch.y));
    vec3 stucco = diffuseColor.rgb;
    vec3 enamel = mix(vec3(.18,.35,.37), vec3(.61,.29,.15), step(2.5,phase));
    enamel = mix(enamel, mix(vec3(.12,.25,.38),vec3(.69,.38,.095),step(2.5,phase)), stepped);
    enamel = mix(enamel, mix(vec3(.25,.39,.33),vec3(.53,.22,.15),step(2.5,phase)), ribbon);
    vec3 plaster = mix(stucco,enamel,stair * (.46 + .25 * stepped));
    // Recessed entrance portals and offset stair lights. The ground
    // opening is cosmetic and never changes the collision polygon.
    vec2 size = mix(vec2(.31,.28), vec2(.44,.38), loggia);
    size.x -= stair * .12;
    size += vec2(.13,.135) * entrance;
    vec2 opening = vec2(local.x, local.y + .075 * entrance - .065 * stair * (1.-entrance));
    vec2 depth = size - abs(opening - .5);
    vec2 reveal = smoothstep(-aa,aa,depth);
    vec2 pane = smoothstep(.037-aa,.037+aa,depth);
    vec2 joint = smoothstep(vec2(.493) - aa,vec2(.493) + aa,edge);
    float band = smoothstep(.39-aa.y,.39+aa.y,edge.y);
    plaster = mix(plaster,stucco*.82,band * (.36*ribbon + .27*tower));
    plaster *= 1. - .20 * max(joint.x,joint.y) * resolved;
    float mullion = smoothstep(.015-aa.x,.015+aa.x,abs(opening.x-mix(.46,.5,stair)));
    float lintel = smoothstep(.014-aa.y,.014+aa.y,abs(opening.y-(.64+.12*entrance)));
    float variation = fract(bay * .389 + row * .657 + phase * .17);
    vec3 sky = mix(vec3(.062,.103,.139), vec3(.33,.48,.55), opening.y);
    sky *= .87 + .22 * variation;
    // A deeply shaded balcony soffit, inset glazing and sunlit sill. All
    // divisions share one opaque surface, including rail and parapet.
    float topShade = smoothstep(size.y-.14-aa.y, size.y-.14+aa.y, opening.y-.5);
    float sideShade = 1.-smoothstep(.035-aa.x,.115+aa.x,depth.x);
    sky *= 1. - .24*loggia - .32*entrance - resolved*(.21*topShade + .14*sideShade);
    vec3 frame = mix(stucco * 1.14,vec3(.082,.104,.128), max(loggia,entrance));
    frame *= 1. + resolved * (.17 * (1.-step(.5,opening.y)) - .25 * topShade);
    vec3 window = mix(frame, sky, pane.x * pane.y * mullion * lintel);
    float railTop = .35 + .035*stepped;
    float rail = 1.-smoothstep(railTop-aa.y,railTop+aa.y,local.y);
    float cap = 1.-smoothstep(.014-aa.y,.014+aa.y,abs(local.y-railTop));
    float split = 1.-smoothstep(.008-aa.x,.008+aa.x,abs(fract(local.x*3.)-.5)/3.);
    vec3 infill = mix(enamel,stucco,.32+.24*stepped);
    infill *= 1.-resolved*(.25*split + .16*(1.-smoothstep(.13,.2,local.y)));
    window = mix(window,infill,rail*loggia);
    window = mix(window,stucco*1.14,cap*resolved*loggia);
    vec3 detail = mix(plaster,window,reveal.x*reveal.y);
    float hood = (1.-smoothstep(.036-aa.y,.036+aa.y,abs(local.y-.887))) *
      (1.-smoothstep(.42-aa.x,.42+aa.x,edge.x));
    detail = mix(detail,enamel*.76,entrance * hood);
    // Keep the original integrated distant colour, hiding subpixel repeats.
    float subpixel = smoothstep(.16,.73,max(pitch.x,pitch.y));
    vec3 paint = mix(detail, mix(stucco, vec3(.18,.26,.30), .36), subpixel);
    float coping = 1. - smoothstep(.052-aa.y,.052+aa.y,vPanel.z-vPanel.y);
    float plinth = 1. - smoothstep(.18-aa.y,.18+aa.y,vPanel.y);
    diffuseColor.rgb = mix(paint, stucco*.58, max(coping,plinth*(1.-entrance*resolved)));
  }
`;function h(e){let t=e?new a({vertexColors:!0,roughness:.91}):new c({vertexColors:!0});return t.name=`Großsiedlungen · Fenster, Loggien und Treppenhäuser`,t.onBeforeCompile=e=>{e.vertexShader=`varying vec4 vPanel;
attribute vec4 panel;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPanel = panel;`),e.fragmentShader=`varying vec4 vPanel;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+m)},t.customProgramCacheKey=()=>`estate-panel-v416`,u(t),t}var g=[14930879,14933965,13945528,15325624,13950426,15192769].map(e=>new l(e)),_=[14933711,15131097,13290962,14669251,14998986,14145745].map(e=>new l(e)),v=[9016470,8556690,9016211,8227208].map(e=>new l(e)),y=new l(10923650),b=3;async function x(a,c,l,u){u.throwIfAborted();let m=c.startsWith(`estates416-`),[x,S]=c.slice(c.indexOf(`-`)+1).split(`_`).map(Number),C=(l?`native-`:`drawn-`)+Math.floor(x/5)+`_`+Math.floor(S/5),w=m?(await f(Object.assign({"./data/estatesV416/drawn--1_-3.json":()=>e(()=>import(`./drawn--1_-3-BbZ2lETA.js`),[],import.meta.url),"./data/estatesV416/drawn--1_-4.json":()=>e(()=>import(`./drawn--1_-4-BV_u7yop.js`),[],import.meta.url),"./data/estatesV416/drawn--1_3.json":()=>e(()=>import(`./drawn--1_3-tmsIoduJ.js`),[],import.meta.url),"./data/estatesV416/drawn--2_-3.json":()=>e(()=>import(`./drawn--2_-3-DqDlYXKQ.js`),[],import.meta.url),"./data/estatesV416/drawn--2_3.json":()=>e(()=>import(`./drawn--2_3-aKURt7aZ.js`),[],import.meta.url),"./data/estatesV416/drawn--3_-1.json":()=>e(()=>import(`./drawn--3_-1-B-NVc-Cy.js`),[],import.meta.url),"./data/estatesV416/drawn--3_-3.json":()=>e(()=>import(`./drawn--3_-3-DGJuXsgR.js`),[],import.meta.url),"./data/estatesV416/drawn--5_-1.json":()=>e(()=>import(`./drawn--5_-1-n67480JL.js`),[],import.meta.url),"./data/estatesV416/drawn--5_-2.json":()=>e(()=>import(`./drawn--5_-2-BP34fLV3.js`),[],import.meta.url),"./data/estatesV416/drawn--6_-1.json":()=>e(()=>import(`./drawn--6_-1-BnSbPH8U.js`),[],import.meta.url),"./data/estatesV416/drawn-0_-2.json":()=>e(()=>import(`./drawn-0_-2-TM15qbia.js`),[],import.meta.url),"./data/estatesV416/drawn-0_-3.json":()=>e(()=>import(`./drawn-0_-3-DeQZWP-G.js`),[],import.meta.url),"./data/estatesV416/drawn-1_-1.json":()=>e(()=>import(`./drawn-1_-1-B7rnU3yS.js`),[],import.meta.url),"./data/estatesV416/drawn-1_2.json":()=>e(()=>import(`./drawn-1_2-BFNSCR9P.js`),[],import.meta.url),"./data/estatesV416/drawn-1_3.json":()=>e(()=>import(`./drawn-1_3-CWi47kQD.js`),[],import.meta.url),"./data/estatesV416/drawn-2_-1.json":()=>e(()=>import(`./drawn-2_-1-C1mvGVsr.js`),[],import.meta.url),"./data/estatesV416/drawn-2_-2.json":()=>e(()=>import(`./drawn-2_-2-Buovs_6n.js`),[],import.meta.url),"./data/estatesV416/drawn-2_-5.json":()=>e(()=>import(`./drawn-2_-5-D3ApaTBE.js`),[],import.meta.url),"./data/estatesV416/drawn-2_0.json":()=>e(()=>import(`./drawn-2_0-DwC9a4zd.js`),[],import.meta.url),"./data/estatesV416/drawn-2_2.json":()=>e(()=>import(`./drawn-2_2-Cd6OiTgC.js`),[],import.meta.url),"./data/estatesV416/drawn-2_3.json":()=>e(()=>import(`./drawn-2_3-9VAU4p4a.js`),[],import.meta.url),"./data/estatesV416/drawn-3_-1.json":()=>e(()=>import(`./drawn-3_-1-CEurxW9_.js`),[],import.meta.url),"./data/estatesV416/drawn-3_-5.json":()=>e(()=>import(`./drawn-3_-5-DqqEpjbo.js`),[],import.meta.url),"./data/estatesV416/drawn-3_0.json":()=>e(()=>import(`./drawn-3_0-D-bHL3sh.js`),[],import.meta.url),"./data/estatesV416/drawn-3_1.json":()=>e(()=>import(`./drawn-3_1-Bvf3mbuh.js`),[],import.meta.url),"./data/estatesV416/native--1_-3.json":()=>e(()=>import(`./native--1_-3-DW8dWZox.js`),[],import.meta.url),"./data/estatesV416/native--1_-4.json":()=>e(()=>import(`./native--1_-4-BBXnbtPZ.js`),[],import.meta.url),"./data/estatesV416/native--1_3.json":()=>e(()=>import(`./native--1_3-ZJ5wp-jN.js`),[],import.meta.url),"./data/estatesV416/native--2_-3.json":()=>e(()=>import(`./native--2_-3-tMQNp0GN.js`),[],import.meta.url),"./data/estatesV416/native--2_3.json":()=>e(()=>import(`./native--2_3-B1SbuxdZ.js`),[],import.meta.url),"./data/estatesV416/native--3_-1.json":()=>e(()=>import(`./native--3_-1-DbFb7qiE.js`),[],import.meta.url),"./data/estatesV416/native--3_-3.json":()=>e(()=>import(`./native--3_-3-Du-wdVeW.js`),[],import.meta.url),"./data/estatesV416/native--5_-1.json":()=>e(()=>import(`./native--5_-1-CcOplnlf.js`),[],import.meta.url),"./data/estatesV416/native--5_-2.json":()=>e(()=>import(`./native--5_-2-DVK8WBY0.js`),[],import.meta.url),"./data/estatesV416/native--6_-1.json":()=>e(()=>import(`./native--6_-1-oAmHE5EF.js`),[],import.meta.url),"./data/estatesV416/native-0_-2.json":()=>e(()=>import(`./native-0_-2-DzccVQ9n.js`),[],import.meta.url),"./data/estatesV416/native-0_-3.json":()=>e(()=>import(`./native-0_-3-aY9CdjgA.js`),[],import.meta.url),"./data/estatesV416/native-1_-1.json":()=>e(()=>import(`./native-1_-1-Ddgdxacm.js`),[],import.meta.url),"./data/estatesV416/native-1_2.json":()=>e(()=>import(`./native-1_2-BXf1Y6nv.js`),[],import.meta.url),"./data/estatesV416/native-1_3.json":()=>e(()=>import(`./native-1_3-BYLG2BqC.js`),[],import.meta.url),"./data/estatesV416/native-2_-1.json":()=>e(()=>import(`./native-2_-1-BIiGuF-R.js`),[],import.meta.url),"./data/estatesV416/native-2_-2.json":()=>e(()=>import(`./native-2_-2-BY9UFTjF.js`),[],import.meta.url),"./data/estatesV416/native-2_-5.json":()=>e(()=>import(`./native-2_-5-C6as5rDm.js`),[],import.meta.url),"./data/estatesV416/native-2_0.json":()=>e(()=>import(`./native-2_0-B5nGlr6F.js`),[],import.meta.url),"./data/estatesV416/native-2_2.json":()=>e(()=>import(`./native-2_2-CaronJwE.js`),[],import.meta.url),"./data/estatesV416/native-2_3.json":()=>e(()=>import(`./native-2_3-D-QbnN-1.js`),[],import.meta.url),"./data/estatesV416/native-3_-1.json":()=>e(()=>import(`./native-3_-1-djYY3WHl.js`),[],import.meta.url),"./data/estatesV416/native-3_-5.json":()=>e(()=>import(`./native-3_-5-CNGItZo3.js`),[],import.meta.url),"./data/estatesV416/native-3_0.json":()=>e(()=>import(`./native-3_0-Cse-Y5qV.js`),[],import.meta.url),"./data/estatesV416/native-3_1.json":()=>e(()=>import(`./native-3_1-BSOvMwm7.js`),[],import.meta.url)}),`./data/estatesV416/${C}.json`,4)).default:l?(await e(async()=>{let{default:e}=await import(`./marzahnHousingV405Native-CJLyaNk8.js`);return{default:e}},[],import.meta.url)).default:(await e(async()=>{let{default:e}=await import(`./marzahnHousingV405Drawn-BqK2AM2I.js`);return{default:e}},[],import.meta.url)).default;if(u.throwIfAborted(),!Object.hasOwn(w,c))return;let T=x*600,E=S*600,D=t(w[c]),O=new DataView(D.buffer),k=[],A=[],j=[],M=[],N=[],P={groundY:b,ground:[],buildings:[],water:[]},F=0,I=performance.now()+5;function L(e,t,n,r,i=0,a=0,o=0,s=0){A.push(e.x,t,e.y),j.push(Math.round(255*n.r*r),Math.round(255*n.g*r),Math.round(255*n.b*r)),M.push(i,a,o,s)}for(;F<D.length;){performance.now()>I&&(await d(),u.throwIfAborted(),I=performance.now()+5);let e=String.fromCharCode(...D.subarray(F,F+16)),t=O.getUint16(F+16,!0)/100,i=D[F+18],o=[],s=0;for(let e=0;e<16;e++)s=s*31+D[F+e]>>>0;F+=19;for(let e=0;e<i;e++){let t=O.getUint16(F,!0),i=[],a=O.getInt32(F+2,!0),s=O.getInt32(F+6,!0);F+=10,i.push(new r(Math.fround(T+a/100),Math.fround(E+s/100)));for(let e=1;e<t;e++,F+=4)a+=O.getInt16(F,!0),s+=O.getInt16(F+2,!0),i.push(new r(Math.fround(T+a/100),Math.fround(E+s/100)));n.isClockWise(i)!==(e===0)&&i.reverse(),o.push(i)}let c=A.length/3,l=b+t,f=m&&(T<4200||T<7800&&E>=7800),p=m?f?1:t>=38?3:2:0,h=(f?_:g)[s%g.length],x=(s>>>6)%6+6*p,S=v[p];for(let[e,t,r]of n.triangulateShape(o[0],o.slice(1)))N.push(c+r,c+t,c+e);let C=o.map(e=>{let n=[];for(let r of e)L(r,l,t?S:y,1),k.push(0,127,0),n.push([r.x-a.origin[0],r.y-a.origin[2]]);return n.push(n[0]),n}),w={ring:C[0],holes:C.slice(1)};if(!t){P.ground.push(w);continue}P.buildings.push({...w,height:t,minHeight:0,sourceId:e});let j=Math.max(1,Math.round((t-1.1)/2.8)),M=m?2.84:b;for(let e of o){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length],a=r.distanceTo(i);if(!a)continue;let o=a<1.86?0:Math.max(1,Math.round(a/3.15)),s=o?j:0,c=A.length/3,u=.86+.11*(r.y-i.y+.5*(i.x-r.x))/a;L(r,M,h,u,t,0,s,x),L(i,M,h,u,t+o,0,s,x),L(i,l,h,u,t+o,j,s,x),L(r,l,h,u,t,j,s,x),t+=o;let d=Math.round(127*(r.y-i.y)/a),f=Math.round(127*(i.x-r.x)/a);for(let e=0;e<4;e++)k.push(d,0,f);N.push(c,c+1,c+2,c,c+2,c+3)}}}u.throwIfAborted();let R=new o;R.setAttribute(`position`,new s(new Float32Array(A),3)),R.setAttribute(`color`,new s(new Uint8Array(j),3,!0)),R.setAttribute(`panel`,new s(new Uint16Array(M),4)),R.setIndex(N),R.setAttribute(`normal`,new s(new Int8Array(k),3,!0));let z=h(l),B=l?z:h(!0),V=new i(R,z);V.userData.dayMaterial=z,V.userData.nightMaterial=B,V.name=m?`Berliner Großsiedlungen · Wohnhäuser`:`Marzahn und Hellersdorf · Wohnblöcke bis Hönow`,a.nav=P,p(a,V)}export{x as attachMarzahnHousingV405};