import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, Uint8BufferAttribute,
} from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import source from "./data/weinbergPlaygroundV174Source.json";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import { nativeTerrainGroundRows } from "./weinbergLocalModelTerrainV176";
import { terrainOffset } from "./weinbergTerrainV176";
import { appendSchoolParkV411 } from "./SchoolParkV411";

type Floor = (x:number, z:number) => number | null;
const rubber = new Color(source.surfaces[0].color);

// Compact rises wholly inside the retained rubber footprint. The edge
// flattens at the west approach. Positions and amplitudes are estimates.
const mounds = [
  [2183,-1515,3.01,.71], [2187.8,-1517.3,3.34,.9], [2191.5,-1519.9,2.52,.47],
  [2192.8,-1512.4,2.95,.68], [2186,-1511.7,3.23,.58], [2191,-1515,3.95,.41],
];
function wave(x:number, z:number) {
  const t = Math.max(0, Math.min(1, (x-2180.6)/3.7));
  let rise = .051+.294*t*t*(3-2*t);
  for (const [cx,cz,radius,h] of mounds) {
    const d = 1-((x-cx)**2+(z-cz)**2)/(radius*radius);
    if (d>0) rise+=d*d*h;
  }
  return rise;
}

// In daylight the unlit shader needs the changing slope. Use the same
// continuous derivative on both sides of each original triangle edge.
function light(x:number,z:number) {
  return 1+.82*(wave(x+.3,z)-wave(x-.3,z))+.91*(wave(x,z+.3)-wave(x,z-.3));
}

function drawn(): [Mesh, Floor] {
  const pos:number[] = [], rgb:number[] = [], index:number[] = [];
  const n=20;
  const floors:Floor[]=[];
  const point=(x:number,y:number,z:number,c:Color,s:number) => {
    pos.push(x,y,z);
    rgb.push(Math.round(255*c.r*s),Math.round(255*c.g*s),Math.round(255*c.b*s));
  };
  // Common edge count prevents T-junctions across the 13 v174 triangles.
  // Use one indexed vertex per lattice point rather than six copies.
  for (const [a,b,c] of source.surfaces[0].triangles) {
    const start=pos.length/3, ux=b[0]-a[0], uz=b[2]-a[2], vx=c[0]-a[0], vz=c[2]-a[2];
    const det=ux*vz-uz*vx;
    const at=(i:number,j:number) => start+i*(n+1)-i*(i-1)/2+j;
    for (let i=0;i<=n;i++) for (let j=0;j<=n-i;j++) {
      const x=a[0]+(ux*i+vx*j)/n, z=a[2]+(uz*i+vz*j)/n;
      point(x,a[1]+terrainOffset(x,z)+wave(x,z),z,rubber,light(x,z));
      if (i+j===n) continue;
      index.push(at(i,j),at(i+1,j),at(i,j+1));
      if (i+j<n-1) index.push(at(i+1,j),at(i+1,j+1),at(i,j+1));
    }
    // Read the emitted triangles directly. A walker gets the same piecewise
    // planar surface even at a crest. Nothing changes outside the blue area.
    floors.push((x,z)=>{
      const u=n*((x-a[0])*vz-(z-a[2])*vx)/det;
      const v=n*((z-a[2])*ux-(x-a[0])*uz)/det;
      if (u<0 || v<0 || u+v>n) return null;
      const i=Math.min(n-1,Math.floor(u)), j=Math.min(n-1-i,Math.floor(v));
      const y=(p:number,q:number) => height.getY(at(p,q));
      const f=u-i,g=v-j;
      return f+g<=1 || i+j===n-1
        ? (1-f-g)*y(i,j)+f*y(i+1,j)+g*y(i,j+1)
        : (f+g-1)*y(i+1,j+1)+(1-f)*y(i,j+1)+(1-g)*y(i+1,j);
    });
  }
  const capCount = index.length;
  const edge=source.geometry.coordinates[0];
  const concrete=new Color(0xe4ddce), lip=new Color(0x447f9e);
  // Individual concrete perimeter panels and the darker elastic return.
  for (let k=1;k<edge.length;k++) {
    const [x0,z0]=edge[k-1], [x1,z1]=edge[k];
    const length=Math.hypot(x1-x0,z1-z0), panels=Math.ceil(length/1.26);
    for(let i=0;i<n;i++) {
      const start=pos.length/3;
      const shade=.777+.159*(z1-z0)/length+.05*(Math.floor(i*panels/n)%2);
      for(const q of [i,i+1]) {
        const x=x0+(x1-x0)*q/n,z=z0+(z1-z0)*q/n;
        const y=source.surfaces[0].triangles[0][0][1]+terrainOffset(x,z);
        const top=y+wave(x,z);
        point(x,y-.064,z,concrete,shade);
        point(x,top-.041,z,concrete,shade);
        point(x,top-.041,z,lip,1);
        point(x,top,z,lip,1);
      }
      for(const a of [start,start+2]) index.push(a,a+1,a+4,a+1,a+5,a+4);
    }
  }
  const geometry=new BufferGeometry();
  const height=new Float32BufferAttribute(pos,3);
  geometry.setAttribute("position",height);
  geometry.setAttribute("color",new Uint8BufferAttribute(rgb,3,true));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const dayMaterial=new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
  const nightMaterial=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.92});
  const mesh=new Mesh(geometry,dayMaterial);
  mesh.userData={dayMaterial,nightMaterial,capCount};
  return [mesh,(x,z)=>{
    for (const floor of floors) {
      const y=floor(x,z);
      if (y!==null) return y;
    }
    return null;
  }];
}

function nativeBlocks(): [Mesh, Floor] {
  const rows:number[][]=[];
  const heights=new Map<number,number>();
  const key=(x:number,z:number)=>Math.floor(x*4)+128*Math.floor(z*4);
  const tint=new Color();
  const support=nativeTerrainGroundRows(source.nativeRows);
  for(const [x,,z,w] of support) {
    for(let i=x-w/2+.125;i<x+w/2;i+=.25) heights.set(key(i,z),0);
  }
  // Keep the entire v176 terrace as the substrate. Sample the *top* on
  // the rubber's finer 25 cm grid so a four-metre DGM step cannot split
  // the middle of a mound. The cast edge only shows at the perimeter.
  for (const [cx,y,z,w,h,d] of support) {
    const base=y+h/2;
    const level=(x:number)=>Math.max(base+.05,
      Math.round((3.255+terrainOffset(x,z)+wave(x,z))*20)/20);
    const edge=(x:number)=>{
      const k=key(x,z);
      return !heights.has(k-1)||!heights.has(k+1)||!heights.has(k-128)||!heights.has(k+128);
    };
    let left=cx-w/2;
    while (left<cx+w/2) {
      const x=left+.125;
      const top=level(x), exposed=edge(x);
      let right=left+.25;
      while (right<cx+w/2 && level(right+.125)===top && edge(right+.125)===exposed) right+=.25;
      const middle=(left+right)/2;
      for(let j=x;j<right;j+=.25) heights.set(key(j,z),top);
      const shell=exposed ? Math.min(top-base,.065) : top-base+.026;
      if (top-base>shell) rows.push([middle,base+(top-base-shell)/2-.024,z,
        right-left,top-base-shell+.048,d,0xd5cfbf]);
      rows.push([middle,top-shell*.5,z,right-left,shell,d,
        tint.copy(rubber).multiplyScalar(light(middle,z)).getHex()]);
      left=right;
    }
  }
  const mesh=justicePalaceV183Boxes(rows,true);
  return [mesh,(x,z)=> x<2179 || x>=2197 || z< -1524 || z>= -1508
    ? null : heights.get(key(x,z)) ?? null];
}

export function buildSchoolV411(entry: SurroundingChunkGeometry, native: boolean) {
  if(entry.root.userData.schoolFloorV411) return;
  const [mesh,floor]=native ? nativeBlocks() : drawn();
  mesh.name="Weinbergspark · Wellenlandschaft";
  Object.assign(mesh.userData,{
    schoolV411:true,sourceGeometryRetained:true,blockNative:native,keepInMinecraft:native,
    textureFree:true,fullStaticDetailOnTouch:true,playgroundId:source.playgroundId,
    cadastralSite:"00008100:0014bb4c",estimatedRelief:true,
  });
  const group=new Group();
  group.name="Blauer Spielplatz im Weinbergspark";
  group.userData={schoolV411:true,textureFree:true,blockNative:native,keepInMinecraft:native,
    fullStaticDetailOnTouch:true,sourceGeometryRetained:true};
  group.add(mesh);
  appendSchoolParkV411(group,native);
  attachWorldSpaceDetail(entry,group);
  entry.root.userData.schoolFloorV411=floor;
}
