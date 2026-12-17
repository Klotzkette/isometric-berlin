import {
  CylinderGeometry, Group, IcosahedronGeometry, Uint8BufferAttribute,
} from "three";
import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { terrainGroundAt } from "./weinbergTerrainV176";
import { coreParkReliefContains, parkReliefAt } from "./parkReliefV182";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

const NAMES = ["Hedge", "Column", "Pump", "Shrub", "Bike", "Wall", "Railing", "Planter"];
const PAPER = [0x965340,0x437993,0xe9bb60,0x829e86,0xd78e71,0xe2d6be];
const LEAVES = [0x668247,0x4a703f,0x679050,0x738937,0x50724c,0x718c5e];
const BLACK = 0x273432, VERDIGRIS = 0x42635e, CAP = 0xc3b9a2;
const SILVER = 0x899798, GRANITE = 0x79796e;

/** One instance batch per primitive. The turned metal and irregular foliage
 * use the same material families as the street boxes, with a little modelled
 * daylight on each face. Native builds independent cardinal runs instead. */
function addBatch(parent: Group, rows: number[][], kind: string, native: boolean) {
  if (!rows.length) return;
  const mesh = justicePalaceV183Boxes(rows,native);
  if (kind !== "blocks") {
    mesh.geometry.dispose();
    mesh.geometry = kind === "leaves" ? new IcosahedronGeometry(.5)
      : new CylinderGeometry(.5,.5,1,12);
    mesh.geometry.deleteAttribute("uv");
    // All primitives fit inside the unit cube used by the instance bounds.
  }
  const normals = mesh.geometry.attributes.normal;
  const shading = new Uint8Array(normals.count*3);
  for (let i=0;i<normals.count;i++) {
    const shade = .8 + .16*normals.getY(i) - .12*normals.getX(i) + .08*normals.getZ(i);
    shading.fill(Math.min(255,Math.round(shade*255)),i*3,i*3+3);
  }
  mesh.geometry.setAttribute("color",new Uint8BufferAttribute(shading,3,true));
  mesh.userData.dayMaterial.vertexColors = true;
  mesh.userData.nightMaterial.vertexColors = true;
  mesh.name = "Berliner Stadtbild · " + kind;
  parent.add(mesh);
}

export function buildBoroughsV409(entry:SurroundingChunkGeometry,id:string,native:boolean,packed:string) {
  const decoded = gunzipSync(decodeBase64Bytes(packed));
  const rows:number[][] = JSON.parse(new TextDecoder().decode(decoded));
  const group = new Group();
  const boxes:number[][]=[],round:number[][]=[],leaves:number[][]=[];
  const counts = Array(NAMES.length).fill(0) as number[];
  const {origin} = entry;
  group.name = id;
  group.userData = {boroughsV409: true, counts, textureFree:true, blockNative:native, keepInMinecraft:native};

  const box = (x:number,y:number,z:number,w:number,h:number,d:number,tone:number,yaw=0) =>
    boxes.push(native ? [x,y,z,w,h,d,tone] : [x,y,z,w,h,d,yaw,tone]);
  function barrel(x:number,y:number,z:number,diameter:number,h:number,tone:number) {
    if (native) {
      // The stepped shoulders keep a near-circular footprint at street scale.
      if (diameter < .36) box(x,y,z,diameter,h,diameter,tone);
      else {
        box(x,y,z,diameter,h,.56*diameter,tone);
        for (const sign of [-1,1]) box(x,y,z+sign*.39*diameter,.65*diameter,h,.22*diameter,tone);
      }
    } else round.push([x,y,z,diameter,h,diameter,0,tone]);
  }
  function leaf(x:number,y:number,z:number,w:number,h:number,d:number,tone:number) {
    if (native) box(x,y,z,w,h,d,tone);
    else leaves.push([x,y,z,w,h,d,0,tone]);
  }
  function obstacle(ix:number,x:number,z:number,y:number,w:number,h:number,d:number,a=0) {
    const c=Math.cos(a),s=Math.sin(a);
    const corner=(u:number,v:number)=>[x-origin[0]+u*w*c-v*d*s,z-origin[2]+u*w*s+v*d*c];
    const ring=[corner(-.5,-.5),corner(.5,-.5),corner(.5,.5),corner(-.5,.5)];
    ring.push(ring[0]);
    entry.nav.buildings.push({sourceId:id+"-"+ix,ring,holes:[],height:h,minHeight:0,groundOffset:y-entry.nav.groundY});
  }

  for (let i=0;i<rows.length;i++) {
    const [kind,px,pz,drawnHeight,nativeHeight,p,q,r,hcm,variant] = rows[i];
    const x=px*.01,z=pz*.01;
    const floor = (native ? nativeHeight : drawnHeight)*.01;
    const y = !floor ? terrainGroundAt(x,z,3,native) :
      coreParkReliefContains(x,z) ? parkReliefAt(x,z,floor,native) : floor;
    const tint = Math.abs(px*17+pz*7)%6;
    counts[kind]++;
    if (kind===1) {
      // Litfaßsäule. A plinth, turned rim and paper panels without advertising copy.
      const iron = p ? VERDIGRIS : BLACK;
      barrel(x,y+.21,z,1.26,.78,GRANITE);
      barrel(x,y+.29,z,1.31,.064,iron);
      barrel(x,y+.6,z,1.29,.12,iron);
      barrel(x,y+1.89,z,1.16,2.48,0xe5dfcf);
      barrel(x,y+3.16,z,1.27,.14,iron);
      barrel(x,y+3.30,z,1.38,.14,iron);
      barrel(x,y+3.46,z,1.12,.18,iron);
      barrel(x,y+3.36,z,1.4,.034,CAP);
      barrel(x,y+3.60,z,.8,.10,iron);
      barrel(x,y+3.72,z,.36,.15,iron);
      const n = native ? 4 : 12;
      for (let j=0;j<n;j++) {
        const a = (j+(native?0:.5))*Math.PI*2/n;
        const radius=native ? .585 : .565;
        const u=x+Math.sin(a)*radius,v=z+Math.cos(a)*radius;
        const side=native&&j%2;
        for (let level=0;level<2;level++) {
          const ink=PAPER[(tint+level*3+(native?j:Math.floor(j/3)))%PAPER.length];
          const width=native ? .61 : .297;
          const middle=y+1.26+1.16*level;
          box(u,middle,v,side ? .026 : width,1.10,side?width:.026,ink,a);
          // Abstract unlettered paste-ups wrap along the twelve actual facets.
          const page=(tint+(native ? j : Math.floor(j/3))+level)%3;
          const stripe=page===1?BLACK:0xeee7d6;
          const sx=u+.018*Math.sin(a),sz=v+.018*Math.cos(a);
          box(sx,middle+(page===0?-.41:.35),sz,side ? .018 : width,page===2 ? .18 : .09,side?width:.018,stripe,a);
          if(native || j%3===1) {
            const bar=native ? .39 : .237;
            box(sx,middle-.02,sz,side ? .018 : bar,.31,side?bar:.018,PAPER[(tint+level+2)%6],a);
            box(sx,middle-.25,sz,side ? .018 : bar,.044,side?bar:.018,stripe,a);
          }
        }
      }
      obstacle(i,x,z,y,1.18,3.8,1.18);
    } else if (kind===2) {
      // Hand pump, with a model-specific head and sleeve. No operation implied.
      const ornate=p===1, diameter=ornate ? .36 : p===2 ? .18 : .24;
      const top=ornate?2.16:p===2?1.79:1.88;
      barrel(x,y+.14,z,diameter+.14,.54,q);
      barrel(x,y+top*.5,z,diameter,top,q);
      barrel(x,y+.95,z,diameter+.06,.13,q);
      barrel(x,y+.37,z,diameter+.155,.052,BLACK);
      barrel(x,y+top-.025,z,diameter+.12,.064,BLACK);
      barrel(x,y+top-.16,z,diameter+.09,.24,q);
      if (ornate) {
        for (const l of [.47,.58,1.46,1.58]) barrel(x,y+l,z,.41,.055,VERDIGRIS);
        for (const sign of [-1,1]) {
          box(x,y+1.23,z+sign*.181,.145,.22,.025,BLACK);
          box(x,y+1.23,z+sign*.198,.103,.17,.018,0xa18b69);
        }
        barrel(x,y+top+.03,z,.29,.12,q);
        barrel(x,y+top+.14,z,.14,.12,q);
      } else if (p===3) box(x,y+top,z,.3,.16,.3,q);
      box(x-.23,y+.96,z,.45,.095,.105,q);
      box(x-.43,y+.90,z,.085,.14,.105,q);
      box(x+.25,y+top-.18,z,.5,.075,.075,q);
      box(x+.46,y+top-.63,z,.06,.93,.055,q);
      box(x+.46,y+top-.2,z,.088,.09,.13,BLACK);
      box(x+.46,y+top-.2,z,.051,.056,.145,CAP);
      barrel(x+.46,y+top-1.11,z,.11,.14,BLACK);
      obstacle(i,x,z,y,diameter+.08,top,.3);
    } else if (kind===3||kind===7) {
      if (kind===7) {
        box(x,y+.23,z,.86,.68,.86,0x99978b);
        box(x,y+.58,z,.92,.11,.92,CAP);
        box(x,y+.64,z,.79,.03,.79,0x69543e);
        obstacle(i,x,z,y,.86,.65,.86);
      }
      const lift=kind===7 ? .57 : 0,scale=kind===7 ? .64 : 1;
      leaf(x,y+lift+.34*scale,z,1.18*scale,1.04*scale,1.13*scale,LEAVES[tint]);
      leaf(x+.22*scale,y+lift+.65*scale,z-.17*scale,.9*scale,.88*scale,.84*scale,LEAVES[(tint+2)%6]);
    } else if (kind===4) {
      const len=Math.hypot(p,q),s=q/len,c=p/len;
      const a=-Math.atan2(q,p);
      for (let j=0;j<r;j++) {
        const d=((j+.5)/r-.5)*.01, u=x+p*d,v=z+q*d;
        for (const sign of [-1,1]) barrel(u-.38*s*sign,y+.41,v+.38*c*sign,.056,1.10,SILVER);
        if (!native) box(u,y+.96,v,.061,.061,.81,SILVER,a);
        else {
          // A stepped cardinal top that follows the original two anchors.
          const n=Math.ceil(Math.max(Math.abs(s),Math.abs(c))*5);
          for (let k=0;k<n;k++) {
            const offset=((k+.5)/n-.5)*.76;
            box(u-offset*s,y+.96,v+offset*c,.06+.76*Math.abs(s)/n,.065,.06+.76*Math.abs(c)/n,SILVER);
          }
        }
      }
    } else {
      const len=.01*Math.hypot(p,q), height=hcm*.01, width=r*.01;
      const angle=Math.atan2(q,p), c=Math.cos(angle),s=Math.sin(angle);
      const horizontal=Math.abs(c)>=Math.abs(s);
      // Posts and individual bars retain the mapped tangent. In Native, split
      // the continuous rails into cardinal blocks inside the mapped clearance.
      const along=(offset:number,level:number,w:number,h:number,d:number,tone:number)=>{
        if (!native) return box(x+c*offset,y+level,z+s*offset,w,h,d,tone,-angle);
        const delta=Math.min(Math.abs(c),Math.abs(s)), span=Math.max(Math.abs(c),Math.abs(s));
        const count=Math.ceil(w*delta/.32)||1;
        const sx=span*w/count,sz=d+delta*w/count;
        for(let j=0;j<count;j++){
          const u=offset+((j+.5)/count-.5)*w;
          box(x+c*u,y+level,z+s*u,horizontal?sx:sz,h,horizontal?sz:sx,tone);
        }
      };
      if (kind===0) {
        const base=LEAVES[tint];
        along(0,.35*height-.055,len,.80*height+.15,width*.85,base);
        const n=Math.max(1,Math.ceil(len/Math.max(.28,width*.74)));
        for(let j=0;j<n;j++){
          const u=((j+.5)/n-.5)*len;
          const seed=Math.abs(Math.imul(31,px)+Math.imul(17,pz)+j*127);
          const center=height*(.60+.012*(seed%9));
          const spread=Math.min(width+.12,width*(1.02+.045*(seed%4)));
          leaf(x+c*u,y+center,z+s*u,spread,.67*height,spread,LEAVES[(tint+2+seed%3)%6]);
        }
      } else if(kind===5) {
        const tone=variant===1?0xa1644e:variant===2?0xc2ab91:0x958c7c;
        along(0,.5*height-.12,len,height+.12,width,tone);
        along(0,height-.06,len,.12,width+.06,variant===1?0x854d3d:CAP);
        along(0,.15,len,.34,width+.04,GRANITE);
      } else {
        const tone=variant?VERDIGRIS:0x505b5a;
        along(0,height-.05,len,.075,.09,tone);
        along(0,.28,len,.06,.075,tone);
        const posts=Math.ceil(len/2.1), slats=Math.ceil(len/(native ? .44 : .32));
        for (let j=0;j<posts;j++) {
          const u=(j/posts-.5)*len;
          along(u,height*.45,.09,height*1.16,.09,tone);
          if(variant) along(u,height*1.03,.13,.095,.13,VERDIGRIS);
        }
        for (let j=0;j<slats;j++) along(((j+.5)/slats-.5)*len,height*.5+.10,.035,height-.27,.045,tone);
      }
      obstacle(i,x,z,y,len,height,width,angle);
    }
  }
  addBatch(group,boxes,"blocks",native);
  addBatch(group,round,"metal",native);
  addBatch(group,leaves,"leaves",native);
  attachWorldSpaceDetail(entry,group);
}
