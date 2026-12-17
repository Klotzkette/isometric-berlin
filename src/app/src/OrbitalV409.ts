import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
} from "three";
import { Earcut } from "three/src/extras/Earcut.js";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { readRegionalFrameV409 } from "./regionalFrameV409";
import { orbitalBanksV409 } from "./orbitalBanksV409";
import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import type { SurroundingChunkGeometry, SurroundingPolygon } from "./SurroundingCityGeometry";

const Q = 20, margin = 1024;
const palette = [
  0xacb49a,0xc3bcae,0xb5b3ac,0xc4b996,0xc4b574,0x9ca463,0x94a778,
  0x8aa276,0xa2b77c,0x99b47d,0x627f59,0x7d915d,0xac9976,0x799581,0x69969f,
  0x739da0,0x69969f,0xd3c6b1,0xb8917a,0xbba785,0x9c9b94,0x858480,
  0x777974,0x6a6d69,0x666a67,0x5e6362,0x535a59,0x52595a,
].map(c=>new Color(c));
const fields = [0xc1b477,0xb7b165,0xa1ad68,0xb89c5d,0xc5ac71,0xbfc085,
  0x98a762,0xd1bb87,0xbca96c,0xa9b571,0x929e5a].map(c=>new Color(c));
const shoulder = new Color(0xc9c3ae);
const greens = [0x789550,0x5c814b,0x739157,0x4c7555,0x74884a,0x5d7145].map(c=>new Color(c));

export async function loadOrbitalV409(entry:SurroundingChunkGeometry,row:number[],native:boolean,signal:AbortSignal) {
  const [,,,length,expanded,bank,offset]=row;
  const raw=await readRegionalFrameV409(orbitalBanksV409[bank],signal,offset,length,expanded,"Orbital");
  try { await buildOrbitalV409(entry,row,native,raw,signal); }
  finally { releaseScratchBuffer(raw.buffer); }
}

/** Draw the field texture only while it can be resolved on screen. Direction
 * and rows are illustrative and follow the same field across tile margins. */
function soil(native:boolean) {
  const material=new MeshBasicMaterial({side:DoubleSide,vertexColors:true,depthWrite:false});
  material.onBeforeCompile=shader=>{
    const decl="varying vec3 vFurrows;\n";
    shader.vertexShader=decl+"attribute float furrow;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nvFurrows=vec3((modelMatrix*vec4(position,1.)).xz,furrow);");
    shader.fragmentShader=decl+shader.fragmentShader.replace("#include <color_fragment>",[
      "#include <color_fragment>",
      "if(vFurrows.z>0.) {",
      "float a=vFurrows.z*"+(native ? "1.570796327" : "1.1923")+";",
      "float uv=dot(vFurrows.xy,vec2(cos(a),sin(a)))/4.;",
      "float strength=1.-smoothstep(.15,.55,fwidth(uv));",
      "diffuseColor.rgb*=1.+.055*strength*"+(native ? "sign(cos(6.283185*uv))" : "cos(6.283185*uv)")+";",
      "}",
    ].join("\n"));
  };
  material.customProgramCacheKey=()=>native ? "orbital-native" : "orbital-drawn";
  return material;
}

/** One instanced draw including trunks. Native uses independent square
 * courses. No canopy centre is inferred outside mapped woodland. */
function woodland(native:boolean,packet:DataView,count:number,x:number,z:number) {
  const pos:number[]=[],color:number[]=[],index:number[]=[];
  const sides=native?4:7;
  function stem(courses:number[][],trunk:boolean) {
    const start=pos.length/3;
    for (let i=0;i<courses.length;i++) {
      const [y,r]=courses[i];
      for (let j=0;j<sides;j++) {
        const a=(j+(native ? .5 : .2*i))*2*Math.PI/sides;
        pos.push(r*Math.cos(a),y,r*Math.sin(a));
        const light=.67+.17*y+.14*Math.cos(a);
        if (trunk) color.push(.72,.34,.19);
        else color.push(light,light,light*.93);
        if (!i) continue;
        const u=start+(i-1)*sides+j,v=start+(i-1)*sides+(j+1)%sides;
        index.push(u,v,u+sides,v,v+sides,u+sides);
      }
    }
    const last=start+sides*(courses.length-1);
    for(let i=1;i<sides-1;i++) index.push(start,start+i,start+i+1,last,last+i+1,last+i);
  }
  stem(native ? [[0,.025],[.52,.025]] : [[0,.025],[.52,.017]],true);
  stem(native ? [[.27,.36],[.74,.36],[.74,.22],[1,.22]] :
    [[.28,.13],[.45,.31],[.73,.29],[.96,.14],[1,.03]],false);
  // A low contact patch keeps stems legible from above without a shadow map.
  const pad=pos.length/3;
  for(let i=0;i<sides;i++) {
    const a=2*Math.PI*(i+(native ? .5 : 0))/sides;
    pos.push(.21*Math.cos(a)-.045,.004,.21*Math.sin(a)+.045);
    color.push(.54,.62,.58);
    if(i>=2) index.push(pad,pad+i-1,pad+i);
  }
  const geo=new BufferGeometry();
  geo.setAttribute("position",new BufferAttribute(new Float32Array(pos),3));
  geo.setAttribute("color",new BufferAttribute(new Float32Array(color),3));
  geo.setIndex(index);
  const day=new MeshBasicMaterial({side:DoubleSide,vertexColors:true});
  const night=day.clone();
  night.color.setHex(0x596a76);
  const trees=new InstancedMesh(geo,day,count), matrix=new Matrix4();
  for(let i=0;i<count;i++) {
    const u=packet.getUint16(14+i*4,true)/Q, v=packet.getUint16(16+i*4,true)/Q;
    const seed=Math.abs(Math.imul(8191,x+u)^Math.imul(6151,z+v));
    const height=10+seed%11;
    matrix.makeScale(height,height,height).setPosition(u,2.93,v);
    trees.setMatrixAt(i,matrix);
    trees.setColorAt(i,greens[seed%greens.length]);
  }
  trees.position.set(x,0,z);
  trees.name="Berliner Ring · Waldgruppen";
  trees.userData={dayMaterial:day,nightMaterial:night,keepInMinecraft:true,blockNative:native,textureFree:true};
  trees.computeBoundingSphere();
  return trees;
}

/** Decode directly into the three final attribute buffers. The high-zoom
 * surface leaves the far cartographic fill and retained A10 lines intact.
 * The point grid is centimetric. Mesh translation absorbs the ribbon margin. */
export async function buildOrbitalV409(entry:SurroundingChunkGeometry,row:number[],native:boolean,raw:Uint8Array,signal:AbortSignal) {
  signal.throwIfAborted();
  const [ox,oz,size]=row;
  const packet=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
  const records=packet.getUint16(4,true), crowns=packet.getUint16(6,true);
  const nv=packet.getUint16(8,true), nf=packet.getUint32(10,true);
  if(packet.getUint32(0)!==0x41343039 || !nv || nf>150000 || crowns>4096)
    throw Error("Invalid regional map dimensions");
  const pos=new Uint16Array(nv*3), colors=new Uint8Array(nv*3);
  const fieldsAt=new Uint8Array(nv), faces=new Uint16Array(nf*3);
  const water:SurroundingPolygon[]=[], crossings:SurroundingPolygon[]=[];
  const lakes:number[][]=[];
  const paint:number[]=[], quads:number[]=[];
  let p=14+crowns*4, vertex=0, face=0;
  function u16() { p+=2; return packet.getUint16(p-2,true); }
  function delta() {
    let n=0;
    for(let i=0;i<21;i+=7) {
      const part=packet.getUint8(p++);
      n|=(part&127)<<i;
      if(part<128) return (n>>>1)^-(n&1);
    }
    throw Error("Invalid regional map coordinate");
  }
  function points(out:number[],min:number) {
    const n=u16();
    if (n<min || n>nv) throw Error("Invalid regional path");
    let x=u16(),z=u16();
    for(let i=0;i<n;i++) {
      if(i) {x+=delta();z+=delta();}
      if(x<0||x>size*Q||z<0||z>size*Q) throw Error("Regional vertex outside local tile");
      out.push(x,z);
    }
  }
  function add(x:number,y:number,z:number,tone:Color,shade=1,field=0) {
    const i=vertex*3;
    pos[i]=Math.round(x)+margin;
    pos[i+1]=y;
    pos[i+2]=Math.round(z)+margin;
    colors[i]=Math.round(tone.r*255*shade);
    colors[i+1]=Math.round(tone.g*255*shade);
    colors[i+2]=Math.round(tone.b*255*shade);
    fieldsAt[vertex++]=field;
  }
  function polygon(k:number,tint:number,rings:number) {
    const start=vertex, coords:number[]=[], holes:number[]=[];
    const wet:number[][][]=[];
    for (let h=0;h<rings;h++) {
      const at=coords.length;
      if(h) holes.push(at/2);
      points(coords,3);
      if(k===14) {
        const ring:number[][]=[];
        let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity;
        for(let i=at;i<coords.length;i+=2) {
          const x=coords[i],z=coords[i+1];
          x0=Math.min(x,x0);x1=Math.max(x,x1);
          z0=Math.min(z,z0);z1=Math.max(z,z1);
          ring.push([x/Q+ox-entry.origin[0],z/Q+oz-entry.origin[2]]);
        }
        if(!h) lakes.push([x0,z0,x1,z1]);
        wet.push(ring);
      }
    }
    if(wet.length) water.push({ring:wet[0],holes:wet.slice(1)});
    const colour=k===4?fields[tint]:palette[k];
    const variation=k===14?1:.945+.011*tint;
    for(let i=0;i<coords.length;i+=2)
      add(coords[i],2924+4*k,coords[i+1],colour,variation,k===4||k===5?tint+1:0);
    for(const n of Earcut.triangulate(coords,holes)) faces[face++]=start+n;
  }
  // All 1,001 retained main carriageway members have a tagged lane count.
  // Their widths are exactly 3.5 m per lane and 2.5 m of estimated shoulders.
  // Keep the separator marks in the host mesh, even in a one-packet view.
  function stripe(x:number,z:number,u:number,v:number,width:number,offset:number) {
    const dx=u-x,dz=v-z, length=Math.hypot(dx,dz);
    const lanes=(width-250)/350;
    if(!Number.isInteger(lanes)||lanes<2||lanes>6||!length) throw Error("Unexpected A10 cross-section");
    const nx=-dz/length, nz=dx/length;
    for(let i=1;i<lanes;i++) {
      const centre=Q*3.5*(i-lanes*.5);
      for(let d=-offset;d<length;d+=18*Q) {
        const a=Math.max(0,d),b=Math.min(d+6*Q,length);
        if(b-a<1) continue;
        const ix=paint.length/3;
        for(const t of [a,b]) for(const e of [centre-2,centre+2]) {
          paint.push(Math.round(x+dx*t/length+nx*e)+margin,3072,Math.round(z+dz*t/length+nz*e)+margin);
        }
        quads.push(ix,ix+1,ix+2,ix+1,ix+2,ix+3);
      }
    }
    return (offset+length)%(18*Q);
  }
  function path(k:number,width:number) {
    const xy:number[]=[];
    points(xy,2);
    const bands=k<21?2:4, half=width*.005*Q;
    const inset=Math.max(.65,1-7/half);
    const tone=palette[k],level=k<=16?2982:3025+4*(k-17);
    let dx=0,dz=0,left=0,right=0,offset=0;
    // Join both sides at the angle bisector. Clamp acute bends, including
    // short reversals in pedestrian and woodland paths.
    for(let i=0;i<xy.length;i+=2) {
      const x=xy[i],z=xy[i+1];
      let ex=dx,ez=dz;
      if(i+2<xy.length) {
        ex=xy[i+2]-x;ez=xy[i+3]-z;
        const inv=1/Math.hypot(ex,ez);
        ex*=inv;ez*=inv;
      }
      if(!i){dx=ex;dz=ez;}
      const dot=dx*ex+dz*ez;
      const scale=half/Math.max(.5,1+dot);
      const nx=dot<-.9 ? -dz*half : -(dz+ez)*scale;
      const nz=dot<-.9 ? dx*half : (dx+ex)*scale;
      dx=ex;dz=ez;
      const here=vertex;
      if(bands===4) {
        add(x+nx,level,z+nz,shoulder);
        add(x+nx*inset,level,z+nz*inset,tone);
        add(x-nx*inset,level,z-nz*inset,tone);
        add(x-nx,level,z-nz,shoulder);
      } else {
        add(x+nx,level,z+nz,tone);
        add(x-nx,level,z-nz,tone);
      }
      if(i) {
        if(k===27) offset=stripe(xy[i-2],xy[i-1],x,z,width,offset);
        for(let j=0;j<bands-1;j++){
          const a=here+j,b=a-bands;
          faces[face++]=b;faces[face++]=a;faces[face++]=b+1;
          faces[face++]=b+1;faces[face++]=a;faces[face++]=a+1;
        }
        if (k>=17 && lakes.length) {
          const minX=Math.min(x,xy[i-2])-2*half,maxX=Math.max(x,xy[i-2])+2*half;
          const minZ=Math.min(z,xy[i-1])-2*half,maxZ=Math.max(z,xy[i-1])+2*half;
          if(lakes.some(b=>!(b[2]<minX||b[0]>maxX||b[3]<minZ||b[1]>maxZ)))
            crossings.push({holes:[],ring:[left,right,vertex-1,here].map(v=>[
              (pos[v*3]-margin)/Q+ox-entry.origin[0],(pos[v*3+2]-margin)/Q+oz-entry.origin[2],
            ])});
        }
      }
      left=here;right=vertex-1;
    }
  }
  let since=performance.now();
  for(let i=0;i<records;i++) {
    const kind=packet.getUint8(p++), tint=packet.getUint8(p++), detail=u16();
    if (kind<1||kind>27||tint>10||!detail) throw Error("Invalid mapped feature");
    if (kind<15) polygon(kind,tint,detail);
    else path(kind,detail);
    if ((i&31)===31 && performance.now()-since>5) {
      await yieldSurroundingTask();
      signal.throwIfAborted();
      since=performance.now();
    }
  }
  if(vertex!==nv || face>faces.length || p!==raw.length) throw Error("Incomplete regional terrain");
  signal.throwIfAborted();
  const geo=new BufferGeometry();
  if(paint.length) {
    if(nv+paint.length/3>65535) throw Error("Oversized lane markings");
    const xyz=new Uint16Array(pos.length+paint.length), rgb=new Uint8Array(xyz.length);
    const attr=new Uint8Array(xyz.length/3), indices=new Uint16Array(face+quads.length);
    xyz.set(pos);xyz.set(paint,pos.length);
    rgb.set(colors);rgb.fill(185,colors.length);
    attr.set(fieldsAt);
    indices.set(faces.subarray(0,face));
    for(let i=0;i<quads.length;i++) indices[face+i]=nv+quads[i];
    geo.setAttribute("position",new BufferAttribute(xyz,3));
    geo.setAttribute("color",new BufferAttribute(rgb,3,true));
    geo.setAttribute("furrow",new BufferAttribute(attr,1));
    geo.setIndex(new BufferAttribute(indices,1));
  } else {
    geo.setAttribute("position",new BufferAttribute(pos,3));
    geo.setAttribute("color",new BufferAttribute(colors,3,true));
    geo.setAttribute("furrow",new BufferAttribute(fieldsAt,1));
    geo.setIndex(new BufferAttribute(faces.slice(0,face),1));
  }
  const day=soil(native),night=soil(native);
  night.color.setHex(0x536076);
  const mesh=new Mesh(geo,day);
  mesh.position.set(ox-margin/Q,0,oz-margin/Q);
  mesh.scale.set(1/Q,.001,1/Q);
  mesh.renderOrder=-1;
  mesh.name="Berliner Ring · Flur, Gewässer und Straßen";
  mesh.userData={dayMaterial:day,nightMaterial:night,keepInMinecraft:true,blockNative:native,textureFree:true};
  mesh.raycast=()=>{};
  entry.nav.water=water;
  entry.nav.bridges=crossings;
  attachWorldSpaceDetail(entry,mesh);
  if(crowns) attachWorldSpaceDetail(entry,woodland(native,packet,crowns,ox,oz));
}
