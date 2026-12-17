import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, ShapeUtils, Vector2,
} from "three";
import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { civicBanksV406 } from "./civicBanksV406";
import { bindCivicFacadesV406 } from "./civicFacadesV406";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { yieldSurroundingTask } from "./surroundingTaskYield";
import type { SurroundingChunkGeometry, SurroundingNavigation } from "./SurroundingCityGeometry";

type Face = number[][][];
type Body = [string,number,number,number,number,Face[],Face[],Face[]?,Face[]?];
type Site = [number,number,Body[],[number,Face][]];
const groundY = 3;
const walls = [
  [0xdad7ce], [0xe8e5d9,0xcacfc8,0xe5dfcf], [0xcca585,0xd3c2a7,0xb38a71],
  [0xe3ceb2,0xd8c6ae,0xe3dbc6,0xc08768], [0xc08364,0xd4b89d,0xc8afa0,0xcca782],
  [0xd9cdb7,0xe4d6c6], [0xddd8cc,0xc9d1c9],
];
const roofs = [0x899190,0x8e9694,0x806964,0x93746a,0x776a65,0x817872,0x7d9191];
const yard = [new Color(0xbab5a8),new Color(0xa6b58c)];

function unpack(encoded: string): Site {
  const zip = decodeBase64Bytes(encoded);
  try {
    if (zip.length < 18) throw Error("Truncated institution data");
    const size = new DataView(zip.buffer,zip.byteOffset,zip.length).getUint32(zip.length-4,true);
    if (!size || size > 1_048_576) throw Error("Invalid institution data size");
    const output = new Uint8Array(size);
    const raw = gunzipSync(zip,{out:output});
    if (raw.length !== size) throw Error("Incomplete institution data");
    return JSON.parse(new TextDecoder().decode(raw));
  } finally { releaseScratchBuffer(zip.buffer); }
}

export async function buildInstitutionsV406(
  entry: SurroundingChunkGeometry, id: string, bank: number, native: boolean, signal: AbortSignal,
) {
  signal.throwIfAborted();
  const data = (await civicBanksV406[bank]()).default;
  signal.throwIfAborted();
  const [ox,oz,bodies,pads] = unpack(data[id]);
  const positions:number[] = [], colors:number[] = [], panels:number[] = [], indices:number[] = [];
  const nav:SurroundingNavigation = {groundY,ground:[],buildings:[],water:[]};
  const outline = (p:Face) => {
    const rings = p.map(r => {
      const pairs = r.map(([x,z]) => [ox+x/100-entry.origin[0],oz+z/100-entry.origin[2]]);
      return [...pairs,pairs[0]];
    });
    return {ring:rings[0],holes:rings.slice(1)};
  };
  // Coordinates in a packet are integer cm, including every hole in the
  // measured surfaces. Project walls onto their own horizontal tangent.
  function face(p:Face, paint:Color, kind:number, height:number, wall:boolean, roof?:number[][][]) {
    const pts = p[0];
    if (!pts || pts.length < 3) return;
    let dx=0, dz=0, width=0, top=0, bottom=Infinity;
    if (wall) {
      for (let i=0;i<pts.length;i++) {
        const a = pts[i], b = pts[(i+1)%pts.length];
        const d = Math.hypot(b[0]-a[0],b[1]-a[1]);
        if (d>width) { width=d; dx=(b[0]-a[0])/d; dz=(b[1]-a[1])/d; }
        top=Math.max(top,a[2]); bottom=Math.min(bottom,a[2]);
      }
      if (!width || top===bottom) return;
    }
    const project = ([x,z,h]:number[]) => wall ?
      new Vector2(dx*(x-pts[0][0])+dz*(z-pts[0][1]),h) : new Vector2(x,z);
    const plane: Vector2[][] = [], ordered: number[][] = [];
    let left=Infinity, right=-Infinity;
    for (const ring of p) {
      const points:Vector2[] = [];
      for (const point of ring) {
        const v=project(point);
        if (points.length && points[points.length-1].equals(v)) continue;
        points.push(v); ordered.push(point);
        if (wall) { left=Math.min(left,v.x); right=Math.max(right,v.x); }
      }
      if (points.length>1 && points[0].equals(points[points.length-1])) {
        points.pop(); ordered.pop();
      }
      if (points.length<3) {
        ordered.length-=points.length;
        if (!plane.length) return;
      } else plane.push(points);
    }
    const triangles = ShapeUtils.triangulateShape(plane[0],plane.slice(1));
    if (!triangles.length) return;
    const start=positions.length/3, span=right-left;
    const facade=wall && span>184 && top-bottom>248 ? kind : 0;
    const floors=Math.max(1,Math.round((top-bottom)/(kind===4 ? 1060 : kind===6 ? 680 : 350)));
    const bays=Math.max(1,Math.round(span/(kind===4 ? 437 : 315)));
    const tone=wall ? .79+.16*Math.abs(dx)+.035*dz : 1;
    for (const [x,z,y=height] of ordered) {
      positions.push(ox+x/100,groundY+y/100,oz+z/100);
      colors.push(Math.round(255*paint.r*tone),Math.round(255*paint.g*tone),Math.round(255*paint.b*tone));
      if (facade) panels.push(((x-pts[0][0])*dx+(z-pts[0][1])*dz-left)*bays/span,
        (y-bottom)*floors/(top-bottom),facade);
      else if (!wall && height) panels.push(x/100,z/100,-1);
      else panels.push(0,0,0);
    }
    for (const [a,b,c] of triangles) {
      indices.push(start+c,start+b,start+a);
      if (roof) roof.push([a,b,c].map(i=>[ox+ordered[i][0]/100-entry.origin[0],
        ordered[i][2]/100,oz+ordered[i][1]/100-entry.origin[2]]));
    }
  }

  for (const [kind,p] of pads) {
    face(p,yard[kind],0,0,false);
    nav.ground.push(outline(p));
  }
  let deadline = performance.now()+4;
  for (const [sourceId,kind,cm,wallColor,roofColor,drawn,cardinal,sides,caps] of bodies) {
    let seed=0;
    for (let i=0;i<sourceId.length;i++) seed=(seed*31+sourceId.charCodeAt(i))>>>0;
    const paint = new Color(wallColor || walls[kind][seed%walls[kind].length]);
    const roof = new Color(roofColor || roofs[kind]);
    const height=native ? Math.max(1,Math.round(cm/100)) : cm/100;
    const polygons=native ? cardinal : drawn;
    const measured=!native && sides && caps;
    const roofTriangles:number[][][]=[];
    if (measured) {
      for (const p of sides) face(p,paint,kind,cm,true);
      for (const p of caps) face(p,roof,0,cm,false,roofTriangles);
    }
    for (const p of polygons) {
      nav.buildings.push({...outline(p),sourceId,height,minHeight:0,
        ...(roofTriangles.length ? {roofTriangles} : {})});
      if (measured) continue;
      face(p,roof,0,height*100,false);
      for (const ring of p) {
        for (let i=0;i<ring.length;i++) {
          const a=ring[i], b=ring[(i+1)%ring.length];
          face([[[...a,0],[...b,0],[...b,height*100],[...a,height*100]]],paint,kind,height*100,true);
        }
      }
    }
    if (performance.now()>deadline) {
      await yieldSurroundingTask();
      signal.throwIfAborted();
      deadline=performance.now()+4;
    }
  }
  signal.throwIfAborted();
  const geometry=new BufferGeometry();
  geometry.setAttribute("position",new BufferAttribute(new Float32Array(positions),3));
  geometry.setAttribute("color",new BufferAttribute(new Uint8Array(colors),3,true));
  geometry.setAttribute("civicPanel",new BufferAttribute(new Float32Array(panels),3));
  geometry.setIndex(indices);
  const night=new MeshStandardMaterial({vertexColors:true,roughness:.93,flatShading:true,side:DoubleSide});
  const day=native ? night : new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
  bindCivicFacadesV406(day,false);
  if (!native) bindCivicFacadesV406(night,false);
  const body=new Mesh(geometry,day);
  body.name="Berlin · Schulen, Kliniken und öffentliche Bauten";
  body.userData.dayMaterial=day;
  body.userData.nightMaterial=night;
  entry.nav=nav;
  attachWorldSpaceDetail(entry,body);
}
