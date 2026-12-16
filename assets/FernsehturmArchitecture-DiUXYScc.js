import{$t as e,C as t,Ct as n,F as r,Nt as i,Qt as a,V as o,at as s,dt as c,en as l,h as u,it as d,j as f,ot as p,p as m,x as h}from"./three-engine-BRBaHXAl.js";import{n as g}from"./staticSceneTransforms-lrUlPhzI.js";import{l as _}from"./schlossEastProfile-DvCLre6m.js";import{r as v}from"./materialGrade-BChzVpca.js";import{n as y,r as b,t as x}from"./fernsehturmDetailProfile-Bbw4yXuG.js";var S=`
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      float towerFog = 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
    #else
      float towerFog = smoothstep(fogNear, fogFar, vFogDepth);
      bool towerSubmerged = fogNear <= 4.01 && fogFar <= 240.01;
      // The bright Snow sky and silver/ivory tower otherwise converge before
      // tiny coverage contributions reach the 8-bit composer. Reserve a muted
      // distant silhouette contrast, gradually beyond Snow's opaque fog range.
      // Nearby paint, all other modes and actual submerged fog are unchanged.
      bool towerSnow = abs(fogNear - 540.) < .01 && abs(fogFar - 2250.) < .01;
      float towerSnowDistance = towerSnow ? smoothstep(fogFar, fogFar * 2., vFogDepth) : 0.;
      gl_FragColor.rgb = mix(gl_FragColor.rgb, min(gl_FragColor.rgb, fogColor * .15), towerSnowDistance);
      if (!towerSubmerged) towerFog = min(towerFog, .72);
    #endif
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, towerFog);
  #endif
`,C=new WeakSet;function w(e){if(C.has(e))return;C.add(e);let t=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey();e.onBeforeCompile=(e,n)=>{t(e,n),e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,S)},e.customProgramCacheKey=()=>`${n}|fernsehturm-horizon-haze-v283`}function T(e,t,n={value:1}){let r=[],o=[],c=[],d=[],p=[],m=new h;for(let t of e){let e=r.length/3;m.setHex(t.color),t.color===12961209&&m.multiplyScalar(.88);for(let[e,n]of[[-1,0],[1,0],[1,1],[-1,1]]){let i=n?t.topRadius:t.bottomRadius;r.push(y.x+e*i,y.groundY+(n?t.top:t.bottom),y.z),o.push(t.bottom,t.top,t.bottomRadius,t.topRadius),d.push(e,n),c.push(m.r,m.g,m.b)}p.push(e,e+1,e+2,e,e+2,e+3)}let g=new u;g.setAttribute(`position`,new f(r,3)),g.setAttribute(`coverageProfile`,new f(o,4)),g.setAttribute(`coverageCorner`,new f(d,2)),g.setAttribute(`color`,new f(c,3)),g.setIndex(p),g.computeBoundingBox(),g.computeBoundingSphere();let _=new i({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,fog:!0,uniforms:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new h(16777215)},coverageViewport:{value:new l(0,0,1,1)},coverageDaylight:n},vertexShader:`
      attribute vec4 coverageProfile;
      attribute vec2 coverageCorner;
      uniform vec4 coverageViewport;
      varying vec3 coverageColor;
      varying vec2 coverageA;
      varying vec2 coverageB;
      varying vec2 coverageC;
      varying vec2 coverageD;
      varying float coverageFade;
      #include <fog_pars_vertex>
      vec2 pixel(vec4 clip) { return (clip.xy / clip.w * .5 + .5) * coverageViewport.zw + coverageViewport.xy; }
      void main() {
        vec4 head = modelViewMatrix * vec4(${y.x}, ${y.groundY+y.sphereCenterHeight}, ${y.z}, 1.0);
        float diameter = ${(y.sphereRadius*2).toFixed(1)} * projectionMatrix[1][1] * coverageViewport.w / max(1., -2. * head.z);
        coverageFade = 1. - smoothstep(.75, 2., diameter);
        // No coverage surface near the camera or behind it. In particular,
        // do not divide near-plane clips by zero while the filter is inactive.
        if (head.z >= -.25 || coverageFade <= 0.) {
          gl_Position = vec4(2., 2., 2., 1.);
          return;
        }
        vec4 lower = modelViewMatrix * vec4(${y.x}, ${y.groundY} + coverageProfile.x, ${y.z}, 1.0);
        vec4 upper = modelViewMatrix * vec4(${y.x}, ${y.groundY} + coverageProfile.y, ${y.z}, 1.0);
        // A view-facing coverage envelope stays centred on the real world axis.
        // Its conservative one-pixel border is transparent outside exact coverage.
        vec4 a = projectionMatrix * (lower + vec4(-coverageProfile.z, 0., 0., 0.));
        vec4 b = projectionMatrix * (lower + vec4( coverageProfile.z, 0., 0., 0.));
        vec4 c = projectionMatrix * (upper + vec4( coverageProfile.w, 0., 0., 0.));
        vec4 d = projectionMatrix * (upper + vec4(-coverageProfile.w, 0., 0., 0.));
        coverageA = pixel(a); coverageB = pixel(b); coverageC = pixel(c); coverageD = pixel(d);
        coverageColor = color;
        vec4 clip = coverageCorner.y > .5 ? (coverageCorner.x > 0. ? c : d) : (coverageCorner.x > 0. ? b : a);
        vec2 center = (coverageA + coverageB + coverageC + coverageD) * .25;
        vec2 edge = pixel(clip) - center;
        vec2 pad = sign(edge);
        clip.xy += pad * 2. / coverageViewport.zw * clip.w;
        gl_Position = clip;
        vec4 mvPosition = mix(lower, upper, coverageCorner.y);
        #include <fog_vertex>
      }
    `,fragmentShader:`
      uniform float coverageDaylight;
      varying vec3 coverageColor;
      varying vec2 coverageA;
      varying vec2 coverageB;
      varying vec2 coverageC;
      varying vec2 coverageD;
      varying float coverageFade;
      #include <fog_pars_fragment>
      // Exact area of a projected quadrilateral intersected with this unit pixel.
      // Integrating coverage keeps tiny geometry visible without a one-pixel width.
      float pixelArea() {
        vec2 points[8]; vec2 next[8]; int count = 4;
        points[0] = coverageA - gl_FragCoord.xy;
        points[1] = coverageB - gl_FragCoord.xy;
        points[2] = coverageC - gl_FragCoord.xy;
        points[3] = coverageD - gl_FragCoord.xy;
        for (int edge = 0; edge < 4; edge++) {
          if (count == 0) return 0.;
          vec2 normal = edge == 0 ? vec2(1.,0.) : edge == 1 ? vec2(-1.,0.) : edge == 2 ? vec2(0.,1.) : vec2(0.,-1.);
          vec2 previous = points[count - 1];
          float previousDistance = dot(previous,normal) + .5;
          int nextCount = 0;
          for (int i = 0; i < 8; i++) {
            if (i >= count) break;
            vec2 current = points[i]; float distance = dot(current,normal) + .5;
            if ((distance >= 0.) != (previousDistance >= 0.)) {
              if (nextCount < 8) next[nextCount++] = mix(previous,current,previousDistance / (previousDistance - distance));
            }
            if (distance >= 0. && nextCount < 8) next[nextCount++] = current;
            previous = current; previousDistance = distance;
          }
          count = nextCount;
          for (int i = 0; i < 8; i++) { if (i >= count) break; points[i] = next[i]; }
        }
        float area = 0.;
        for (int i = 0; i < 8; i++) {
          if (i >= count) break;
          vec2 a = points[i], b = points[i == count - 1 ? 0 : i + 1];
          area += a.x*b.y - a.y*b.x;
        }
        return clamp(abs(area)*.5, 0., 1.);
      }
      void main() {
        float alpha = pixelArea() * coverageFade;
        if (alpha <= .000001) discard;
        vec3 paint = mix(coverageColor * vec3(.42,.49,.60),coverageColor,clamp(coverageDaylight,0.,1.));
        #if defined(USE_FOG) && !defined(FOG_EXP2)
          // Snow's lighting hook is overcast, not nighttime.
          if (fogNear > 4.01 && fogFar <= 2250.01) paint = coverageColor;
        #endif
        gl_FragColor = vec4(paint,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        ${S}
      }
    `}),v=new s(g,_);v.name=t?`Fernsehturm native subpixel coverage`:`Fernsehturm drawn subpixel coverage`,v.userData={fernsehturmHorizonCoverage:!0,textureFree:!0,keepInMinecraft:t,blockNative:t,originalSourceRetained:!0,coverageInterpretation:t?`area-filtered silhouette of native exterior rows`:`area-filtered piecewise silhouette at original dimensions`};let b=_.uniforms.coverageViewport.value,x=new a;return v.onBeforeRender=e=>{e.getCurrentViewport(b),(b.z<=0||b.w<=0)&&(e.getDrawingBufferSize(x),b.set(0,0,x.x,x.y))},v}function E(){let e=[{bottom:0,top:20,bottomRadius:16,topRadius:8,color:12961209},{bottom:20,top:196,bottomRadius:y.shaftBottomRadius,topRadius:y.shaftTopRadius,color:12961209},{bottom:228,top:250,bottomRadius:6.55,topRadius:6.55,color:12105899}],t=e=>Math.sqrt(Math.max(0,256-(e-212)**2));for(let n=196;n<228;n++)e.push({bottom:n,top:n+1,bottomRadius:t(n),topRadius:t(n+1),color:y.windowBands.some(([e,t])=>n+.5>=e&&n+.5<=t)?3755864:10135984});for(let t=0;t<12;t++)e.push({bottom:250+t*118/12,top:250+(t+1)*118/12,bottomRadius:1.45-t/12*1.05,topRadius:1.45-(t+1)/12*1.05,color:t%2?15263450:12872784});return e}function D(e){let t=new Map,n=e=>{let n=t.get(e);return n||(n={add:[],remove:[]},t.set(e,n)),n};for(let t of e)n(t.p[1]-t.s[1]/2).add.push(t),n(t.p[1]+t.s[1]/2).remove.push(t);let r=[...t.keys()].sort((e,t)=>e-t),i=new Set,a=[];for(let e=0;e<r.length-1;e++){let n=r[e],o=r[e+1],s=t.get(n);for(let e of s.remove)i.delete(e);for(let e of s.add)i.add(e);if(o-n<1e-6)continue;let c=0,l=0;for(let e of i){let t=Math.max(Math.abs(e.p[0])+e.s[0]/2,Math.abs(e.p[2])+e.s[2]/2);t>c&&(c=t,l=e.color)}if(c>0){let e=a.at(-1);e&&e.top===n&&e.bottomRadius===c&&e.topRadius===c&&e.color===l?e.top=o:a.push({bottom:n,top:o,bottomRadius:c,topRadius:c,color:l})}}return a}var O=new WeakMap,k=12961209,A=10135984,j=12105899,M=3755864,N=new e(0,1,0),P=e=>y.windowBands.some(([t,n])=>e>=t&&e<=n),F=e=>Math.sqrt(Math.max(0,y.sphereRadius**2-(e-y.sphereCenterHeight)**2));function I(t,n,r){let i=O.get(t);i&&(n instanceof e?i.sun.value.copy(n):i.sun.value.set(n[0],n[1],n[2]),i.sun.value.lengthSq()<1e-10?i.sun.value.set(0,-1,0):i.sun.value.normalize(),i.daylight.value=Math.max(0,Math.min(1,Number.isFinite(r)?r:0)))}function L(e,t){e.name=`Fernsehturm stainless steel, view-dependent sunlight`,e.onBeforeCompile=e=>{e.uniforms.fernsehturmSun=t.sun,e.uniforms.fernsehturmDaylight=t.daylight,e.vertexShader=`varying vec3 vFernsehturmWorld;\n${e.vertexShader}`.replace(`#include <project_vertex>`,`
      vec4 tvVertex = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        tvVertex = instanceMatrix * tvVertex;
      #endif
      vFernsehturmWorld = (modelMatrix * tvVertex).xyz;
      #include <project_vertex>`),e.fragmentShader=`uniform vec3 fernsehturmSun; uniform float fernsehturmDaylight;
      varying vec3 vFernsehturmWorld;\n${e.fragmentShader}`.replace(`#include <opaque_fragment>`,`
      vec3 tvN = normalize(vFernsehturmWorld - vec3(${y.x}, ${y.groundY+y.sphereCenterHeight}, ${y.z}));
      vec3 tvV = normalize(cameraPosition - vFernsehturmWorld);
      vec3 tvSum = tvV + fernsehturmSun;
      float tvHlen = length(tvSum); vec3 tvH = tvSum / max(tvHlen, 0.00001);
      vec3 tvT = vec3(tvH.z, 0.0, -tvH.x); float tvTlen = length(tvT); tvT /= max(tvTlen, 0.00001);
      vec3 tvU = cross(tvH, tvT);
      float tvX = dot(tvN, tvT), tvY = dot(tvN, tvU);
      // Integrate thin distant highlights over a pixel, without changing geometry.
      float tvWidth = max(${y.reflection.narrow}, min(0.095, max(fwidth(tvX), fwidth(tvY)) * 0.65));
      vec2 tvAxisV = vec2(tvX / tvWidth, tvY / ${y.reflection.broad});
      vec2 tvAxisH = vec2(tvX / ${y.reflection.broad}, tvY / tvWidth);
      float tvVertical = exp(-dot(tvAxisV, tvAxisV));
      float tvHorizontal = exp(-dot(tvAxisH, tvAxisH));
      float tvLit = step(0.00001, fernsehturmSun.y) * step(0.00001, dot(tvN, fernsehturmSun)) * step(0.00001, dot(tvN, tvV))
        * step(0.00001, tvHlen) * step(0.00001, tvTlen);
      float tvGrazing = max(0.0, dot(tvN, fernsehturmSun)) * max(0.0, dot(tvN, tvV));
      float tvGlint = max(tvVertical, tvHorizontal) * pow(max(0.0, dot(tvN, tvH)), 12.0) * fernsehturmDaylight * tvLit * tvGrazing * ${y.reflection.strength};
      outgoingLight += vec3(1.0, 0.94, 0.78) * tvGlint;
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`fernsehturm-steel-cross-v149`}var R=class{positions=[];normals=[];colours=[];color=new h;edge=new e;otherEdge=new e;triangle(e,t,n,r){let i=this.edge.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]).cross(this.otherEdge.set(n[0]-e[0],n[1]-e[1],n[2]-e[2])).normalize();this.color.setHex(r);let a=.74+.26*Math.max(0,i.x*-.45+i.y*.72+i.z*.4);for(let r of[e,t,n])this.positions.push(r[0]+y.x,r[1]+y.groundY,r[2]+y.z),this.normals.push(i.x,i.y,i.z),this.colours.push(this.color.r*a,this.color.g*a,this.color.b*a)}append(e,t,n,r){let i=e.index?e.toNonIndexed():e;r&&i.applyQuaternion(r),i.translate(...t);let a=i.getAttribute(`position`);for(let e=0;e<a.count;e+=3)this.triangle([a.getX(e),a.getY(e),a.getZ(e)],[a.getX(e+1),a.getY(e+1),a.getZ(e+1)],[a.getX(e+2),a.getY(e+2),a.getZ(e+2)],n);i.dispose(),i!==e&&e.dispose()}cylinder(e,n,r,i,a,o=64,s=!1){this.append(new t(i,r,n-e,o,1,s),[0,(e+n)/2,0],a)}mesh(e,t=!1){let n=new u;n.setAttribute(`position`,new f(this.positions,3)),n.setAttribute(`normal`,new f(this.normals,3)),n.setAttribute(`color`,new f(this.colours,3)),n.computeBoundingBox(),n.computeBoundingSphere();let r=new p({vertexColors:!0}),i=new c({vertexColors:!0,roughness:t?.28:.72,metalness:.15,emissive:t?12162133:0,emissiveIntensity:t?.6:0}),a=new s(n,r);return a.name=e,a.userData={textureFree:!0,dayMaterial:r,nightMaterial:i},a}};function z(t,r){let i=new m(1,1,1);i.deleteAttribute(`uv`);let a=new p({color:16777215}),s=new o(i,a,t.length),l=new d,u=new n,f=new h,g=new e,_=new e;return t.forEach((e,t)=>{l.compose(g.set(e.p[0]+y.x,e.p[1]+y.groundY,e.p[2]+y.z),e.q??u.setFromAxisAngle(N,e.yaw??0),_.set(...e.s)),s.setMatrixAt(t,l),s.setColorAt(t,f.setHex(e.color))}),s.name=r,s.userData={textureFree:!0,dayMaterial:a,nightMaterial:new c({color:16777215,roughness:.72})},s.computeBoundingBox(),s.computeBoundingSphere(),s}function B(t){let n=new r;n.name=t?b:x;let i={sun:{value:new e(t?760:-760,980,t?-720:720).normalize()},daylight:{value:1}};return O.set(n,i),n.userData={textureFree:!0,keepInMinecraft:t,blockNative:t,originalSourceRetained:!0,sourcePartIds:y.sourcePartIds,sourceConflict:y.sourceConflict,hiddenSolidInfill:!1,publicLevels:[203,207],totalHeight:y.totalHeight,setFernsehturmLighting:(e,t)=>I(n,e,t)},{root:n,state:i}}function V(e,t){let n=e.userData.dayMaterial;L(n,t);let r=v(e,n),i=r.onBeforeCompile.bind(r);r.onBeforeCompile=(e,t)=>{n.onBeforeCompile(e,t),i(e,t)},r.customProgramCacheKey=()=>`fernsehturm-steel-cross-v149-schwellenraum`,e.userData.sunReflectionSurface=!0,e.userData.nightMaterial=new c({vertexColors:!(e instanceof o),color:16777215,roughness:.32,metalness:.45})}function H(e){e.traverse(e=>{if(!(e instanceof s)||!e.userData.dayMaterial)return;let t=e.userData.dayMaterial,n=v(e,t);for(let r of[t,e.userData.nightMaterial,n])w(r)})}function U(r=!1){let{root:i,state:a}=B(!1),o=new R,s=new R,c=new R,l=[];o.cylinder(0,20,16,8,k);let u=y.sphereCenterHeight-y.sphereRadius;o.cylinder(y.footFlareHeight,u,y.shaftBottomRadius,y.shaftTopRadius,k,64,!0),o.cylinder(u,y.shaftTopHeight,y.shaftTopRadius,y.shaftTopRadius,k,64,!0);for(let e of[184.5,188.1])o.cylinder(e,e+1.25,7.3,7.3,j),o.cylinder(e+1.25,e+1.65,7.45,7.45,7043452);let d=(e,t,n=0)=>{let r=F(e)+n;return[r*Math.sin(t),e,r*Math.cos(t)]},f=new Set([196,228,...y.windowBands.flat()]);for(let e=1;e<y.shellRows;e++)f.add(196+e*32/y.shellRows);let p=[...f].sort((e,t)=>e-t);for(let e=0;e<p.length-1;e++){let t=p[e],n=p[e+1],r=(t+n)/2,i=P(r),a=i?c:s;for(let e=0;e<y.circumferentialPanels;e++){let o=e*Math.PI*2/64,s=(e+1)*Math.PI*2/64,c=d(t,o),l=d(t,s),u=d(n,s),f=d(n,o),p=d(r,(o+s)/2,i?0:y.panelRelief),m=i?M:A;a.triangle(c,l,p,m),a.triangle(l,u,p,m),a.triangle(u,f,p,m),a.triangle(f,c,p,m)}}for(let[t,r]of y.windowBands){for(let i=0;i<64;i++){let a=i*Math.PI*2/64,o=new e(...d(t,a,.14)),s=new e(...d(r,a,.14)),c=s.clone().sub(o),u=c.length();l.push({p:o.add(s).multiplyScalar(.5).toArray(),s:[.105,u,.13],color:j,q:new n().setFromUnitVectors(N,c.divideScalar(u))})}for(let e of[t,r])o.cylinder(e-.09,e+.09,F(e)+.13,F(e)+.13,j)}for(let e=0;e<=8;e++){let t=228+e*22/8;o.cylinder(t,t+.23,6.55,6.55,j);for(let e=0;e<48;e++){let n=(e+.5)*Math.PI/24;l.push({p:[6.55*Math.sin(n),t+1.24,6.55*Math.cos(n)],s:[2*6.55*Math.sin(Math.PI/48),.075,.075],color:j,yaw:n})}for(let e=0;e<24;e++){let n=e*Math.PI/12;l.push({p:[6.55*Math.sin(n),t+.69,6.55*Math.cos(n)],s:[.085,1.12,.085],color:j})}if(e<8)for(let e=0;e<8;e++){let n=e*Math.PI/4;l.push({p:[6.55*Math.sin(n),t+1.35,6.55*Math.cos(n)],s:[.16,2.75,.16],color:7437436})}}for(let r=0;r<20;r++){let i=r*2.39996323,a=230+r%5*3.65,s=6.97,c=new e(Math.sin(i),.12,Math.cos(i)).normalize(),l=.46+r%3*.17;o.append(new t(l,l,.2,12),[s*Math.sin(i),a,s*Math.cos(i)],14212827,new n().setFromUnitVectors(N,c))}o.cylinder(249.15,250,7.45,7.45,j);for(let e=0;e<12;e++)o.cylinder(250+e*118/12,250+(e+1)*118/12,1.45-e/12*1.05,1.45-(e+1)/12*1.05,e%2?15263450:12872784,24);for(let e of[256,267,285,307,330]){let t=e<270?2.35:1.9;o.cylinder(e,e+.35,t,t,j,24);for(let n=0;n<12;n++){let r=n*Math.PI/6;l.push({p:[t*Math.sin(r),e+.72,t*Math.cos(r)],s:[.075,.9,.075],color:j})}}i.add(o.mesh(`Fernsehturm concrete shaft, open radio balconies, dishes and red-white antenna`));let m=s.mesh(`Fernsehturm raised diamond stainless shell and solar cross`);return V(m,a),i.add(m),i.add(c.mesh(`Fernsehturm observation 203 m and restaurant 207 m window belts`,!0)),i.add(z(l,`Fernsehturm window mullions and open maintenance rails`)),H(i),i.add(T(E(),!1,a.daylight)),g(i)}function W(e=!1){let{root:t,state:n}=B(!0),r=[],i=[],a=[],o=y.nativeCell,l=(e,t,n,r,i,a=o)=>{let s=Math.ceil(r/o),c=o/2;for(let l=-s;l<=s;l++)for(let u=-s;u<=s;u++){let s=l*o,d=u*o,f=Math.hypot(Math.max(0,Math.abs(s)-c),Math.max(0,Math.abs(d)-c)),p=Math.hypot(Math.abs(s)+c,Math.abs(d)+c);f>r||p<Math.max(0,r-a)||e.push({p:[s,t,d],s:[o,n,o],color:i})}};for(let e=0;e<250;e+=o){let t=Math.min(250,e+o),n=(e+t)/2,i=_(n);(n<196||n>228)&&l(r,n,t-e,i,k)}for(let e=196;e<228;e+=o){let t=Math.min(228,e+o),n=(e+t)/2,r=P(n)?a:i;l(r,n,t-e,F(n),r===a?M:A)}for(let e of[184.5,188.1])l(r,e+.7,1.4,7.3,j);for(let e=0;e<=8;e++){let t=228+e*22/8;l(r,t,.38,6.55,j,.7);for(let e=0;e<16;e++){let n=e*Math.PI/8;r.push({p:[6.55*Math.sin(n),t+.7,6.55*Math.cos(n)],s:[.18,1.1,.18],color:j})}}for(let e=0;e<20;e++){let t=e*2.39996323,n=230+e%5*3.65;r.push({p:[6.9*Math.sin(t),n,6.9*Math.cos(t)],s:[1.1,1.1,1.1],color:14212827})}for(let e=250;e<368;e+=2){let t=Math.min(368,e+2),n=1.45-((e+t)/2-250)/118*1.05;r.push({p:[0,(e+t)/2,0],s:[n*2,t-e,n*2],color:Math.floor((e-250)/(118/12))%2?15263450:12872784})}for(let e of[256,267,285,307,330])l(r,e+.25,.5,e<270?2.35:1.9,j,.6);t.add(z(r,`Fernsehturm native concrete, service and antenna courses`));let u=z(i,`Fernsehturm native stainless shell and solar cross`);V(u,n),t.add(u);let d=z(a,`Fernsehturm native 203 m and 207 m dark window belts`);return d.userData.nightMaterial=new c({color:16777215,roughness:.4,emissive:12162133,emissiveIntensity:.6}),t.add(d),H(t),t.add(T(D([...r,...i,...a]),!0,n.daylight)),t.traverse(e=>{e instanceof s&&(e.userData.blockNative=!0)}),g(t)}export{U as createFernsehturmArchitecture,W as createMinecraftFernsehturmArchitecture,I as updateFernsehturmLighting};