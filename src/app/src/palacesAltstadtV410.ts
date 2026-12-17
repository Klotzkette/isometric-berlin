import { facadesV409 } from "./palacesFacadesV409";
import type { PalacePlanV409, stoneworkV409 } from "./palacesStoneworkV409";

type Work = ReturnType<typeof stoneworkV409>;
type XYZ = [number, number, number];
const stone = 0xe9d8b8, shade = 0xb9a382, milk = 0xffefd2, gilt = 0xe2af49;
const windowGlass = 0x476171, iron = 0x45535b, bronze = 0x69513a;
const chalk = 0xf3e7d0, copper = 0x66a491, oxidized = 0x47796d;
const pi = Math.PI;

// Local horizontal elevation plane. Its outward normal is always +depth.
function facade(work: Work, x: number, z: number, a = 0) {
  const c = Math.cos(a), s = Math.sin(a);
  const local = (u: number, y: number, d: number): XYZ =>
    [x+c*u-s*d, y, z+s*u+c*d];
  function fit(u: number, y: number, offset: number, w: number, h: number, d: number, tint: number) {
    work.box(...local(u,y,offset),w,h,d,tint,a);
  }
  function line(x: number,y: number,u: number,v: number,z: number,w: number,d: number,tone: number) {
    if (work.native) {
      const n = Math.max(1,Math.ceil(Math.abs(v-y)/Math.max(w,.18)));
      for (let i=0;i<n;i++) {
        const t=(i+.5)/n;
        fit(x+(u-x)*t,y+(v-y)*t,z,Math.abs(u-x)/n+w,Math.abs(v-y)/n+w,d,tone);
      }
      return;
    }
    const length=Math.hypot(u-x,v-y);
    if (!length) return;
    const dy=(u-x)*w/(length*2), dx=(y-v)*w/(length*2);
    const edge=(t:number)=>[local(x+dx,y+dy,t),local(u+dx,v+dy,t),
      local(u-dx,v-dy,t),local(x-dx,y-dy,t)] as const;
    const front=edge(z+d/2),back=edge(z-d/2);
    work.face(tone,1,...front);
    work.face(tone,.75,...back);
    for(let i=0;i<4;i++) {
      const j=(i+1)%4;
      work.face(tone,i===0?1.06:.68,front[i],front[j],back[j],back[i]);
    }
  }
  function curve(x: number, y: number, z: number, r: number, h: number, w: number,
    d: number, tone: number, count=14) {
    for(let i=0;i<count;i++) {
      const t=pi*i/count,b=pi*(i+1)/count;
      line(x+r*Math.cos(t),y+h*Math.sin(t),x+r*Math.cos(b),y+h*Math.sin(b),z,w,d,tone);
    }
  }
  return {local,fit,line,curve};
}

// Clear barrel vault. The curved soffit and the two spandrel faces are cut
// from the same horizontal chords, so the passage is open from either side.
function vault(work:Work, x:number,y:number,r:number,rise:number,back:number,front:number,
  cap:number,tone:number) {
  const steps=work.native ? 14 : 26;
  for(let i=0;i<steps;i++){
    const a=pi*i/steps,b=pi*(i+1)/steps;
    const x0=x+r*Math.cos(a),x1=x+r*Math.cos(b);
    const y0=y+rise*Math.sin(a),y1=y+rise*Math.sin(b);
    if(work.native){
      const h=cap-(y0+y1)/2;
      work.box((x0+x1)/2,cap-h/2,(back+front)/2,x0-x1,h,front-back,tone);
    }else{
      work.face(tone,.61,[x0,y0,back],[x1,y1,back],[x1,y1,front],[x0,y0,front]);
      for(const z of [back,front]) work.face(tone,z===front?1:.91,
        [x0,y0,z],[x1,y1,z],[x1,cap,z],[x0,cap,z]);
    }
  }
}

export function brandenburgGateV410(work:Work, plans:PalacePlanV409[]) {
  const {shell,box,lathe}=work;
  const {column}=facadesV409(work);
  const plaster=0xf2daae;
  for(const plan of plans)shell(plan,0,9.82,plaster,shade);
  // Three passages follow the retained four pier cuts of way 50637691.
  vault(work,0,5.86,2.45,2.45,-5.62,5.65,9.83,plaster);
  for(const side of [-1,1])vault(work,side*5.85,3.04,.97,.97,-5.57,5.58,9.83,plaster);
  for(const [height,width,h,d,color] of [
    [9.86,19.05,.42,11.51,stone],[10.49,18.86,.89,11.29,plaster],
    [11.09,19.58,.38,11.95,milk],[12.52,18.74,2.52,11.06,plaster],
    [13.88,19.25,.27,11.55,stone],
  ])box(0,height,0,width,h,d,color);

  // The field face is west, towards Luisenplatz (negative local z).
  for(const side of [-1,1]){
    const west=side<0;
    const {fit,line,curve}=facade(work,0,side*5.63,west?pi:0);
    for(const x of [-8.05,-3.69,3.69,8.05]){
      fit(x,1.43,.04,2.23,2.84,.49,stone);
      fit(x,2.81,.22,2.43,.28,.66,shade);
      if(west) {
        for(const at of [x-.53,x+.53])column(at,2.91,-6.14,6.91,.413,milk);
        fit(x,10.38,.54,2.31,1.08,1.62,stone);
        fit(x,11.14,.62,2.51,.34,1.75,milk);
        fit(x,12.58,.42,2.13,2.61,1.34,plaster);
        fit(x,13.86,.47,2.37,.28,1.55,stone);
      }else{
        fit(x,6.18,.065,1.04,6.68,.37,milk);
        for(const y of [2.98,9.29,9.66])fit(x,y,.173,1.32,.217,.59,stone);
        for(let i=-1;i<=1;i++)fit(x+i*.34,9.47,.35,.17,.27,.25,shade);
      }
      // Trophies set on the four plinths, with splayed standards and shields.
      const z=west?.53:-.09;
      fit(x,14.18,z,1.76,.39,1.12,stone);
      for(const dir of [-1,1]) {
        line(x,14.21,x+dir*.92,15.87,z,.136,.14,shade);
        line(x+dir*.13,14.32,x+dir*.63,15.52,z+.087,.33,.13,milk);
        fit(x+.92*dir,15.91,z,.16,.18,.18,stone);
      }
      fit(x,14.69,z+.19,.78,.85,.39,stone);
      lathe(x,side*(5.63+z),[[14.93,.36,.33,shade],[15.38,.32,.28,milk],
        [15.62,.12,.16,stone],[15.86,.085,.085,shade]],8);
    }
    for(const [x,r,y] of [[0,2.45,5.86],[-5.85,.97,3.04],[5.85,.97,3.04]]) {
      for(const dir of [-1,1]){
        fit(x+dir*(r+.09),y/2,.095,.18,y,.32,milk);
        fit(x+dir*(r+.145),y,.141,.32,.21,.38,shade);
      }
      curve(x,y,.084,r+.139,r+.139,.26,.38,stone);
      curve(x,y,.247,r+.035,r+.035,.066,.12,milk);
      fit(x,y+r+.23,.298,.42,.65,.31,shade);
      fit(x,y+r+.39,.41,.53,.18,.28,milk);
    }
    for(const x of [-5.85,5.85]){
      if(west){
        for(const y of [5.92,8.11])curve(x,y,.10,.9,-.51,.12,.19,milk,10);
        fit(x,7.23,.12,1,1.26,.39,stone);
      }else{
        for(const y of [4.67,7.59,8.01])fit(x,y,.08,3.32,.181,.42,stone);
        fit(x,6.12,.036,3.04,1.86,.24,shade);
        for(const side of [-1,1]) {
          line(x-.77*side,5.47,x+side,6.75,.194,.155,.21,milk);
          fit(x+side*.87,6.22,.19,.52,.71,.18,stone);
        }
        fit(x,6.26,.24,.68,1.06,.22,stone);
        curve(x,9.49,.11,1.53,-.57,.14,.26,milk);
      }
      fit(x,12.51,-.08,3.18,1.84,.24,stone);
      fit(x,12.51,.041,2.98,1.65,.094,plaster);
    }
    for(let i=-26;i<=26;i++)fit(i*.35,10.84,.087,.16,.19,.25,shade);
    fit(0,12.51,-.052,5.5,1.85,.24,stone);
    fit(0,12.51,.079,5.32,1.66,.08,plaster);
    if(west){
      fit(0,14.66,-.13,2.35,1.52,1.14,stone);
      for(const side of [-1,1]){
        line(side*.88,14.99,side*2.35,14.32,.11,.44,.69,milk);
        line(side*1.14,14.79,side*1.78,15.56,.14,.22,.52,milk);
      }
      curve(0,15.15,.22,.92,.78,.33,.51,stone);
      fit(0,15.24,.46,1.32,1.32,.35,milk);
      fit(0,16.18,.17,.77,.49,.59,stone);
      fit(0,16.56,.17,.24,.34,.24,gilt);
    }
  }
}

// The museum photograph shows 4 + 5 + 4 openings. The OSM entrance
// projection splits bay 7, so treating each short segment as a wall would
// suppress that bay and displace the other four central openings.
export function barberiniV410(work:Work) {
  const {box}=work;
  const {column,urn}=facadesV409(work);
  function bay(x:number,z:number,y:number,width:number,h:number,arched:boolean,door=false) {
    const {fit,line,curve}=facade(work,x,z);
    const r=width/2, top=y+h;
    const rise=arched?r:0;
    for(const dir of [-1,1]) fit(dir*(r+.09),y+(h-rise)/2,.094,.18,h-rise,.265,stone);
    fit(0,y+h/2-rise/2,.095,width,h-rise,.16,door?bronze:windowGlass);
    if(arched) {
      // Continuous fanlights with radial bars radiating from the transom.
      for(let i=0;i<12;i++){
        const a=i/12*pi, b=(i+1)/12*pi;
        if(!work.native)work.face(door?bronze:windowGlass,1,[x,top-r,z+.175],
          [x+r*Math.cos(a),top-r+r*Math.sin(a),z+.175],
          [x+r*Math.cos(b),top-r+r*Math.sin(b),z+.175]);
        else if(i<6)fit(0,top-r+r*(i+.5)/6,.095,width*Math.sqrt(1-(i+.5)**2/36),r/6,.16,door?bronze:windowGlass);
      }
      curve(0,top-r,.16,r+.115,r+.115,.21,.27,milk,12);
      for(let i=1;i<6;i++)line(0,top-r,r*Math.cos(i*pi/6),top-r+r*Math.sin(i*pi/6),.21,.055,.08,stone);
    }
    fit(0,top-rise,.185,width+.31,.12,.19,milk);
    fit(0,y-.078,.17,width+.55,.18,.39,milk);
    fit(0,y+(h-rise)*.64,.204,width,.069,.085,stone);
    for(const u of [-.25,0,.25])fit(width*u,y+(h-rise)/2,.21,.068,h-rise,.081,milk);
  }

  for(const [x,z] of [[-16.96,22.43],[17.398,22.599]]) {
    const {fit,line,curve}=facade(work,x,z);
    for(const y of [.84,6.42,12.76,13.43,18.86,20.01])
      fit(0,y,.145,14.24,.249,.5,y===13.43?shade:stone);
    for(let i=0;i<4;i++) {
      const t=(i-1.5)*3.48;
      const garage=x>0 && i===3;
      if(garage) {
        fit(t,2.1,.145,2.95,3.55,.29,0xb7ac94);
        for(let j=0;j<8;j++)fit(t,.67+j*.417,.293,2.78,.349,.07,0xd4c9b0);
      }else bay(x+t,z,1.14,1.51,2.19,false);
      bay(x+t,z,4.07,1.34,.83,false);
      for(const h of [7.03,13.89]){
        bay(x+t,z,h,1.75,h>10?3.44:2.84,false);
        const y=h+(h>10?3.91:3.26);
        fit(t,y,.167,2.41,.148,.49,milk);
        if(i===0 || i===3)for(const d of [-1,1])line(t+d*1.22,y,t,y+.52,.16,.17,.48,stone);
        else curve(t,y,.16,1.13,.53,.17,.48,stone,10);
      }
      bay(x+t,z,10.64,1.39,.87,false);
    }
  }

  const {fit}=facade(work,0,27.47);
  for(let i=0;i<5;i++){
    const x=.41+(i-2)*3.94, front=i===2?28.48:27.47;
    // Ground arcade and the narrow projected centre entrance.
    if(i===2) {
      box(x,2.5,front+.18,2.83,4.2,.36,bronze);
      for(const d of [-1,1]) {
        box(x+d*.64,2.58,front+.42,1.11,3.71,.12,windowGlass);
        box(x+d*.64,5.75,front+.26,1.78,.29,.68,stone);
      }
      box(x,4.86,front+.16,3,.44,.49,milk);
      box(x,5.31,front+.31,1.92,.17,.094,bronze);
    }else bay(x,front,.43,2.57,5.07,true,true);
    bay(x,front,7.13,2.31,5.13,true);
    bay(x,front,13.88,2.23,4.87,true);
    for(const y of [6.69,13.53]) {
      box(x,y,front+.54,3.91,.158,.54,stone);
      for(let j=-4;j<=4;j++)box(x+j*.327,y-.38,front+.56,.115,.773,.132,milk);
    }
  }
  for(const y of [6.12,12.92,19.51,20.16])fit(.41,y,.51,20.91,.394,2.42,stone);
  for(let i=0;i<6;i++) {
    const x=.41+(i-2.5)*3.94;
    column(x,6.24,28.286,13.31,.496,milk);
    fit(x,20.71,.48,.96,1.01,1.19,milk);
    urn(x,21.21,27.95,.68,stone);
    fit(x,3.19,.408,1.03,5.76,1.54,stone);
    for(let k=0;k<8;k++)fit(x,.86+.68*k,.61,1.05,.588,1.19,chalk);
  }
  fit(.41,21.17,.44,20.74,.19,.56,stone);
  for(let i=-38;i<=38;i++)fit(.41+i*.251,20.73,.45,.115,.86,.216,milk);

  // The roof glass sits between the two rear wings, directly over the hall.
  for(let i=0;i<14;i++){
    const x=-8.88+i*1.41;
    box(x,20.81,16.08,1.31,.714,11.84,0x9cbbc1);
    box(x-.657,21.17,16.08,.111,.13,11.87,iron);
  }
  for(const z of [10.26,16.08,21.91])box(.25,21.17,z,19.85,.13,.141,iron);
  for(const x of [-14.79,15.4]){
    box(x,20.76,-9.6,4.04,.68,29.52,0x7d8c8d);
    for(let i=0;i<7;i++)box(x,21.11,-22.94+4.49*i,3.96,.171,.12,iron);
  }
  // The measured Alter Markt outline stops 1–2 metres short of the
  // projecting entrance. Stone thresholds bridge this gap.
  work.shell({id:0,rings:[[[-24.22,21],[24.1,21],[24.1,26.8],[10.65,30.18],
    [-11.62,29.3],[-24.22,26.8]]]},.145,.441,shade,0xd4c9b8,false);
  for(const z of [28.58,29.12])box(.52,.481,z,20.56,.082,.14,0xa59585);
  box(.38,.244,-10.01,19.71,.346,37.88,0xcabda9);
  // Twin rows of clipped shrubs inside the open courtyard.
  for(const x of [-6.6,7.5])for(let i=0;i<5;i++) {
    const z=4.18-i*6.19;
    box(x,.67,z,3.48,.61,4.94,0x958975);
    box(x,1.24,z,3.3,.77,4.79,i%2?0x527039:0x627d41);
  }
}

// Schinkel's two high half-round lights, the four blessing angels, the
// ambulatory and the slits in the dome drum are separate from the nave.
export function nikolaiV410(work:Work) {
  const {box,lathe}=work;
  for(const side of [-1,1]) {
    const {fit,line,curve,local}=facade(work,side===1?19.036:-18.92,.49,-side*pi/2);
    const r=7.49,h=5.52,y=18.83;
    const glass=[0x506671,0x527579,0x506b74,0x577484,0x677a82,0x827565];
    for(let i=0;i<18;i++) {
      const a=i*pi/18,b=(i+1)*pi/18;
      if(!work.native)work.face(glass[Math.floor(i/3)],.78,local(0,y,.18),
        local(r*Math.cos(a),y+h*Math.sin(a),.18),local(r*Math.cos(b),y+h*Math.sin(b),.18));
      else fit(0,y+h*(i+.5)/18,.11,2*r*Math.sqrt(1-(i+.5)**2/324),h/18,.145,0x44606b);
      if(i%2===0)line(0,y,r*Math.cos(a),y+h*Math.sin(a),.269,.09,.16,iron);
    }
    curve(0,y,.248,r+.16,h+.16,.32,.431,chalk,22);
    curve(0,y,.239,r*.67,h*.67,.123,.14,iron,18);
    fit(0,y,.27,15.88,.44,.731,stone);
    for(const v of [-1,1]) {
      fit(v*12.23,13.72,.071,.86,23.41,.362,chalk);
      fit(v*12.23,24.97,.264,1.36,.71,.548,stone);
    }
    for(const z of [-18.45,19.36]) {
      const X=side===1?19.03:-18.84;
      // The folded wings taper to either side of the existing robe.
      for(const d of [-1,1]){
        for(let i=0;i<5;i++)box(X+d*(.69+.168*i),49.76+i*.287,z-.487,
          .384,1.95-i*.097,.66,stone);
        box(X+d*.84,50.19,z+.37,.84,.45,.39,chalk);
        box(X+d*1.08,50.52,z+.51,.32,.59,.28,stone);
      }
      lathe(X,z,[[51.23,.287,.29,stone],[51.67,.51,.51,chalk],[52.03,.473,.46,chalk],
        [52.29,.17,.17,stone]],10);
      for(let i=0;i<4;i++) {
        const {fit}=facade(work,X,z,i*pi/2);
        for(let j=0;j<5;j++)fit(0,36.03+j*.721,2.891,1.87,.184,.21,iron);
        fit(0,41.73,2.47,3.74,.37,.45,stone);
      }
    }
  }
  // Parapets, mouldings, cast-iron balustrade and the copper dome seams.
  const X=.34,Z=.61;
  for(const [y,r,d,tone] of [[40.99,15.97,.26,shade],[41.81,16.17,.35,milk],[42.19,15.78,.25,stone],
    [43.02,13.57,.22,oxidized],[48.76,13.62,.24,copper],[49.37,13.74,.31,oxidized]]) {
    lathe(X,Z,[[y,r,r,tone],[y+d,r,r,tone]],48);
  }
  for(let i=0;i<36;i++) {
    const a=pi*(2*i+1)/36;
    const {fit}=facade(work,X,Z,-a);
    fit(0,46.19,13.217,.64,1.97,.22,iron);
    for(const d of [-1,1])fit(.416*d,46.19,13.32,.19,2.13,.24,copper);
    fit(0,47.26,13.32,.98,.219,.31,copper);
    for(const d of [-1,0,1])fit(.62*d,42.76,15.43,.101,.98,.174,iron);
    if(!work.native)for(let j=0;j<7;j++){
      const t=1.52*j/8,b=t+1.52/8;
      const seam=facade(work,X,Z,-a-pi/2);
      seam.line(-13.238*Math.cos(t),49.52+12.99*Math.sin(t),
        -13.238*Math.cos(b),49.52+12.99*Math.sin(b),0,.136,.152,oxidized);
    }
  }
  // Pave the short landing between the mapped square and the steps.
  box(.06,.206,30.48,22.26,.396,3.98,0xcac0ac);
  // A recessed inscription panel and the perimeter entablature sit above
  // the south pediment. The church has no third glazed lunette here.
  const south=facade(work,.08,19.46);
  for(const [h,w,d,tone] of [[1.38,.42,.55,stone],[6.68,.37,.45,stone],[18.9,.61,.65,chalk],
    [24.36,.41,.65,stone],[25.73,.35,.72,chalk],[26.72,.8,.93,stone]]) {
    south.fit(0,h,.054,33.71,w,d,tone);
  }
  south.fit(0,21.74,.19,20.06,2.93,.36,shade);
  south.fit(0,21.74,.306,19.6,2.47,.226,chalk);
  for(let i=-16;i<=16;i++)south.fit(i*.551,21.71,.443,.322,.696,.061,stone);
  for(const d of [-1,1]){
    for(const dx of [3.51,10.99,16.05])south.fit(d*dx,10.24,.17,.81,16.86,.424,stone);
    for(let i=0;i<11;i++)south.fit(d*(3.28+1.23*i),25.31,.27,.39,.52,.52,stone);
  }
  const front=facade(work,.08,27.38);
  for(const d of [-1,1]){
    front.line(d*11.21,13.89,0,18.11,.02,.4,.39,chalk);
    front.line(d*9.98,14.14,0,17.74,.06,.148,.24,shade);
    for(let i=0;i<7;i++){
      const x=d*(.87+i*1.03),h=1.97-i*.23;
      front.fit(x,14.47+h/2,.127,.37,h,.27,stone);
      front.fit(x,14.59+h,.16,.265,.298,.29,chalk);
    }
  }
  for(let i=-17;i<=17;i++) front.fit(i*.59,13.67,.065,.285,.275,.293,shade);
  for(let i=0;i<12;i++){
    const a=pi*(i+.5)/12;
    const apsis=facade(work,.08,-17.61,a+pi/2);
    apsis.fit(0,14.13,9.53,.39,23.05,.31,stone);
    apsis.fit(0,25.9,9.54,2.57,.59,.57,chalk);
  }
}

// Potsdam's state parliament. The low balustrade facing the square is
// distinct from the slate ridge over the side galleries and the south wing.
export function stadtschlossV410(work:Work) {
  const {box,lathe}=work;
  const {column,urn,roof}=facadesV409(work);
  const slate=0x51616d, lead=0x798993, rust=0xd98a78;
  const {line,fit,curve}=facade(work,0,67.99);
  vault(work,.02,4.76,2.2,2.18,59.42,67.96,7.19,rust);
  curve(.02,4.76,.126,2.42,2.42,.372,.58,stone);
  for(const d of [-1,1]){
    fit(d*2.39,2.46,.096,.39,4.91,.54,stone);
    fit(d*2.52,4.69,.195,.64,.29,.71,milk);
    line(d*.9,8.35,d*2.54,9.81,.086,.34,.54,milk);
    fit(d*1.14,9.67,.17,.81,.82,.39,stone);
    fit(d*4.29,12.21,.64,3.54,.48,1.71,shade);
    for(let i=0;i<8;i++){
      const a=.436+i*.119;
      const x=d*19.86*Math.sin(a),z=47.16+19.86*Math.cos(a);
      const wall=facade(work,x,z,-d*a);
      // The short chords in the surveyed curved facade do not hold full
      // generic bays. The oval windows instead follow the common curvature.
      if(i%2===0) {
        wall.fit(0,12.96,.165,1.51,1.08,.442,stone);
        wall.fit(0,12.96,.391,1.18,.71,.194,windowGlass);
        wall.fit(0,7.36,.111,1.82,4.46,.375,stone);
        wall.fit(0,7.36,.328,1.49,4.06,.166,windowGlass);
        wall.fit(0,7.36,.435,.127,4.13,.124,milk);
        for(const y of [6.45,8.35])wall.fit(0,y,.435,1.55,.105,.128,milk);
      }
      if(i%2!==0)wall.fit(0,7.36,.247,.578,13.69,.67,stone);
      wall.fit(0,14.73,.284,2.41,.349,.99,milk);
      wall.fit(0,4.37,.255,2.41,.402,.58,stone);
      wall.fit(0,1.77,.061,2.41,3.54,.34,shade);
    }
    const dark=0x4c5862;
    // Rotate the long hipped roofs to run along the galleries. Both gables
    // meet the shorter pavilion roofs instead of a ridge across the court.
    roof(d*36.09,15,2.2,93.8,13.2,3.48,dark,5.61,pi/2);
    roof(d*40.71,15,46.2,21.88,15.61,3.72,dark,5.74,pi/2);
    roof(d*38.63,15,-53.24,21.76,20.61,4.72,slate,6.21);
    for(let j=0;j<20;j++){
      const z=34.55-j*3.23;
      for(const dx of [-1,1]){
        const x=d*36.09+dx*4.56;
        box(x,16.56,z,1.132,1.37,1.98,lead);
        box(x+dx*.626,16.64,z,.134,.925,1.61,0xacc2c6);
        box(x+dx*.702,16.65,z,.045,1.08,.105,iron);
      }
    }
    for(const x of [d*40.71,d*38.63]){
      const z=x===d*40.71?46.2:-53.24,y=z>0?18.67:19.61;
      box(x,y,z,8.77,.437,8.18,lead);
      for(const sign of [-1,1]) {
        box(x+sign*4.3,y+.69,z,.22,.172,8.31,stone);
        box(x,y+.69,z+sign*4.06,8.73,.172,.22,stone);
        for(let i=-6;i<=6;i++){
          box(x+sign*4.31,y+.439,z+i*.632,.128,.574,.128,stone);
          box(x+i*.65,y+.439,z+sign*4.04,.128,.574,.128,stone);
        }
      }
    }
    for(let i=0;i<7;i++){
      const x=d*(18.76+i*2.11);
      box(x,15.99,55.58,2.18,.233,.48,milk);
      box(x,15.43,55.58,.42,1.02,.52,milk);
      for(const dx of [-.69,.69])box(x+dx,15.42,55.58,.146,.89,.23,stone);
    }
    // Freestanding sandstone columns frame the Knobelsdorff stair projection.
    for(const x of [d*2.55,d*6.96]) {
      column(x,4.65,-18.41,9.76,.423,milk);
      box(x,14.81,-18.36,1.74,.65,1.52,stone);
    }
    for(const x of [d*2.32,d*9.49])column(x,4.47,-68.21,10.36,.51,stone);
    for(const x of [d*8.15,d*13.97,d*21.35])urn(x,15.59,-28.39,.49,milk);
    const risalit=facade(work,0,-68.02,pi);
    risalit.line(0,18.86,d*11.31,15.31,.354,.41,.53,stone);
    for(let i=0;i<5;i++){
      const x=d*(1.59+i*1.56);
      risalit.line(x,15.7,x-d*1.78,17.14-i*.27,.173,.457,.62,shade);
    }
  }
  roof(-.28,15,-46,92.17,30.54,4.27,slate,8.48);
  box(-.12,19.37,-46,40.31,.44,6.96,0x95afb2);
  for(let i=-12;i<=12;i++)box(i*1.65,19.63,-46,.126,.151,7.23,lead);
  // Fenestrated lantern and gilded Fortuna with streaming veil.
  for(let i=0;i<12;i++){
    const a=pi*i/6;
    const ring=facade(work,.07,64.11,a);
    ring.fit(0,17.71,4.17,1.07,2.61,.14,iron);
    ring.fit(1.02,17.74,3.96,.41,3.91,.45,milk);
    ring.fit(0,19.74,4.11,2.29,.34,.48,stone);
  }
  for(const d of [-1,1]){
    line(0,29.3,d*.93,29.57,-3.91,.183,.19,gilt);
    line(d*.93,29.57,d*1.32,30.32,-3.91,.168,.17,gilt);
    line(0,28.42,d*.76,28.07,-3.84,.32,.23,gilt);
  }
  curve(0,30.36,-3.91,1.32,.81,.279,.23,gilt,12);
  lathe(.07,64.11,[[30.52,.15,.17,gilt],[30.87,.12,.12,gilt]],9);
  // The palace plan has a C-shaped contour with an open portal. A
  // separate low stone floor leaves the entire approach walkable.
  work.shell({id:0,rings:[[[-33.8,-29.3],[33.84,-29.3],[33.84,46.94],[16.19,46.94],
    [16.19,58.4],[2.67,63.8],[2.67,69.9],[-2.65,69.9],[-2.65,63.8],
    [-16.19,58.4],[-16.19,46.94],[-33.8,46.94]]]},.181,.475,shade,0xcfc7b8,false);
  for(const side of [-1,1]) {
    box(side*22.08,.506,11,1.8,.069,70.8,0xbeb4a3);
    box(side*5.31,.514,19,.231,.083,74.9,0xada18d);
    box(0,.515,12+side*22.1,42.71,.092,.219,0xada18d);
  }
  // The flagpoles stand in the central grass parterre.
  box(0,.542,7,30,.122,14.66,0x829866);
  for(const d of [-1,1]) {
    box(0,.587,7+d*7.33,30.23,.158,.24,stone);
    box(d*15,.587,7,.23,.158,14.66,stone);
  }
  // Three flags in the court. No texture, text or runtime animation.
  for(const [x,colors] of [[-10,[0xd1483f,0xf5ebd7]],[0,[0x302927,0xbd352f,0xd7ae42]],
    [10,[0x315487]]] as const) {
    box(x,7.53,7,.133,14.4,.133,lead);
    box(x,.66,7,.5,.75,.5,stone);
    for(let i=0;i<colors.length;i++){
      const h=2.83/colors.length;
      box(x+1.83,14.6-h*(i+.5),7.28,3.71,h,.097,colors[i],.14);
    }
  }
}
