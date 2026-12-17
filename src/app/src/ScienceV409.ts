import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DoubleSide,
  IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, ShapeUtils, Vector2,
} from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { inflateBoundedGzip } from "./inflateBoundedGzip";
import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { fetchSurroundingTransport } from "./surroundingTransport";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import type { SurroundingBuilding, SurroundingChunkGeometry } from "./SurroundingCityGeometry";

/** One building carries its measured roof planes; the outer ring of each plane is followed by its holes.
 * Packed ordinates are local centimetres X, Z and ground-relative Y. */
type Owner = [string | number, number, number[][][]];
type Tree = [number,number,number,number,number];
type Tile = [number, number, Owner[], [number, number[]][],Tree[]];
type Approved = {facades:Record<string,number>,fixtures:[number,number,string,number[]][]};
type Bank = Record<string, Tile | Approved>;
type P = [number,number,number]; // local X, Z, height above ground
type Paint = [number,number,number];

let urls: Record<string,string> = {};
try {
  urls = import.meta.glob("./data/scienceV409/*.json.gz", {query:"?url",import:"default",eager:true});
} catch {
  // Bun tests can use the same local files.
}
const decoded = new Map<string,WeakRef<Bank>>();
async function readBank(key:string, signal:AbortSignal):Promise<Bank> {
  const prior=decoded.get(key)?.deref();
  if (prior) return prior;
  const path="./data/scienceV409/"+key+".json.gz";
  const {body}=await fetchSurroundingTransport(fetch,new URL(urls[path]??path,import.meta.url),signal);
  const reader=body.getReader(), packed=new Uint8Array(160*1024);
  let length=0;
  try {
    for (;;) {
      const row=await reader.read();
      if (row.done) break;
      if (length+row.value.length>packed.length) throw Error("Oversized Adlershof packet");
      packed.set(row.value,length);
      length+=row.value.length;
    }
  } catch (e) {
    void reader.cancel().catch(()=>undefined);
    throw e;
  } finally { reader.releaseLock(); }
  signal.throwIfAborted();
  const expected=length<18 ? 0 : new DataView(packed.buffer).getUint32(length-4,true);
  if (!expected || expected>512*1024) throw Error("Invalid Adlershof packet");
  const raw=inflateBoundedGzip(packed.subarray(0,length),expected);
  releaseScratchBuffer(packed.buffer);
  try {
    const bank=JSON.parse(new TextDecoder().decode(raw)) as Bank;
    decoded.set(key,new WeakRef(bank));
    return bank;
  } finally { releaseScratchBuffer(raw.buffer); }
}

const paint = (hex:number):Paint => new Color(hex).toArray().map(c=>Math.round(c*255)) as Paint;
const stucco=[0xdbd1be,0xe3dcca,0xd1c4b8,0xebd2ae,0xd6cdb9,0xcac1b2,0xdfd7ca,0xdcd9c8].map(paint);
const zinc=[0x8c9393,0x69716f,0x929996,0x89887e].map(paint);
const tile=[0x9c5e46,0x865347,0x73605a,0x9d6754,0x894a39,0x6f6363,0xb37559,0x805547].map(paint);
const cladding=paint(0xb8c3c4), laboratory=paint(0xd7d8cf), fascia=paint(0x62747b);
const platform=paint(0xbbb7a9), ivory=paint(0xf2e5b3), rail=paint(0x8e8378), oxide=paint(0xa05640);
const canopy=paint(0xb6c1bd), bench=paint(0x657d84);
const pattern = `
vec2 qScience = vScience.xy;
vec2 aaScience = clamp(fwidth(qScience)*.65,vec2(.004),vec2(.6));
float styleScience = abs(vScience.z);
if (styleScience>7.5) {
  float edgeScience=abs(abs(qScience.y)-.7175);
  float glareScience=1.-smoothstep(.046-aaScience.y,.046+aaScience.y,edgeScience);
  float sleeperScience=1.-smoothstep(.118-aaScience.x,.118+aaScience.x,abs(mod(qScience.x,.65)-.325));
  float closeScience=1.-smoothstep(.08,.38,aaScience.x);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.135,.118,.10),mix(.35,sleeperScience,closeScience));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.63,.655,.656),glareScience*closeScience);
} else if (styleScience>.5) {
  vec2 cellScience=fract(qScience);
  vec2 dScience=abs(cellScience-vec2(.5,.54));
  float labScience=step(3.5,styleScience);
  float shedScience=step(2.5,styleScience)*(1.-labScience);
  vec2 sizeScience=mix(vec2(.234,.246),vec2(.416,.312),labScience);
  sizeScience.y-=shedScience*.104;
  sizeScience.x+=shedScience*.118;
  vec2 outerScience=1.-smoothstep(sizeScience+.023-aaScience,sizeScience+.023+aaScience,dScience);
  float revealScience=outerScience.x*outerScience.y;
  vec2 glassScience=1.-smoothstep(sizeScience-.025-aaScience,sizeScience-.025+aaScience,dScience);
  float postScience=smoothstep(.011-aaScience.x,.011+aaScience.x,dScience.x);
  float transomScience=smoothstep(.012-aaScience.y,.012+aaScience.y,abs(cellScience.y-.69));
  float paneScience=glassScience.x*glassScience.y*postScience*transomScience;
  vec3 sheenScience=mix(vec3(.045,.087,.11),vec3(.347,.462,.492),cellScience.y);
  sheenScience*=.78+.32*fract(dot(floor(qScience),vec2(.68,.53)));
  float bandScience=1.-smoothstep(.018-aaScience.y,.018+aaScience.y,abs(cellScience.y-.154));
  vec3 edgeScience=mix(vec3(.75,.72,.636),vec3(.123,.158,.17),labScience);
  vec3 frameScience=mix(edgeScience,sheenScience,paneScience);
  float opacityScience=max(revealScience,bandScience*labScience);
  if (vScience.z<0. && opacityScience<.33) discard;
  float fadeScience=smoothstep(.12,.48,max(aaScience.x,aaScience.y));
  vec3 fittingsScience=mix(frameScience,vec3(.223,.279,.29),fadeScience);
  diffuseColor.rgb=mix(diffuseColor.rgb*(.86+.14*smoothstep(.05,.18,qScience.y)),fittingsScience,opacityScience);
}
`;
function finish(lit:boolean){
  const options={vertexColors:true,side:DoubleSide};
  const m=lit?new MeshStandardMaterial({...options,flatShading:true,roughness:.88}):new MeshBasicMaterial(options);
  m.onBeforeCompile=s=>{
    const v="varying vec3 vScience;\n";
    s.vertexShader=v+"attribute vec3 science;\n"+s.vertexShader.replace(
      "#include <begin_vertex>","#include <begin_vertex>\nvScience=vec3(science.xy/96.,science.z);");
    s.fragmentShader=v+s.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\n"+pattern);
  };
  m.customProgramCacheKey=()=>"science-window-rail-v409";
  return m;
}

class Batch {
  pos:number[]=[]; rgb:number[]=[]; detail:number[]=[]; faces:number[]=[];
  vertex(x:number,z:number,y:number,c:Paint,shade=1,u=0,v=0,style=0) {
    this.pos.push(x,y+3,z);
    this.rgb.push(Math.min(255,c[0]*shade),Math.min(255,c[1]*shade),Math.min(255,c[2]*shade));
    this.detail.push(Math.round(96*u),Math.round(96*v),style);
  }
  quad() {
    const k=this.pos.length/3-4;
    this.faces.push(k,k+1,k+2,k,k+2,k+3);
  }
  wall(a:P,b:P,low:number,c:Paint,role:number) {
    const dx=b[0]-a[0],dz=b[1]-a[1], length=Math.hypot(dx,dz);
    if(length<.025)return;
    const min=Math.min(a[2],b[2])-low;
    const style=length<1.78||min<2.8?0:role;
    if(role<0&&!style)return;
    const labs=Math.abs(style)===4;
    const shed=Math.abs(style)===3;
    const bays=Math.max(1,Math.round(length/(labs?2.36:shed?4.6:3.18)));
    const storeys=Math.max(1,Math.round(min/(labs?3.7:shed?5.7:3.21)));
    const shade=.78+.21*Math.abs(dx/length);
    this.vertex(a[0],a[1],low,c,shade*.82,0,0,style);
    this.vertex(b[0],b[1],low,c,shade*.82,bays,0,style);
    this.vertex(b[0],b[1],b[2],c,shade,bays,storeys,style);
    this.vertex(a[0],a[1],a[2],c,shade,0,storeys,style);
    this.quad();
  }
  block(x:number,z:number,w:number,d:number,lo:number,hi:number,c:Paint) {
    const ring:P[]=[[x-w/2,z-d/2,hi],[x+w/2,z-d/2,hi],[x+w/2,z+d/2,hi],[x-w/2,z+d/2,hi]];
    for(let i=0;i<4;i++)this.wall(ring[i],ring[(i+1)%4],lo,c,0);
    for(const p of ring)this.vertex(...p,c);
    this.quad();
  }
  attach(entry:SurroundingChunkGeometry,x:number,z:number,native:boolean) {
    if(!this.faces.length)return;
    const g=new BufferGeometry();
    g.setAttribute("position",new BufferAttribute(new Float32Array(this.pos),3));
    g.setAttribute("color",new BufferAttribute(new Uint8Array(this.rgb),3,true));
    g.setAttribute("science",new BufferAttribute(new Int16Array(this.detail),3));
    g.setIndex(this.faces);
    g.computeBoundingSphere();
    const night=finish(true),day=native?night:finish(false);
    const m=new Mesh(g,day);
    m.name="Adlershof · Altglienicke · Schönefeld";
    m.position.set(x,0,z);
    m.userData={dayMaterial:day,nightMaterial:night,textureFree:true,keepInMinecraft:true};
    attachWorldSpaceDetail(entry,m);
  }
}

function unpack(side:number[]) {
  const ring:P[]=[];
  for(let i=0;i<side.length;i+=3)ring.push([side[i]/100,side[i+1]/100,side[i+2]/100]);
  return ring;
}

/** Derive orthogonal, stepped silhouettes directly from each roof plane's scanline crossings. */
function cardinal(face:P[][],unit:number,emit:(x:number,z:number,w:number,d:number,h:number)=>void) {
  let lo=Infinity,hi=-Infinity;
  for(const p of face[0]){lo=Math.min(lo,p[1]);hi=Math.max(hi,p[1]);}
  for(let row=Math.floor(lo/unit);row*unit<hi;row++){
    const z=(row+.5)*unit, xs:[number,number][]=[];
    for(const ring of face){
      let a=ring[ring.length-1];
      for(const b of ring) {
        if((a[1]>z)!==(b[1]>z)){
          const t=(z-a[1])/(b[1]-a[1]);
          xs.push([a[0]+t*(b[0]-a[0]),a[2]+t*(b[2]-a[2])]);
        }
        a=b;
      }
    }
    xs.sort((a,b)=>a[0]-b[0]);
    for(let i=0;i+1<xs.length;i+=2){
      const x0=Math.ceil(xs[i][0]/unit-.5)*unit,x1=Math.ceil(xs[i+1][0]/unit-.5)*unit;
      if (x1>x0)emit(x0,row*unit,x1-x0,unit,Math.max(.5,Math.round(xs[i][1]+xs[i+1][1])*.5));
    }
  }
}

function track(batch:Batch,path:number[],native:boolean) {
  let along=0;
  for(let i=2;i<path.length;i+=2){
    const x=path[i-2]/100,z=path[i-1]/100,dx=path[i]/100-x,dz=path[i+1]/100-z;
    const len=Math.hypot(dx,dz);
    if(len<.01)continue;
    const c=dx/len,s=dz/len,h=.082;
    const corner=(u:number,v:number):P=>[x+c*u-s*v,z+s*u+c*v,h];
    const sides=[corner(0,-1.47),corner(0,1.47),corner(len,1.47),corner(len,-1.47)];
    const mark=(a:number,b:number)=>{
      batch.vertex(a,b,h,rail,1,(along%13)+(a-x)*c+(b-z)*s,(b-z)*c-(a-x)*s,8);
    };
    if(native)cardinal([sides],1,(x,z,w,d)=>{
      mark(x,z);mark(x,z+d);mark(x+w,z+d);mark(x+w,z);batch.quad();
    });
    else{
      for(const p of sides)mark(p[0],p[1]);
      batch.quad();
    }
    along+=len;
  }
}


function roof(batch:Batch,rings:P[][],shade:Paint) {
  // Plane normals give the existing unlit day palette directional roof shading.
  const contour=rings.map(r=>r.map(([x,z])=>new Vector2(x,z)));
  const triangles=ShapeUtils.triangulateShape(contour[0],contour.slice(1));
  const all=rings.flat(),start=batch.pos.length/3;
  let tone=1;
  if(triangles.length) {
    const [ia,ib,ic]=triangles[0],a=all[ia],b=all[ib],c=all[ic];
    const ux=b[0]-a[0],uz=b[1]-a[1],uy=b[2]-a[2];
    const vx=c[0]-a[0],vz=c[1]-a[1],vy=c[2]-a[2];
    const nx=uz*vy-uy*vz,nz=uy*vx-ux*vy,ny=ux*vz-uz*vx;
    tone+=((nx*.29+nz*.18)*Math.sign(ny))/Math.max(.00001,Math.hypot(nx,nz,ny));
  }
  for(const p of all)batch.vertex(...p,shade,tone);
  for(const [a,b,c] of triangles)batch.faces.push(start+a,start+b,start+c);
  return triangles.map(t=>t.map(i=>[all[i][0],all[i][2],all[i][1]]));
}

function station(batch:Batch,ring:P[],role:number,native:boolean) {
  // Longitudinal centreline of the mapped island for a sparse row of
  // canopy posts. The roof outline and actual stair apertures stay distinct.
  let a=ring[0],b=ring[1],len=0;
  let cx=0,cz=0,area=0;
  for(let i=0;i<ring.length;i++){
    const p=ring[i],q=ring[(i+1)%ring.length],dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz);
    const det=p[0]*q[1]-q[0]*p[1];
    cx+=(p[0]+q[0])*det;
    cz+=(p[1]+q[1])*det;
    area+=det;
    if(l>len){a=p;b=q;len=l;}
  }
  if(Math.abs(area)<1||len<3)return;
  cx/=3*area;cz/=3*area;
  const u=(b[0]-a[0])/len,v=(b[1]-a[1])/len;
  let left=Infinity,right=-Infinity;
  for(const p of ring){
    const t=(p[0]-cx)*u+(p[1]-cz)*v;
    left=Math.min(left,t);right=Math.max(right,t);
  }
  if(role===6 && !native) {
    // Pale warning edges only along long public faces. Do not cover stairs.
    for(let i=0;i<ring.length;i++){
      const p=ring[i],q=ring[(i+1)%ring.length],dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz);
      if(l<1||Math.abs(dx*u+dz*v)<.9*l)continue;
      for(const [t,n] of [[0,.32],[0,.58],[1,.58],[1,.32]]) {
        const shift=n*Math.sign(area)/l;
        batch.vertex(p[0]+dx*t-dz*shift,p[1]+dz*t+dx*shift,1.016,ivory);
      }
      batch.quad();
    }
  }
  const span=right-left;
  const count=Math.floor(span/(role===6?32:10));
  if(!count||span<9)return;
  for(let i=0;i<count;i++){
    const t=left+(i+.5)*span/count;
    const x=cx+t*u,z=cz+t*v;
    // Confirm each fitting against the actual boundary.
    let inside=false;
    for(let j=0;j<ring.length;j++){
      const p=ring[j],q=ring[(j+1)%ring.length];
      if((p[1]>z)!==(q[1]>z) && x<p[0]+(q[0]-p[0])*(z-p[1])/(q[1]-p[1]))inside=!inside;
    }
    if(!inside)continue;
    if(role===6) {
      batch.block(x,z,.15,.15,1,3.55,fascia);
      batch.block(x,z,Math.abs(u)>Math.abs(v)?2.4:.24,Math.abs(u)>Math.abs(v)?.24:2.4,2.85,3.43,bench);
    } else {
      batch.block(x,z,.32,.32,.04,ring[0][2],oxide);
    }
  }
}

function infill(batch:Batch,buildings:SurroundingBuilding[],owner:Owner,native:boolean) {
  const [id,role,planes]=owner;
  const key=String(id);
  const seed=key.charCodeAt(key.length-1)+key.charCodeAt(Math.max(0,key.length-2))*3;
  const wall=role===3?cladding:role===4?laboratory:role>=5?fascia:stucco[seed%8];
  const floating=role===5||role===7;
  const sourceId=typeof id==="string"?id:(id>0?"OSM-way-":"OSM-relation-")+Math.abs(id);
  const roofStyle=role===6?platform:floating?canopy:null;
  const cap=roofStyle??zinc[seed%4];
  for(const packet of planes){
    const rings=packet.map(unpack).filter(r=>r.length>=3);
    if(!rings.length)continue;
    const ring=rings[0];
    let h=0,eave=Infinity;
    for(const p of ring){h=Math.max(h,p[2]);eave=Math.min(eave,p[2]);}
    const low=floating?Math.max(.2,eave-.36):0;
    const tint=roofStyle??(h-eave>.7&&role!==3?tile[(seed*5+1)%8]:cap);
    if (native) {
      const caps:number[][]=[];
      const unit=role>=5?1:2;
      cardinal(rings,unit,(x,z,w,d,y)=>{
        const bottom=floating?Math.max(.2,y-.5):0;
        const quad:P[]=[[x,z,y],[x+w,z,y],[x+w,z+d,y],[x,z+d,y]];
        for(const p of quad)batch.vertex(...p,tint);
        batch.quad();
        for(let i=0;i<4;i++)batch.wall(quad[i],quad[(i+1)%4],bottom,wall,role>=5?0:role);
        caps.push([x,z,x+w,z+d,y]);
      });
      if(caps.length) {
        let x=Infinity,z=Infinity,xx=-Infinity,zz=-Infinity,top=0;
        for(const c of caps) {x=Math.min(x,c[0]);z=Math.min(z,c[1]);xx=Math.max(xx,c[2]);zz=Math.max(zz,c[3]);top=Math.max(top,c[4]);}
        buildings.push({sourceId,height:top,minHeight:low,ring:[[x,z],[xx,z],[xx,zz],[x,zz]],holes:[],nativeRoofCaps:caps});
      }
    } else {
      const tris=roof(batch,rings,tint);
      if (!tris.length)continue;
      for(const r of rings)for(let i=0;i<r.length;i++)batch.wall(r[i],r[(i+1)%r.length],low,wall,role>=5?0:role);
      const [outline,...holes]=rings.map(r=>r.map(([x,z])=>[x,z]));
      buildings.push({sourceId,height:h,minHeight:low,ring:outline,holes,roofTriangles:tris});
    }
    if(role===6||role===7||role===5&&ring.length>3&&h>4)station(batch,ring,role,native);
  }
}

function labWindows(batch:Batch,b:SurroundingBuilding,admission:Approved,native:boolean) {
  const role=admission.facades[b.sourceId];
  if (!role||b.roofTriangles||b.minHeight||b.height<5.5)return;
  const ring=b.ring;
  let direction=0;
  for(let i=0;i<ring.length;i++){
    const a=ring[i],p=ring[(i+1)%ring.length];
    direction+=a[0]*p[1]-a[1]*p[0];
  }
  if(!direction)return;
  const top=b.height-.32;
  for(let i=0;i<ring.length;i++){
    const a=ring[i],p=ring[(i+1)%ring.length],dx=p[0]-a[0],dz=p[1]-a[1];
    if ((dx===0&&(a[0]===0||a[0]===512))||(dz===0&&(a[1]===0||a[1]===512)))continue;
    const len=Math.hypot(dx,dz);
    if (len<(native?1.98:4.5))continue;
    const offset=Math.sign(direction)*.075/len;
    const u=dz*offset,v=-dx*offset;
    batch.wall([a[0]+u,a[1]+v,top],[p[0]+u,p[1]+v,top],.2,cladding,-role);
  }
}

const leafPaint=[0x55713e,0x809455,0x658047,0x6d8e56,0x5d805a].map(c=>new Color(c));
const bark=new Color(0x765944);
function avenues(entry:SurroundingChunkGeometry, trees:Tree[], native:boolean) {
  if(!trees.length)return;
  const m=new MeshStandardMaterial({roughness:1,flatShading:true});
  const trunks=new InstancedMesh(native?new BoxGeometry():new CylinderGeometry(.4,.5,1,6),m,trees.length);
  const crowns=new InstancedMesh(native?new BoxGeometry():new IcosahedronGeometry(.5,0),m,trees.length*2);
  const matrix=new Matrix4();
  trees.forEach(([id,cx,cz,ch,cr],i)=>{
    const x=cx/100,z=cz/100,h=ch/100,r=cr/100;
    matrix.makeScale(h*.031,h*.68,h*.031).setPosition(x,3+h*.34,z);
    trunks.setMatrixAt(i,matrix);trunks.setColorAt(i,bark);
    for(let j=0;j<2;j++){
      const radius=j?r*1.35:r*1.7;
      matrix.makeScale(radius,h*(j?.39:.49),radius)
        .setPosition(x+(j?r*.24:0),3+h*(j?.575:.755),z+(j?r*.17:0));
      crowns.setMatrixAt(2*i+j,matrix);
      crowns.setColorAt(2*i+j,leafPaint[(id+3*j)%leafPaint.length]);
    }
  });
  for (const tree of [trunks,crowns]){
    tree.name=tree===trunks?"Altglienicke · Baumstandorte":"Altglienicke · Straßen- und Gartenbäume";
    tree.userData={dayMaterial:m,nightMaterial:m,keepInMinecraft:true};
    tree.position.copy(entry.root.position);
    tree.computeBoundingSphere();
    attachWorldSpaceDetail(entry,tree);
  }
}

function inside(x:number,z:number,r:number[][]){
  let hit=false;
  for(let i=0,j=r.length-1;i<r.length;j=i++){
    const [a,b]=r[j],[c,d]=r[i];
    if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))hit=!hit;
  }
  return hit;
}

const pv=paint(0x406078),busStop=paint(0xe2bf53);
function fixtures(batch:Batch,entry:SurroundingChunkGeometry,source:Approved,native:boolean) {
  for(const [,kind,owner,coords] of source.fixtures){
    const ring=unpack(coords);
    if(!kind){
      const host=entry.nav.buildings.filter(b=>b.sourceId===owner);
      if(!host.length)continue;
      if(native){
        cardinal([ring],.75,(x,z,w,d)=>{
          const b=host.find(b=>inside(x+w/2,z+d/2,b.ring)&&!b.holes.some(hole=>inside(x+w/2,z+d/2,hole)));
          if(!b)return;
          for(const [a,c] of [[x,z],[x+w,z],[x+w,z+d],[x,z+d]])batch.vertex(a,c,b.height+.12,pv);
          batch.quad();
        });
      }else {
        for(const p of ring)p[2]=host[0].height+.095;
        roof(batch,[ring],pv);
      }
      continue;
    }
    if(native)cardinal([ring],.75,(x,z,w,d)=>batch.block(x+w/2,z+d/2,w,d,.12,.32,platform));
    else {
      roof(batch,[ring],platform);
      for(let i=0;i<ring.length;i++)batch.wall(ring[i],ring[(i+1)%ring.length],.1,fascia,0);
    }
    let longest=0,a=ring[0],b=ring[1];
    for(let i=0;i<ring.length;i++){
      const p=ring[i],q=ring[(i+1)%ring.length],l=Math.hypot(p[0]-q[0],p[1]-q[1]);
      if(l>longest){a=p;b=q;longest=l;}
    }
    if(longest<5)continue;
    let dx=(b[0]-a[0])/longest,dz=(b[1]-a[1])/longest;
    const px=ring.reduce((s,p)=>s+p[0],0)/ring.length,pz=ring.reduce((s,p)=>s+p[1],0)/ring.length;
    const mask=ring.map(p=>[p[0],p[1]]);
    if(!inside(px,pz,mask))continue;
    if(native) {dx=Math.abs(dx)>Math.abs(dz)?1:0;dz=1-dx;}
    batch.block(px,pz,.16,.16,.32,3.54,fascia);
    batch.block(px,pz,.57,.53,3.16,3.72,busStop);
    if(kind===2&&inside(px+dx*4,pz+dz*4,mask)){
      const cx=px+dx*3,cz=pz+dz*3;
      for(const sign of [-1,1])batch.block(cx+dx*1.6*sign,cz+dz*1.6*sign,.14,.14,.32,2.95,fascia);
      for (const [t,n] of [[-2,-.8],[2,-.8],[2,.8],[-2,.8]])batch.vertex(cx+dx*t-dz*n,cz+dz*t+dx*n,2.96,canopy);
      batch.quad();
    }
  }
}

/** Yield during dense housing runs. Never publish partial navigation or meshes. */
export async function buildScienceV409(entry:SurroundingChunkGeometry, source:Tile|Approved, native:boolean, signal:AbortSignal) {
  signal.throwIfAborted();
  if(entry.root.userData.scienceV409)return;
  const batch=new Batch();
  let stamp=performance.now(),count=0;
  if (Array.isArray(source)) {
    const [x,z,owners,rails,trees]=source;
    const buildings:SurroundingBuilding[]=[];
    for(const owner of owners){
      infill(batch,buildings,owner,native);
      if(++count%12===0&&performance.now()-stamp>3){
        await yieldSurroundingTask();signal.throwIfAborted();stamp=performance.now();
      }
    }
    for(const [,path] of rails)track(batch,path,native);
    signal.throwIfAborted();
    entry.origin=[x,0,z];entry.root.position.set(...entry.origin);entry.root.updateMatrix();
    entry.nav={...entry.nav,buildings,groundY:3};
    batch.attach(entry,x,z,native);
    avenues(entry,trees,native);
  } else {
    for(const b of entry.nav.buildings)labWindows(batch,b,source,native);
    fixtures(batch,entry,source,native);
    batch.attach(entry,entry.origin[0],entry.origin[2],native);
  }
  entry.root.userData.scienceV409=true;
}

export async function loadScienceV409(entry:SurroundingChunkGeometry,id:string,native:boolean,existing:boolean,signal:AbortSignal) {
  const [ix,iz]=id.slice("science409-".length).split("_").map(Number);
  const key=existing?"adlershof":Math.floor(ix/2)+"_"+Math.floor(iz/2);
  const data=await readBank(key,signal);
  signal.throwIfAborted();
  if(!Object.hasOwn(data,id))throw Error("Missing Adlershof tile "+id);
  await buildScienceV409(entry,data[id],native,signal);
}
