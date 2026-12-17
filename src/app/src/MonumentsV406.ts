import { BufferAttribute, BufferGeometry, Color, DoubleSide, Mesh, MeshBasicMaterial, MeshStandardMaterial } from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import records from "./data/monumentBankV406.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export type MonumentV406 = [
  source: string, name: string, x: number, z: number, drawnFloor: number, blockFloor: number, host: string,
  type: "stele" | "bust" | "obelisk" | "relief", height: number, width: number, depth: number,
  bustHeight: number, bustWidth: number, material: string
];
type Point = [number,number,number];
const palette: Record<string,number> = {
  stone:0xbcb8af, granite:0x9e9895, limestone:0xd9d3c4, sandstone:0xd6c09f,
  bronze:0x5d7569, steel:0x8e9697, metal:0x6a777a, clay:0xb36a48, wood:0x966948,
};

// Keep the already published dimensions, names and terrain contracts. These
// small courses refine the original solids in the same mesh and draw call.
const beard = new Set(["n2607088028","n262462848","n3912945637","n3962637207","n5630560624"]);
const waves = new Set(["n1404558735","n13754799167","n13076121344","n6358821408","n2610507818","n262462848"]);
const personStelae = new Set([
  "n5036589124","n1488267020","n12309209446","n12794608676","n1709701199",
  "n12438721636","n12195009195","n6501756204","n5951865481","n8911517713",
  "n539477733","n6844112900","n9999683994","n10896855632","n656309943",
]);

/** The ground owner is retained separately. Each detail packet has one mesh. */
export function buildMonumentsV406(entry: SurroundingChunkGeometry, id: string, native: boolean) {
  const items = (records as unknown as Record<string,MonumentV406[]>)[id];
  const positions: number[] = [], colors: number[] = [], indices: number[] = [];
  const tint = new Color();
  function face(a: Point, b: Point, c: Point, d: Point, paint: number, shade: number) {
    tint.setHex(paint);
    const start = positions.length/3;
    for (const point of [a,b,c,d]) {
      positions.push(...point);
      for (const channel of [tint.r,tint.g,tint.b]) colors.push(Math.min(255,Math.round(255*shade*channel)));
    }
    indices.push(start,start+1,start+2,start,start+2,start+3);
  }

  for (const [source,,x,z,yd,yn,,kind,h,w,d,bh,bw,material] of items) {
    const y = native ? yn : yd;
    const stone = palette[material] ?? 0xb9b4a9;
    const foot = 0x918b82, band = 0x777772;
    function slice(low: number, high: number, width: number, depth: number, paint: number,
      topWidth=width, topDepth=depth, dz=0, dx=0) {
      // Cardinal native pieces retain the same vertical section boundaries.
      if (native) {
        topWidth=width;
        topDepth=depth;
      }
      const point = (i: number, upper: boolean): Point => [
        x+dx+((i===1 || i===2) ? .5 : -.5)*(upper ? topWidth : width),
        y+(upper ? high : low), z+dz+(i<2 ? -.5 : .5)*(upper ? topDepth : depth),
      ];
      const base = [0,1,2,3].map(i=>point(i,false)), top = [0,1,2,3].map(i=>point(i,true));
      for (let i=0;i<4;i++) {
        const next=(i+1)%4;
        face(base[i],top[i],top[next],base[next],paint,[.68,.78,.9,.72][i]);
      }
      face(top[0],top[3],top[2],top[1],paint,1.08);
    }

    if (kind === "bust") {
      const ph=h-bh, metal=palette[material] ?? 0x768079;
      const plinth=material === "granite" ? stone : 0xb6b0a5;
      slice(0,ph*.055,w,d,foot);
      slice(ph*.055,ph*.97,w*.93,d*.93,plinth);
      slice(ph*.97,ph,w,d,band);
      // Neck, jaw, brow and crown. No insignia or lettering.
      const level=(t:number)=>ph+bh*t;
      if (native) {
        slice(ph,level(.18),bw*.67,bw*.41,metal);
        slice(level(.18),level(.33),bw,bw*.46,metal);
        slice(level(.33),level(.50),bw*.26,bw*.31,metal);
        slice(level(.47),level(.67),bw*.26,bw*.32,metal,bw*.26,bw*.32,bw*.045);
        slice(level(.67),level(.90),bw*.37,bw*.42,metal,bw*.37,bw*.42,bw*.045);
        slice(level(.90),h,bw*.29,bw*.33,metal,bw*.29,bw*.33,bw*.045);
        slice(level(.61),level(.74),bw*.086,bw*.084,metal,bw*.086,bw*.084,bw*.258);
      } else {
        // Rings curve inwards below the chin and taper over the crown.
        const section=[
          [0,.62,.36,0],[.17,1,.46,0],[.28,.75,.41,0],[.36,.32,.32,-.015],
          [.5,.26,.27,-.015],[.53,.25,.36,.065],[.62,.35,.40,.051],
          [.77,.38,.43,.028],[.91,.36,.39,.01],[.97,.25,.27,0],[1,.025,.025,0],
        ];
        let previous: Point[]=[];
        for (const [t,width,depth,shift] of section) {
          const ring=Array.from({ length: 10 }, (_,i):Point => {
            const angle=Math.PI*i/5;
            return [x+.5*bw*width*Math.sin(angle),y+level(t),z+bw*(shift+.5*depth*Math.cos(angle))];
          });
          if (previous.length) for(let j=0;j<ring.length;j++) {
            const next=(j+1)%ring.length, a=(j+.5)*Math.PI/5;
            const tone=.79+.095*Math.cos(a)-.11*Math.sin(a)+(t>.9 ? .14 : 0);
            face(previous[j],previous[next],ring[next],ring[j],metal,tone);
          }
          previous=ring;
        }
        slice(level(.61),level(.742),bw*.081,bw*.079,metal,bw*.045,bw*.04,bw*.261);
      }
      const shade = material==="granite" || material==="stone" ? 0x76736c : 0x3e544b;
      const detail=(a:number,b:number,u:number,v:number,t:number,l:number,c=metal) =>
        slice(level(a),level(b),bw*t,bw*l,c,bw*t,bw*l,v*bw,u*bw);
      for (const sign of [-1,1]) {
        detail(.22,.343,sign*.15,.155,.14,.088);
        detail(.638,.78,sign*.181,-.004,.058,.099);
        detail(.73,.755,sign*.085,.209,.118,.034,shade);
        if(waves.has(source)){
          detail(.734,.906,sign*.18,-.045,.093,.234);
          detail(.848,.941,sign*.133,-.03,.095,.287);
        }
      }
      if(beard.has(source)){
        slice(level(.383),level(.61),bw*.138,bw*.125,metal,bw*.286,bw*.193,bw*.151);
        detail(.59,.65,0,.24,.221,.067,shade);
      }else detail(.564,.581,0,.232,.121,.043,shade);
    } else if (kind === "obelisk") {
      slice(0,h*.042,w,d,foot);
      slice(h*.042,h*.093,w*.86,d*.86,stone);
      slice(h*.093,h*.265,w*.67,d*.67,stone);
      slice(h*.265,h*.29,w*.74,d*.74,foot);
      const n=native ? 7 : 1;
      for (let i=0;i<n;i++) {
        const ratio=.55-.24*i/n;
        slice(h*(.29+.59*i/n),h*(.29+.59*(i+1)/n),w*ratio,d*ratio,stone,w*.31,d*.31);
      }
      const steps=native ? 4 : 1;
      for(let i=0;i<steps;i++) {
        const r=.31*(1-i/steps);
        slice(h*(.88+.12*i/steps),h*(.88+.12*(i+1)/steps),r*w,r*d,stone,.01,.01);
      }
    } else if (kind === "relief") {
      // Berlin-Kreuzberg Feuerwehrdenkmal, 5 m by 1.8 m. The sculpted scene
      // itself is undocumented in the retained dimensions and stays blank.
      slice(0,h,w,d,stone);
      slice(.15*h,.85*h,.91*w,.026,foot,.91*w,.026,d/2+.011);
    } else {
      const plate=d<.15;
      const base=plate ? .025 : .075;
      slice(0,h*base,w,d,foot);
      slice(h*base,h*.978,w*.97,d*.97,stone);
      slice(h*.978,h,w*.97,d*.97,stone,w*.90,d*.90);
      if(personStelae.has(source)){
        // A narrow foot rebate and bevel around the top preserve the
        // original clearance, even on the thin metal panels.
        slice(h*base,h*(base+.029),w,d,band);
        slice(h*.947,h*.957,w,d,foot);
        slice(h*.957,h*.977,w,d,stone,w*.976,d*.976);
      }
    }

    const l=x-entry.origin[0]-w/2, t=z-entry.origin[2]-d/2;
    const bottom=y-entry.nav.groundY, top=bottom+h;
    const ring=[[l,t],[l+w,t],[l+w,t+d],[l,t+d]];
    entry.nav.buildings.push({
      ring, holes:[],sourceId:"monument:node/"+source.slice(1)+":v406",
      minHeight:bottom,height:top,
    });
  }

  const geo=new BufferGeometry();
  geo.setAttribute("position",new BufferAttribute(new Float32Array(positions),3));
  geo.setAttribute("color",new BufferAttribute(new Uint8Array(colors),3,true));
  geo.setIndex(indices);
  const night=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:.88});
  const day=native ? night : new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
  const mesh=new Mesh(geo,day);
  mesh.name="Berlin · Büsten, Stelen und Obelisken";
  mesh.userData.dayMaterial=day;
  mesh.userData.nightMaterial=night;
  mesh.userData.blockNative=native;
  mesh.userData.monumentSourcesV406=items.map(([source])=>source);
  mesh.userData.refinedPortraitsV411=items
    .filter(([source,,,,,,,kind])=>kind==="bust" || personStelae.has(source)).map(([source])=>source);
  attachWorldSpaceDetail(entry,mesh);
}
