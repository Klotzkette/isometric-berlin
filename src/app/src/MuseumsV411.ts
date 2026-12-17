import {
  BufferGeometry, Color, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group,
  IcosahedronGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Quaternion,
  Uint8BufferAttribute, Vector3,
} from "three";
import members from "./data/museumsMembersV411.json";
import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type P = [number,number,number];
type Rows = number[][];
type Support = {bronzes:Rows;faces:Rows;boxes:Rows;shafts:Rows;domes:Rows};
type Frame = (u:number,y:number,n:number,w:number,h:number,d:number,tint:number,tilt?:number,rounded?:boolean)=>void;
const cream=0xe6d9bb, ash=0xaa997e, bronze=0x46584f, brass=0xb99b57, iron=0x383c3b;
const stone=0xc9b492, sand=0xd6c4a6, reveal=0x726655, shadow=0x867a6b;
const half=Math.PI/2;
const cos=Math.cos, sin=Math.sin;

class Relief {
  boxes:Rows=[];
  shafts:Rows=[];
  round:Rows=[];
  constructor(readonly native:boolean) {}
  push(x:number,y:number,z:number,w:number,h:number,d:number,yaw:number,tint:number,tilt=0,round=false) {
    if(!this.native) {
      (round ? this.round : this.boxes).push([x,y,z,w,h,d,yaw,tint,tilt]);
      return;
    }
    // Cardinal courses follow the actual diagonal. A long frieze is never
    // replaced with one axis-aligned bounding cuboid across a public space.
    const flip=d>w, span=Math.max(w,d), depth=Math.min(w,d);
    const a=flip ? yaw-half : yaw;
    const c=cos(a), s=sin(a);
    const n=span<depth*1.35 ? 1 : Math.ceil(span/(span>5?1.7:1.04));
    const dx=Math.abs(c)*span/n+Math.abs(s)*depth;
    const dz=Math.abs(s)*span/n+Math.abs(c)*depth;
    for(let i=0;i<n;i++) {
      const t=((i+.5)/n-.5)*span;
      this.boxes.push([x+c*t,y,z-s*t,dx,h,dz,tint]);
    }
  }
  frame(x:number,z:number,a:number):Frame {
    const c=cos(a),s=sin(a);
    return (u,y,n,w,h,d,tint,tilt,round)=>
      this.push(x+c*u+s*n,y,z-s*u+c*n,w,h,d,a,tint,tilt,round);
  }
  triad(u=0,v=0,turn=0) {
    const c=cos(.655),s=sin(.655);
    return this.frame(1819.5+u*c+v*s,-184-u*s+v*c,.655+turn);
  }
  batch(group:Group) {
    for(const rows of [this.boxes,this.shafts,this.round]){
      if(!rows.length)continue;
      const mesh=justicePalaceV183Boxes(rows,this.native);
      if(rows!==this.boxes){
        mesh.geometry.dispose();
        mesh.geometry=rows===this.round ? new IcosahedronGeometry(.5,0) : new CylinderGeometry(.46,.5,1,12);
        mesh.geometry.deleteAttribute("uv");
      }
      if(!this.native){
        const q=new Quaternion(),rz=new Quaternion(),p=new Vector3(),size=new Vector3(),m=new Matrix4();
        const up=new Vector3(0,1,0),front=new Vector3(0,0,1);
        rows.forEach(([x,y,z,w,h,d,a,,tilt,qx,qy,qz,qw],i)=>{
          if(qw!==undefined)mesh.setMatrixAt(i,m.compose(p.set(x,y,z),q.set(qx,qy,qz,qw),size.set(w,h,d)));
          if(tilt)mesh.setMatrixAt(i,m.compose(p.set(x,y,z),q.setFromAxisAngle(up,a)
            .multiply(rz.setFromAxisAngle(front,tilt)),size.set(w,h,d)));
        });
        mesh.computeBoundingBox();
        mesh.computeBoundingSphere();
      }
      const normals=mesh.geometry.attributes.normal;
      const shade=new Uint8Array(normals.count*3);
      for(let i=0;i<normals.count;i++){
        const light=.84+.15*normals.getY(i)-.12*normals.getX(i)+.08*normals.getZ(i);
        shade.fill(Math.min(255,Math.round(255*light)),i*3,i*3+3);
      }
      mesh.geometry.setAttribute("color",new Uint8BufferAttribute(shade,3,true));
      mesh.userData.dayMaterial.vertexColors=mesh.userData.nightMaterial.vertexColors=true;
      mesh.name=rows===this.round ? "Insel · Skulptur" : rows===this.shafts ? "Insel · Säulen" : "Insel · Architektur";
      group.add(mesh);
    }
  }
}

// Slice only surface triangles. Each strip spans its actual edge intersections
// at the midline, leaving the two porticoes and the five Bode courts hollow.
function blockFace(b:Relief,points:P[],color:number) {
  function range(axis:number) {
    const values=points.map(p=>p[axis]);
    return [Math.min(...values),Math.max(...values)];
  }
  const [x0,x1]=range(0),[z0,z1]=range(2);
  const a=x1-x0>z1-z0 ? 0 : 2;
  const [lo,hi]=range(a);
  const n=Math.ceil((hi-lo)/2.65), step=(hi-lo)/n;
  for(let i=0;i<n;i++){
    const u=lo+(i+.5)*step;
    const cut:P[]=[];
    for(let j=0;j<3;j++){
      const p=points[j],q=points[(j+1)%3];
      if((p[a]<=u)===(q[a]<=u))continue;
      const t=(u-p[a])/(q[a]-p[a]);
      cut.push(p.map((v,k)=>v+(q[k]-v)*t) as P);
    }
    if(cut.length!==2)continue;
    const [p,q]=cut;
    const span=(j:number)=>Math.abs(p[j]-q[j]);
    // Follow steep walls, also where the strip runs diagonally.
    const width=Math.abs((a===0 ? z1-z0 : x1-x0)/n);
    const thickness=Math.max(.31,width);
    b.boxes.push([(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,
      a===0?step:Math.max(thickness,span(0)),Math.max(.35,span(1)),
      a===2?step:Math.max(thickness,span(2)),color]);
  }
}

function support(group:Group,source:Support,native:boolean) {
  const b=new Relief(native);
  const positions:number[]=[],colors:number[]=[],c=new Color();
  function face(p:P,q:P,r:P,rgb:number) {
    if(native){blockFace(b,[p,q,r],rgb);return;}
    positions.push(...p,...q,...r);
    c.setHex(rgb);
    for(let i=0;i<3;i++)colors.push(c.r,c.g,c.b);
  }
  for(const [color,...xyz] of source.faces) {
    const p=(j:number):P=>[xyz[j]/1000,xyz[j+1]/1000,xyz[j+2]/1000];
    face(p(0),p(3),p(6),color);
  }
  for(const [x,z,...profile] of source.domes) {
    if(native){
      // Concentric surface courses sampled directly on the two recorded
      // dome profiles. End at their oculus. No filled voxel interior.
      for(let i=0;i<profile.length-2;i+=2){
        const y0=profile[i+1]/1000,y1=profile[i+3]/1000;
        const r0=profile[i]/1000,r1=profile[i+2]/1000;
        const n=Math.ceil(Math.PI*(r0+r1)/2.28);
        for(let k=0;k<n;k++){
          const a=2*Math.PI*k/n,r=(r0+r1)/2;
          const step=Math.max(2.42,Math.abs(r0-r1));
          b.boxes.push([x/1000+r*cos(a),(y0+y1)/2,z/1000+r*sin(a),step,Math.max(.25,y1-y0),step,i===0?0xc7c2b5:0x61655e]);
        }
      }
      continue;
    }
    const steps=24;
    const p=(j:number,i:number):P=>[(x+profile[j]*cos(i*2*Math.PI/steps))/1000,
      profile[j+1]/1000,(z+profile[j]*sin(i*2*Math.PI/steps))/1000];
    for(let j=0;j<profile.length-2;j+=2)for(let i=0;i<steps;i++){
      const color=j<2 ? 0xc7c2b5:0x61655e;
      if(profile[j+2])face(p(j,i),p(j+2,i),p(j+2,i+1),color);
      face(p(j,i),p(j+2,i+1),p(j,i+1),color);
    }
  }
  if(positions.length) {
    const geometry=new BufferGeometry();
    geometry.setAttribute("position",new Float32BufferAttribute(positions,3));
    geometry.setAttribute("color",new Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    const dayMaterial=new MeshBasicMaterial({side:DoubleSide,vertexColors:true});
    const nightMaterial=new MeshStandardMaterial({side:DoubleSide,vertexColors:true,roughness:.89,flatShading:true});
    const mesh=new Mesh(geometry,dayMaterial);
    mesh.name="Insel · LoD2";
    mesh.userData={dayMaterial,nightMaterial,textureFree:true};
    group.add(mesh);
  }
  for(const rows of [source.boxes,source.shafts]){
    for (const [x,y,z,w,h,d,yaw,rgb] of rows){
      if(rows===source.shafts&&!native)b.shafts.push([x/1000,y/1000,z/1000,w/1000,h/1000,d/1000,yaw/1e5,rgb]);
      else b.push(x/1000,y/1000,z/1000,w/1000,h/1000,d/1000,yaw/1e5,rgb);
    }
  }
  // The same anchor and pose as each of the two historical horse groups.
  // The true high-detail bronze surfaces take over with the rest of the city.
  const q=new Quaternion(),up=new Vector3();
  for(const [x,y,z,w,h,d,qx,qy,qz,qw,rgb] of source.bronzes){
    q.set(qx/1000,qy/1000,qz/1000,qw/1000).normalize();
    up.set(0,1,0).applyQuaternion(q);
    if(native)b.boxes.push([x/1000,y/1000,z/1000,Math.max(w,h*Math.abs(up.x))/1000,
      Math.max(w,h*Math.abs(up.y))/1000,Math.max(d,h*Math.abs(up.z))/1000,rgb]);
    else b.round.push([x/1000,y/1000,z/1000,w/1000,h/1000,d/1000,0,rgb,0,q.x,q.y,q.z,q.w]);
  }
  b.batch(group);
}

const sides=[-1,1];
function arch(f:Frame,x:number,y:number,n:number,r:number,w:number,d:number,tint:number,native:boolean) {
  const count=native?11:21;
  for(let i=0;i<count;i++){
    const t=(i+.5)*Math.PI/count;
    f(x+r*cos(t),y+r*sin(t),n,w,Math.PI*r/count+.018,d,tint,t);
  }
}
function slope(f:Frame,x:number,y:number,n:number,w:number,dy:number,h:number,d:number,tint:number,native:boolean) {
  const count=native ? Math.ceil(Math.max(w,Math.abs(dy))/.56) : 1;
  for(let i=0;i<count;i++) {
    const t=(i+.5)/count;
    f(x+t*w,y+t*dy,n,native?w/count:Math.hypot(w,dy),native?Math.max(h,Math.abs(dy)/count):h,d,tint,Math.atan2(dy,w));
  }
}

// Schinkel's deep vestibule. Glass sits behind the shafts. Keep the 18
// fluted Ionic columns, the inscription and both bronze groups unobstructed.
function altes(b:Relief) {
  const f=b.frame(1868.37,-.216,.5405);
  for(const [y,h,n,d,color] of [[22.71,.105,3.98,.37,ash],[22.87,.08,4.01,.36,sand],
    [23.91,.094,3.94,.37,brass],[24.05,.10,3.94,.42,ash],[24.45,.16,3.93,.53,cream],
    [7.03,.22,3.5,.38,stone],[7.25,.12,3.59,.48,cream]]) f(0,y,n,85,h,d,color);
  for(let i=0;i<18;i++) {
    const u=-40+i*80/17, shaft=u*39.8/40;
    const rust=[0xb86a4b,0xb35e46,0xb56147][i%3];
    if(Math.abs(u)>8) {
      f(u,12.4,-2.9,4.69,10.05,.11,0xdac29e);
      for(const sign of sides)for(const [y,h] of [[9.52,3.19],[13.62,4.12]]) {
        f(u+sign*1.11,y,-2.775,2.06,h,.112,rust);
        f(u+sign*1.11,y+h/2-.078,-2.695,1.94,.065,.071,0xdd9368);
      }
      f(u,16.3,-2.792,4.705,.32,.16,0xbe7653);
      f(u,19.5,-2.792,4.705,.15,.17,0xbf6346);
      f(u,20.1,-2.83,4.705,.22,.26,ash);
    } else {
      f(u,13.8,-2.95,4.71,12.74,.19,iron);
      for(const [j,color] of [0x48585c,0x516873,0x577887,0x638497].entries()) {
        for(const sign of sides)f(u+sign*1.09,9.3+3*j,-2.81,2.1,2.91,.12,color);
      }
      for(const sign of sides) f(u+sign*2.235,13.8,-2.67,.09,12.65,.24,brass);
      f(u,10.94,-2.68,4.48,.21,.23,brass);
      for(const sign of sides)f(u+sign*.16,9.32,-2.6,.062,.9,.13,cream);
    }
    for(const [y,w,h,color] of [[7.84,1.84,.086,ash],[8.06,1.73,.093,cream],
      [21.37,1.52,.092,ash],[21.5,1.56,.078,cream],[22.15,2.1,.09,ash]]) {
      f(shaft,y,2.6,w,h,w,color);
    }
    // Perched eagles, two folded wings with a narrow ridge of patina.
    f(u,24.71,2.3,1.59,.28,1.18,shadow);
    f(u,25.94,2.3,1.14,1.81,1.01,bronze,-.11,true);
    f(u+.04,26.86,2.42,.65,.59,.79,0x3e4940,0,true);
    f(u-.205,26.84,2.79,.44,.17,.21,0x897755);
    for(const sign of sides){
      f(u+sign*.45,25.98,2.29,.71,1.75,.85,0x35463d,sign*.25,true);
      f(u+sign*.45,26.3,2.42,.37,.52,.62,0x667166,sign*.4,true);
    }
  }
  for(let i=0;i<21;i++)f(0,7.28-i*.0991,4.39+i*.26,24,.051,.098,0xa69882);
  // A joint and a slightly projecting sill define the base behind the bowl.
  for(const s of sides){
    for(const y of [5.82,6.53])f(s*27.4,y,3.45,30.5,.048,.17,ash);
    for(let i=0;i<11;i++)f(s*(16.1+i*2.44),6.17,3.45,.047,1.65,.17,ash);
    f(s*13.39,7.9,9.33,3.45,.16,.22,ash);
  }
}

// Alte Nationalgalerie, Friedrich Wilhelm IV and the two return staircases.
function national(b:Relief) {
  const f=b.triad();
  for(const [y,h,n,d,color] of [[14.03,.28,25.77,.6,shadow],[17.52,.25,25.78,.53,ash],
    [18.12,.15,25.86,.4,brass],[27.87,.31,25.89,.44,ash],[28.26,.19,25.92,.46,brass],
    [29.86,.21,33.42,.96,ash],[30.4,.52,33.32,.56,stone],[31.51,.11,33.63,.32,shadow],
    [32.43,.14,33.58,.65,sand]])f(-.5,y,n,32.6,h,d,color);
  f(-.5,30.92,33.22,32.51,1.85,.76,0xb39775);
  f(-.5,30.04,29.3,32.4,.26,7.9,ash);
  for(let i=0;i<8;i++){
    const u=-15+i*4.14;
    f(u,28.16,32.3,1.36,.2,1.36,ash);
    f(u,28.44,32.3,1.39,.17,1.39,cream);
    f(u,29.5,32.3,1.87,.15,1.87,reveal);
    for(const k of [-2,-1,0,1,2]){
      f(u+k*.281,28.94,32.91,.264,.81,.29,k%2 ? ash : sand,-k*.19,true);
      f(u+k*.275,29.17,33.09,.23,.26,.23,cream,0,true);
    }
  }
  for(const side of sides) {
    // Mouldings and inset door leaves behind the columns.
    f(-.5+side*1.67,16.02,25.94,.28,4.9,.65,stone);
    f(-.5+side*.62,15.95,25.94,1.16,4.32,.14,0x4a4b48);
    for(let j=0;j<3;j++)f(-.5+side*.62,14.55+j*1.38,26.03,.99,1.22,.1,0x45535b);
    for(let j=0;j<8;j++){
      const u=-.5+side*(2.85+j*1.53);
      f(u,16.32,25.77,1.39,1.65,.23,0xd6c29d);
      f(u,16.32,25.93,.74,1.1,.21,0xe6d8b7,side*.26,true);
    }
    // Cheek walls and return landings stay outside the measured stair treads.
    const u=side*20.85;
    for(const [x,v,base] of [[5.38,54.45,4.14],[23.33,49.05,8.84],[23.31,42.63,8.84]]){
      const top=base+1.815;
      f(side*x,top+.23,v,.41,.42,.41,bronze);
      f(side*x,top+.59,v,1.04,.59,1.04,bronze,0,true);
      f(side*x,top+.74,v,1.15,.095,1.15,iron);
    }
    for(const n of [42.63,49.05,54.45]){
      const x=n<45 ? 23.31 : n<51 ? 23.33 : 5.38;
      const y=n<51 ? 8.84 : 4.14;
      f(side*x,y+.71,n,.86,1.62,.92,stone);
      f(side*x,y+1.54,n,1.13,.14,1.12,ash);
      f(side*x,y+1.72,n,1.21,.19,1.15,cream);
    }
    f(side*23.63,9.38,45.85,.41,1.05,6.45,ash);
    f(side*23.63,9.95,45.85,.52,.16,6.45,cream);
    for(let j=0;j<9;j++)f(side*23.83,9.39,42.96+j*.72,.16,.44,.45,stone,0,true);
    f(u,9.23,48.95,5.63,.74,.36,stone);
    f(u,9.74,48.95,5.86,.22,.52,ash);
    for(const [v,ya,yb] of [[54.45,5.25,9.95],[42.66,14.65,9.95]]) {
      for(const [dy,col] of [[.11,cream],[-.12,shadow],[-.98,ash],[-1.11,shadow]]){
        slope(f,side<0?-23.7:5.2,(side<0?yb:ya)+dy,v+.22,18.5,(yb-ya)*side,.11,.43,col,b.native);
      }
      // Separate rusticated blocks, clear joints and a patinated rail cap.
      for(let j=0;j<12;j++){
        const t=(j+.5)/12;
        const height=ya+t*(yb-ya)-5.29;
        for(let k=0;k<Math.floor(height/.85);k++){
          const color=[0xc9ae8d,0xc1a080,0xc7ab89,0xcdae88][(j+3*k)%4];
          f(side*(5.2+t*18.5),4.57+.85*k,v+.02,1.529,.837,.135,color);
        }
        f(side*(5.2+t*18.5),ya+t*(yb-ya)-.445,v+.293,.44,.456,.15,stone,0,true);
        f(side*(5.2+t*18.5),ya+t*(yb-ya)-.44,v+.12,1.49,.62,.22,0xa89272);
      }
    }
    // Seated pedestal figures and a stepped bronze cornice.
    f(-.5+side*1.67,15.29,41.08,.76,1.17,.77,bronze,.33*side,true);
    f(-.5+side*1.61,15.99,41.13,.41,.49,.51,bronze,0,true);
    f(-.5+side*1.67,14.73,41.58,.61,.78,1.16,0x507063,-.32*side,true);
    for(const n of [39.1,41.1]) {
      f(-.5+side*.68,17.1,n,.38,1.98,.37,0x384f45,-side*.1,true);
      f(-.5+side*.73,16.23,n+.11,.47,.29,.56,iron,0,true);
    }
    f(-.5+side*.6,18.22,39.82,.38,1.55,.61,bronze,side*.17,true);
    f(-.5+side*.51,19.49,40,.34,1.32,.53,0x658474,side*.28,true);
    f(-.5+side*.27,20.58,41.78,.18,.46,.22,bronze,-side*.21,true);
  }
  // Stone architrave supporting the pediment. The portico stays open.
  for(const s of sides){
    slope(f,s<0?-16.89:-.5,s<0?32.49:35.94,33.69,16.39,-s*3.45,.153,.42,cream,b.native);
    slope(f,s<0?-16.7:-.5,s<0?32.29:35.71,33.72,16.2,-s*3.42,.144,.45,ash,b.native);
    for(let j=0;j<6;j++){
      const u=-.5+s*(.98+2*j), h=2.5-j*.381;
      f(u,32.52+h*.42,33.72,1.08,h,.46,sand,s*j*.22,true);
      f(u-s*.22,32.47+h*.89,33.76,.573,.57,.45,sand,0,true);
      f(u+s*.62,32.48+h*.51,33.8,1.34,.38,.42,sand,-s*.31,true);
    }
  }
  f(-.5,18.59,26.01,4.33,.16,.52,ash);
  f(-.5,18.82,26.01,4.73,.31,.7,stone);
  // Window arch and soffit. Preserve the existing clear opening under the landing.
  for(const [r,w,tint] of [[1.94,.17,ash],[2.12,.17,cream],[2.28,.085,shadow]]) {
    arch(f,-.5,10.18,45.24,r,w,.2,tint,b.native);
    for(const s of sides)f(-.5+s*r,7.4,45.19,w,5.6,.36,tint);
  }
  f(-.5,13.24,44.86,6.52,.32,.53,ash);
  f(-.5,13.46,44.86,6.7,.16,.61,cream);
  for(const y of [13.71,14.03,15.37,16.09])f(-.5,y,40.12,5.09,.145,3.93,y>14 ? bronze:ash);
  f(-.5,14.72,41.88,3.42,.77,.24,bronze);
  f(-.5,18.32,40.05,1.65,1.73,3.98,0x3e594e,0,true);
  f(-.5,18.59,41.24,1.5,1.97,1.72,0x47675b,0,true);
  f(-.5,19.48,41.56,1.05,1.84,1.07,bronze,0,true);
  f(-.5,20.08,42.04,.89,1.02,1.49,0x4a695e,0,true);
  f(-.5,19.76,42.58,.79,.69,.97,0x385244,0,true);
  f(-.5,20.02,39.62,1.11,1.63,.86,bronze,0,true);
  f(-.5,20.98,39.69,.67,.75,.73,0x4d685a,0,true);
  f(-.5,21.32,39.69,.84,.16,.83,bronze);
}

// Both ends of the Neues Museum's cross hall. The recorded asymmetry of
// the two facades and the 5.4 m bay spacing come from the older order.
function neues(b:Relief) {
  for(const [u,side] of [[-97.4,-1],[-56.85,1]]){
    const f=b.triad(u,44.65,side*half);
    for(const [y,h,n,depth,width,color] of [
      [6.9,.18,.39,.66,17.92,ash],[8.02,.12,.43,.69,17.94,sand],
      [15.79,.15,.46,.59,18.16,shadow],[16.29,.19,.56,.58,18.16,cream],
      [17.96,.14,.56,.61,18.23,ash],[18.58,.22,.52,.67,18.15,sand],
      [29.29,.15,.72,.68,12.4,ash],[29.67,.31,.71,.83,12.92,cream],
      [30.59,.16,.51,.51,13.07,ash],[31.63,.18,.45,.5,18.3,shadow],
      [32.03,.22,.56,.94,18.41,stone],[32.37,.11,.48,.86,18.42,cream],
    ])f(0,y,n,width,h,depth,color);
    for(let i=0;i<38;i++)f((i-18.5)*.479,31.87,.82,.22,.38,.44,cream);
    for(let i=0;i<26;i++)f((i-12.5)*.486,30.28,.92,.28,.24,.31,cream);
    for(const side of sides){
      slope(f,side<0?-8.97:0,side<0?32.46:34.915,.68,8.97,-side*2.455,.2,.77,stone,b.native);
      slope(f,side<0?-8.83:0,side<0?32.64:35.0,.73,8.83,-side*2.36,.1,.76,cream,b.native);
      for(let j=0;j<5;j++) {
        const h=1.6-.28*j;
        f(side*(.91+j*1.14),32.54+h*.42,.79,.78,h,.48,cream,side*(j+1)*.21,true);
        f(side*(.74+j*1.14),32.68+h*.78,.91,.35,.37,.31,cream,0,true);
      }
    }
    for(const x of [-5.4,0,5.4]){
      // Glazing grades from a dark transom to a muted sky reflection. The
      // lower and upper lights have distinct crossbars, both on the same axis.
      for(const [y,h] of [[12.1,7],[24,10.2]]){
        f(x,y,.385,4.32,h,.123,0x354041);
        const row=h/4;
        for(let i=0;i<4;i++){
          f(x,y-h/2+(i+.5)*row,.49,4.06,row-.11,.104,
            [0x495960,0x4b646e,0x526d7c,0x5c7583][i]);
        }
        f(x,y+h/4,.574,4.16,.27,.15,iron);
        f(x,y,.582,.08,h,.15,iron);
        for(const s of sides)f(x+s*2.03,y,.602,.119,h,.17,reveal);
        f(x,y+h/2-.16,.55,4.28,.21,.18,reveal);
        f(x,y-h/2,.67,4.51,.16,.34,cream);
      }
    }
    for(const x of [-8.1,-2.7,2.7,8.1]){
      for(const [y,w,h,color] of [[8.89,.83,.135,sand],[15.4,.97,.22,ash],[15.64,1,.19,sand],
        [18.98,.97,.22,stone],[19.13,.85,.155,cream],[28.33,.81,.14,ash],[28.92,1.04,.26,stone]]){
        f(x,y,.678,w,h,w,color);
      }
      for(const key of [-1,0,1])f(x+key*.299,28.73,1.07,.27,.61,.32,cream,-key*.24,true);
    }
    // Outer returns are limestone piers, leaving the pediment free.
    for(const s of sides){
      f(s*8.15,23.89,.39,.72,10.24,.81,stone);
      for(const y of [7.6,12.9,17.28,24.02,27.47])f(s*8.14,y,.86,1.15,.058,.13,ash);
    }
  }
  // Follow the independent panes on the wings, including courtyard returns.
  // Position, height and outward vector derive from the actual window batch.
  const windows:Rows=JSON.parse(new TextDecoder().decode(gunzipSync(decodeBase64Bytes(members.windows))));
  for(const [x,y,z,yaw] of windows){
    const frame=b.frame(x/1000,z/1000,yaw/1e5);
    // Source rings face both directions. The baked pane centre is outside
    // the wall already, so the transom runs through the two faces equally.
    frame(0,y/1000+.536,0,1.97,.115,.279,y>12500?stone:shadow);
    if(y>12500)frame(0,y/1000+2.06,0,2.82,.095,.85,ash);
  }
}

// Messel's two six-column pavilions. Each tall casement ends below a blind
// fan-shaped recess. The flanking central hall remains windowless.
function pergamon(b:Relief){
  for(const [u,v] of [[-154.45,-112.95],[-151.55,-34.15]]){
    const f=b.triad(u,v,-half);
    const stoneGray=0x9b9285, buff=0xc4b9a2;
    for(const [y,h,n,w,d,color] of [
      [4.67,.19,.41,28.73,1.45,shadow],[5.16,.26,.42,28.51,.96,stoneGray],
      [22.96,.18,.81,28.7,1.29,shadow],[23.25,.25,.68,28.77,1.36,buff],
      [23.91,.54,.42,28.58,.62,0xb7ad9a],[24.44,.19,.7,28.79,.75,ash],
      [24.71,.12,.7,28.79,.75,shadow],[25.16,.15,.91,29.24,.73,buff],
      [25.32,.11,.91,29.38,.76,shadow],[25.63,.19,.93,29.52,.83,cream],
      
    ])f(0,y,n,w,h,d,color);
    // The survey has a pitched gable behind the lower Ionic order. Taper
    // the upper ashlar courses to the surveyed rise, easing by one stone
    // at both ends. The end walls also turn by about two degrees in plan.
    const inset=u<-153?-.386:-.2;
    for(let j=0;j<10;j++){
      const y=26.87+j*.765;
      const n=Math.floor((34.75-y)/1.07);
      for(let k=-n;k<=n;k++){
        const x=1.84*k;
        f(x,y,inset-x*.035+.012,1.827,.747,.161,[0xbdb6a8,0xb1a990,0xb7af9b][(j+k+8)%3]);
      }
    }
    for(const sign of sides){
      const x=sign<0?-18.1:0;
      slope(f,x,sign<0?25.44:34.99,inset+.06,18.1,-sign*9.55,.18,1.44,ash,b.native);
      // Recessed joints on the stone returns on both sides of the order.
      for(let j=0;j<20;j++){
        const x=sign*16.49;
        f(x,5.55+j*.979,inset-x*.035,3.54,.034,.22,0x928775);
      }
    }
    for(const side of sides){
      for(const [y,h,n,color] of [[25.55,.29,.69,shadow],[25.83,.21,.84,buff],[26,.17,.98,cream]]) {
        slope(f,side<0?-14.61:0,side<0?y:y+4.04,n,14.61,-side*4.04,h,.45,color,b.native);
      }
      for(let i=0;i<27;i++) {
        const x=i*.49+.28;
        f(side*x,29.21-x*.276,.54,.22,.21,.29,0xb5ab98,side*-.269);
      }
    }
    // Stepped central field, as seen on both stone pediments.
    for(const [y,w,h,color] of [[27.91,2.53,.18,buff],[27.76,1.79,.18,stoneGray],[27.11,1.37,1.19,buff],
      [26.44,1.14,.24,stoneGray],[26.26,.62,.14,buff]])f(0,y,.56,w,h,.38,color);
    for(let i=0;i<6;i++) {
      const x=(i-2.5)*4.8;
      // The unshaded base model has an identical shaft and wall colour.
      // Half-round contact shadows, stone drum joints and rolled necking
      // keep the order legible in both flat daylight and oblique sunlight.
      for(const side of sides){
        f(x+side*.6,13.59,.48,.22,17.54,.34,0x837b70);
        f(x+side*.74,22.58,1.12,.51,.51,.31,0xbdb29f,0,true);
        f(x+side*.74,22.58,1.27,.23,.23,.09,shadow,0,true);
      }
      for(const [y,w,h,color] of [[4.83,1.53,.19,buff],[5.04,1.42,.15,ash],
        [21.91,1.33,.11,stoneGray],[22.09,1.44,.17,buff],[22.79,1.84,.175,cream]]) {
        f(x,y,.56,w,h,1.42,color);
      }
      for(let k=0;k<8;k++)f(x,6.94+2.01*k,.92,.99,.043,.44,0x968b79);
    }
    for(let i=-2;i<=2;i++){
      const x=i*4.8;
      f(x,9.73,.266,2.98,6.98,.17,iron);
      for(let j=0;j<5;j++) {
        f(x,6.98+j*1.36,.389,2.7,1.243,.091,[0x48585d,0x506775,0x627889,0x546976,0x465964][j]);
      }
      for(const k of [-1,0,1])f(x+k*.689,9.71,.461,.081,6.82,.109,iron);
      for(const s of sides) {
        f(x+s*1.49,9.7,.442,.17,6.87,.22,reveal);
        f(x+s*1.02,6.04,.55,.3,.81,.64,shadow);
        f(x+s*1.48,18.18,.46,.14,4.08,.14,0x827a6b);
      }
      for(let j=-5;j<=5;j++){
        const h=Math.sqrt(1.39**2-(j*.252)**2);
        f(x+j*.252,13.05+h/2,.32,.256,h,.22,0x81796e);
      }
      arch(f,x,13.09,.529,1.48,.21,.27,stoneGray,b.native);
      arch(f,x,13.09,.588,1.63,.105,.17,buff,b.native);
      f(x,15.03,.62,.66,.97,.43,buff);
      f(x,15.47,.69,.83,.21,.45,stoneGray);
      f(x,13.04,.6,3,.16,.32,shadow);
      f(x,6.26,.67,3.43,.31,.89,stoneGray);
      f(x,6.41,.7,3.65,.115,.97,buff);
      f(x,16.12,.456,2.97,.12,.141,shadow);
      f(x,19.94,.459,2.97,.117,.141,shadow);
    }
  }
}

// Bode-Museum. Follow the true round head, not a straight chord across
// the eleven bays. In particular keep the stone band over the sign clear.
function bode(b:Relief,domes:Rows) {
  const [x,z]=domes.find(row=>row[2]>13000)!;
  const limestone=0xd4cbb7, silver=0xe6e1d3, edge=0x938f82;
  for(let i=-5;i<=5;i++){
    const a=-2.602+i*.199;
    const f=b.frame(x/1000+23.1*cos(a),z/1000+23.1*sin(a),half-a);
    for(const [y,h,n,w,d,color] of [
      [5.26,.21,.33,4.73,.62,edge],[10.78,.114,.36,4.69,.55,edge],
      [11.77,.111,.54,4.74,.61,ash],[12.35,.17,.41,4.66,.57,silver],
      [13.99,.16,.34,4.69,.62,edge],[14.19,.114,.39,4.7,.74,limestone],
      [21.64,.27,.39,4.68,.64,edge],[21.91,.16,.43,4.77,.79,silver],
      [22.36,.1,.56,4.74,.44,ash],[23.58,.12,.87,4.92,.56,edge],
      [23.84,.22,.84,4.91,.64,silver],[24.28,.19,.53,4.79,.63,edge],
      [24.54,.15,.44,4.71,.89,silver],[24.87,.15,.49,4.76,.81,ash],
      [26.04,.11,.44,4.78,.78,edge],[26.24,.099,.46,4.78,.84,silver]
    ]){
      if(!b.native && Math.abs(i)<=1 && y>23 && y<24)continue;
      f(0,y,n,w,h,d,color);
    }
    f(0,20.06,.53,2.52,.118,.41,ash);
    f(0,20.86,.52,2.81,.16,.43,silver);
    f(0,20.44,.731,.43,.62,.191,stone,0,true);
    for(const sign of sides){
      f(sign*1.22,17.22,.513,.106,4.61,.156,edge);
      f(sign*1.47,17.25,.408,.126,4.85,.22,silver);
      f(sign*1.22,20.48,.57,.17,.83,.31,limestone);
      f(sign*.67,20.37,.68,.193,.47,.23,cream,-sign*.71,true);
      f(sign*2.00,16.67,.66,.29,10.55,.19,limestone);
      f(sign*1.86,16.69,.671,.075,10.65,.18,edge);
      f(sign*2.04,21.94,.622,.71,.24,.63,limestone);
      f(sign*2.04,22.09,.75,.73,.11,.49,edge);
      f(sign*2.11,9.92,.31,.55,.16,.53,ash);
    }
    for(const y of [16.39,17.74])f(0,y,.371,2.09,.086,.093,iron);
    f(0,17.1,.369,.09,4.29,.109,iron);
    // The central darker door sits within the existing lower arcade.
    if(i===0 || b.native){
      const offset=b.native?.74:.38;
      f(0,7.36,offset,2.32,4.21,.25,iron);
      for(const s of sides) {
        f(s*.52,7.26,offset+.17,.94,3.8,.14,i===0?0x544238:0x51656c);
        f(s*.52,7.69,offset+.24,.76,2.41,.11,i===0?0x354348:0x415761);
        f(s*.16,6.53,offset+.33,.075,.53,.098,brass);
      }
    }
    if(b.native){
      f(0,17.17,1.03,1.97,4.37,.38,0x54676c);
      f(0,17.22,1.27,.125,4.24,.22,iron);
      f(0,17.72,1.29,1.98,.16,.25,iron);
      f(0,9.57,1,1.69,.83,.4,0x506066);
    }
    f(0,9.27,.519,2.27,.12,.22,limestone);
    f(0,9.73,.52,.056,.96,.17,limestone);
    for(const s of sides)f(s*.36,9.6,.489,.073,.96,.16,silver,-s*.84);
    arch(f,0,9.25,.49,1.18,.12,.12,edge,b.native);
    f(0,10.54,.59,.395,.47,.32,silver);
    // Turned balusters keep open slots between upper and lower rails.
    for(let j=-3;j<=3;j++){
      f(j*.556,25.44,.444,.133,1.05,.14,limestone);
      f(j*.556,25.33,.444,.33,.54,.32,limestone,0,true);
    }
    f(-2.2,25.43,.31,.49,1.21,.72,silver);
  }
  // Split glazing in the two different dome drums.
  for(const profile of domes){
    const [cx,cz,r,lo,,hi]=profile;
    const large=r>13000, count=large?20:14;
    const y=lo/1000+(hi-lo)*.00057;
    const radius=r*.001027,diameter=large?1.85:1.05;
    for(let j=0;j<count;j++){
      const a=j*2*Math.PI/count;
      const f=b.frame(cx/1000+radius*cos(a),cz/1000+radius*sin(a),half-a);
      f(0,y,.114,diameter*.931,diameter*.935,.122,0x465a63,0,true);
      for(const s of sides)f(s*.66*diameter,y,.067,.185,diameter*1.64,.41,stone);
      f(0,y+diameter*.731,.043,diameter*1.46,.126,.42,edge);
      // The drum is set back. Use its own radius, not the parapet's.
      const rf=b.frame(cx/1000,cz/1000,-a);
      const rib=(j:number)=>profile[j]/1000;
      const dx=large?.151:.123;
      for(let k=6;k<=16;k+=2){
        const x0=rib(k+2),x1=rib(k),y0=rib(k+3),y1=rib(k+1);
        if(x1>x0)slope(rf,x0+dx,y0,.0,x1-x0,y1-y0,.23,.184,0x8c9990,b.native);
      }
      f(0,y,.21,diameter,.078,.18,limestone);
      f(0,y,.21,.078,diameter,.18,limestone);
      f(0,y-diameter*.575,.27,diameter*1.31,.153,.65,silver);
    }
  }
}

export function buildMuseumsV411(entry:SurroundingChunkGeometry,id:string,native:boolean,packed?:string) {
  const root=new Group(),detail=new Relief(native);
  root.name=id;
  root.userData={museumsV411:true,textureFree:true,blockNative:native,keepInMinecraft:native};
  if(id==="museums411-pergamon")root.userData.pergamonExterior=true;
  if(packed){
    const arrival=new Group();
    arrival.name=id+" · Ankunft";
    arrival.userData={arrivalV411:native?"native":"drawn",textureFree:true,blockNative:native,keepInMinecraft:native};
    support(arrival,JSON.parse(new TextDecoder().decode(gunzipSync(decodeBase64Bytes(packed)))),native);
    root.add(arrival);
  }
  switch(id){
    case "museums411-altes": altes(detail);break;
    case "museums411-national": national(detail);break;
    case "museums411-neues": neues(detail);break;
    case "museums411-pergamon": pergamon(detail);break;
    case "museums411-bode": bode(detail,members.domes);break;
  }
  detail.batch(root);
  attachWorldSpaceDetail(entry,root);
}
