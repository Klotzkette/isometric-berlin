import {
  BufferGeometry, Color, CylinderGeometry, BufferAttribute, Group,
  IcosahedronGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial,
} from "three";
import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type Front = [number,number,number,number,number,number,number,number,number,number[]];
type Tile = {
  trees:number[][]; fronts:Front[]; lamps:number[][]; bins:number[][]; bushes:number[][];
  floors:number[][]; pitches:number[][]; walls:number[][]; equipment:number[][];
};
const CANOPY = [0x6f9344,0x597c3c,0x467445,0x6d8942,0x477045,0x658449,0x53743d,0x729149];
const PARGE = [0xeed8b2,0xe6decb,0xe1d6b7,0xdedbc3,0xe3c9b2,0xeae0cd];
const JOINERY = [0x46635c,0x8c8069,0x74675b,0x566868,0x79594b,0x816e63];
const IRON=0x46534d, STONE=0xb3a492, LINE=0xf2eed5, WOOD=0x906743;

// Drawn pavement triangles and independent cardinal runs are final-size
// buffers. All surfaces use the existing flat 3 m surrounding-city datum.
function surface(root:Group, rows:number[][], native:boolean) {
  if (!rows.length) return;
  const n=rows.length*(native ? 4 : 3);
  const positions=new Float32Array(n*3);
  const colors=new Uint8Array(n*3);
  const normals=new Float32Array(n*3);
  const indices=native?new Array<number>(rows.length*6):null;
  const color=new Color();
  let end=0;
  function point(x:number,z:number,y:number) {
    positions[end]=x*.001;
    positions[end+1]=y;
    positions[end+2]=z*.001;
    normals[end+1]=1;
    colors[end++]=Math.round(color.r*255);
    colors[end++]=Math.round(color.g*255);
    colors[end++]=Math.round(color.b*255);
  }
  for(let i=0;i<rows.length;i++) {
    const [lift,hex,x,z,u,v,a,b]=rows[i];
    const y=3+lift*.01;
    color.setHex(hex);
    point(x,z,y);
    if (indices) {
      point(x,v,y); point(u,v,y); point(u,z,y);
      const k=i*4;
      indices[6*i]=k;indices[6*i+1]=k+1;indices[6*i+2]=k+2;
      indices[6*i+3]=k;indices[6*i+4]=k+2;indices[6*i+5]=k+3;
    } else if((u-x)*(b-z)>(v-z)*(a-x)) {
      point(a,b,y);point(u,v,y);
    } else {
      point(u,v,y);point(a,b,y);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute("position",new BufferAttribute(positions,3));
  geo.setAttribute("normal",new BufferAttribute(normals,3));
  geo.setAttribute("color",new BufferAttribute(colors,3,true));
  if(indices)geo.setIndex(indices);
  const day=new MeshBasicMaterial({vertexColors:true});
  const night=new MeshStandardMaterial({vertexColors:true,roughness:.96});
  const mesh=new Mesh(geo,day);
  mesh.name="Gehwegplatten, Baumbeete, Parkwege und Spielfelder";
  mesh.userData={dayMaterial:day,nightMaterial:night,blockNative:native,keepInMinecraft:native,textureFree:true};
  root.add(mesh);
}

function batch(root:Group, rows:number[][], kind:string, native:boolean) {
  if(!rows.length)return;
  const mesh=justicePalaceV183Boxes(rows,native);
  if(!native && kind!=="Profile") {
    mesh.geometry.dispose();
    mesh.geometry=kind==="Stämme" ? new CylinderGeometry(.4,.5,1,7) : new IcosahedronGeometry(.5);
    mesh.geometry.deleteAttribute("uv");
  }
  const normal=mesh.geometry.attributes.normal;
  const colors=new Uint8Array(normal.count*3);
  for(let i=0;i<normal.count;i++){
    const value=.79+.18*normal.getY(i)-.12*normal.getX(i)+.085*normal.getZ(i);
    colors.fill(Math.min(255,Math.round(255*value)),3*i,3*i+3);
  }
  mesh.geometry.setAttribute("color",new BufferAttribute(colors,3,true));
  mesh.userData.dayMaterial.vertexColors=true;
  mesh.userData.nightMaterial.vertexColors=true;
  mesh.name=kind;
  root.add(mesh);
}

export function buildKreuzV410(entry:SurroundingChunkGeometry,id:string,native:boolean,packed:string) {
  const tile:Tile=JSON.parse(new TextDecoder().decode(gunzipSync(decodeBase64Bytes(packed))));
  const root=new Group();
  root.name="Forster Straße · Görlitzer Park";
  root.userData={kreuzV410:id,textureFree:true,blockNative:native,keepInMinecraft:native,
    trees:tile.trees.length,fronts:tile.fronts.length,pitches:tile.pitches.length};
  const boxes:number[][]=[],round:number[][]=[],leaf:number[][]=[];
  const box=(x:number,y:number,z:number,w:number,h:number,d:number,c:number,yaw=0) => {
    if(!native)boxes.push([x,y,z,w,h,d,-yaw,c]);
    else boxes.push([x,y,z,w,h,d,c]);
  };
  function pole(x:number,y:number,z:number,w:number,h:number,c:number) {
    if(native)box(x,y,z,w,h,w,c);else round.push([x,y,z,w,h,w,0,c]);
  }
  function foliage(x:number,y:number,z:number,w:number,h:number,d:number,c:number,angle=0) {
    if(native)box(x,y,z,w,h,d,c);else leaf.push([x,y,z,w,h,d,angle,c]);
  }
  // Cover long oblique edges using separate cardinal steps in the block mode.
  function beam(x:number,y:number,z:number,w:number,h:number,d:number,c:number,a:number) {
    if(!native)return box(x,y,z,w,h,d,c,a);
    const u=Math.cos(a),v=Math.sin(a),ax=Math.abs(u),az=Math.abs(v);
    const n=Math.max(1,Math.ceil(w*Math.min(ax,az)/.32));
    for(let i=0;i<n;i++){
      const along=w*((i+.5)/n-.5);
      box(x+u*along,y,z+v*along,ax*w/n+az*d,h,az*w/n+ax*d,c);
    }
  }
  function wallObstacle(x:number,z:number,w:number,d:number,a:number,h:number) {
    const u=Math.cos(a),v=Math.sin(a);
    const corner=(l:number,s:number)=>[x-entry.origin[0]+l*u*w-s*v*d,z-entry.origin[2]+l*v*w+s*u*d];
    const ring=[corner(-.5,-.5),corner(.5,-.5),corner(.5,.5),corner(-.5,.5)];
    ring.push(ring[0]);
    entry.nav.buildings.push({sourceId:id+"-wall-"+entry.nav.buildings.length,
      ring,holes:[],height:h,minHeight:0,groundOffset:3-entry.nav.groundY});
  }

  for(const [x,z,height,span,diameter,k] of tile.trees) {
    // Measured overall height and crown diameter are independent. Blend
    // overlapping crown lobes instead of aligning them all to the same axis.
    const treeTop=height+3.01;
    const length=Math.min(height*.76,Math.max(span*.82,height*.45));
    const a=k*.0563,c=CANOPY[k%8],top=CANOPY[(k+3)%8];
    const trunk=height-length*.54;
    pole(x,3+trunk*.5,z,diameter,trunk,0x6b513d);
    foliage(x,treeTop-length*.55,z,span,length*.9,span*.92,c,a);
    foliage(x+Math.cos(a)*span*.098,treeTop-length*.29,z+Math.sin(a)*span*.098,
      span*.65,length*.58,span*.65,top,-a);
    if(span>4)foliage(x-Math.cos(a)*span*.18,treeTop-length*.67,z-Math.sin(a)*span*.18,
      span*.61,length*.62,span*.61,CANOPY[(k+1)%8],a+.47);
  }
  for(const [x,z,r,reed] of tile.bushes) {
    const variant=Math.abs(Math.trunc(x*30+z*13));
    const h=reed ? r*1.54 : r*.70;
    foliage(x,3+h*.43,z,r,h,r*.89,reed ? 0x8d9248 : CANOPY[variant%8],variant*.002);
    if(reed)box(x,3+h*.87,z,.05,h*.6,.05,0xa99949);
  }
  for(const [x,z] of tile.lamps) {
    pole(x,5.51,z,.083,5.07,IRON);
    pole(x,3.54,z,.15,1.08,IRON);
    pole(x,8.13,z,.44,.28,0xf6e6bb);
    pole(x,8.32,z,.57,.11,IRON);
  }
  for(const [x,z] of tile.bins) {
    pole(x,3.52,z,.38,.72,0xc26233);
    pole(x,3.89,z,.41,.054,IRON);
  }
  for(const [x,z,u,v] of tile.walls) {
    const a=Math.atan2(v-z,u-x),len=Math.hypot(u-x,v-z);
    beam((x+u)/2,3.77,(z+v)/2,len,1.54,.32,0xad775b,a);
    beam((x+u)/2,4.59,(z+v)/2,len,.15,.43,0x7d695b,a);
    wallObstacle((x+u)/2,(z+v)/2,len,.32,a,1.66);
  }

  for(const [x,z,u,v,nx,nz,low,high,seed,omitted] of tile.fronts) {
    // Match v188's original pane axes and omitted columns, with plaster
    // returns and timber profiles standing proud of that retained glass.
    const width=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x);
    const rows=Math.max(1,Math.floor((high-low-1.5)/(native?4:3.6)));
    const columns=Math.max(1,Math.floor((width-1.5)/(native?4:3.8)));
    const w=native?1.15:1.32,h=native?1.4:1.8;
    const parge=PARGE[seed%6],paint=JOINERY[seed%6];
    const trim=(s:number,y:number,len:number,height:number,depth:number,offset:number,color:number)=>
      beam(x+s*(u-x)/width+nx*offset,y,z+s*(v-z)/width+nz*offset,len,height,depth,color,a);
    trim(width/2,high-.62,width-.14,.22,.33,.15,parge);
    if(rows>=4)trim(width/2,low+1.5+(high-low-2.4)/rows,width-.2,.17,.22,.11,STONE);
    for(let i=0;i<columns;i++){
      if(omitted.includes(i))continue;
      const s=(i+.5)*width/columns;
      for(let j=0;j<rows;j++){
        const y=low+1.5+(j+.5)*(high-low-2.4)/rows;
        if(native&&width<3)trim(s,y,w,h,.065,.044,0x597781);
        trim(s,y-h*.5-.066,w+.34,.15,.28,.14,STONE);
        trim(s,y+h*.5+.087,w+.26,.17,.21,.096,parge);
        trim(s,y,.065,h,.075,.117,paint);
        trim(s,y+h*.194,w,.069,.074,.114,parge);
        if(!native) {
          for(const d of [-1,1])trim(s+d*(w+.11)/2,y,.111,h,.142,.066,parge);
          if(seed%3===0&&j>0)trim(s,y+h*.5+.21,.26,.23,.267,.123,parge);
        }
      }
    }
  }

  for(const [x,z,L,W,a,type] of tile.pitches){
    const c=Math.cos(a),s=Math.sin(a),l=L/2-.54,w=W/2-.54;
    const run=(p:number,q:number,y:number,width:number,h:number,d:number,tone:number,r=0)=>
      beam(x+c*p-s*q,y,z+s*p+c*q,width,h,d,tone,a+r);
    const line=(p:number,q:number,width:number,r=0)=>run(p,q,3.126,width,.035,.128,LINE,r);
    const cross=Math.PI/2;
    if(type===4){
      // Low half-pipe, with a deck and coping at either end.
      for(const d of [-1,1]){
        for(let i=0;i<8;i++){
          const h=.14+1.67*(i/7)**2;
          run(d*(l-3.75+i*.5),0,3.08+h/2,.51,h,2*w,WOOD);
        }
        run(d*(l-.21),0,4.94,2*w,.116,.116,IRON,cross);
      }
      continue;
    }
    if(type===5){
      for(let k=0;k<=4;k++)line(0,(k-2)*W/4,2*l);
      for(const d of [-1,1])line(50*d,0,W,cross);
      continue;
    }
    for(const d of [-1,1]){
      line(0,w*d,2*l);
      line(l*d,0,2*w,cross);
    }
    line(0,0,2*w,cross);
    if(type===3){
      for(const d of [-1,1])run(0,d*w,4.36,.135,2.54,.135,0x667488);
      for(let i=0;i<5;i++)run(0,4e-3,4.76+.21*i,2*w,.045,.045,i===4?LINE:IRON,cross);
      for(let i=-9;i<=9;i++)run(0,i*w/10,5.18,.03,.87,.03,IRON);
      continue;
    }
    const r=type===1?1.71:Math.min(9.15,w*.31);
    const steps=Math.max(18,Math.ceil(5*r));
    for(let i=0;i<steps;i++){
      const b=2*Math.PI*i/steps;
      line(r*Math.cos(b),r*Math.sin(b),2*r*Math.tan(Math.PI/steps)+.023,b+cross);
    }
    if(type===1){
      for(const d of [-1,1]){
        if(L<20&&d<0)continue;
        run(l*d,0,4.76,.143,3.36,.143,IRON);
        run((l-.23)*d,0,6.45,.58,.13,.13,IRON);
        run((l-.58)*d,0,6.65,1.8,1.05,.118,LINE,cross);
        run((l-.91)*d,0,6.18,.53,.071,.53,0xb55a36);
        for(const t of [-1,1])line((l-2.46)*d,1.9*t,4.93);
        line((l-4.92)*d,0,3.8,cross);
      }
    } else {
      const goalW=L>80?7.32:4.2,goalH=L>80?2.44:2;
      const area=Math.min(l*.41,16.5),side=Math.min(.71*w,20.16);
      for(const d of [-1,1]){
        for(const t of [-1,1]){
          line((l-area*.5)*d,side*t,area);
          run(l*d,t*goalW*.5,3.1+goalH/2,.128,goalH,.128,LINE);
          run((l+.43)*d,t*goalW*.5,3.16,1,.115,.115,LINE);
        }
        line((l-area)*d,0,2*side,cross);
        run(l*d,0,3.1+goalH,goalW+.128,.128,.128,LINE,cross);
        for(let k=0;k<=8;k++)run((l+.72)*d,goalW*(k/8-.5),3.1+goalH*.5,.04,goalH,.04,LINE);
        for(let k=0;k<5;k++)run((l+.72)*d,0,3.17+goalH*k/5,goalW,.04,.04,LINE,cross);
      }
    }
  }
  for(const [x,z,i] of tile.equipment){
    if(i===1){
      for(const sign of [-1,1]){
        pole(x+sign*1.6,4.46,z,.18,2.74,WOOD);
        for(const side of [-1,1])pole(x+sign*.71+side*.24,4.71,z,.04,2,IRON);
        box(x+sign*.71,3.7,z,.57,.086,.36,0xb65444);
      }
      box(x,5.85,z,3.57,.21,.21,WOOD);
    }else if(i===2){
      pole(x,3.22,z,2.05,.21,0x537572);
      pole(x,3.33,z,1.73,.05,IRON);
    }else {
      pole(x,3.47,z,.17,.74,IRON);
      box(x,3.82,z,1.09,.21,.35,0xc05838);
      box(x+.4,4.05,z,.31,.39,.33,0xe1b24a);
    }
  }
  surface(root,tile.floors,native);
  batch(root,boxes,"Profile",native);
  batch(root,round,"Stämme",native);
  batch(root,leaf,"Kronen",native);
  attachWorldSpaceDetail(entry,root);
}
