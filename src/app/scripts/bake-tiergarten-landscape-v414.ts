// Run from src/app with bun. All positions are read from the shipped Step 10 sources.
import { naturalWaterLevel, smoothSurfaceRing, surfaceCurveOptions, type SurfacePolygon } from "../src/IsometricCityWorld";
import { smoothGroundTopSampler, worldGroundSampler } from "../src/terrainPayload";
import { createPathGeometry, createCoreParkPathTerrainSampler, type ParkPath } from "../src/ParkDetails";

const read = (file:string) => Bun.file("public/mesh/regierungsviertel/"+file+".json").json();
const [surfaces, park, ground, street] = await Promise.all(["surface-polygons","park-details","ground-context","street-details"].map(read));
const sample = smoothGroundTopSampler(ground);
const block = worldGroundSampler(ground);
const at = (x:number,z:number) => sample(x/ground.cell_m-ground.grid.min_x_idx,z/ground.cell_m-ground.grid.min_z_idx);
if (park.schema_version !== 7 || park.tree_vocabulary.source[0] !== "berlin_official") throw Error("Review schema");
type Ring = number[][];
function inside(ring: Ring, x:number,z:number) {
  let yes=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
    const [a,b]=ring[i],[c,d]=ring[j];
    if ((b>z)!==(d>z) && x < (c-a)*(z-b)/(d-b)+a) yes=!yes;
  }
  return yes;
}
function region(p: SurfacePolygon) {
  const rings = [p.ring,...p.holes].map(r=>smoothSurfaceRing(r,surfaceCurveOptions(p)));
  const xs=rings[0].map(v=>v[0]),zs=rings[0].map(v=>v[1]);
  const l=Math.min(...xs),r=Math.max(...xs),n=Math.min(...zs),s=Math.max(...zs);
  const contains=(x:number,z:number)=>x>=l&&x<=r&&z>=n&&z<=s&&inside(rings[0],x,z)&&!rings.slice(1).some(h=>inside(h,x,z));
  return {rings,contains};
}
const lawns = (surfaces.parks as SurfacePolygon[]).filter(p=>p.name==="Großer Tiergarten").map(region);
const lawn = (x:number,z:number)=>lawns.some(p=>p.contains(x,z));
const rows:number[][]=[];
function add(style:number,x:number,y:number,z:number,angle=0,attribute=0) {
  const row=[style,Math.round(x*100),Math.round(y*1000),Math.round(z*100),Math.round(angle*100),attribute];
  if(!row.every(Number.isSafeInteger)) throw Error(JSON.stringify(row));
  rows.push(row);
}
// Trace both the outer bank and islands. An offset must point into the actual
// rendered polygon. Reserve a margin for the tuft, including its outlying leaves.
function fringe(p:SurfacePolygon,style:number,spacing:number) {
  const {rings,contains}=region(p);
  const water=style<=1, level = naturalWaterLevel(p,ground.water_top_y_m+5.35,at);
  for(const ring of rings) {
    let next=spacing*.33;
    for(let i=0;i<ring.length;i++) {
      const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length];
      const len=Math.hypot(u-x,v-z);
      if(!len) continue;
      const a=(u-x)/len,b=(v-z)/len;
      for(;next<len;next+=spacing*(.8+.1*(i%5))) {
        for(const side of [-1,1]) {
          const offset = (style===1?.44:.97)*side;
          const cx=x+a*next-b*offset,cz=z+b*next+a*offset;
          const margin=style===1?.28:.68;
          if (!contains(cx,cz)||!contains(cx+margin,cz)||!contains(cx-margin,cz)||!contains(cx,cz+margin)||!contains(cx,cz-margin)) continue;
          if(water && at(cx,cz)>level+.02) continue;
          add(style,cx,water?level:at(cx,cz),cz,Math.atan2(b*side,a*side),i%7);
          break;
        }
      }
      next-=len;
    }
  }
}
for(const i of [7,17,18,19,21,25,28,29,30,32,33,36,38,40,44,45,49,52,55,58,69,77,82,85,86,89,94,116,124,139]) {
  const p=surfaces.water[i];
  if(p.kind!=="pond")throw Error("Check pond "+i);
  fringe(p,0,20);
}
for (const p of surfaces.water) if(p.kind==="stream") fringe(p,1,5);
for(const [i,name,style] of [[1060,"Fuchsiengarten",2],[441,"Steppengarten",3],[1856,"Lesegarten",4],[2077,"Englischer Garten",5],[2091,"Englischer Garten",5],[2076,"Urgarten",6]] as const) {
  const p=surfaces.parks[i];
  if(p.name!==name)throw Error("Check garden "+i+" "+p.name);
  fringe(p,style,2.1);
}
// Follow the actual ribbon's left or right edge between junctions. Keep only
// ground-supported edges and avoid paved routes, bridges, steps and roads.
const terrain = createCoreParkPathTerrainSampler(at);
for (const p of park.paths as ParkPath[]) {
  if(!p.w||!p.m||!"cefgs".includes(p.m)||p.kind!=="footway"||!p.points.some(([x,,z])=>lawn(x,z)))continue;
  const g=createPathGeometry([p],p.w/100,terrain);
  const pts=g.getAttribute("position");
  let along=0,next=12;
  for(let i=2;i<pts.count-4;i+=2) {
    const side=(i>>1)%2,k=i+side,j=i+1-side;
    const dx=pts.getX(k)-pts.getX(j),dz=pts.getZ(k)-pts.getZ(j);
    const len=Math.hypot(dx,dz);
    along+=Math.hypot(pts.getX(k)-pts.getX(k-2),pts.getZ(k)-pts.getZ(k-2));
    if(along<next||len<1||len>p.w*.0105)continue;
    next=along+39;
    const x=pts.getX(k)+dx*.67/len,z=pts.getZ(k)+dz*.67/len,y=at(x,z);
    if(lawn(x,z)&&Math.abs(pts.getY(k)-y)<.42) add(7,x,y,z,Math.atan2(-dx,dz),i%7);
  }
  g.dispose();
}
const mature = new Set<string>();
for (const tree of park.trees.sort((a,b)=>b.tr-a.tr)) {
  const [x,y,z]=tree.position,key=Math.floor(x/90)+","+Math.floor(z/90);
  if(tree.s!==0||tree.h<10||tree.cr<4||tree.tr<.34||mature.has(key)||!lawn(x,z)||Math.hypot(x+275,z-155)<3) continue;
  mature.add(key);
  add(8,x,y,z,tree.v,Math.round(1000*tree.tr));
}
for(const [index,id] of ["276952597","276952883","278731128"].entries()) {
  const mon=street.monuments.find(m=>m.osm_key==="node/"+id);
  const x=mon.x_dm/10,z=mon.z_dm/10;
  add(9+index,x,block(x,z)!,z);
}
const out=JSON.stringify(rows)+"\n";
console.log(rows.slice(-3),rows.length,out.length,Array.from({length:12},(_,i)=>rows.filter(r=>r[0]===i).length));
await Bun.write("src/data/tiergartenLandscapeV414.json",out);
