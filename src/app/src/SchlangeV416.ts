import { Uint8BufferAttribute } from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import type { SurroundingChunkGeometry, SurroundingNavigation } from "./SurroundingCityGeometry";

// Mid-points between the former A104 carriageways, with the breaks between
// the seven stepped houses read from the 2025 orthophoto. See schlange-v416.md.
type Point = [number, number];
const axis: Point[] = [
  [-4500,4702], [-4502.5,4742], [-4505,4784], [-4508.6,4845],
  [-4514.4,4906], [-4520.9,4965], [-4528.7,5027], [-4533.55,5069],
  [-4540.8,5132], [-4544.8,5193], [-4541.7,5253], [-4536.25,5298], [-4527.7,5339],
];
const north = "OSM-way-35141584", south = "OSM-way-223390882";
const ivory = 0xf3eddd, pearl = 0xdcd9cc, shadow = 0x645f55, zinc = 0x89928d;
const glass = [0x47616d, 0x5d7279, 0x394d55, 0x778686];
const concrete = 0xb7b5ab, asphalt = 0x43484b;

export async function attachSchlangeV416(
  entry: SurroundingChunkGeometry, native: boolean, signal: AbortSignal,
) {
  signal.throwIfAborted();
  const rows: number[][] = [];
  const nav: SurroundingNavigation = {groundY: 3, ground: [], buildings: [], water: []};
  let deadline = performance.now() + 4;

  // One local frame per bend. In the block version every frame is instead
  // cardinal and uses the projected north-south span between the same stations.
  function frame(a: Point, b: Point) {
    const cx = (a[0]+b[0])/2, cz = (a[1]+b[1])/2;
    const dx = native ? 0 : b[0]-a[0], dz = b[1]-a[1];
    const angle = Math.atan2(dx, dz), length = Math.hypot(dx, dz);
    const sin = dx/length, cos = dz/length;
    function at(u: number, v: number): Point {
      return [cx+u*cos+v*sin, cz-u*sin+v*cos];
    }
    function box(u: number, y: number, v: number, w: number, h: number,
      d: number, paint: number, sourceId?: string) {
      const [x,z] = at(u,v);
      rows.push(native ? [x,y,z,w,h,d,paint] : [x,y,z,w,h,d,angle,paint]);
      if (sourceId) {
        const ring = [[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([i,j]) => {
          const [px,pz] = at(u+i*w/2,v+j*d/2);
          return [px-entry.origin[0],pz-entry.origin[2]];
        });
        nav.buildings.push({ring, holes: [], sourceId, height: y+h/2-nav.groundY,
          minHeight: y-h/2-nav.groundY});
      }
    }
    return {box,length};
  }

  for (let i=0; i<axis.length-1; i++) {
    if (performance.now() > deadline) {
      await yieldSurroundingTask();
      signal.throwIfAborted();
      deadline = performance.now() + 4;
    }
    const {box,length} = frame(axis[i],axis[i+1]);
    const exposed = i===0 || i===11;
    const cross = i===6;
    const house = i>=2 && i<=9 && !cross;
    const tunnel = i<6 ? "OSM-way-22027807" : "OSM-way-1222970263";
    // The existing southern podium is retained up to Y=12. The two tubes
    // sit on their own elevated slab, clear of the Wiesbadener Straße crossing.
    const delta = i%2 ? .014 : 0;
    box(0,11.8+delta,0,34,.96,length+1.6,concrete,tunnel);
    for (const sign of [-1,1]) {
      box(sign*8.55,12.32+delta,0,15.7,.12,length+1.4,asphalt);
      for (const line of [2.4,14.7]) box(sign*line,12.41+delta,0,.15,.035,length+1.3,pearl);
      for (let j=0; j<6; j++) for (const line of [6.5,10.6]) {
        box(sign*line,12.41,(j-2.5)*length/6,.14,.045,3.8,ivory);
      }
      if (!exposed) {
        box(sign*16.57,15.53,0,.82,6.34,length,shadow,tunnel);
        box(sign*15.65,12.61,0,1.05,.51,length,pearl);
        box(sign*10,18.13,0,.29,.12,length-.35,0xf5dfaa);
      } else {
        box(sign*16.46,12.99,0,.76,1.48,length,pearl);
      }
    }
    box(0,exposed ? 12.95 : 15.53,0,1.17,exposed ? 1.4 : 6.34,length,concrete,tunnel);
    if (exposed) {
      for (const s of [-1,1]) {
        box(s*8.5,7.17,0,1.8,8.34,length,concrete,tunnel);
        // No vehicular access to the former motorway during renovation.
        box(s*8.5,13.07,i===0 ? length*.35 : -length*.35,14,1.15,.42,ivory);
        for (let stripe=-6;stripe<=6;stripe+=2)
          box(s*8.5+stripe,13.07,i===0 ? length*.35 : -length*.35,.91,.94,.46,0xb64c35);
      }
      continue;
    }
    box(0,18.79+delta,0,34.2,.96,length+1.6,pearl,tunnel);
    if (i===1 || i===10) {
      // A recessed signal over each closed lane and a metal portal edge.
      const outward = i===1 ? -1 : 1;
      const front = outward*(length/2-.26);
      box(0,18.48,front,33.94,.37,.31,zinc);
      for (const sign of [-1,1]) for (const lane of [4.45,8.55,12.65]) {
        box(sign*lane,17.92,front,1.66,.86,.27,0x293535);
        box(sign*lane,17.92,front+outward*.16,.89,.23,.09,0xca4731);
      }
    }
    if (!house) {
      for (const sign of [-1,1]) {
        box(sign*8.45,19.36+delta,0,15.72,.17,length-.3,ivory);
        if (cross) box(sign*14.35,7.15,sign*14,2.4,8.3,2.3,concrete,tunnel);
      }
      continue;
    }

    const source = i<6 ? north : south;
    const run = length-4.1, bay = (run-.9)/9;
    // Five lower levels flank the carriageways. Six receding levels and
    // a three-storey crown complete the fourteen mapped storeys.
    for (const side of [-1,1]) {
      box(side*23.22,11.16,0,12.22,16.32,run,pearl,source);
      box(side*29.39,4.63,0,.17,3.18,run-.34,shadow);
      for (let n=-4;n<=4;n++) {
        box(side*29.66,4.65,n*bay,.68,3.3,.57,ivory);
      }
    }
    for (let floor=1; floor<14; floor++) {
      const step = Math.min(7,Math.max(0,floor-4));
      const half = 29.33-step*3.13;
      const y = floor<5 ? 3+floor*3.264 : 19.32+(floor-5)*2.91;
      const h = floor<5 ? 3.264 : 2.91;
      if (floor>=5) box(0,y+h/2,0,2*half,h,run,pearl,source);
      for (const side of [-1,1]) {
        const terrace = floor>=5 && floor<=11;
        const lip = terrace ? 3.09 : .89;
        box(side*(half+.07),y+h*.52,0,.16,h*.75,run-.5,shadow);
        box(side*(half+lip/2),y+.116,0,lip,.217,run+.12,concrete);
        box(side*(half+lip-.1),y+.62,0,.20,.88,run+.1,ivory);
        box(side*(half+lip-.1),y+1.14,0,.13,.073,run+.04,0x535f5b);
        for (let j=-4; j<=4; j++) {
          const v = j*bay;
          box(side*(half+.175),y+1.58,v,.082,1.96,bay-.34,glass[(j+floor*3+i)&3]);
          box(side*(half+.24),y+1.58,v-.61,.09,2.0,.14,ivory);
          if (j<4) {
            box(side*(half+lip*.48),y+1.35,v+bay*.5,lip*.96,2.35,.2,ivory);
          }
          if (terrace && (j+2*floor+i)%4===0) {
            box(side*(half+lip-.49),y+1.07,v,.47,.42,2.8,0x8c6750);
            box(side*(half+lip-.49),y+1.39,v,.59,.32,2.64,0x607448);
          }
        }
      }
      // Glazed slots in the concrete end screens are visible from the portals.
      if (floor>=5) for (const side of [-1,1]) {
        const external = side<0 ? i===2 || i===7 : i===5 || i===9;
        if (external) {
          box(0,y+.11,side*(run/2+.033),2*half-.3,.102,.088,concrete);
        }
        for (const s of [-1,1]) {
          box(s*(half-2.02),y+1.64,side*(run/2+.065),2.72,1.65,.16,glass[2]);
          if (external) box(s*(half-2.36),y+1.64,side*(run/2+.17),.106,1.69,.09,ivory);
        }
      }
    }
    box(0,45.68,0,15.16,.33,run+.18,ivory);
    box(0,45.92,0,13.96,.21,run-.69,zinc);
    for (let j=-2;j<=2;j++) {
      box(0,46.54,j*8.62,6.84,1.13,4.68,pearl);
      box(0,47.23,j*8.62,5.98,.31,3.87,0x717977);
      box(0,47.45,j*8.62,3.32,.19,2.14,glass[1]);
    }
    // Tall lift housings separate the stepped sections. End towers face
    // the two portals and the open bridge over the cross street.
    for (const end of i===5 || i===9 ? [-1,1] : [-1]) {
      const v = end*length/2;
      box(0,34.14,v,7.36,29.72,6.33,ivory,source);
      for (const side of [-1,1]) {
        box(side*3.74,33.23,v,.19,26.35,2.66,glass[2]);
        box(side*21.82,12.13,v,8.91,18.26,5.68,concrete,source);
        box(side*21.82,21.43,v,8.28,.47,5.15,zinc);
      }
      box(0,48.92,v,7.75,.16,6.72,zinc);
      if (end===1 || i===2 || i===7) {
        const front = v+end*3.18;
        for (let k=0;k<10;k++) box(0,19.5+k*2.91,front,7.32,.081,.075,concrete);
        for (const s of [-1,1]) {
          box(s*2.94,34.06,front,.16,29.3,.118,zinc);
          box(s*21.82,17.72,v+end*2.86,5.51,2.4,.15,shadow);
          for (let k=0;k<5;k++) box(s*21.82,16.79+k*.46,v+end*2.96,5.6,.18,.18,zinc);
          box(s*21.82,5.24,v+end*2.88,3.54,4.32,.15,0x626e70);
          box(s*21.82,5.24,v+end*3,.11,4.36,.1,pearl);
          box(s*21.82,7.56,v+end*3.28,4.18,.27,1.04,ivory);
        }
      }
    }
  }

  signal.throwIfAborted();
  const mesh = justicePalaceV183Boxes(rows,native);
  const normal = mesh.geometry.attributes.normal;
  const shade = new Uint8Array(normal.count*3);
  for (let i=0;i<normal.count;i++) {
    const light = 210+43*normal.getY(i)-29*normal.getX(i)+15*normal.getZ(i);
    shade.fill(light,3*i,3*i+3);
  }
  mesh.geometry.setAttribute("color",new Uint8BufferAttribute(shade,3,true));
  mesh.userData.dayMaterial.vertexColors = mesh.userData.nightMaterial.vertexColors = true;
  mesh.name = "Schlange · Autobahnüberbauung Schlangenbader Straße";
  entry.nav = nav;
  attachWorldSpaceDetail(entry,mesh);
}
