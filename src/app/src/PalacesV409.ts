import data from "./data/palacesPlansV409.json";
import { facadesV409 } from "./palacesFacadesV409";
import { stoneworkV409, type PalacePlanV409 } from "./palacesStoneworkV409";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type Site = {
  origin:number[]; yaw:number; label:string; plans:PalacePlanV409[]; niches?:number[][];
};
const sites:Record<string,Site>=data;
const cream=0xf0dfbb, sand=0xd4bf9e, lime=0xe6d9c4, honey=0xe6bc72, sun=0xedcd83;
const rose=0xce836a, red=0xb65f4e, copper=0x5d9285, seam=0x3e665e;
const gilt=0xc99c42, slate=0x535e66, zinc=0x7d8c8d, pane=0x324d59, shade=0x8c7965;
const pi=Math.PI, turn=pi*2;

export function buildPalacesV409(entry:SurroundingChunkGeometry,id:string,native:boolean,
  wing?: "church" | "campanile") {
  const {origin,yaw,label,plans,niches}=sites[id];
  const main=plans[0];
  const works=stoneworkV409(entry,native,label,origin,yaw);
  const {box,face,lathe,shell}=works;
  const {bays,sash,column,cross,urn,roof}=facadesV409(works);

  function band(x:number,y:number,z:number,r:number,h:number,tone:number,n=32) {
    lathe(x,z,[[y,r,r,tone],[y+h,r,r,tone]],n);
  }
  function globe(x:number,y:number,z:number,r:number,tone:number) {
    lathe(x,z,[[y-r,.08*r,.08*r,tone],[y-r*.72,r*.71,r*.71,tone],
      [y,r,r,tone],[y+r*.72,r*.71,r*.71,tone],[y+r,.08*r,.08*r,tone]],10);
  }
  function dome(x:number,y:number,z:number,w:number,d:number,h:number,tone=copper) {
    const courses:number[][]=[];
    for(let i=0;i<9;i++){
      const a=i/8*1.52;
      courses.push([y+h*Math.sin(a),w*Math.cos(a),d*Math.cos(a),tone]);
    }
    lathe(x,z,courses,36,3);
  }
  function ridge(x:number,y:number,z:number,w:number,h:number,d:number,hex:number,a=0) {
    // Tympanum with projected eaves and a recessed field.
    box(x,y,z,w,.39,d,cream,a);
    const c=Math.cos(a), s=Math.sin(a);
    if(native) {
      const n=Math.ceil(h/.31);
      for(let j=0;j<n;j++)
        box(x,y+(j+.5)*h/n,z,w*(1-j/n),h/n,d,hex,a);
      return;
    }
    const p=(u:number,v:number,t:number):[number,number,number]=>[x+u*c-t*s,y+v,z+u*s+t*c];
    for(const dir of [-1,1]){
      const t=dir*d/2;
      face(hex,.85,p(-w/2,0,t),p(w/2,0,t),p(0,h,t));
      const b=dir*(d/2+.033);
      face(sand,.98,p(-w*.39,.41,b),p(w*.39,.41,b),p(0,h*.84,b));
      face(cream,1,p(0,h,-d/2),p(0,h,d/2),p(dir*w/2,0,d/2),p(dir*w/2,0,-d/2));
    }
  }

  /** Coloured masonry follows the measured southern risalit, the detached
   * side wings, and the two open curved roofs on the north entrance. */
  if(id==="palace409-sanssouci") {
    shell(main,0,7.88,honey,copper);
    bays(main,7.88,4.14,[[3.71,4.42,2.32,1]],{trim:cream,min:2.9});
    roof(.08,7.88,19.65,73,14.4,2.48,copper,4.7);
    for(const side of [-1,1]) {
      const x=side*57.95, z=side===1?6.92:8.77;
      roof(x,7.88,z,37.22,10.43,2.04,copper,4.8,-.014);
      for(let i=-6;i<=6;i++)
        box(x+i*2.39,9.948,z,.084,.093,1.48,seam);
      // The measured arcades are roof areas. Their floors stay open.
      shell(plans[side===1?1:2],6.78,7.63,cream,sand);
      const center=side===1?4.7:-7.1, radius=side===1?30.19:30.02;
      for(let i=0;i<11;i++) {
        const a=i*pi/20;
        for(const row of [-1,1]) {
          const r=radius+row*1.6;
          const cx=center+side*Math.cos(a)*r, cz=1.79-r*.965*Math.sin(a);
          column(cx,0,cz,6.8,.366);
          if(row===1)urn(cx,7.63,cz,.4);
        }
      }
      // Paired herm silhouettes on alternate sandstone consoles.
      for(let i=0;i<=7;i++) {
        const u=(7.85+4.05*i)*side, v=side===1?27.17:27.27+.02*Math.abs(u);
        for(const q of [-1,1]){
          const x=u+q*.315;
          box(x,1.58,v+.26,.479,1.72,.47,sand);
          lathe(x,v+.29,[[2.41,.2,.2,cream],[4.58,.29,.26,sand],[5.27,.4,.32,cream],
            [5.59,.18,.18,sand],[6.02,.302,.29,cream],[6.34,.12,.1,cream]],6);
        }
        box(u,6.51,v+.27,1.43,.44,.78,cream);
        urn(u,7.88,v-.45,.47);
      }
    }
    for(let i=-2;i<=2;i++) {
      const a=.43*i;
      sash(7.86*Math.sin(a),3.7,25.72+5.52*Math.cos(a),2.02,4.55,-a,true);
    }
    lathe(0,25.64,[[7.83,7.82,5.63,sand],[8.49,8.05,5.77,cream],[8.71,7.91,5.69,gilt]]);
    dome(0,8.69,25.64,7.96,5.74,4.77);
    band(0,13.36,25.64,1.24,.34,gilt);
    globe(0,14.08,25.64,.52,gilt);
  }

  if(id==="palace409-terraces" && niches) {
    // Group the 168 mapped glazed niches by terrace and side, keeping
    // the six breaks around the central flights of steps unfilled.
    for(let i=2;i<plans.length;i++){
      const green=i%3===0?0x7d9954:0x849f59;
      shell(plans[i],.24,.49,0x748e52,green,false);
    }
    const rows=[...niches].sort((a,b)=>a[1]-b[1]);
    for(let level=0;level<6;level++) {
      const line=rows.slice(level*28,(level+1)*28).sort((a,b)=>a[0]-b[0]);
      for(let i=0;i<line.length;i++){
        const [x,z,a,w]=line[i];
        if(i!==0 && i!==14) {
          const [u,v]=line[i-1], length=Math.hypot(x-u,z-v), angle=Math.atan2(z-v,x-u);
          box((x+u)/2,1.05,(z+v)/2,length+.07,1.99,.64,0xbeaa81,angle);
          box((x+u)/2,2.05,(z+v)/2,length+.06,.164,.84,0xdbc598,angle);
          box((x+u)/2,1.73,(z+v)/2-.62,length,.75,.91,0x688244,angle);
          const cx=(x+u)/2, cz=(z+v)/2;
          box(cx,.91,cz+.34,length*.41,1.29,.43,0x536e39,angle);
          box(cx,1.51,cz+.43,length*.49,.47,.59,0x769648,angle);
          box(cx,.76,cz+.63,.096,1.33,.115,0x816240,angle);
        }
        const u=x-.411*Math.sin(a), v=z+.411*Math.cos(a);
        box(x,1,z,w+.22,1.94,.76,sand,a);
        box(u,1.07,v,w,1.61,.189,0x5e8082,a);
        for(const sign of [-1,0,1])
          box(u+sign*w*.34*Math.cos(a)-.107*Math.sin(a),1.07,
            v+sign*w*.34*Math.sin(a)+.107*Math.cos(a),.067,1.68,.083,cream,a);
      }
    }
    // A restrained, static spray at the mapped centre of the Great Fountain.
    const x=1.77,z=238.72;
    band(x,.21,z,18.86,.24,sand,52);
    band(x,.45,z,18.46,.06,0x5996a5,52);
    band(x,.52,z,1.38,.46,0xcae5df);
    lathe(x,z,[[.97,.64,.64,cream],[9,.37,.37,0xc0e0e5],[15,.61,.61,0xe3f0e9],
      [17.36,.1,.1,0xd1e8e6]],10);
    for(let i=0;i<16;i++) {
      const a=i*turn/16, r=2.2+i%3;
      for(let j=0;j<4;j++) {
        const u=r*(.43+.146*j);
        box(x+u*Math.cos(a),1.18+Math.sin(j*.93)*.94,z+u*Math.sin(a),.15,.59,.19,0xbfdfdf);
      }
    }
  }

  if(id==="palace409-neues") {
    // Rich terracotta brick fields, pale colossal order and grey-green roof.
    shell(main,0,18.85,red,slate);
    bays(main,18.85,4.76,[[4.8,4.97,2.41,1],[12.35,4.93,2.3],[16.36,1.37,1.58]],
      {trim:lime,pilasters:true,vases:true});
    roof(-.17,18.85,14.77,151.36,28.9,3.54,seam,9.8);
    for(const side of [-1,1]) {
      const x=side*65.98;
      roof(x,18.85,-25.99,32.14,16.56,3.27,seam,6);
      roof(x,18.85,-5.22,19,30,3.38,seam,7);
      roof(side*99.87,18.85,5.33,11.67,40,2.43,seam,3.3);
      band(x,19,-25.6,6.98,3.68,cream);
      dome(x,22.58,-25.6,7.19,7.19,8.1,seam);
      globe(x,31.11,-25.6,.64,gilt);
      ridge(-.25,18.91,side===1?34.5:-3.24,32.6,4.83,1.16,cream);
    }
    const x=-.25,z=15.64;
    band(x,19.39,z,13.88,2.72,cream);
    band(x,22.11,z,12.99,8.12,rose);
    for(let i=0;i<24;i++){
      const a=i*turn/24;
      const at=(r:number)=>[x+r*Math.sin(a),z+r*Math.cos(a)];
      const [u,v]=at(13.13);
      if(i%2===0)column(u,22,v,8.62,.49);
      else sash(u,25.98,v,2.51,5.14,-a,true);
    }
    band(x,30.23,z,13.92,.93,cream);
    dome(x,31.15,z,13.65,13.65,17.42,seam);
    band(x,48.32,z,2.04,.63,gilt);
    for(let i=0;i<3;i++) {
      const a=i*turn/3;
      lathe(x+.83*Math.cos(a),z+.83*Math.sin(a),[[48.91,.56,.58,gilt],
        [50.75,.33,.31,gilt],[51.67,.61,.6,gilt],[52.48,.29,.32,gilt]],8);
    }
    globe(x,53.79,z,1.42,gilt);
  }


  if(id==="palace409-sacrow") {
    const brick=0xcabc91, tile=0x456479, pier=0xdfca9e;
    if(wing!=="church"){
      shell(plans[1],0,1.7,brick,0xc0b8a5);
      shell(plans[2],1.7,21.94,brick,slate);
      const tx=-19.57,tz=-10.89;
      for(let i=0;i<14;i++){
        const y=2.61+i*1.381;
        box(tx,y,tz,3.78,.185,3.73,tile);
      }
      for(let j=0;j<4;j++){
        const a=j*pi/2;
        for(let i=0;i<5;i++){
          const count=i>2?3:2;
          for(let k=0;k<count;k++) {
            const u=(k+.5-count/2)*.91;
            const x=tx+u*Math.cos(a)-1.86*Math.sin(a),z=tz+u*Math.sin(a)+1.86*Math.cos(a);
            box(x,4.27+i*3.75,z,.558,i===4?2.36:1.55,.137,pane,a);
            box(x,4.27+i*3.75+(i===4?1.18:.78),z,.411,.28,.14,pane,a);
          }
        }
      }
      box(tx,21.94,tz,4.22,.44,4.22,pier);
      roof(tx,22.16,tz,4.44,4.44,1.64,slate,2.1);
    }
    if(wing!=="campanile"){
      shell(plans[3],0,1.7,brick,0xbca987);
      shell(main,1.7,10,brick,zinc);
      roof(-2.2,10,0,19.51,10.96,1.41,slate);
      dome(8.65,9.95,.1,3.54,3.18,1.13,slate);
      for(let i=0;i<6;i++)box(-2.19,2.61+i*1.381,0,19.25,.126,10.46,tile);
      // Five west-facing arcade openings and the lateral colonnades.
      const arcade=(x:number,z:number,a:number,length:number,n:number)=>{
        const fit=(u:number,y:number,b:number,h:number,tone:number)=>
          box(x+u*Math.cos(a),y,z+u*Math.sin(a),b,h,.47,tone,a);
        const pitch=length/n;
        for(let i=0;i<=n;i++){
          const u=(i-n/2)*pitch;
          column(x+u*Math.cos(a),1.69,z+u*Math.sin(a),2.58,.174,pier);
          for(let j=0;j<5;j++) {
            const r=j/5;
            fit(u,4.39+j*.215,.315+(pitch-.315)*(1-Math.sqrt(1-r*r)),.229,pier);
          }
        }
        fit(0,5.63,length+.53,.62,brick);
        fit(0,5.45,length+.57,.17,tile);
      };
      arcade(-13.41,.03,pi/2,13.69,5);
      roof(-12.39,5.91,0,2.77,14.61,1.32,slate,.543);
      for(const dir of [-1,1]) {
        const z=dir*6.86;
        arcade(-2.44,z,0,21.9,8);
        roof(-2.4,5.91,dir*5.96,22.44,2.58,1.28,slate,.37);
        for(let i=0;i<7;i++)
          sash(-10.2+i*2.59,8.48,dir*5.07,.752,1.38,dir>0?0:pi,true,pier);
      }
      for(let i=-5;i<=5;i++) {
        const a=i*pi/10;
        column(8.57+4.31*Math.cos(a),1.7,.1+5.73*Math.sin(a),3.88,.18,pier);
      }
      lathe(8.58,.03,[[5.56,4.93,6.17,brick],[5.87,4.99,6.19,pier],[7.34,2.92,2.91,slate]]);
      ridge(-12.4,6.11,0,7.53,1.32,2.74,cream,pi/2);
      cross(-12.48,7.38,.05,1.26);
    }
  }

  if(id==="palace409-einstein") {
    // The solar telescope is off-centre, above the northern half of the plan.
    // An offset succession of rendered curves joins the white shaft to both
    // low wings without displacing the rounded south end at ground level.
    const render=0xf0e7ce, light=0xf8efd8, cool=0x9b9e91;
    shell(main,0,2.69,render,render);
    lathe(-.1,3.33,[[2.6,3.57,6.82,render],[3.32,3.51,6.72,light],
      [3.87,3.22,5.94,render],[4.32,2.64,4.99,light],[4.62,1.82,3.64,render]]);
    lathe(-.42,-5.43,[[2.61,3.12,4.61,light],[4.23,2.94,4.27,render],
      [5.13,2.61,3.78,render],[5.48,2.47,3.28,light]]);
    lathe(-.21,-2.53,[[2.56,3.29,5.86,render],[4.27,3.16,5.34,render],
      [5.74,2.87,4.36,light],[7.11,2.7,3.67,render],[12.52,2.64,3.59,render],
      [14.06,2.73,3.67,render],[15.11,2.98,3.82,light],[15.78,3.26,4.07,render],
      [16.29,3.29,4.02,light],[16.65,3.16,3.84,light]],32);
    lathe(-.21,-2.53,[[16.65,3.14,3.94,cool],[17.31,3.19,3.95,zinc]],24);
    dome(-.21,17.29,-2.53,3.09,3.86,2.71,0x899495);
    // Shutter and equatorial roof band.
    for(let i=-4;i<=4;i++) {
      const a=i*.305;
      box(-.21,17.37+2.67*Math.cos(a),-2.53+3.84*Math.sin(a),1.04,.26,1.09,slate);
    }
    for(const side of [-1,1]){
      const x=-.21+side*2.72;
      for(const h of [6.9,9.9,12.9]) {
        box(x,h+.78,-2.57,.82,.22,1.86,light);
        box(x,h,-2.57,.254,1.42,1.24,pane);
        box(x+side*.11,h,-2.57,.11,1.47,.085,cream);
      }
      for(let i=0;i<3;i++){
        const u=side*(3.25+.099*i)-.074;
        box(u,2.36,2.69+i*1.69,.211,1.08,1.15,pane);
        box(u,3.01,2.69+i*1.69,.41,.178,1.48,light);
      }
    }
    for(const h of [6.98,10,13]) {
      box(-.19,h,1.05,1.41,1.43,.25,pane);
      box(-.19,h+.84,1.12,1.9,.26,.61,light);
      box(-.19,h,1.23,.08,1.52,.11,cream);
    }
    box(-.11,1.94,10.07,1.62,2.19,.25,0x64473b);
    box(-.11,3.13,10.08,2.39,.264,1.47,light);
    for(let i=0;i<4;i++)box(-.11,.29+.154*i,11.06-i*.274,2.48,.58+.154*i,.38,sand);
  }

  if(id==="palace409-urania") {
    // Way 780224700 marks the dome on the four-storey commercial building.
    // Preserve the irregular perimeter and its shared party walls.
    shell(plans[1],0,13.38,0xc48265,zinc);
    bays(plans[1],13.38,3.16,[[2.18,2.24,1.69],[5.38,2.05,1.61],
      [8.48,2.05,1.61],[11.52,1.84,1.61]],{trim:0xdec6aa});
    shell(main,13.38,14.27,slate,seam);
    band(0,14.22,0,4.06,.22,0x96a8b2);
    dome(0,14.42,0,4.01,4.01,3.84,0x7394a6);
    for(let i=0;i<6;i++) {
      box(-6.19-i*1.86,13.57,-1.29,1.32,.37,2.44,0xabc4ca);
      box(-6.19-i*1.86,13.77,-1.29,.054,.072,2.51,slate);
    }
  }

  if(id==="palace409-nikolai") {
    const facade=0xecdbcc;
    shell(plans[2],.18,.41,0xb7af9e,0xcac0ac,false);
    shell(main,0,27,facade,slate);
    for(const x of [-18.84,19.03])for(const z of [-18.45,19.36]) {
      box(x,35.6,z,4.81,18.79,4.9,facade);
      for(const y of [26.9,32.6,42.7,44.82])box(x,y,z,5.27,.5,5.27,cream);
      for(let i=0;i<4;i++){
        const a=i*pi/2;
        sash(x-2.51*Math.sin(a),37.78,z+2.51*Math.cos(a),1.97,6.2,a,true);
      }
      band(x,45.05,z,1.68,2.94,sand,12);
      lathe(x,z,[[47.99,1.26,1.26,cream],[49.1,.89,.82,sand],
        [50.97,1.05,.82,cream],[51.99,.34,.33,cream]],8);
    }
    for(const side of [-1,1]) {
      for(let i=-3;i<=3;i++)
        sash(side*18.99,13.78,.49+i*4.4,2.49,8.77,-side*pi/2,true);
      for(const h of [1.32,6.52,22.35,25.9,26.67])
        box(side*18.99,h,.5,.75,.49,33.1,sand);
      for(const x of [side*13.72,side*7.31])
        sash(x,12.17,19.49,2.91,7.44,0,true);
    }
    // Portico, six full-height shafts and broad stairs to the Alter Markt.
    for(let i=0;i<8;i++)box(.07,.121*(i+1),28.73-i*.37,22.3-i*.13,.242*(i+1),.43,lime);
    box(.07,.91,22.59,22.02,1.82,6.68,sand);
    for(let i=0;i<6;i++)column(-9.45+i*3.8,1.82,25.5,11.75,.65,facade);
    ridge(.08,13.89,23.36,22.43,4.14,8.04,facade);
    box(0,5.84,19.59,5.88,8.31,.53,0x5e493a);
    // Schinkel's cylindrical drum, an open peristyle and the 42 m walk.
    const x=.34,z=.61;
    band(x,27,z,15.78,.92,sand);
    band(x,27.92,z,12.89,14.08,facade);
    for(let i=0;i<28;i++){
      const a=i*turn/28, b=a+pi/28;
      column(x+14.92*Math.sin(a),27.92,z+14.92*Math.cos(a),13.3,.51,facade);
      sash(x+12.89*Math.sin(b),34.45,z+12.89*Math.cos(b),1.49,7.24,-b,false);
    }
    band(x,41.19,z,15.74,.81,cream);
    band(x,42,z,13.26,7.52,copper);
    for(let i=0;i<36;i++){
      const a=i*turn/36;
      box(x+13.19*Math.sin(a),45.79,z+13.19*Math.cos(a),.25,7.55,.39,seam,-a);
      box(x+15.48*Math.sin(a),42.63,z+15.48*Math.cos(a),.19,1.25,.19,sand);
    }
    band(x,43.23,z,15.67,.11,sand);
    dome(x,49.52,z,13.23,13.23,12.99);
    band(x,62.43,z,2.24,.43,cream);
    band(x,62.86,z,1.67,3.81,pane,12);
    for(let i=0;i<8;i++)column(x+1.94*Math.sin(i*pi/4),62.86,z+1.94*Math.cos(i*pi/4),3.82,.18);
    lathe(x,z,[[66.68,2.41,2.41,copper],[67.15,2.29,2.29,copper],
      [69.94,1.03,1.03,seam],[72.31,.4,.4,copper]],16);
    globe(x,72.77,z,.71,gilt);
    cross(x,73.41,z,4.59);
    // 25 m market obelisk, well clear of the portico.
    shell(plans[1],0,.44,shade,sand);
    for(const [w,h,y,t] of [[6.92,1.21,.44,sand],[5.32,1.47,1.65,cream],[4.91,.73,3.12,shade],
      [4.23,4.05,3.85,rose],[4.67,.62,7.9,sand]])box(.28,y+h/2,51.57,w,h,w,t);
    for(let i=0;i<18;i++)box(.28,8.95+.86*i,51.57,3.13-i*.093,.863,3.13-i*.093,0xb78775);
    for(const dir of [-1,1]){
      box(.28+dir*2.15,5.92,51.57,.14,1.41,1.31,sand);
      box(.28,5.92,51.57+dir*2.15,1.31,1.41,.14,sand);
      for(const q of [-1,1]){
        box(.28+dir*3.41,1.05,51.57+q*3.36,1.42,1.19,1.43,sand);
        globe(.28+dir*3.41,1.94,51.57+q*3.36,.53,lime);
      }
    }
    roof(.28,24.0,51.57,1.54,1.54,1,rose,.72);
  }


  if(id==="palace409-stadtschloss") {
    const stucco=0xe6a28e, bronze=0x5c895e;
    shell(main,0,15,stucco,0x647c7a);
    bays(main,15,4.62,[[2.72,2.24,1.81],[7.25,3.8,2.16],[12.08,2.65,1.93]],
      {trim:cream,pilasters:true,min:2.86});
    roof(-.28,15,-46,92.17,30.54,4.27,copper,8.48);
    for(const dir of [-1,1]) {
      roof(dir*36.09,15,2.2,13.2,96.2,3.48,copper,5.61);
      roof(dir*40.71,15,46.2,15.61,21.88,3.72,copper,5.74);
      for(let j=0;j<5;j++) {
        const x=dir*(3.74+4.4*j);
        box(x,16.28,-58.56,1.64,1.7,1.96,cream);
        box(x,16.25,-59.61,1.03,1.07,.15,pane);
        ridge(x,17.1,-58.91,2.23,.66,1.78,cream);
      }
    }
    ridge(-.23,15.48,-67.59,22.69,3.95,2.01,cream);
    // Fortunaportal, including an actual break in the measured court wall.
    box(.02,10.95,63.69,5.07,8.12,8.4,stucco);
    for(const side of [-1,1]) {
      column(side*3.25,.25,68.21,11.44,.52);
      column(side*5.04,.25,67.48,11.44,.52);
      urn(side*5.12,15.75,66.11,.61);
      box(side*2.51,7.37,67.86,.51,1.46,1.16,sand);
    }
    box(.07,12.25,67.23,12.94,1.13,3.57,cream);
    box(.07,15.25,63.95,12.74,.61,8.29,sand);
    band(.07,15.53,64.11,4.15,4.26,cream,12);
    dome(.07,19.79,64.11,4.26,4.26,3.6,copper);
    band(.07,23.28,64.11,1.76,1.95,cream,8);
    dome(.07,25.18,64.11,1.87,1.87,1.66,bronze);
    globe(.07,27.23,64.11,.57,gilt);
    lathe(.07,64.11,[[27.6,.59,.56,gilt],[29.24,.39,.39,gilt],[29.96,.29,.26,gilt]],8);
    globe(.07,30.24,64.11,.28,gilt);
  }

  if(id==="palace409-rathaus") {
    shell(main,0,20,0xdac6a6,zinc);
    bays(main,20,3.57,[[3.48,3.15,1.61,1],[9.21,4.08,1.78],[15.18,3.68,1.97]],{pilasters:true});
    for(let i=0;i<8;i++)column(-12.72+i*3.62,6.27,13.29,12.68,.46);
    ridge(.12,19.91,12.27,14.23,3.92,4.25,cream);
    band(0,20,5.91,5.99,5.95,cream);
    for(let i=0;i<12;i++){
      const a=i*turn/12;
      sash(6.11*Math.sin(a),23.16,5.91+6.11*Math.cos(a),1.37,3.41,-a,true);
    }
    dome(0,25.79,5.91,6.27,6.27,5.14);
    band(0,30.82,5.91,1.78,.41,gilt);
    lathe(0,5.91,[[31.18,1,.71,gilt],[32.18,.52,.57,gilt],[33.05,1.28,.6,gilt]],12);
    globe(0,34.41,5.91,1.51,gilt);
  }

  if(id==="palace409-barberini") {
    shell(main,0,20.42,0xfaebd7,slate);
    bays(main,20.42,4.55,[[3.53,4.35,2.16,1],[10.61,4.65,2.37],[16.18,3.44,2.23]],
      {pilasters:true,trim:0xeee0c8});
    for(let i=0;i<6;i++)column(-8.99+3.74*i,6.42,27.86,12.91,.488);
    for(let i=0;i<5;i++){
      const x=-7.19+i*3.74;
      sash(x,3.72,28.17,2.43,4.44,0,true);
      urn(x,20.63,27.09,.61,cream);
    }
    box(.18,6.34,27.82,20.82,.614,2.15,sand);
    box(.17,20.53,27.34,21.12,.66,3.14,sand);
    for(let i=0;i<14;i++){
      const x=-8.88+i*1.41;
      box(x,20.81,16.08,1.26,.714,11.84,0x9cbbc1);
    }
    for(const x of [-14.79,15.4])
      box(x,20.76,-9.6,4.04,.68,29.52,zinc);
  }

  if(id==="palace409-cecilienhof") {
    const oak=0x544336, brick=0xa8583c, tiles=0x964938;
    shell(main,0,7.81,0xebd8b7,tiles);
    bays(main,7.81,3.25,[[2.48,2.11,1.74],[5.86,1.94,1.51]],{timber:true,trim:oak,min:2.18});
    // Route the ridges around the five surveyed courts.
    const roofs=[
      [-37.32,21.13,39.43,8.37,5.24],[-53.63,8.11,8.3,34.66,5.25],
      [-38.24,-4.95,28.34,8.47,5.42],[-21.08,7.36,6.72,56.67,5.24],
      [-8.98,-26.48,43.72,12.03,6.12],[19.17,-22.42,21.94,5.78,5.03],
      [25.68,2.81,10.39,46.37,6.88],[43.23,5.9,32.61,9.34,4.94],
      [54.19,21.48,9.47,28.94,5.08],[43.96,32.49,28.2,8.94,5.42],
      [.16,26.49,40.44,8.12,5.41],[-19.13,29.29,11.31,15.29,5.19],
      [-26.93,-26.51,8.34,12.26,5.26],
    ];
    for(const [x,z,w,d,h] of roofs){
      const rotate=w<d;
      roof(x,7.81,z,Math.max(w,d),Math.min(w,d),h,tiles,Math.min(w,d)*.38,rotate?pi/2:0);
    }
    // Clusters of patterned brick chimney shafts, independently capped.
    for(const [j,[x,z]] of [[-54,-4],[-54,16],[-42,21],[-30,21],[-22,24],
      [-17,-26],[-5,-26],[8,-26],[26,-16],[26,1],[26,12],[44,6],[54,25],[35,32],[5,26]].entries()) {
      const h=14.85+j%3*.71;
      box(x,10.61,z,1.82,5.61,1.44,brick);
      for(const sign of [-1,1]) {
        const px=x+.434*sign;
        box(px,(13.33+h)/2,z,.692,h-13.33,.68,brick);
        box(px,h,z,.868,.314,.86,0xc97952);
        for(let i=0;i<3;i++)box(px,13.6+i*.422,z,.721,.119,.721,i%2?0x804332:0xc46f46);
      }
    }
    // Several half-timbered gables face the entrance court.
    for(const [x,z,w] of [[-17.23,36.73,7.25],[3.47,31.54,6.2],[32.32,36.9,5.52],
      [-37.1,25.35,5.58],[-20.11,-33.5,5.74]]){
      ridge(x,7.81,z,w,4.31,1.39,cream);
      for(let i=-2;i<=2;i++){
        const h=4.2-Math.abs(i)*1.324;
        box(x+i*.96,7.81+h/2,z+.752,.19,h,.202,oak);
      }
    }
  }

  if(id==="palace409-muehle") {
    // Mapped octagonal ground course, tapered clapboarding and gallery.
    shell(main,0,4.91,sand,shade);
    lathe(0,-.43,[[4.88,7.97,7.97,0xac7855],[11.68,6.24,6.24,0x9b6244],
      [12.37,6.33,6.33,shade],[22.75,4.23,4.23,0x554838],[23.16,4.46,4.46,0x454239]],8);
    dome(0,23.04,-.43,4.56,4.56,2.74,0x4d483e);
    band(0,11.89,-.43,8.74,.48,shade,16);
    for(let i=0;i<32;i++){
      const a=i*turn/32;
      box(8.43*Math.sin(a),12.92,8.43*Math.cos(a)-.43,.134,1.23,.134,cream);
      box(8.39*Math.sin(a),13.56,8.39*Math.cos(a)-.43,1.74,.13,.124,cream,-a);
    }
    // Static lattice sails in the vertical plane. The native slats follow
    // discrete steps, keeping the same reach and axle position.
    function spar(a:number,r:number,s:number,w:number,h:number,tone:number){
      const n=native?Math.ceil(w/.44):1;
      for(let i=0;i<n;i++){
        const u=r+w*((i+.5)/n-.5), c=Math.cos(a), v=Math.sin(a);
        if(native)box(c*u-v*s,22.46+v*u+c*s,7.36+s*.02,w/n+.09,h+.218,.28,tone);
        else {
          const p=(x:number,y:number):[number,number,number]=>[c*x-v*y,22.46+v*x+c*y,7.36+s*.02];
          face(tone,.93,p(r-w/2,s-h/2),p(r+w/2,s-h/2),p(r+w/2,s+h/2),p(r-w/2,s+h/2));
        }
      }
    }
    box(0,22.46,5.14,1.01,1.04,5.77,slate);
    for(let i=0;i<4;i++) {
      const a=i*pi/2+.63;
      spar(a,6.76,0,13.52,.411,0x443c32);
      for(let q=1;q<=4;q++)spar(a,8.03,.43*q,10.69,.097,0xd6c9ac);
      for(let q=0;q<15;q++)spar(a,2.85+.732*q,.82,.117,1.84,0xb98758);
    }
  }

  if(id==="palace409-galerie" || id==="palace409-kammern") {
    const gallery=id==="palace409-galerie";
    shell(main,0,8,sun,copper);
    bays(main,8,4.12,[[3.87,4.64,2.47,1]],{trim:cream,pilasters:true,vases:true});
    if(gallery)roof(0,8,0,96.41,14.34,2,copper,6.87);
    else box(0,8.14,-.38,109.48,.29,12.71,copper);
    const x=gallery?-2.28:-1.84, z=gallery?0:1.55;
    dome(x,8.16,z,gallery?6.96:6.42,gallery?9.12:6.72,gallery?3.84:4.48);
    globe(x,gallery?12.31:12.96,z,.42,gilt);
    for(const side of [-1,1]) {
      const a=gallery?24.06:30.69;
      ridge(a*side,7.78,gallery?8.21:7.68,6.27,1.34,.83,cream);
    }
  }

  if(id==="palace409-charlottenhof") {
    shell(main,0,6.64,0xecdbc1,zinc);
    bays(main,6.64,3.42,[[3.35,3.04,1.62]],{trim:cream,min:2.61});
    roof(-.88,6.64,.94,27.12,12.91,1.03,slate,5.84,pi/2);
    for(const side of [-1,1]) {
      for(let i=0;i<4;i++)column(side*9.74,.71,-2.36+2.46*i,5.48,.267);
      ridge(side*8.15,6.42,1.48,10.11,1.76,4.14,cream,pi/2);
    }
    for(let i=0;i<5;i++)box(9.78+.381*i,.098*(5-i),1.45,.42,.196*(5-i),8.36,sand);
  }

  if(id==="palace409-orangerie") {
    shell(main,0,9.48,sun,0xa7a395);
    bays(main,9.48,4.97,[[4.66,6.42,2.97,1]],{pilasters:true,trim:cream});
    for(const side of [-1,1]){
      const x=side*12.98;
      box(x,16.29,-3.76,9.47,13.68,14.93,sun);
      for(const y of [10.26,15.03,22.98])box(x,y,-3.76,10.44,.59,15.83,cream);
      for(const h of [12.36,18.56])
        for(let i=-1;i<=1;i++)sash(x+i*2.91,h,3.73,1.47,h<15?2.45:3.72,0,true);
      for(let i=-2;i<=2;i++)column(x+2.05*i,23.14,2.46,4.61,.248);
      box(x,27.84,-3.76,10.01,.58,15.87,cream);
      roof(x,28.12,-3.76,16.04,10.16,1.93,0xaa654e,4.62,pi/2);
      roof(side*70.08,9.45,-4.74,101.94,16.66,2.91,0x998e75,7.61);
      // Glazed high windows of the winter garden.
      for(let i=0;i<20;i++) {
        const u=side*(21.09+i*4.97);
        box(u,10.54,-1.16,4.52,.21,5.1,0x94a9a2);
      }
    }
    for(let i=-3;i<=3;i++)column(i*2.57,9.41,5.61,4.73,.26);
    box(-.12,14.37,5.72,17.54,.48,3.07,cream);
    for(const x of [-7.17,-5.06,-2.65,0,2.65,5.06,7.17])urn(x,14.62,5.51,.49);
  }

  if(id==="palace409-babelsberg") {
    const brick=0xd9b877;
    shell(main,0,9.27,brick,slate);
    bays(main,9.27,3.13,[[2.76,2.42,1.55],[6.71,2.63,1.59,1]],{trim:cream,min:2.33});
    for(const [x,z,r,h] of [[-10.19,-14.13,5.39,12.15],[5.74,-11.48,1.55,22.31],
      [-11.05,24.34,1.63,23.1],[-10.96,30.97,4.14,17.38],[5.48,-4.42,7.93,13.32]]) {
      band(x,7.72,z,r,h-7.72,brick,16);
      band(x,h-.41,z,r+.27,.49,cream,16);
      for(let i=0;i<12;i++){
        const a=i*turn/12;
        box(x+r*Math.sin(a),h+.46,z+r*Math.cos(a),r*.249,.89,.34,brick,-a);
        if(i%2===0&&r>2)
          sash(x+r*Math.sin(a),h-2.41,z+r*Math.cos(a),1.18,2.02,-a,true);
      }
      if(r>2)lathe(x,z,[[h,r-.34,r-.34,slate],[h+r*.95,.18,.18,slate]],8);
    }
    roof(2.98,9.27,9.59,13.71,12.97,4.81,slate,3.74,.53);
    roof(-2.87,9.27,18.7,11.27,10.71,4.11,slate,2.68,.53);
  }

  if(id==="palace409-franz") {
    shell(main,0,10.78,sun,cream);
    for(let i=2;i<=14;i++){
      const a=i*turn/16;
      sash(11.57*Math.sin(a),5.24,.41+9.84*Math.cos(a),1.93,5.41,-a,true);
    }
    lathe(0,.32,[[10.71,12.06,10.29,cream],[11.34,12.13,10.3,cream]]);
    dome(0,11.33,.32,11.98,10.13,5.71,seam);
    globe(0,17.12,.32,.54,gilt);
    for(const x of [-5.47,-1.78,1.78,5.47])column(x,.72,12.03,8.69,.462);
    ridge(.02,9.84,10.77,14.81,2.95,3.75,cream);
  }

  if(id==="palace409-tor") {
    for(const plan of plans)shell(plan,0,8.12,sun,sand);
    box(0,8.79,0,18.78,1.43,10.79,cream);
    box(0,10.65,0,18.28,2.36,10.42,honey);
    box(0,12.05,0,18.92,.616,11.16,cream);
    for(const side of [-1,1]){
      for(const x of [-8.15,-3.85,3.85,8.15]){
        column(x,.58,5.55,7.59,.48,cream);
        box(x,4.27,-5.56,1.01,7.25,.51,cream);
        urn(x,12.34,side*4.57,.48);
      }
      box(0,10.67,side*5.31,5.62,1.54,.42,sand);
      globe(0,10.63,side*5.51,.74,gilt);
      for(let i=0;i<7;i++) {
        const theta=(i+.5)*pi/14;
        for(const dir of [-1,1]){
          const x=dir*(2.44+2.45*Math.cos(theta))/2;
          box(x,5.78+2.38*Math.sin(theta),side*.152,
            2.48-2.39*Math.cos(theta),.538,8.73,sun);
        }
      }
    }
    for(const x of [-5.85,5.85])box(x,6.4,0,2.11,3.57,8.94,sun);
  }
  works.finish();
}

