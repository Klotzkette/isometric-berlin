import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, Group, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Quaternion, ShapeUtils, Uint8BufferAttribute, Vector2, Vector3,
} from "three";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";

import { facadeCues } from "./weddingTraceryV411";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type P = [number,number,number];
const sides = [-1,1];
const stone=0xd6cbb6, ledge=0x9b8a78, relief=0xbcac96, bright=0xeee4d0, slate=0x554d49;
const glass=0x42565a, copper=0x76ad99, verde=0x417469, tiles=0xb45435;

/** Local u along the frontage and d out towards the viewer. Straight
 * sections in the block scene are independently stepped in world X/Z. */
class Detail {
  rows:number[][]=[];
  rods:number[][]=[];
  xy:number[]=[];
  rgb:number[]=[];
  ink=new Color();
  angle:number;
  constructor(readonly native:boolean,readonly origin:P,readonly yaw:number){
    this.angle=yaw;
  }
  point(u:number,y:number,d:number):P{
    const c=Math.cos(this.angle),s=Math.sin(this.angle);
    return [this.origin[0]+u*c+d*s,this.origin[1]+y,this.origin[2]-s*u+c*d];
  }
  box(u:number,y:number,d:number,w:number,h:number,t:number,color:number) {
    if(!this.native){
      this.rows.push([...this.point(u,y,d),w,h,t,this.angle,color]);
      return;
    }
    const c=Math.cos(this.angle),s=Math.sin(this.angle);
    const [x0,yy,z0]=this.point(u,y,d);
    const span=Math.abs(c)*w+Math.abs(s)*t;
    if(Math.min(Math.abs(c),Math.abs(s))<.001){
      this.rows.push([x0,yy,z0,span,h,Math.abs(s)*w+Math.abs(c)*t,color]);
      return;
    }
    const count=Math.ceil(span/(t>1?.49:.18));
    for(let i=0;i<count;i++){
      const x=span*((i+.5)/count-.5);
      const zw=c*x/s,zt=-s*x/c,hw=Math.abs(.5*w/s),ht=Math.abs(.5*t/c);
      const lo=Math.max(zw-hw,zt-ht),hi=Math.min(zw+hw,zt+ht);
      this.rows.push([x0+x,yy,z0+(lo+hi)/2,span/count,h,hi-lo,color]);
    }
  }
  line(a:P,b:P,w:number,color:number){
    const from=this.point(...a),to=this.point(...b);
    if(!this.native){this.rods.push([...from,...to,w,color]);return;}
    const v=to.map((r,i)=>r-from[i]);
    const n=Math.max(1,Math.ceil(Math.hypot(...v)/Math.max(.115,w*1.35)));
    for(let i=0;i<n;i++)this.rows.push([
      ...from.map((r,j)=>r+v[j]*(i+.5)/n),...v.map(x=>Math.abs(x)/n+w*.81),color,
    ]);
  }
  tri(a:P,b:P,c:P,color:number){
    this.xy.push(...this.point(...a),...this.point(...b),...this.point(...c));
    this.ink.setHex(color);
    for(let i=0;i<3;i++)this.rgb.push(this.ink.r,this.ink.g,this.ink.b);
  }
  // An octagonal or round section, with a different value on each face.
  turned(u:number,d:number,lo:number,hi:number,r:number,R:number,color:number,n=8){
    if(this.native){
      const count=Math.max(1,Math.ceil(Math.abs(R-r)/.17));
      for(let j=0;j<count;j++){
        const w=2*(r+(R-r)*(j+.5)/count);
        this.box(u,lo+(hi-lo)*(j+.5)/count,d,w,(hi-lo)/count,w,color);
      }
      return;
    }
    function pt(i:number,a:number,y:number):P{
      const k=i*Math.PI*2/n;
      return [u+a*Math.sin(k),y,d+a*Math.cos(k)];
    }
    for(let i=0;i<n;i++){
      const tone=this.ink.setHex(color).multiplyScalar(.82+.21*Math.cos((i+.5)*2*Math.PI/n+.8)).getHex();
      const p=pt(i,r,lo),q=pt(i+1,r,lo),a=pt(i,R,hi),b=pt(i+1,R,hi);
      if(r)this.tri(p,q,a,tone);
      if(R)this.tri(q,b,a,tone);
    }
  }
  finish(root:Group){
    const start=this.rows.length;
    for(const rod of this.rods)this.rows.push([0,0,0,1,1,1,0,rod[7]]);
    const body=justicePalaceV183Boxes(this.rows,this.native);
    if(this.rods.length){
      const from=new Vector3(),to=new Vector3(),axis=new Vector3(),up=new Vector3(0,1,0);
      const q=new Quaternion(),size=new Vector3(),m=new Matrix4();
      this.rods.forEach((rod,i)=>{
        from.fromArray(rod);to.fromArray(rod,3);
        axis.subVectors(to,from);
        size.set(rod[6],axis.length(),rod[6]);
        q.setFromUnitVectors(up,axis.normalize());
        body.setMatrixAt(start+i,m.compose(from.add(to).multiplyScalar(.5),q,size));
      });
      body.computeBoundingSphere();body.computeBoundingBox();
    }
    const normal=body.geometry.attributes.normal;
    const rgb=new Uint8Array(normal.count*3);
    for(let i=0;i<normal.count;i++){
      rgb.fill(Math.round(217+35*normal.getY(i)+(this.native?0:-31*normal.getX(i)+21*normal.getZ(i))),i*3,i*3+3);
    }
    body.geometry.setAttribute("color",new Uint8BufferAttribute(rgb,3,true));
    body.userData.dayMaterial.vertexColors=body.userData.nightMaterial.vertexColors=true;
    root.add(body);
    if(!this.xy.length)return;
    const g=new BufferGeometry();
    g.setAttribute("position",new BufferAttribute(new Float32Array(this.xy),3));
    g.setAttribute("color",new BufferAttribute(new Float32Array(this.rgb),3));
    g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
    const dayMaterial=new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
    const nightMaterial=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:.72});
    const mesh=new Mesh(g,dayMaterial);
    mesh.userData={textureFree:true,dayMaterial,nightMaterial};
    root.add(mesh);
  }
}

function portal(p:Detail){
  // Reuse every line of the measured-width V333 relief. The masonry is
  // attached to the centre projection on 27100650, facing Brunnenplatz.
  const cues=facadeCues();
  if(p.native){
    const sorted=cues.sort((a,b)=>b.depth-a.depth);
    // Rasterise each motif inside its own bounds only. Frontmost
    // relief wins ties consistently with the original V333 cue order.
    const cells=new Uint16Array(86*168);
    sorted.forEach(({ring},index)=>{
      let west=43,east=-43,south=208,north=41;
      for(const [x,y] of ring){
        west=Math.min(west,Math.floor(x*8));east=Math.max(east,Math.ceil(x*8));
        south=Math.min(south,Math.floor(y*8));north=Math.max(north,Math.ceil(y*8));
      }
      for(let i=west;i<east;i++)for(let j=south;j<north;j++){
        const key=(43+i)*168+j-41;
        if(cells[key])continue;
        const u=(i+.5)/8,y=(j+.5)/8;
        let inside=false;
        for(let k=0,l=ring.length-1;k<ring.length;l=k++){
          const [a,b]=ring[k],[c,d]=ring[l];
          if((b>y)!==(d>y)&&u<a+(y-b)*(c-a)/(d-b))inside=!inside;
        }
        if(inside)cells[key]=index+1;
      }
    });
    for(let i=-43;i<43;i++){
      const u=(i+.5)/8;
      let active:typeof cues[number]|undefined;
      let start=0;
      for(let j=41;j<=208;j++){
        const cue=sorted[cells[(i+43)*168+j-41]-1];
        if(cue===active)continue;
        if(active)p.box(u,(start+j)/16,1.52+active.depth*.85,.134,(j-start)/8,.18,active.color);
        start=j;active=cue;
      }
    }
  }else{
    for(const {ring,depth,color} of cues){
      const face:P[]=ring.map(([u,y])=>[u,y,.92+depth]);
      for(const [a,b,c] of ShapeUtils.triangulateShape(ring.map(([x,y])=>new Vector2(x,y)),[]))
        p.tri(face[a],face[b],face[c],color);
      for(let i=0;i<face.length;i++){
        const a=face[i],b=face[(i+1)%face.length],v:P=[a[0],a[1],.91],w:P=[b[0],b[1],.91];
        p.tri(a,b,v,ledge);p.tri(v,b,w,ledge);
      }
    }
  }
  // Small central figure, canopy and the fluted stone pier.
  const d=p.native?2.36:1.75;
  p.box(0,10.94,d,.99,.3,.77,stone);
  p.turned(0,d,11.06,13.05,.44,.28,bright);
  p.turned(0,d,13.04,13.18,.16,.25,stone);
  p.turned(0,d,13.18,13.47,.25,.12,bright);
  for(const s of sides){
    p.line([s*.07,12.51,d+.24],[s*.27,11.23,d+.29],.076,stone);
    p.box(s*1.79,5.51,d-.19,2.52,.22,.47,ledge);
    p.box(s*1.79,5.31,d+.05,2.71,.16,.79,stone);
    for(const k of sides){
      p.box(s*1.79+k*.46,6.51,d-.18,.58,.96,.08,0x293d39);
      p.box(s*1.79+k*.46,7.63,d-.18,.58,.69,.08,0x40534b);
    }
    for(let i=0;i<5;i++){
      const u=s*(.76+i*.61);
      p.box(u,10.82,d-.21,.124,1.02,.16,slate);
      p.line([u,11.22,d-.18],[u-s*.32,10.76,d-.18],.099,relief);
    }
  }
  p.box(0,13.82,d,1.05,.16,.85,ledge);
  p.turned(0,d,13.89,14.55,.61,.09,relief,6);
  for(const s of sides)p.line([s*.22,12.88,d],[s*.38,12.03,d+.1],.128,stone);
}

function light(p:Detail,u:number,y:number,d:number,w:number,h:number,arch=false){
  p.box(u,y,d+.11,w+.31,h+.25,.22,ledge);
  p.box(u,y,d+.235,w,h,.115,glass);
  p.box(u,y-.5*h-.11,d+.23,w+.46,.17,.48,bright);
  p.box(u,y,d+.326,.086,h,.064,relief);
  p.box(u,y+h*.16,d+.332,w,.099,.077,stone);
  if(!p.native)p.box(u,y-h*.20,d+.33,w,.047,.07,relief);
  if(arch)for(const s of sides){
    p.line([u+s*w*.56,y+h*.5,d+.25],[u+s*w*.39,y+h*.5+.28,d+.25],.14,stone);
    p.line([u+s*w*.39,y+h*.5+.28,d+.25],[u,y+h*.5+.52,d+.25],.14,stone);
  }
}

function rosette(p:Detail,u:number,y:number,d:number,r:number){
  const n=p.native?4:8;
  const pt=(i:number):P=>[u+r*Math.sin(2*Math.PI*i/n),y+r*Math.cos(2*Math.PI*i/n),d];
  for(let i=0;i<n;i++){
    p.line(pt(i),pt(i+1),.119,slate);
    if(!p.native){
      const a=pt(i),b=pt(i+1);
      const inner:P=[u+(a[0]+b[0]-2*u)*.27,y+(a[1]+b[1]-2*y)*.27,d+.04];
      p.line(a,inner,.075,ledge);
      p.line(inner,b,.075,relief);
    }
  }
  for(let i=0;i<n;i+=n/4)p.line(pt(i),[u,y,d],.074,bright);
}

function gable(p:Detail,u:number,d:number,w:number,h:number,centre:boolean){
  const y=31.4;
  if(p.native){
    for(let i=0;i<18;i++)p.box(u,y+h*(i+.5)/18,d-1.6,w*(1-(i+.5)/18),h/18,3.2,stone);
  }else{
    p.tri([u-w/2,y,d],[u+w/2,y,d],[u,y+h,d],stone);
    for(const s of sides){
      const a:P=[u+s*w/2,y,d],b:P=[u,y+h,d],c:P=[u,y+h,d-9],e:P=[u+s*w/2,y,d-9];
      p.tri(a,b,c,tiles);p.tri(c,a,e,tiles);
    }
  }
  p.box(u,y+.02,d+.15,w+.16,.24,.31,ledge);
  for(const s of sides){
    p.line([u+s*w/2,y,d+.13],[u,y+h,d+.13],.235,slate);
    for(let i=1;i<=(centre?3:2);i++){
      const a=u+s*i*w*.095,top=y+h*(1-i*.19);
      p.box(a,top+.95,d+.34,.23,3.45,.27,ledge);
      p.turned(a,d+.34,top+2.6,top+3.26,.24,0,slate);
      p.box(a-s*w*.0475,top+2.16,d+.34,w*.095,.135,.17,slate);
      rosette(p,a-s*w*.0475,top+1.39,d+.38,centre?.67:.43);
      if(centre){
        p.box(a,34.49,d+.24,.129,6.1,.19,ledge);
        p.box(a,36.73,d+.35,.36,.19,.28,slate);
        p.box(a,32.01,d+.32,.37,.31,.25,relief);
      }
    }
    light(p,u+s*w*.119,y+2.43,d,.88,2.1,true);
  }
  p.box(u,y+h+1.18,d+.34,.16,2.77,.18,slate);
  rosette(p,u,y+4.74,d+.36,.88);
}

function court(p:Detail){
  // Local metre offsets taken from the front walls of DEBE01YYK0003t80.
  // Projecting skins cover the pre-existing lower schematic OSM facade.
  const bay=(u:number,w:number,d:number,back:number)=>{
    const depth=d-back;
    p.box(u,18.1,d-depth/2,w,27.8,depth,stone);
    p.box(u,5.27,d+.074,w,2.12,.17,ledge);
    p.box(u,6.37,d+.15,w,.155,.38,bright);
    p.box(u,25.9,d+.08,w,.29,.26,relief);
    p.box(u,30.99,d+.08,w,.5,.38,ledge);
    p.box(u,31.42,d+.16,w+.08,.31,.52,bright);
  };
  bay(0,11.6,.92,-13);
  portal(p);
  gable(p,0,.98,22.4,11.7,true);
  for(const s of sides){
    bay(s*8.46,5.42,-.33,-13);
    bay(s*13.47,4.78,-2.36,-13);
    bay(s*29.31,26.99,-4.75,-14);
    bay(s*52.96,13.41,5.16,-11.7);
    gable(p,s*52.96,5.2,13.4,8.7,false);
    p.box(s*13.47,32.66,-7.72,4.78,1.59,10.58,tiles);
    p.box(s*8.46,31.41,-6.8,5.42,1.27,12.61,tiles);
    // Pairs of projecting bays either side of the great curtain arch.
    p.box(s*8.39,25.94,.04,5.45,.16,.76,slate);
    p.box(s*8.39,24.26,.04,5.45,.23,.76,ledge);
    for(let j=0;j<7;j++){
      const u=s*(6.1+j*.74);
      p.box(u,24.18,.19,.17,.92,.35,ledge);
      p.turned(u,.19,23.34,23.75,0,.215,relief,4);
      p.box(u,30.23,.075,.132,1.65,.23,ledge);
    }
    for(let j=0;j<3;j++){
      const u=s*(6.78+j*1.62),d=.57-j*.30;
      p.box(u,13.59,d-.51,1.67,13.88,1.12,relief);
      light(p,u,10.07,d+.06,1.18,3.1);
      light(p,u,15.77,d+.06,1.18,2.68,true);
      p.box(u,19.82,d+.11,1.75,.22,.41,slate);
      light(p,u,27.83,-.33,1.16,2.69);
      rosette(p,u,25.07,.08,.56);
    }
    light(p,s*8.39,22.33,-.33,2.08,2.51,true);
    for(const y of [8.98,14.68,20.39,27.85])light(p,s*13.56,y,-2.36,1.47,2.96,y===8.98);
    for(const u of [3.19,5.12]){
      p.box(s*u,29.52,1.12,.23,5.6,.25,ledge);
      rosette(p,s*u,27.72,1.25,.84);
    }
    // Continuous red roof, interrupted by little dormers.
    const edge=s*15.61,outer=s*43.1;
    if(p.native){
      for(let j=0;j<8;j++)p.box(s*29.33,31.95+j*.71,-5.15-j*.61,27.58,.72,1.11,tiles);
    }else{
      const a:P=[edge,31.5,-4.46],b:P=[outer,31.5,-4.46],c:P=[outer,37.64,-9.6],f:P=[edge,37.64,-9.6];
      p.tri(a,b,c,tiles);p.tri(c,f,a,tiles);
      p.tri(f,c,[edge,31.5,-15],0x943d2b);p.tri(c,[outer,31.5,-15],[edge,31.5,-15],0x943d2b);
    }
    for(let i=0;i<8;i++){
      const u=s*(17.59+3.26*i);
      p.box(u,5.93,-4.54,1.24,.68,.26,slate);
      p.box(u,5.93,-4.36,.063,.67,.074,ledge);
      for(const off of [-1.17,0,1])p.box(u+off,30.43,-4.57,.26,.69,.36,relief);
      if(!p.native)for(const off of [-1.54,-.74,.06,.86])
        p.line([u+off,31.53,-4.43],[u+off,37.65,-9.54],.046,0xd4714e);
      for(const y of [9,14.6,20.2,27.9])light(p,u,y,-4.75,y>26?2.14:1.57,3.02,y===9);
      if(i%2===1){
        p.box(u,33.11,-5.89,1.03,1.85,1.21,relief);
        p.box(u,33.32,-5.23,.67,1.14,.11,glass);
        p.turned(u,-5.75,34,35.56,.95,0,verde,4);
      }
    }
    for(let i=-1;i<=1;i++)for(const y of [9,14.6,20.2,27.9])
      light(p,s*52.96+i*3.48,y,5.16,1.68,3.01,y===9);
    // The thin pair of copper spires and the larger belvederes at the
    // returns of the wings have different foundations and silhouettes.
    for(const large of [false,true]){
      const u=s*(large?44.7:11.35),d=large?-3.24:-.27,r=large?3.13:.88;
      p.turned(u,d,large?4.22:20.55,31.7,r,r,relief);
      p.turned(u,d,31.7,32.02,r*1.11,r*1.11,slate);
      p.turned(u,d,32.02,34.4,r*1.09,r*.42,copper);
      p.turned(u,d,34.4,39.12,r*.42,.067,verde);
      p.box(u,39.41,d,.091,.87,.091,slate);
      for(const link of [-1,0,1]){
        const v=link*r*.57;
        for(const y of large?[9,14.65,20.29,27.93]:[29.55])
          light(p,u+v,y,d+Math.sqrt(r*r-v*v),large?1.12:.30,large?3.46:2.96);
      }
    }
  }
  for(let i=-2;i<=2;i++){
    const u=i*1.76,y=33.24-Math.abs(i)*1.38;
    p.box(u,y,1.26,1.74,.145,.22,slate);
    p.box(u+.78,y+.15,1.3,.14,.67,.16,ledge);
    rosette(p,u,y-.83,1.26,.59);
  }
  rosette(p,0,28.96,1.28,1.45);
}

function cemetery(p:Detail){
  // The retired cross is displayed upright, with its sphere and bare
  // supporting shaft. The cathedral's gilded crown did not move with it.
  const metal=0x424341,dark=0x905b24,gold=0xd3a844,rim=0xffdb79;
  p.box(0,.088,0,2.68,.275,2.68,metal);
  p.box(0,.23,0,2.59,.044,2.59,0xd3ccba);
  p.turned(0,0,.24,3.10,.145,.145,metal);
  for(const s of sides){
    p.line([0,.59,0],[.45*s,.27,0],.115,metal);
    p.line([0,.59,0],[0,.27,.45*s],.115,metal);
  }
  for(let i=0;i<12;i++){
    const a=i*Math.PI/12,b=a+Math.PI/12;
    const c=[0x845221,0x956225,0xb58030,0xcb973a,0xe5b94c,0xecbe58,0xb98a33,0xe3b851,0xffdd85,0xfde49c,0xffeaab,0xffefc6][i];
    p.turned(0,0,1.52-.707*Math.cos(a),1.52-.707*Math.cos(b),.707*Math.sin(a),.707*Math.sin(b),c,24);
  }
  // Mitred brass edges on a darker core, with nine by fifteen repoussé
  // diamonds. Build the rear relief as well for the return view.
  const unit=.338,mid=6.648;
  const bars=[[0,mid-unit*3,unit,unit*15],[-unit*2.5,mid,unit*4,unit],[unit*2.5,mid,unit*4,unit]];
  for(const [u,y,w,h] of bars){
    p.box(u,y,0,w+.124,h+.124,.32,dark);
    p.box(u,y,0,w+.058,h+.058,.38,gold);
    for(const s of sides)p.box(u,y,s*.212,w+.105,h+.105,.056,rim);
  }
  function diamond(u:number,y:number){
    for(const s of sides){
      if(p.native){
        p.box(u,y,s*.258,.322,.322,.064,gold);
        p.box(u,y,s*.304,.202,.202,.045,rim);
        continue;
      }
      const r=unit/2,z=.245*s,tip:P=[u,y,s*.358];
      const a:P=[u-r,y+r,z],b:P=[u+r,y+r,z],c:P=[u+r,y-r,z],d:P=[u-r,y-r,z];
      p.tri(a,b,tip,0xffe59c);p.tri(b,c,tip,0xc38932);
      p.tri(c,d,tip,0xa57427);p.tri(d,a,tip,0xe7bd65);
    }
  }
  for(let j=-10;j<=4;j++)diamond(0,mid+j*unit);
  for(let i=1;i<=4;i++)for(const s of sides)diamond(s*i*unit,mid);
  for(const s of sides)for(const t of sides){
    p.box(s*1.25,.68,t*1.25,.046,.948,.046,metal);
    p.box(s*1.25,1.15,t*1.25,.064,.046,.064,0xa29e91);
    const at=(i:number):P=>{
      const r=i/14,a=-1.25+2.5*r,h=1.11-.27*4*r*(1-r);
      return t<0?[s*1.25,h,a]:[a,h,s*1.25];
    };
    for(let j=0;j<14;j++)p.line(at(j),at(j+1),.023,j%2?0x686967:0xa7a699);
  }
}

export function buildWeddingV411(entry:SurroundingChunkGeometry,id:string,native:boolean){
  const root=new Group();
  root.name=id;
  root.userData={weddingV411:true,textureFree:true,blockNative:native,keepInMinecraft:native};
  if(id==="wedding411-brunnenplatz"){
    const p=new Detail(native,[364.98,0,-3541.95],Math.atan2(.696,.718));
    court(p);
    p.finish(root);
    // Keep the material selector for the original tracery swatches.
    root.children.at(-1)!.name="Wedding Brunnenplatz curtain arch, tracery and double portal v333";
  }else{
    // Both positions sample 5.20 m in ground-context in both scene grids.
    const p=new Detail(native,[400.639,5.2,-2118.641],native?-Math.PI/2:-2.384);
    cemetery(p);
    const ring:[number,number][]=[];
    for(const [u,d] of [[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]]){
      const [x,,z]=p.point(u*1.34,0,d*1.34);
      ring.push([x-entry.origin[0],z-entry.origin[2]]);
    }
    entry.nav.buildings.push({sourceId:"osm/node/4770002459",ring,holes:[],
      groundOffset:5.2-entry.nav.groundY,minHeight:0,height:8.24});
    p.finish(root);
  }
  attachWorldSpaceDetail(entry,root);
}
