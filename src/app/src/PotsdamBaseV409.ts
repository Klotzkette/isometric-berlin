import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DoubleSide,
  IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, ShapeUtils, Vector2,
} from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { readRegionalFrameV409 } from "./regionalFrameV409";
import { banks } from "./potsdamBaseBanksV409";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import { rememberSurveyedFacadeMask } from "./surveyedFacadePresentation";
import type { SurroundingChunkGeometry, SurroundingNavigation } from "./SurroundingCityGeometry";

const ground = 3;
const palette = (hex:number[]) => hex.map(value => new Color(value));
const land = palette([
  0xb9c79e,0x597950,0x779459,0x9bb678,0xa7c47b,0xc3b27e,0x8eaa6a,0x6199ab,0x799a76,
  0xe7d5ac,0xccc6b6,0xc4bfb4,0xa4ba78,0x72a970,0x8da674,0xb6b4af,0xd3cbbf,0xc5ac91,0xcccbb9,
]);
// Land-use underlays, planted areas, water and circulation are individually
// ordered. An island is a hole in the water, never a slab over the lake.
const levels = [0,.17,.14,.08,.105,.07,.08,.245,.15,.18,.018,.02,.08,.14,.09,.19,.28,.05,.05];
const dutchBrick = palette([0xa34b35,0x964635,0xa8553b,0x914233,0x9b5039]);
const lawn = new Color(0xb7c595);
const plaster = palette([0xe5d5ba,0xeedbb3,0xe8c890,0xebd2be,0xe2c993,0xe5d7c8,0xd7d8ca,0xd5c1a8]);
const roof = palette([0xac6045,0xa04d38,0x965740,0x76504a,0x825741,0x9c4b35,0x796961,0x835044]);
const modern = palette([0xe0ded3,0xd5d9d4,0xe1dfd7,0xf2e5d5,0xcfc7b8,0xcdcbc5,0xe8cdb5]);
const membrane = palette([0x8b9292,0xa7aaa6,0x9c9b95,0x8f8481,0x9a968f]);
const tagged = palette([0,0xedece3,0xe2d6c1,0xe5c478,0xc47948,0xb1543d,0x805740,0x949692,0x4e4b45,0x709a74,0xdbb7ab,0x6d8ca8]);
const roads = palette([0xd6c9b3,0xb4826e,0xa29d94,0x676863,0x735f50,0x6199ab]);
const kerb = new Color(0xd0c8b9), rail = new Color(0xb7b6ac);
const leaves = palette([0x5d823e,0x607a42,0x78914d,0x567947,0x678743,0x617b56,0x7d9952]);
const bark = new Color(0x675644);

async function packet(row:number[],signal:AbortSignal) {
  const [,,,raw,length,bank,offset] = row;
  return readRegionalFrameV409(banks[bank],signal,offset,length,raw,"Potsdam");
}

// A single opaque façade pass, retaining thin transoms and ledges at close
// range without per-pane draw calls or moiré when seen from above.
function finish(lit:boolean) {
  const options = {vertexColors:true,side:DoubleSide};
  const material = lit ? new MeshStandardMaterial({...options,roughness:.92,flatShading:true}) : new MeshBasicMaterial(options);
  material.onBeforeCompile = shader => {
    const varying = "varying vec4 vHavel;\n";
    shader.vertexShader = varying + "attribute vec4 havel;\n" + shader.vertexShader.replace(
      "#include <begin_vertex>", "#include <begin_vertex>\nvHavel=havel;");
    shader.fragmentShader = varying + shader.fragmentShader.replace("#include <color_fragment>", `
      #include <color_fragment>
      vec2 pxH = max(fwidth(vHavel.xy),vec2(.0001));
      if (vHavel.z>0.) {
        vec2 cell = fract(vHavel.xy);
        vec2 uv = abs(cell-vec2(.5,.53));
        float dutchH = step(6.,vHavel.w);
        float modernH = step(5.,vHavel.w)-dutchH;
        vec2 halfSizeH = mix(vec2(.205,.27),vec2(.31,.28),modernH);
        vec2 revealH = 1.-smoothstep(halfSizeH-pxH,halfSizeH+pxH,uv);
        vec2 glassH = 1.-smoothstep(halfSizeH-.035-pxH,halfSizeH-.035+pxH,uv);
        float mullionH = smoothstep(.013-pxH.x,.013+pxH.x,uv.x);
        float lintelH = smoothstep(.015-pxH.y,.015+pxH.y,abs(cell.y-.64));
        float reflectH = fract(dot(floor(vHavel.xy),vec2(.315,.702)));
        vec3 paneH = mix(vec3(.048,.081,.099),vec3(.29,.385,.425),cell.y)*(.74+.4*reflectH);
        vec3 wallH = diffuseColor.rgb;
        vec3 frameH = mix(mix(wallH*1.14,vec3(.16,.18,.19),modernH),vec3(.86,.81,.71),dutchH);
        vec3 paintH = mix(wallH,mix(frameH,paneH,glassH.x*glassH.y*mullionH*lintelH),revealH.x*revealH.y);
        float ledgeH = (1.-smoothstep(.022-pxH.y,.022+pxH.y,abs(cell.y-.235))) * revealH.x;
        paintH *= 1.-.3*ledgeH;
        paintH = mix(paintH,mix(wallH,vec3(.18,.24,.28),.25+modernH*.095),smoothstep(.12,.76,max(pxH.x,pxH.y)));
        float baseH = 1.-smoothstep(.135-pxH.y,.135+pxH.y,vHavel.y);
        float bandH = 1.-smoothstep(.08-pxH.y,.08+pxH.y,vHavel.z-vHavel.y);
        diffuseColor.rgb = mix(paintH,wallH*.62,max(bandH,baseH));
      }
    `);
  };
  material.customProgramCacheKey = () => "potsdam-havel-v409";
  rememberSurveyedFacadeMask(material);
  return material;
}

class Batch {
  readonly positions:number[]=[];
  readonly colors:number[]=[];
  readonly panes:number[]=[];
  readonly indices:number[]=[];
  vertex(p: Vector2, height:number, colour:Color, shade=1, u=0,v=0,rows=0,style=0) {
    this.positions.push(p.x,height,p.y);
    this.colors.push(Math.round(255*colour.r*shade),Math.round(255*colour.g*shade),Math.round(255*colour.b*shade));
    this.panes.push(Math.min(255,u),v,rows,style);
  }
  get at() {return this.positions.length/3;}
  quad(a: number) {
    this.indices.push(a,a+1,a+2,a,a+2,a+3);
  }
  // Polygon fill preserves all inner rings, including the extensive Babelsberg courts.
  fill(rings:Vector2[][],y:number,color:Color) {
    const base=this.at;
    for (const [a,b,c] of ShapeUtils.triangulateShape(rings[0],rings.slice(1))) {
      this.indices.push(base+c,base+b,base+a);
    }
    for (const ring of rings) for (const p of ring) this.vertex(p,y,color);
  }
  publish(entry:SurroundingChunkGeometry,native:boolean) {
    if (!this.indices.length) return;
    const geo=new BufferGeometry();
    geo.setIndex(this.indices);
    geo.setAttribute("position",new BufferAttribute(new Float32Array(this.positions),3));
    geo.setAttribute("color",new BufferAttribute(new Uint8Array(this.colors),3,true));
    geo.setAttribute("havel",new BufferAttribute(new Uint8Array(this.panes),4));
    // The lit material uses flat-shaded normals. A single packed up-vector per
    // vertex also supplies a well-defined basis when switching scene styles.
    const normals = new Int8Array(this.positions.length);
    for(let i=1;i<normals.length;i+=3) normals[i]=127;
    geo.setAttribute("normal",new BufferAttribute(normals,3,true));
    geo.computeBoundingSphere();
    const day=finish(native),night=native ? day : finish(true);
    const mesh=new Mesh(geo,day);
    mesh.name="Potsdam und Kleinmachnow · Architektur, Straßen und Ufer";
    mesh.userData={dayMaterial:day,nightMaterial:night,keepInMinecraft:true};
    attachWorldSpaceDetail(entry,mesh);
  }
}

// Make a stepped outline along the actual boundary rather than filling the
// bounding rectangle. Closed rings stay separately owned in block mode.
function cardinal(ring:Vector2[]) {
  const result:Vector2[]=[];
  let previous=ring[ring.length-1];
  for (const p of ring) {
    const dx=p.x-previous.x,dz=p.y-previous.y;
    const steps=Math.max(1,Math.ceil(Math.min(Math.abs(dx),Math.abs(dz))/2.7));
    for(let i=1;i<=steps;i++) {
      const px=previous.x+dx*i/steps, pz=previous.y+dz*(i-1)/steps;
      if (dx) result.push(new Vector2(px,pz));
      if (dz) result.push(new Vector2(px,previous.y+dz*i/steps));
    }
    previous=p;
  }
  return result.length>=3 ? result : ring;
}

function roofHips(batch:Batch,ring:Vector2[],eave:number,top:number,colour:Color) {
  // Opposing short ends meet the ridge. Avoid assuming a ridge direction on
  // irregular mapped buildings and courtyards.
  const [a,b,c,d]=ring;
  const [p,q,r,s]=a.distanceTo(b)<b.distanceTo(c) ? ring : [b,c,d,a];
  const ridgeA=p.clone().lerp(q,.5),ridgeB=r.clone().lerp(s,.5);
  const u=ridgeA.clone().lerp(ridgeB,.14),v=ridgeA.clone().lerp(ridgeB,.86);
  const base=batch.at;
  for (const point of [p,q,r,s]) batch.vertex(point,eave,colour,.85);
  batch.vertex(u,top,colour);
  batch.vertex(v,top,colour);
  batch.indices.push(base,base+1,base+4,base+1,base+2,base+5,
    base+1,base+5,base+4,base+2,base+3,base+5,
    base+3,base,base+4,base+3,base+4,base+5);
}

// Clip each top triangle into the two roof planes. This works even for
// concave outlines and keeps every eave on the mapped perimeter.
function ridge(batch:Batch,ring:Vector2[],eave:number,top:number,paint:Color,tile:Color,dutch:boolean) {
  let axis=new Vector2(1,-.115),range=0;
  if (!dutch) {
    for(let i=0;i<ring.length;i++) {
      const p=ring[i],q=ring[(i+1)%ring.length],span=p.distanceToSquared(q);
      if (span>range) {range=span;axis.set(q.y-p.y,p.x-q.x);}
    }
  }
  axis.normalize();
  const values=ring.map(p=>axis.dot(p));
  const lo=Math.min(...values),hi=Math.max(...values);
  const mid=(lo+hi)*.5,rise=2*(top-eave)/Math.max(.05,hi-lo);
  const height=(p:Vector2)=>top-Math.abs(axis.dot(p)-mid)*rise;
  function split(a:Vector2,b:Vector2) {
    const u=axis.dot(a)-mid,v=axis.dot(b)-mid;
    return u*v<0 ? a.clone().lerp(b,u/(u-v)) : null;
  }
  for(const triangle of ShapeUtils.triangulateShape(ring,[])) {
    for(const sign of [-1,1]) {
      const clipped:Vector2[]=[];
      for(let j=0;j<3;j++) {
        const a=ring[triangle[j]],b=ring[triangle[(j+1)%3]],crossing=split(a,b);
        if(sign*(axis.dot(a)-mid)>=0) clipped.push(a);
        if(crossing) clipped.push(crossing);
      }
      if(clipped.length<3) continue;
      const start=batch.at;
      for(const p of clipped) batch.vertex(p,height(p),tile,sign<0?.65:1);
      batch.indices.push(start+2,start+1,start);
      if(clipped.length===4) batch.indices.push(start+3,start+2,start);
    }
  }
  for(let i=0;i<ring.length;i++) {
    const a=ring[i],b=ring[(i+1)%ring.length],q=split(a,b);
    const start=batch.at;
    batch.vertex(a,eave,paint,.76);
    batch.vertex(b,eave,paint,.76);
    batch.vertex(b,height(b),paint,.91);
    batch.vertex(a,height(a),paint,.91);
    batch.quad(start);
    if(q) {
      batch.vertex(q,top,paint,.96);
      batch.indices.push(start+3,start+2,start+4);
    }
  }
}

function house(batch:Batch, rings:Vector2[][],native:boolean,source:number,height:number,min:number,
  floors:number,shape:number,wall:number,cap:number) {
  const style=shape&7, pitched=(shape&8)!==0;
  const seed=Math.imul(source,0x9e3779b1)>>>0;
  const paint=wall ? tagged[wall] : style===6 ? dutchBrick[seed%dutchBrick.length] : style===5 || style===2 ? modern[seed%modern.length] : plaster[seed%plaster.length];
  const colour=cap ? tagged[cap] : pitched ? roof[(seed>>>8)%roof.length] : membrane[(seed>>>8)%membrane.length];
  const high=ground+height, low=ground+min;
  const pitch=pitched && !native && rings.length===1 && rings[0].length<=18;
  const hip=pitch && !(shape&16) && rings[0].length===4 &&
    rings[0].every((p,i,r)=>p.distanceTo(r[(i+1)%4])>2 &&
      Math.abs(p.clone().sub(r[(i+1)%4]).normalize().dot(p.clone().sub(r[(i+3)%4]).normalize()))<.25);
  const eave=high-(pitch ? Math.min((height-min)*.26,3.8) : 0);
  if (hip) roofHips(batch,rings[0],eave,high,colour);
  else if(pitch) ridge(batch,rings[0],eave,high,paint,colour,style===6);
  else batch.fill(rings,high,colour);
  for(const ring of rings) {
    for(let i=0;i<ring.length;i++) {
      const a=ring[i], b=ring[(i+1)%ring.length], n=a.distanceTo(b);
      if (n<.002) continue;
      const shade=.84+.115*(a.y-b.y+.5*(b.x-a.x))/n;
      const bays=n<1.6 || style<=1 ? 0 : Math.max(1,Math.round(n/(style===2 ? 5.3 : 3.14)));
      const rows=bays>0?floors:0;
      const start=batch.at;
      batch.vertex(a,low,paint,shade,0,0,rows,style);
      batch.vertex(b,low,paint,shade,bays,0,rows,style);
      batch.vertex(b,eave,paint,shade,bays,rows,rows,style);
      batch.vertex(a,eave,paint,shade,0,rows,rows,style);
      batch.quad(start);
    }
  }
}

function polygon(rings:Vector2[][]) {
  const [ring,...holes]=rings.map(points=>points.map(p=>[p.x,p.y]));
  return {ring,holes};
}


// Continuous mitres follow each mapped bend. Limit sharp corners to avoid
// long spikes at turnarounds. The wider pale strip remains beneath crossings.
function street(batch:Batch,path:Vector2[],code:number,width:number,nav:SurroundingNavigation) {
  const bridge=code>=40, road=code-(bridge ? 40 : 32);
  const vectors=path.map((p,i)=>{
    const a=path[Math.max(0,i-1)], b=path[Math.min(path.length-1,i+1)];
    const left=new Vector2(p.y-a.y,a.x-p.x).normalize();
    const right=new Vector2(b.y-p.y,p.x-b.x).normalize();
    const sum=left.clone().add(right).normalize();
    return sum.multiplyScalar(1/Math.max(.66,sum.dot(i===0 ? right : left)));
  });
  const base=ground+(bridge ? .57 : .32);
  function ribbon(lo:number,hi:number,y:number,color:Color,navigate=false) {
    const outer:number[][]=[],inner:number[][]=[];
    for (let i=0;i<path.length;i++) {
      const p=path[i],d=vectors[i];
      const a=p.clone().addScaledVector(d,lo),b=p.clone().addScaledVector(d,hi);
      batch.vertex(a,y,color);
      batch.vertex(b,y,color);
      if (i) {
        const at=batch.at-4;
        batch.indices.push(at,at+1,at+2,at+1,at+3,at+2);
      }
      if(navigate) {
        outer.push([a.x,a.y]);
        inner.push([b.x,b.y]);
      }
    }
    if(navigate) (nav.bridges??=[]).push({ring:outer.concat(inner.reverse()),holes:[]});
  }
  const r=width/2;
  if (road===3) ribbon(-r-1.42,r+1.42,base,kerb);
  ribbon(-r,r,road===5?ground+.23:base+.035*(road+1),roads[road],bridge);
  if (road===4) {
    for(const offset of [-.72,.72]) ribbon(offset-.09,offset+.09,base+.205,rail);
  }
}

function trees(entry:SurroundingChunkGeometry,native:boolean,points:number[]) {
  if(!points.length) return;
  const material=new MeshStandardMaterial({roughness:1,flatShading:true});
  const trunks=new InstancedMesh(native ? new BoxGeometry() : new CylinderGeometry(.36,.5,1,5),material,points.length/4);
  const crowns=new InstancedMesh(native ? new BoxGeometry() : new IcosahedronGeometry(.5,0),material,points.length/2);
  const matrix=new Matrix4();
  for(let i=0;i<points.length;i+=4) {
    const x=points[i],z=points[i+1],h=points[i+2],wood=points[i+3];
    const d=Math.min(wood ? 14 : 9,h*(wood ? .69 : .48));
    const stem=.026*h;
    matrix.makeScale(stem,h*.54,stem).setPosition(x,ground+h*.27,z);
    trunks.setMatrixAt(i/4,matrix);
    trunks.setColorAt(i/4,bark);
    const seed=Math.abs(Math.round(x*101+z*213));
    for(let j=0;j<2;j++) {
      const width=j===0 ? d : d*.68;
      const offset=j===0 ? 0 : (seed%2 ? 1 : -1)*d*.14;
      matrix.makeScale(width,h*(j ? .4 : .51),width).setPosition(x+offset,ground+h*(j ? .80 : .556),z);
      crowns.setMatrixAt(i/2+j,matrix);
      crowns.setColorAt(i/2+j,leaves[(seed+j)%leaves.length]);
    }
  }
  for(const part of [trunks,crowns]) {
    part.name=part===trunks ? "Potsdam · Stämme" : "Potsdam · Einzelbäume und Wald";
    part.userData={dayMaterial:material,nightMaterial:material,keepInMinecraft:true};
    part.computeBoundingSphere();
    attachWorldSpaceDetail(entry,part);
  }
}

export async function buildPotsdamBaseV409(
  entry:SurroundingChunkGeometry,row:number[],native:boolean,signal:AbortSignal,
) {
  const bytes=await packet(row,signal);
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  const nav:SurroundingNavigation={groundY:ground,ground:[],buildings:[],water:[]};
  const batch=new Batch(), points:number[]=[];
  const [ox,oz]=row;
  let at=0, deadline=performance.now()+5;
  function line() {
    const n=view.getUint16(at,true);
    at+=2;
    let x=0,z=0;
    const ring:Vector2[]=[];
    for(let i=0;i<n;i++,at+=4) {
      x+=view.getInt16(at,true);
      z+=view.getInt16(at+2,true);
      ring.push(new Vector2(ox+x/50,oz+z/50));
    }
    return ring;
  }

  while(at<bytes.length) {
    if(performance.now()>deadline) {
      await yieldSurroundingTask();
      signal.throwIfAborted();
      deadline=performance.now()+5;
    }
    const code=bytes[at++];
    if(code===21 || code===22) {
      points.push(ox+view.getInt16(at,true)/50,oz+view.getInt16(at+2,true)/50,bytes[at+4]/5,code===22 ? 1 : 0);
      at+=5;
    } else if(code>=32) {
      const width=bytes[at++]/10;
      street(batch,line(),code,width,nav);
    } else {
      const count=view.getUint16(at,true);
      at+=2;
      const record=at;
      if(code===20) at+=12;
      const rings:Vector2[][]=[];
      for(let j=0;j<count;j++) {
        const source=line();
        const ring=native && code===20 ? cardinal(source) : source;
        if(ShapeUtils.isClockWise(ring)!==(j===0)) ring.reverse();
        rings.push(ring);
      }
      if(code===20) {
        const source=view.getInt32(record,true);
        // The small inner footprint of the market obelisk belongs inside the
        // 44 cm stone platform of way 203336395 in PalacesV409. An estimated
        // residential roof here would obscure the actual pedestal.
        const plinth=source===1424341581;
        const height=plinth ? .30 : view.getUint16(record+4,true)/100,min=view.getUint16(record+6,true)/100;
        if (plinth) house(batch,rings,native,source,height,min,0,1,2,2);
        else house(batch,rings,native,source,height,min,bytes[record+8],bytes[record+9],bytes[record+10],bytes[record+11]);
        nav.buildings.push({...polygon(rings),sourceId:"osm:"+(source<0?"r":"w")+Math.abs(source),height,minHeight:min});
      } else {
        const courtyard=code===10 && Math.hypot(ox+21500,oz-12900)>1750;
        batch.fill(rings,ground+levels[code],courtyard ? lawn : land[code]);
        if(code===0) nav.ground.push(polygon(rings));
        if(code===7) nav.water.push(polygon(rings));
      }
    }
  }
  signal.throwIfAborted();
  entry.nav=nav;
  batch.publish(entry,native);
  trees(entry,native,points);
}
