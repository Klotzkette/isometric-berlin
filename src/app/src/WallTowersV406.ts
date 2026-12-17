import { BoxGeometry, Color, InstancedMesh, Matrix4, MeshStandardMaterial, Vector3 } from "three";
import type { MemorialPlotSolidV378 } from "./memorialsV378Plots";

type Point = readonly [number, number];
type Tower = {
  id: string; name: string; x: number; z: number; floor: number;
  surface: readonly Point[]; roof: number;
  block: readonly [number, number, number, number]; // x, z, width, top
  sha?: readonly [string,string];
};

// The two central outlines are the retained core prisms, not fresh stand-ins
// at the OSM marker. The third is the actual district packet's navigation ring.
export const wallTowersV406: readonly Tower[] = [
  {
    id:"K0001wyl",name:"Mauerturm an der Erna-Berger-Straße",x:532.15,z:1165.3,floor:5.1,
    surface:[[531.1,1165.8],[531,1164.9],[531.6,1164.2],[532.5,1164.2],
      [533.2,1164.8],[533.3,1165.7],[532.7,1166.3],[531.8,1166.4]],
    roof:16.5,block:[532.15,1165.3,2,16.5],
  },
  {
    id:"58945354",name:"Gedenkstätte Bernauer Straße – rekonstruierter Turm",x:1330.9,z:-1774.6,floor:5.2,
    surface:[[1330.6,-1776.3],[1332.6,-1774.7],[1331.2,-1772.9],[1329.2,-1774.4]],
    roof:15.2,block:[1330,-1774,4,17.2],
  },
  {
    id:"DEBE09YYP0000C2Z",name:"Kunstort am Schlesischen Busch",x:5318.67,z:2696.14,floor:3,
    surface:[[5318.62,2699.01],[5321.59,2696.35],[5318.70,2693.26],[5315.78,2695.94]],
    roof:12,block:[5318,2696,4,11],
    sha:["1281f9d9697188d378e6685e1fe9373058abc5dafc3f1653d5de1e8058da1ce0",
      "58c65e3905f3a56e6c7eb60655867823c381acb79bcec1c15ba89c75406ae2e0"],
  },
];

// V174 owns the four existing panes, including the uneven parapet line.
// Register the additional surrounds against their actual centres and widths.
const reconstructedGlass = [
  [1331.3543,13.405,-1775.5598,1.9544,-.6764],
  [1329.6969,13.598,-1775.3285,2.0348,.9002],
  [1329.8524,13.598,-1773.6604,1.9544,2.4652],
  [1331.5211,13.598,-1773.8583,2.0348,-2.2414],
];

export function wallTowerMeshV406(site:Tower,native:boolean) {
  const octagon=site.surface.length===8;
  const [x,z,width,roof]=native?site.block:[site.x,site.z,0,site.roof];
  const r=width/2;
  const ring:readonly Point[]=native?[[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]]:site.surface;
  const rows:number[][]=[],solids:MemorialPlotSolidV378[]=[];
  const add=(cx:number,y:number,cz:number,w:number,h:number,d:number,yaw:number,paint:number)=>{
    const axial=native&&Math.abs(Math.sin(yaw))>.5;
    rows.push([cx-x,y-site.floor,cz-z,axial?d:w,h,axial?w:d,native?0:yaw,paint]);
  };
  const framed=(cx:number,y:number,cz:number,w:number,yaw:number,depth:number,panes:number,existing=false)=>{
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const outward=Math.sign((cx-x)*s+(cz-z)*c);
    const panel=(u:number,v:number,t:number,dw:number,h:number,d:number,color:number)=>
      add(cx+c*u+s*outward*(depth+t),y+v,cz-s*u+c*outward*(depth+t),dw,h,d,yaw,color);
    if(!existing){
      panel(0,0,0,w,1.18,.065,0x353d40);
      for(let i=0;i<panes;i++){
        const u=(i+.5)*w/panes-w/2;
        panel(u,0,.039,w/panes-.068,1.025,.027,i%2?0x516366:0x465b60);
        panel(u,.415,.059,w/panes-.086,.092,.02,0x748386);
      }
    }
    for(let i=0;i<=panes;i++)panel(i*w/panes-w/2,0,.069,.056,1.15,.049,0xbec5ba);
    for(const v of [-.566,.566])panel(0,v,.075,w+.115,.077,.089,0xd3d1c1);
    panel(0,-.644,.049,w+.155,.071,.149,0x7f8479);
  };
  // Only Erna-Berger-Straße misses a core 4 m cell. Give that mode its
  // own shaft and collision, leaving the two actual block hosts intact.
  if(native&&octagon){
    add(x,(site.floor+roof)/2,z,width,roof-site.floor,width,0,0xaaa799);
    solids.push({x,z,width,depth:width,y:site.floor,low:0,high:roof-site.floor,cos:1,sin:0});
  }
  for(let i=0;i<ring.length;i++){
    const [a,b]=ring[i],[m,n]=ring[(i+1)%ring.length];
    const length=Math.hypot(m-a,n-b),c=(m-a)/length,s=(n-b)/length;
    const mx=(a+m)/2,mz=(b+n)/2,yaw=-Math.atan2(s,c);
    const sign=Math.sign(-(mx-x)*s+(mz-z)*c);
    const face=(u:number,y:number,t:number,w:number,h:number,d:number,paint:number)=>
      add(mx+c*u-sign*s*t,y,mz+s*u+sign*c*t,w,h,d,yaw,paint);
    const overhang=octagon?(native?.6:.49):.025;
    const span=length+(octagon?overhang*(native?2:.83):0);
    const reconstructed=site.id==="58945354"&&!native;
    const low=roof-(octagon?2.45:reconstructed?2.58:2.08);
    for(let y=site.floor+1.14;y<low-.22;y+=1.14){
      face(0,y,.009,length,.035,.038,0x827e72);
      face(0,y+.034,.012,length,.031,.034,0xc0baac);
    }
    if(octagon){
      // A projecting octagonal lantern, with thinner courses at both edges.
      face(0,low+.20,overhang/2,span+.068,.40,overhang+.048,0xa7a495);
      for(const end of [-1,1]){
        face(end*(span/2-.032),low+1.045,overhang/2,.132,1.323,overhang+.075,0xb7b8ac);
      }
      face(0,low+.033,overhang/2,span+.075,.066,overhang+.088,0x676f69);
      face(0,roof-.375,overhang/2,span+.065,.75,overhang+.052,0xb5b2a1);
    }
    if(!reconstructed)framed(mx,low+(octagon?1.04:.895),mz,span-.19,yaw,overhang+.04,octagon&&!native?1:4);
    face(0,roof-.136,overhang/2,span+.23,.246,overhang+.31,0x888a7e);
    face(0,roof+.023,overhang/2,span+.26,.069,overhang+.345,0xc5c5b8);
    for(const h of [.46,.915])face(0,roof+h,overhang,span+.044,.041,.046,0x606a66);
    const bays=Math.ceil(span/1.53);
    for(let k=0;k<bays;k++)face((k/bays-.5)*span,roof+.48,overhang,.043,.909,.043,0x68706b);
  }
  if(!native&&site.id==="58945354"){
    for(const [a,y,b,w,yaw] of reconstructedGlass)framed(a,y,b,w,yaw,.015,3,true);
  }
  const geo=new BoxGeometry();geo.deleteAttribute("uv");
  const mesh=new InstancedMesh(geo,new MeshStandardMaterial({roughness:.89}),rows.length);
  const matrix=new Matrix4(),scale=new Vector3(),color=new Color();
  rows.forEach(([cx,cy,cz,w,h,d,yaw,paint],i)=>{
    matrix.makeRotationY(yaw).scale(scale.set(w,h,d)).setPosition(cx,cy,cz);
    mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color.setHex(paint));
  });
  mesh.position.set(x,site.floor,z);mesh.name=site.name;
  mesh.computeBoundingBox();mesh.computeBoundingSphere();
  return {mesh,solids};
}
