import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, ShapeUtils, Vector2,
} from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type Point = [number, number];
type Ring = Point[];
type Pose = [x: number, z: number, angle: number, length: number];
type Hall = [source: string, ring: Ring, height: number, empty: number, office: number, parent: string, lights: [number,number,number][]];
type Yard = {
  site: string; ground: Ring; grass: Ring[]; halls: [Hall[], Hall[]]; tracks: [string, Ring][];
  roads: Ring[]; buses: Pose[]; trams: Pose[];
};
type Cover = [ring: Ring, height: number, empty: number, parent: string];
type Roof = [source: string, driveways: number, profiles: [Cover, Cover], angle: number, pumps: Ring];
type Station = [source: string, x: number, z: number, color: number, mount: Point, roof: Roof | [], area: Ring];

const GROUND = 3;
const SILVER = 0xc3caca, GLASS = 0x294457, CREAM = 0xe7dcbf, WHITE = 0xf6f2e4;
const CHARCOAL = 0x202c33, TYRE = 0x152028, YELLOW = 0xf6bb14;

function edges(ring: Ring, closed: boolean, fn: (x: number, z: number, angle: number, length: number) => void) {
  for (let i = 0; i < ring.length - (closed ? 0 : 1); i++) {
    const [x,z] = ring[i], [u,v] = ring[(i+1)%ring.length];
    const length = Math.hypot(u-x,v-z);
    if (length > .01) fn((x+u)/2,(z+v)/2,Math.atan2(v-z,u-x),length);
  }
}

// All dimensions are metres above the district display plane. No extra texture,
// material per vehicle, or independent animation clock survives a stream visit.
export function addMobilityDetailsV406(
  entry: SurroundingChunkGeometry, id: string, data: unknown, native: boolean,
) {
  const mode = native ? 1 : 0;
  const rows: number[][] = [], vertices: number[] = [], colors: number[] = [];
  const color = new Color();
  const part = new Group();
  const sites: string[] = [];
  part.name = id;
  part.userData = { mobilityV406: true, sites, blockNative: native, keepInMinecraft: native, textureFree: true };
  entry.nav.groundY = GROUND;

  function local(ring: Ring) {
    return { ring: [...ring,ring[0]].map(([x,z]) => [x-entry.origin[0],z-entry.origin[2]]), holes: [] };
  }
  function obstacle(sourceId: string, ring: Ring, low: number, high: number) {
    entry.nav.buildings.push({ ...local(ring), height: high, minHeight: low, sourceId });
  }

  // Drawn uses the surveyed tangent. Native uses stepped cardinal runs, including
  // on long diagonals, without projecting local fixtures onto adjacent streets.
  function frame(x: number, z: number, a: number) {
    const c = Math.cos(a), s = Math.sin(a);
    function project(u: number, v: number): Point {
      return [x+u*c-v*s, z+u*s+v*c];
    }
    function box(u: number, y: number, v: number, w: number, h: number, d: number, hex: number) {
      const px = x+u*c-v*s, pz = z+u*s+v*c;
      if (!native) {
        rows.push([px,GROUND+y,pz,w,h,d,-a,hex]);
        return;
      }
      const horizontal = Math.abs(c) >= Math.abs(s);
      const n = Math.max(1, Math.ceil(w*Math.min(Math.abs(c),Math.abs(s))/(d < .5 ? .68 : .86)));
      const step = w/n;
      for (let i=0;i<n;i++) {
        const du = (i-(n-1)/2)*step;
        const along = step * (horizontal ? Math.abs(c) : Math.abs(s));
        const cross = d / Math.max(Math.abs(c),Math.abs(s));
        rows.push([px+du*c,GROUND+y,pz+du*s,horizontal ? along : cross,h,horizontal ? cross : along,hex]);
      }
    }
    function block(key: string, u: number, v: number, w: number, d: number, low: number, high: number) {
      obstacle(key, [project(u-w/2,v-d/2),project(u+w/2,v-d/2),project(u+w/2,v+d/2),project(u-w/2,v+d/2)],low,high);
    }
    return {box, block};
  }

  // Surveyed concave contours. Keep the two shipping representations separate.
  function solid(ring: Ring, low: number, high: number, wall: number, roof: number) {
    if (native) {
      const zs = ring.map(p=>p[1]), z0 = Math.min(...zs), z1 = Math.max(...zs);
      const n = Math.max(1,Math.ceil((z1-z0)/(high<.25 ? 1.3 : .5)));
      const step = (z1-z0)/n;
      for (let i=0;i<n;i++) {
        const z=z0+(i+.5)*step, cuts: number[]=[];
        for (let j=0;j<ring.length;j++) {
          const [x0,a]=ring[j],[x1,b]=ring[(j+1)%ring.length];
          if ((a>z)!==(b>z)) cuts.push(x0+(x1-x0)*(z-a)/(b-a));
        }
        cuts.sort((a,b)=>a-b);
        for (let j=1;j<cuts.length;j+=2) {
          const width=cuts[j]-cuts[j-1];
          if (width<.01) continue;
          const x=(cuts[j]+cuts[j-1])/2;
          const cap=(high-low)>.28 && wall!==roof ? .14 : 0;
          rows.push([x,GROUND+(high+low-cap)/2,z,width,high-low-cap,step,cap ? wall : roof]);
          if (cap) rows.push([x,GROUND+high-cap/2,z,width,cap,step,roof]);
        }
      }
      return;
    }
    const contour = ring.map(([x,z])=>new Vector2(x,z));
    const triangles = ShapeUtils.triangulateShape(contour,[]);
    const point = (index: number,y: number) => {
      vertices.push(ring[index][0],GROUND+y,ring[index][1]);
      colors.push(color.r,color.g,color.b);
    };
    color.setHex(roof);
    for (const [a,b,c] of triangles) { point(c,high);point(b,high);point(a,high); }
    color.setHex(wall);
    if (low>1) for (const [a,b,c] of triangles) { point(a,low);point(b,low);point(c,low); }
    for (let i=0;i<ring.length;i++) {
      const j=(i+1)%ring.length;
      point(i,low);point(j,low);point(i,high);point(j,low);point(j,high);point(i,high);
    }
  }

  function vehicle(site: string, pose: Pose, tram: boolean, index: number) {
    const [x,z,a,L] = pose, {box,block} = frame(x,z,a);
    const heritage = site==="w25358698";
    const paint = heritage ? 0xf1dfac : YELLOW;
    const decks = !tram && index%5===1 ? 2 : 1;
    const top = tram ? 3.32 : decks===2 ? 4.12 : 3.17;
    const sections = !tram ? 1 : L<20 || heritage ? 2 : 3;
    const width = tram ? 2.31 : 2.49;
    const key = site+(tram ? "-tram-" : "-bus-")+index;
    block(key,0,0,L,width,.14,top);
    if (!tram) {
      for (const sign of [-1,1]) {
        box(0,.122,sign*1.57,L+.59,.026,.13,WHITE);
        box(-L/2-.32,.121,sign*1.21,.13,.024,.72,WHITE);
      }
    }
    box(0,.47,0,L-.52,.46,width-.38,CHARCOAL);
    if (tram) box(0,1.9,0,L-.25,2.44,1.98,0x535f64);
    for (let section=0;section<sections;section++) {
      const mid = (section+.5)*L/sections-L/2, len = L/sections-(tram ? .48 : .12);
      const side = width/2;
      box(mid,1.03,0,len,.91,width,paint);
      box(mid,top-.24,0,len,.34,width,paint);
      box(mid,top-.05,0,len-.22,.13,width-.18,0xe5e4d6);
      box(mid,(top+1.05)/2,0,len-.06,top-1.42,width-.04,GLASS);
      const windows = Math.max(3,Math.round(len/1.76));
      for (const sign of [-1,1]) {
        const v=side*sign;
        box(mid,.74,v,len,.15,.07,heritage ? 0x903d2b : CHARCOAL);
        for (let j=1;j<windows;j++) {
          box(mid+len*(j/windows-.5), (top+1)/2, v, .103,top-1.47,.07,CHARCOAL);
        }
        if (decks===2) box(mid,2.48,v,len,.33,.09,paint);
        for (const end of [-1,1]) {
          const axle = mid+end*len*.31;
          box(axle,.55,v*.95,.83,.82,.22,TYRE);
          box(axle,.55,v*1.04,.45,.43,.09,SILVER);
        }
        if (tram || sign===1) for (const u of tram ? [mid] : [mid+len*.432,mid-.83]) {
          box(u,1.65,v,1.21,2.42,.09,CHARCOAL);
          box(u,1.79,v*1.045,.92,1.83,.045,0x426575);
          box(u,1.73,v*1.07,.064,2.04,.044,0xb6bbb2);
        }
      }
      box(mid-.1,top+.13,0,tram ? len*.61 : 3.3,.24,1.39,0x858f91);
      box(mid,top+.28,0,1.19,.08,1.14,0xbfc6bf);
    }
    for (const sign of [-1,1]) {
      box(sign*(L/2-.15),2.03,0,.24,1.47,width-.2,CHARCOAL);
      box(sign*(L/2-.03),2.01,0,.09,1.02,width-.37,0x355261);
      box(sign*(L/2-.02),2.65,0,.12,.1,.79,0xf5bd50);
      for (const v of [-.78,.78]) box(sign*(L/2-.06),1.01,v,.17,.18,.35,sign>0 ? WHITE : 0xbe3c32);
    }
    if (tram) {
      const u=L*.22;
      box(u,top+.33,0,2.14,.11,.58,TYRE);
      for (let j=0;j<5;j++) box(u+j*.18,top+.43+j*.13,0,.31,.16,.13,CHARCOAL);
      box(u+.88,top+1.04,0,.14,.12,1.59,TYRE);
    }
  }

  function yard(item: Yard) {
    const {site, ground, grass, tracks, roads, buses, trams} = item;
    sites.push(site);
    Object.assign(part.userData, { buses:buses.length, trams:trams.length, mappedTracks:tracks.length });
    const historic = ["w25358698","w110978811","w111488604","w51426530","w93126705"].includes(site);
    solid(ground,0,.063,0x939694,0xadaea8);
    entry.nav.ground.push(local(ground));
    for (const patch of grass) solid(patch,.063,.078,0x6d8b5a,0x819f67);
    for (const road of roads) edges(road,false,(x,z,a,L)=>{
      const {box}=frame(x,z,a);
      box(0,.082,0,L+.08,.028,4.35,0x838787);
      for (const side of [-1,1]) box(0,.102,2.1*side,L,.025,.11,0xe3debe);
    });
    for (const [,track] of tracks) edges(track,false,(x,z,a,L)=>{
      const {box}=frame(x,z,a);
      box(0,.112,0,L+.08,.03,2.44,0x7f7d71);
      for (const side of [-1,1]) box(0,.151,.718*side,L+.06,.062,native ? .3 : .14,0x3e474b);
      if (!native) {
        for (let i=0;i<Math.floor(L/1.45);i++) box(i*1.45+.7-L*.5,.132,0,.21,.023,2.1,0x61594c);
      }
    });
    for (const [key,ring,height,empty,office,,lights] of item.halls[mode]) {
      const wall = office ? 0xdec9a7 : historic ? 0xb37658 : 0xbec6c2;
      if (empty) {
        solid(ring,.015,height,wall,historic ? 0x706963 : 0x929d9e);
        obstacle(site+"-"+key,ring,0,height);
      }
      for (const [x,z,a] of lights) {
        const {box}=frame(x,z,a);
        box(0,height+.17,0,9,.36,2.8,0x5e6f73);
        box(0,height+.46,0,8.5,.27,2.38,0x9dbcc0);
        for (const offset of [-2.4,0,2.4]) box(offset,height+.55,0,.16,.17,2.42,0xd3dad4);
      }
      edges(ring,true,(x,z,a,L)=>{
        if (L<.3) return;
        const {box}=frame(x,z,a);
        box(0,height-.15,0,L+.1,.44,.46,historic ? CREAM : 0x52646b);
        if (L<1.6) return;
        const bays = Math.max(1,Math.floor(L/(office ? 3.04 : 5.2)));
        const floors = office ? Math.max(1,Math.floor(height/3.2)) : 1;
        const width=L/bays;
        for (let i=0;i<bays;i++) {
          const u=(i+.5)*width-L/2;
          const lintel=height-.72;
          const paneH = office ? 1.65 : Math.min(height*.32,2.8);
          for (let j=0;j<floors;j++) {
            const y=lintel-j*(height/floors)-paneH/2;
            box(u,y,0,width*.77,paneH,.36,(i+j)%3===1 ? 0x527483 : GLASS);
            box(u,y-paneH*.5,0,width*.81,.16,.44,CREAM);
            if (!office) box(u,y,0,.14,paneH,.43,SILVER);
          }
          if (!office) {
            box(u-width*.47,height*.49,0,.29,height*.94,.47,historic ? 0x8c4f39 : 0xd4d7cc);
            if (width>4.5 && height>=6.3 && (i%4===0 || historic)) {
              const h=Math.min(lintel-paneH-.37,4.1);
              box(u,h*.5+.14,0,width*.71,h,.34,historic ? 0x476762 : 0x647883);
              box(u,h*.5+.18,0,.09,h,.42,SILVER);
              box(u,h*.77,0,width*.64,.44,.4,0x263e48);
            }
          }
        }
      });
    }
    buses.forEach((v,i)=>vehicle(site,v,false,i));
    trams.forEach((v,i)=>vehicle(site,v,true,i));
  }

  function station([site,x,z,paint,mount,roof,area]: Station) {
    sites.push(site);
    if (area.length) {
      solid(area,0,.052,0xbfb9ad,0xbab9ad);
      entry.nav.ground.push(local(area));
    }
    if (!roof.length) {
      // A repeated pump pictogram marks the source point without claiming a
      // building, price panel, or passable overhang where evidence is missing.
      const {box}=frame(x,z,0);
      const h=mount[mode];
      box(0,h+1.52,0,.24,3.04,.24,0x586365);
      box(0,h+3.33,0,1.8,1.92,.34,paint);
      box(-.19,h+3.3,0,.71,1.22,.39,WHITE);
      box(-.19,h+3.52,0,.49,.42,.44,GLASS);
      box(-.18,h+2.72,0,.93,.12,.43,WHITE);
      box(.46,h+3.25,0,.12,.72,.4,WHITE);
      box(.3,h+2.96,0,.38,.12,.4,WHITE);
      return;
    }
    const [source,,profiles,angle,pumps]=roof;
    const [ring,top,empty]=profiles[mode];
    const bottom=top-.73;
    const key=site+"-"+source;
    if (empty) {
      solid(ring,.053,.092,0xada9a0,0xa9aaa4);
      entry.nav.ground.push(local(ring));
      solid(ring,bottom,top,0xe3e0d9,0xcaccc7);
      obstacle(key,ring,bottom,top);
    }
    edges(ring,true,(u,v,a,L)=>{
      const {box}=frame(u,v,a);
      box(0,top-.31,0,L+.06,.53,.26,paint);
      box(0,top-.62,0,L+.06,.12,.29,WHITE);
      box(0,top+.02,0,L+.1,.14,.33,SILVER);
      if (empty && L>5) box(0,bottom-.035,0,L-.54,.08,.23,0xfff8d7);
    });
    if (!empty) return;
    // At very narrow roofs an island would obstruct an observed driveway.
    // Use slender perimeter supports only in those cases.
    if (!pumps.length) {
      const sx = ring.reduce((v,p)=>v+p[0],0)/ring.length;
      const sz = ring.reduce((v,p)=>v+p[1],0)/ring.length;
      for (let i=0;i<ring.length;i++) {
        const [u,v]=ring[i], [u0,v0]=ring[(i+1)%ring.length];
        if (Math.hypot(u0-u,v0-v)<3.1) continue;
        const {box,block}=frame(u*.91+sx*.09,v*.91+sz*.09,angle);
        box(0,bottom/2,0,.32,bottom,.32,SILVER);
        block(key+"-post-"+i,0,0,.32,.32,0,bottom);
      }
    }
    for (let i=0;i<pumps.length;i++) {
      const [u,v]=pumps[i];
      const {box,block}=frame(u,v,angle);
      const prefix=key+"-island-"+i;
      box(0,.165,0,3.1,.19,1.29,0xe9ddd0);
      box(.69,bottom/2,0,.42,bottom,.46,0xc1c6c3);
      box(.69,bottom-.16,0,1.5,.33,.68,WHITE);
      box(.69,2.71,0,.5,.5,.52,paint);
      box(-.42,1.18,0,1.01,1.88,.63,0xecefe9);
      box(-.42,1.47,0,.91,.63,.7,CHARCOAL);
      box(-.42,1.59,0,.65,.16,.76,0x92babc);
      box(-.42,.61,0,1.05,.68,.67,paint);
      for (const side of [-1,1]) {
        box(-.42+side*.56,1.05,0,.095,1.44,.52,CHARCOAL);
        box(side*1.29,.57,0,.14,.71,.14,0xd5a339);
      }
      block(prefix,0,0,3.1,1.29,0,.26);
      block(prefix+"-pillar",.69,0,.42,.46,0,bottom);
      block(prefix+"-pump",-.42,0,1.2,.72,0,2.12);
    }
  }

  if (Array.isArray(data)) (data as Station[]).forEach(station);
  else yard(data as Yard);
  if (vertices.length) {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position",new Float32BufferAttribute(vertices,3));
    geometry.setAttribute("color",new Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    const day = new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
    const night = new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:.93});
    const shells = new Mesh(geometry,day);
    shells.userData = {dayMaterial:day, nightMaterial:night, textureFree:true};
    part.add(shells);
  }
  if (rows.length) part.add(justicePalaceV183Boxes(rows,native));
  attachWorldSpaceDetail(entry,part);
}
