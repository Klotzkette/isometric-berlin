import { DodecahedronGeometry, Group, Uint8BufferAttribute } from "three";
import { letteringStrokePaths } from "./drawnLettering";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { topographySourceGroundAt } from "./topographyTerrorProfile";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import packets from "./data/wallsPacketsV411.json";

type Course = {id:number;line:number[][];height:number};
type Member = (u:number,y:number,n:number,w:number,h:number,d:number,tone:number)=>void;
type Plan = {native:boolean; blocks:number[][]; stones:number[][]; arrival:number[][]};
const data:Record<string,Course[]> = packets;
const concrete = [0xbbb8aa,0xb4b3a5,0xc3bfb1,0xa9aa9f,0xb9b8a9,0xc2bead];
const fieldstone = [0x645f57,0x8e8479,0x967d6a,0x846d62,0x685c56,0x868988,0xa99f8d,0x787167];
const brick = [0x904f3c,0xa3644b,0x945344,0xb17152,0x904d42];

// The local tangent, left normal and vertical make a shared measurement frame.
// Native has no yaw or oblique boxes. Section widths are cut on the dominant
// map axis so the centre of every successive block follows the actual course.
function frame(plan:Plan,a:number[],b:number[]) {
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const tx=(b[0]-a[0])/length,tz=(b[1]-a[1])/length,yaw=-Math.atan2(tz,tx);
  const xMajor=Math.abs(tx)>=Math.abs(tz);
  const major=Math.max(Math.abs(tx),Math.abs(tz)),minor=Math.min(Math.abs(tx),Math.abs(tz));
  const point=(u:number,n:number)=>[a[0]+tx*u-tz*n,a[1]+tz*u+tx*n];
  const draw=(rows:number[][],pitch?:number):Member=>(u,y,n,w,h,d,c)=>{
    if(!plan.native) {
      const [x,z]=point(u,n);
      rows.push([x,y,z,w,h,d,yaw,c]);
      return;
    }
    const cells=Math.max(1,Math.ceil(w*minor/(pitch??Math.max(.055,Math.min(.22,d*.60)))));
    for (let k=0;k<cells;k++) {
      const [x,z]=point(u+w*((k+.5)/cells-.5),n);
      const run=w*major/cells,depth=d/major;
      rows.push([x,y,z,xMajor?run:depth,h,xMajor?depth:run,c]);
    }
  };
  return {length,point,native:plan.native,slab:draw(plan.blocks,.222),box:draw(plan.blocks),stone:draw(plan.native?plan.blocks:plan.stones),early:draw(plan.arrival)};
}
type Frame=ReturnType<typeof frame>;

// Northern and southern remains are two separate ruins, not a reconstruction
// across the houses. Layers of rubble, occasional red brick and a broken top
// follow the exterior reference. Individual courses and chips are estimates.
function medieval(f:Frame,north:boolean) {
  const {length:L,box,stone}=f;
  let seed=north?518407196:105742816;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const width=north?2.54:1.88;
  const maxY=north?3.14:2.96;
  // Vary the width of each course independently so that joints never form
  // a vertical grid. Backing mortar sits behind, not in front of, the relief.
  for(let row=0;row<12;row++) {
    const y=row*maxY/12,band=maxY/12;
    const inset=Math.max(0,(row/12-.16)*width);
    let u=inset+rand()*.16;
    while(u<L-inset-.13) {
      const w=Math.min(L-inset-u,.28+.36*rand());
      const center=u+w/2;
      const h=band+(row===11?.13*Math.sin(center*.59)+rand()*.125:0);
      box(center,3+y+h/2,0,w,h,.345,0x61594f);
      const isBrick=(row===3&&center<L*.17)||(row<7&&rand()<.11)
        ||(row<3&&center>L*.88);
      if(isBrick) {
        for(let j=0;j<2;j++) {
          const n=row%2===0?2:1;
          for(let k=0;k<n;k++)box(u+w*(k+.5)/n,3+y+(j+.5)*h/2,0,
              w/n-.019,h/2-.022,.81,brick[Math.floor(rand()*brick.length)]);
        }
      } else {
        const n=rand()<.11?2:1;
        for(let k=0;k<n;k++) {
          const py=3+y+h*(k+.5)/n;
          const depth=f.native?.79+rand()*.11:1.003+rand()*.105;
          const jitter=f.native?.96:1.19;
          stone(center+(rand()-.5)*.021,py,0,w*jitter,h*jitter/n,
            depth,fieldstone[Math.floor(rand()*fieldstone.length)]);
        }
      }
      u+=w;
    }
  }
  if(north) {
    // Waisenstraße side. Blank relief lines, no transcription or invented text.
    // Estimate the shallow strip of setts visible below the tablet. Keep the
    // adjacent lane and its original navigation surface untouched.
    const granite=[0x8c8981,0x998e84,0x837f79,0x9b9790,0x777976];
    for(let i=0;i<5;i++) {
      const n=48+i%2,w=(L-1.6)/n;
      for(let j=0;j<n;j++){
        box(.8+(j+.5)*w,3.019,.465+i*.19,w-.006,.048,.182,
          granite[Math.floor(rand()*granite.length)]);
      }
    }
    const u=L*.53;
    box(u,4.78,.508,1.56,1.02,.157,0x383c43);
    box(u,4.78,.595,1.47,.94,.037,0x454954);
    for(let j=0;j<8;j++)box(u,5.1-j*.089,.621,j%4?1.19:.76,.017,.016,0x696b70);
    for(const s of [-1,1])for(const t of [-1,1])box(u+s*.66,4.78+t*.40,.63,.046,.048,.036,0x9b906c);
  }
}

// Horizontal concrete slabs sit between narrow uprights. The charcoal gaps
// are joints, not stylised barbed wire. Never join separate mapped ways.
function rearWall(f:Frame,base:number,h:number,seed:number) {
  const n=Math.max(1,Math.round(f.length/2.5)),w=f.length/n;
  const rows=h>3?6:5;
  for(let i=0;i<n;i++) {
    const u=(i+.5)*w;
    if(!f.native)f.box(u,base+h/2,0,w,h-.04,.147,0x777a72);
    for(let j=0;j<rows;j++) {
      const c=(i*17+j*7+seed)%concrete.length;
      f.slab(u,base+(j+.5)*h/rows,0,w-.059,h/rows-(f.native?.015:.026),f.native?.255:.184,j===0?0x929284:concrete[c]);
    }
    for(const side of [-1,1]){
      const v=u+.20*Math.sin(i+seed);
      if(!f.native)f.box(v,base+.14,side*.098,w*.66,.14,.026,0x7d8170);
      if((i+seed)%3===0) {
        f.box(u-w*.34,base+h-.23,side*.095,.087,.34,.024,0x9c9b8e);
        f.box(u-w*.29,base+h-.15,side*.096,.068,.19,.026,0xa4a293);
      }
    }
    f.slab(u,base+h-.038,0,w-.013,.082,.241,0x949589);
  }
  for(let i=0;i<=n;i++) {
    const u=i===0?.077:i===n?f.length-.077:i*w;
    f.box(u,base+h/2,0,.151,h,.258,0x9d9c90);
    f.box(u,base+h-.036,0,.179,.074,.29,0x84867b);
  }
}

// Exactly the earlier planTopographyTerror panel pitch, missing slabs and
// grade from TopographyTerrorArchitecture. Do not follow the offset OSM line
// here: its second shell would fill the holes and bury the cable barrier.
function grenzmauer(f:Frame,section:number) {
  const n=Math.max(1,Math.round(f.length/1.2)),w=f.length/n;
  for (let i=0;i<n;i++) {
    const u=(i+.5)*w,[x,z]=f.point(u,0);
    const y=topographySourceGroundAt(x,z),top=y+3.5-((i+section*3)%11===3?.24:0);
    const hole=(i+section*7)%29===10;
    // The thin arrival model has the original apertures. It leaves with the
    // first complete local world. Detail below stays resident on this packet.
    if(hole) {
      f.early(u,y+.38,0,w-.025,.76,.24,0x898d82);
      f.early(u,top-.7,0,w-.025,1.4,.24,0xa9a697);
      for(const s of [-1,1])f.early(u+s*w*.39,(top+y)/2,0,w*.2,top-y,.24,0xa9a697);
      for(let j=0;j<3;j++)f.box(u,y+.90+j*.42,-.01,w*.69,.026,.034,0x71503d);
      for(let j=0;j<7;j++){
        const d=.06+.14*(1+Math.sin(j*4+i))*.5;
        const v=u+(j-3)*w*.087;
        f.box(v,y+.76+d*.37,0,.12,d,.245,j%2?0xa49b88:0x716757);
        f.box(v,top-1.4-d*.29,0,.12,d*.93,.25,j%2?0x807d70:0xbeb9a8);
      }
      for(const s of [-1,1]){
        f.box(u+s*.28,y+1.4,0,.022,1.37,.028,0x825640);
        for(let j=0;j<4;j++)f.box(u+s*w*.294,y+.94+.28*j,0,.103,.155,.265,j%2?0x7c7769:0x999282);
      }
    } else f.early(u,(top+y)/2,0,w-.025,top-y,.24,i%7?0xa9a697:0x898d82);
    f.early(u,top,0,w-.03,.23,.44,0x898d82);
    for(const side of [-1,1]) {
      const patina=.15+.17*(1+Math.sin(i*1.711));
      f.box(u-w*.35,top-.16-patina*.5,side*.124,.063,patina,.026,0x929181);
      if(i%3===0)f.box(u-w*.27,top-.14-patina*.31,side*.125,.09,patina*.58,.027,0x999687);
      const delta=.08+.035*((i*17)%5);
      f.box(u+.04*Math.cos(i),y+.14,side*.123,w*.71,delta,.032,0x7f8171);
      if(i%7===1)for(let k=0;k<4;k++)f.box(u-w*.4+k*.06,y+.35+k*.073,side*.137,.071,.089,.030,0x756e60);
    }
  }
}

// The operator's central façade has three small portrait bosses, leaded
// glazing, the scales on the fascia, a timber door and a bench at street level.
// Match the actual four bays and different outward offsets of the two v257 sets.
function inn(plan:Plan) {
  const {length:L,box}=plan.native
    ?frame(plan,[2863.00,230.88],[2863.00,239.65])
    :frame(plan,[2864.655,230.648],[2866.697,239.573]);
  const front=box;
  const wood=0x613f2c,iron=0x373733,lead=0xb6b8a8,gold=0xc28b47;
  // Clear the generic packet windows behind the measured central bay.
  // Native sits against the actual 2 m stair cells and receives new timber
  // frames where the old oblique fittings ran back into those cells.
  if(plan.native) {
    for(const [a,b,x] of [[230.88,238.00,2864],[238.00,239.65,2866]]){
      const depth=x-2863;
      box((a+b)*.5-230.88,8.95,-depth*.5+.108,b-a,11.86,depth+.22,0xece7d9);
    }
    for(const h of [3.30,6.12,9.1,12])box(L/2,h,.28,L,.124,.16,0xd9d3be);
    for(const s of [-1,1]) {
      const u=L*.375+1.18*s;
      front(u,5.84,.522,.074,.95,.75,iron);
      front(u,6,.806,.28,.56,.27,0xe4bb70);
      for(const v of [5.7,6.3])front(u,v,.8,.36,.078,.31,iron);
      for(const a of [-1,1])front(u+.14*a,6,.8,.042,.62,.27,iron);
    }
  } else {
    box(L/2,8.95,.139,L-.065,11.88,.191,0xece7d9);
    for(const [a,b] of [[[2863.032,223.555],[2864.655,230.648]],[[2866.697,239.573],[2867.871,244.698]]]){
      const side=frame(plan,a,b);
      side.box(side.length/2,7.44,.14,side.length-.041,8.85,.19,0xe7d5b6);
    }
  }
  for(let i=0;i<4;i++) {
    const u=L*(i+.5)/4;
    for(const y of [4.6,7.65,10.65]) {
      if(i===1&&y===4.6)continue;
      if(plan.native){
        front(u,y,.29,1.35,1.8,.12,0x4b6064);
        for(const s of [-1,0,1]){
          front(u+s*.676,y,.36,.09,1.98,.143,wood);
          front(u,y+s*.90,.36,1.56,.085,.168,wood);
        }
        front(u,y-1.03,.403,1.67,.14,.248,0xded7c7);
        if(y===4.6)for(const s of [-1,1]){
          front(u+s*.956,y,.426,.43,1.87,.14,0xb98c50);
          for(let j=0;j<8;j++)front(u+s*.956,y-.79+j*.22,.524,.406,.041,.09,0x795937);
        }
      }
      for(const s of [-1,1]) {
        for(const x of [.21,.43])front(u+x*s,y,.424,.022,1.67,.042,lead);
        for(const v of [.30,.60])front(u,y+s*v,.414,1.27,.023,.052,0x939c90);
        front(u+.76*s,y,.49,.055,2.04,.132,0xe3dccd);
      }
    }
    if(i===0)continue;
    const x=i*L/4;
    front(x,8.0,.38,.32,.39,.39,0xb7a58c);
    front(x,8.03,.49,.23,.27,.25,0xe7d4b8);
    front(x,8.01,.63,.084,.093,.069,0xc0a891);
    front(x,7.854,.53,.27,.11,.13,0xc5b296);
    for(const s of [-1,1]) {
      front(x+s*.115,8.11,.59,.109,.13,.084,i===3?0x957e62:0xd9c7a9);
      front(x+s*.066,8.046,.625,.034,.033,.036,0x8a775f);
    }
  }
  const door=L*.375;
  if(plan.native){
    front(door,5.7,.52,1.42,.412,.12,0x485858);
    front(door,3.068,.92,2.24,.146,.685,0xada695);
    front(door,3.168,.732,2.11,.14,.53,0xb6b0a1);
  }
  for(let i=-3;i<=3;i++)front(door+i*.174,5.7,.64,.024,.37,.075,lead);
  front(door,5.7,.637,1.37,.024,.066,lead);
  front(door,5.46,.60,1.54,.088,.14,gold);
  for(const s of [-1,1]) {
    const u=door+s*.348;
    front(u,4.351,.60,.668,2.071,.124,wood);
    for(const y of [3.91,4.83]){
      front(u,y,.682,.55,.785,.066,0xa46e3f);
      front(u,y,.728,.448,.687,.068,0x774627);
    }
  }
  front(door+.134,4.302,.82,.057,.27,.131,0xd5a45e);
  // Shallow scales on the blank left portion of the retained fascia.
  // The earlier sign was written from south to north. Place the new raised
  // letters on the street-facing side from left to right, in both families.
  front(L/2,6.41,.681,L-.15,.806,.142,0x814824);
  for(const yy of [6.031,6.792])front(L/2,yy,.763,L-.166,.038,.057,0xa86c41);
  for(const stroke of letteringStrokePaths("ZUR LETZTEN INSTANZ",.306))for(let i=1;i<stroke.length;i++) {
    const [x,y]=stroke[i-1],[a,b]=stroke[i],dx=a-x,dy=b-y;
    const n=dx*dy===0?1:Math.ceil(Math.hypot(dx,dy)/.04);
    for(let k=0;k<n;k++) {
      const t=(k+.5)/n;
      front(L*.551+x+t*dx,6.406+y+t*dy,.787,Math.abs(dx)/n+.041,Math.abs(dy)/n+.048,.069,0xe5bd7f);
    }
  }
  const key=.723;
  front(key,6.37,.763,.514,.543,.15,0x794729);
  front(key,6.37,.864,.038,.397,.056,gold);
  front(key,6.472,.864,.389,.036,.045,gold);
  for(const s of [-1,1]) {
    front(key+s*.161,6.409,.864,.018,.128,.071,gold);
    front(key+s*.161,6.345,.864,.117,.035,.041,gold);
    front(door+s*1.2,6.34,.807,.286,.08,.28,iron);
    front(door+s*1.2,6.392,.807,.147,.05,.15,iron);
  }
  const seat=L*.72;
  for(let i=-7;i<=7;i++)front(seat+i*.143,3.713,.829,.047,.43,.072,0x8c5a37);
  for(const y of [3.47,3.93])front(seat,y,.829,2.24,.088,.085,0x986039);
  for(let i=0;i<4;i++)front(seat,3.462,.86+i*.114,2.26,.084,.103,0xba824f);
  for(const s of [-1,1]){
    for(const off of [.859,1.20])front(seat+s*1.01,3.245,off,.10,.55,.092,0x815032);
    front(seat+s*1.01,3.65,1.172,.081,.302,.073,wood);
    front(seat+s*1.01,3.78,1.037,.11,.067,.513,0x9d6336);
  }
}

function batch(rows:number[][],native:boolean,name:string,rock=false) {
  const mesh=justicePalaceV183Boxes(rows,native);
  if(rock) {
    mesh.geometry.dispose();
    mesh.geometry=new DodecahedronGeometry(.50);
    mesh.geometry.deleteAttribute("uv");
  }
  const normal=mesh.geometry.attributes.normal;
  const colors=new Uint8Array(normal.count*3);
  for(let i=0;i<normal.count;i++){
    const v=.883+.1*normal.getY(i)-.061*normal.getX(i)+.026*normal.getZ(i);
    colors.fill(Math.min(255,Math.round(v*255)),i*3,i*3+3);
  }
  mesh.geometry.setAttribute("color",new Uint8BufferAttribute(colors,3,true));
  mesh.userData.dayMaterial.vertexColors=true;
  mesh.userData.nightMaterial.vertexColors=true;
  mesh.name=name;
  return mesh;
}

export function buildWallsV411(entry:SurroundingChunkGeometry,id:string,native:boolean,innRows?:number[][],coreReady=false) {
  const group=new Group(),city=id==="walls411-stadt",gropius=id==="walls411-gropius";
  const plan:Plan={native,blocks:[],stones:[],arrival:[]};
  const base=city||id==="walls411-bornholmer"?3:5.2;
  for(const way of data[id]){
    for(let i=1;i<way.line.length;i++){
      const f=frame(plan,way.line[i-1],way.line[i]);
      if(gropius) {
        grenzmauer(f,i);
        continue; // Existing core already owns the guard and concrete solids.
      }
      if(city)medieval(f,way.id===518407196);
      else rearWall(f,base,way.height,way.id);
      // One local solid per segment, never an area spanning preserved breaks.
      const d=city?.436:.119;
      const ring=[[0,-d],[f.length,-d],[f.length,d],[0,d],[0,-d]].map(([u,n])=>{
        const [x,z]=f.point(u,n);
        return [x-entry.origin[0],z-entry.origin[2]];
      });
      entry.nav.buildings.push({ring,holes:[],sourceId:"walls411-"+way.id+"-"+i,
        groundOffset:base-entry.nav.groundY,minHeight:0,height:way.height});
    }
  }
  if(city)inn(plan);
  group.name=id;
  group.userData={wallsV411:true,textureFree:true,blockNative:native,keepInMinecraft:native,
    ways:data[id].map(w=>w.id),stoneCount:plan.stones.length,memberCount:plan.blocks.length};
  group.add(batch(plan.blocks,native,city?"Stadtmauer und Waisenstraße":"Berliner Mauer · erhaltene Abschnitte"));
  if(plan.stones.length)group.add(batch(plan.stones,false,"Stadtmauer · Feldsteine",true));
  const arrival=city?innRows:coreReady?undefined:plan.arrival;
  if(arrival?.length){
    const support=city?justicePalaceV183Boxes(arrival,native):batch(arrival,native,"Grenzmauer 75");
    support.userData.arrivalV411=native?"native":"drawn";
    if(city) {
      support.name="Zur letzten Instanz · v257";
      support.userData.justiceV411=true;
    }
    group.add(support);
  }
  entry.root.userData.heritageV411=true;
  attachWorldSpaceDetail(entry,group);
}
