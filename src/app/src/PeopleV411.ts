import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, Mesh, MeshBasicMaterial, MeshStandardMaterial, Vector3,
  type Group,
} from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import records from "./data/peopleBankV411.json";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export type SiteV411 = [
  source: string, title: string, x: number, z: number, drawnFloor: number, blockFloor: number,
  support: string, form: string, profile: string, height: number, yaw: number, material: string,
];
type P = [number,number,number];
type Course = [level:number, width:number, depth:number, dx?:number, dz?:number];
const tones: Record<string,number> = {
  stone:0xb8b3a5, granite:0x9b9188, marble:0xd9d6cb, sandstone:0xc9ad89, wood:0x815e46,
  metal:0x636e6e, steel:0x788385, bronze:0x50695e, corten_steel:0x99533d, concrete:0xa09f98,
};
const light=0xd4cbbc, ash=0xa79f94, ledge=0x8d8982, dark=0x35463f, bronze=0x50695e, glint=0x809887;
const pigments = new Map<number,Color>();
function pigment(hex:number) {
  let tone=pigments.get(hex);
  if (!tone) { tone=new Color(hex); pigments.set(hex,tone); }
  return tone;
}

// One indexed mesh per packet. Course dimensions, poses and surface modelling
// are interpretive. The source position is never jittered to get variety.
class Relief {
  positions:number[]=[];
  colors:number[]=[];
  indices:number[]=[];
  x=0; y=0; z=0; c=1; s=0;
  constructor(readonly native:boolean) {}
  begin(x:number,y:number,z:number,yaw:number) {
    this.x=x;this.y=y;this.z=z;this.c=Math.cos(yaw);this.s=Math.sin(yaw);
  }
  point(u:number,h:number,v:number):P {
    return [this.x+this.c*u+this.s*v,this.y+h,this.z+this.c*v-this.s*u];
  }
  face(a:P,b:P,c:P,d:P,paint:number,shade:number) {
    const tone=pigment(paint), first=this.positions.length/3;
    this.positions.push(...a,...b,...c,...d);
    for(let i=0;i<4;i++) for(const v of [tone.r,tone.g,tone.b])
      this.colors.push(Math.min(255,Math.round(v*shade*255)));
    this.indices.push(first,first+1,first+2,first,first+2,first+3);
  }
  box(paint:number,x:number,y:number,z:number,w:number,h:number,d:number) {
    const [cx,cy,cz]=this.point(x,y,z);
    if(this.native && Math.abs(this.s)>.7071) [w,d]=[d,w];
    const corners=(dy:number)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j]):P=>
      this.native ? [cx+i*w/2,cy+dy,cz+j*d/2] : this.point(x+i*w/2,y+dy,z+j*d/2));
    const a=corners(-h/2), b=corners(h/2);
    for(let i=0;i<4;i++){
      const n=(i+1)%4;
      this.face(a[i],b[i],b[n],a[n],paint,[.66,.77,.94,.81][i]);
    }
    this.face(b[0],b[3],b[2],b[1],paint,1.14);
    this.face(a[0],a[1],a[2],a[3],paint,.6);
  }
  loft(paint:number,courses:Course[],sides=9) {
    let prev:P[]=[];
    for(const [k,[y,w,d,x=0,z=0]] of courses.entries()){
      if(this.native){
        if(!k) continue;
        const [by,bw,bd,bx=0,bz=0]=courses[k-1];
        this.box(paint,(x+bx)/2,(y+by)/2,(z+bz)/2,(w+bw)/2,y-by,(d+bd)/2);
        continue;
      }
      const ring=Array.from({length:sides},(_,i)=>{
        const a=i*2*Math.PI/sides;
        return this.point(x+.5*w*Math.sin(a),y,z+.5*d*Math.cos(a));
      });
      if(k) for(let j=0;j<sides;j++){
        const next=(j+1)%sides, a=(j+.5)*2*Math.PI/sides;
        this.face(prev[j],prev[next],ring[next],ring[j],paint,
          .82+.16*Math.cos(a+.6)+(w<courses[k-1][1] ? .13 : 0));
      }
      if(!k||k===courses.length-1) for(let i=1;i<sides-1;i+=2)
        this.face(ring[0],ring[i],ring[i+1],ring[Math.min(i+2,sides-1)],paint,k ? 1.12 : .61);
      prev=ring;
    }
  }
  egg(paint:number,x:number,y:number,z:number,w:number,h:number,d:number) {
    this.loft(paint,[[y-h*.5,w*.38,d*.42,x,z],[y-h*.19,w,d,x,z],
      [y+h*.23,w*.96,d*.94,x,z],[y+h*.5,w*.39,d*.34,x,z]],7);
  }
  bar(paint:number,a:P,b:P,width:number,end=width) {
    const axis=new Vector3(...b).sub(new Vector3(...a));
    if(this.native){
      const steps=Math.max(1,Math.ceil(axis.length()/Math.max(.055,.7*width)));
      for(let i=0;i<steps;i++){
        const t=(i+.5)/steps, size=width+(end-width)*t;
        this.box(paint,a[0]+axis.x*t,a[1]+axis.y*t,a[2]+axis.z*t,
          size+Math.abs(axis.x)/steps*.55,size+Math.abs(axis.y)/steps*.55,size+Math.abs(axis.z)/steps*.55);
      }
      return;
    }
    axis.normalize();
    const u=new Vector3().crossVectors(axis,Math.abs(axis.y)<.9? new Vector3(0,1,0):new Vector3(1,0,0)).normalize();
    const v=new Vector3().crossVectors(axis,u);
    const section=(p:P,w:number)=>Array.from({length:6},(_,i)=>{
      const x=.5*w*Math.sin(i*Math.PI/3),z=.5*w*Math.cos(i*Math.PI/3);
      return this.point(p[0]+u.x*x+v.x*z,p[1]+u.y*x+v.y*z,p[2]+u.z*x+v.z*z);
    });
    const low=section(a,width),high=section(b,end);
    for(let i=0;i<6;i++) {
      const n=(i+1)%6;
      this.face(low[i],high[i],high[n],low[n],paint,.86+.18*Math.cos(Math.PI*i/3));
    }
    for(const ring of [low,high]){
      this.face(ring[0],ring[1],ring[2],ring[3],paint,.88);
      this.face(ring[0],ring[3],ring[4],ring[5],paint,.93);
    }
  }
}

// Head height is the scale unit, from chin to crown. Distinct hairlines,
// collar and beard profiles keep the historic bust groups legible together.
function portrait(g:Relief,x:number,y:number,z:number,h:number,tone:number,style:string){
  const at=(u:number,t:number,v:number):P=>[x+u*h,y+t*h,z+v*h];
  const edge=tone===bronze ? dark:ledge, hi=tone===bronze ? glint : light;
  const shape=(c:number,a:number,b:number,d:number,w:number,l:number,r:number)=>
    g.egg(c,...at(a,b,d),w*h,l*h,r*h);
  g.loft(tone,[[y,.39*h,.48*h,x,z+.084*h],[y+h*.24,.64*h,.73*h,x,z+.04*h],
    [y+h*.62,.74*h,.88*h,x,z],[y+h*.85,.67*h,.67*h,x,z-.03*h],[y+h,.19*h,.31*h,x,z-.03*h]]);
  shape(hi,.005,.435,.4,.142,.263,.173);
  for(const s of [-1,1]){
    shape(tone,s*.34,.445,-.015,.14,.245,.18);
    g.bar(edge,at(s*.065,.56,.446),at(s*.254,.537,.331),.034*h,.027*h);
  }
  g.bar(edge,at(-.11,.212,.374),at(.118,.209,.37),h*.033);
  if(style==="beard"){
    shape(tone,0,.06,.237,.52,.57,.45);
    for(const u of [-.16,0,.16]) g.bar(edge,at(u,.16,.425),at(u*.8,-.138,.356),.042*h);
  }
  if(style==="moustache" || style==="einstein")
    for(const s of [-1,1])g.bar(hi,at(.016*s,.284,.421),at(.21*s,.213,.346),.103*h,.061*h);
  if(style==="cap"){
    shape(tone,0,.88,0,.96,.29,.97);
    g.box(edge,...at(0,.775,.366),h*.76,h*.08,h*.61);
  }else if(style==="einstein"){
    // Broad swept hair and a short moustache distinguish the Einstein
    // portrait from the other Moabit heads along the Spree.
    for(const s of [-1,1])for(let i=0;i<6;i++) {
      const t=i*.18;
      g.bar(i%3===0?hi:tone,at(s*.26,.913-t*.361,-.042),at(s*(.446+t*.172),1.01-t*.523,-.091),.23*h,.09*h);
      shape(i%3===2?hi:tone,s*.427,.867-.58*t,-.056,.174,.26,.447);
    }
    shape(tone,-.072,.917,-.035,.728,.159,.721);
  }else if(style!=="bald"){
    shape(tone,-.028,.815,-.017,.781,.37,.796);
    if(style==="bun")shape(tone,0,.636,-.438,.55,.49,.5);
    if(style==="mane" || style==="wave"){
      for(const s of [-1,1])for(const i of [0,1,2])
        shape(i===1 ? hi:tone,s*(.337+i*.048),.815-i*.112,-.013-i*.083,.258,.264,.51);
      for(const i of [-2,-1,0,1,2])
        g.bar(i%2===0?tone:hi,at(i*.125-.041,.744-i*.03,.336),at(i*.127+.118,.928-i*.019,.144),.13*h,.067*h);
    }
  }
}

function bust(g:Relief,h:number,tone:number,style:string){
  const head=h*.161, neck=h-head*1.83;
  g.box(ledge,0,.042,0,.68,.084,.625);
  g.box(ash,0,(neck+.084)*.5,0,.493,neck-.084,.463);
  g.box(light,0,neck,0,.535,.058,.507);
  const a=head;
  g.loft(tone,[[neck,a*1.24,a*.9],[neck+.26*a,a*2.08,a*.967],
    [neck+.49*a,a*1.67,a*.864],[neck+.65*a,a*.636,a*.622],[neck+.94*a,a*.53,a*.57]]);
  for(const s of [-1,1])g.bar(tone,[s*.32*a,neck+.65*a,.17*a],[0,neck+.237*a,.494*a],.09*a,.064*a);
  portrait(g,0,h-head,.023,head,tone,style);
}

function pedestal(g:Relief,w:number,d:number,h:number){
  for(const [lo,hi,r,c] of [[0,.09,1,ledge],[.09,.16,.9,light],[.16,.22,.79,ash],
     [.22,.86,.687,light],[.86,.89,.73,ledge],[.89,.96,.83,light],[.96,1,.76,ash]])
    g.box(c,0,h*(lo+hi)/2,0,w*r,h*(hi-lo),d*r);
}

// The second Grzimek casting on Platz der Märzrevolution. The earlier
// Weinbergspark casting has a different azimuth and remains with v166.
function heine(g:Relief) {
  const patina=0x475f53, stone=0xbeb9a6;
  g.box(ledge,0,.045,0,2.18,.09,1.69);
  g.box(stone,0,.37,0,2,.56,1.48);
  g.box(dark,0,.91,0,2.02,.52,1.5);
  g.box(light,0,1.235,0,2.045,.13,1.53);
  g.box(patina,0,1.33,0,1.84,.06,1.29);
  // A continuous relief band with separate low-relief silhouettes and
  // a reserved front field. No poem or facsimile of the original scenes.
  for(const side of [-1,1]){
    for(let i=-4;i<=4;i++){
      if(side>0 && Math.abs(i)<2) continue;
      const x=i*.213,z=side*.767;
      g.egg(glint,x,1.046,z,.088,.101,.052);
      g.bar(patina,[x,.999,z],[x+.038,.791,z],.081,.105);
      g.bar(glint,[x,.97,z],[x-.074,.9+i*.013,z],.033);
      g.bar(glint,[x+.041,.791,z],[x+.108,.704,z],.038);
    }
    for(let i=-2;i<=2;i++){
      const x=side*1.025;
      g.bar(glint,[x,1.044,i*.24],[x,.782,i*.24-.065],.083,.112);
      g.bar(patina,[x,.96,i*.24],[x,.855,i*.24+.112],.057);
    }
  }
  g.box(patina,0,.907,.758,.537,.311,.024);
  for(const s of [-1,1]){
    g.box(glint,0,.654,s*.758,2.025,.024,.021);
    g.box(patina,0,1.164,s*.758,2.025,.023,.021);
    g.box(glint,s*1.013,.655,0,.02,.023,1.51);
    g.box(patina,s*1.013,1.164,0,.02,.022,1.51);
  }
  g.box(dark,0,1.95,-.18,.731,.09,.636);
  for(const u of [-.275,.275])for(const v of [-.41,.039])g.box(patina,u,1.63,v,.08,.54,.08);
  g.loft(bronze,[[1.99,.65,.59,0,-.17],[2.25,.645,.49,-.025,-.148],
    [2.615,.81,.506,0,-.133],[2.757,.61,.41,0,-.122],[2.837,.199,.218,-.022,-.086]],12);
  for (const s of [-1,1]){
    const knee:P=[s*.537,2.023,s<0?.218:.167],ankle:P=s<0?[-.748,1.457,.428]:[.493,1.447,.244];
    g.bar(patina,[s*.159,2,-.141],knee,.406,.329);
    g.bar(bronze,knee,ankle,.328,.193);
    g.egg(dark,ankle[0],1.452,ankle[2]+.072,.284,.181,.423);
    g.bar(patina,[s*.197,2.34,-.063],[s*.423,1.842,.017],.192,.134);
    g.bar(glint,[s*.254,2.696,.057],[s*.046,2.464,.122],.067,.03);
    g.bar(dark,[s*.242,2.628,.076],[s*.033,2.411,.129],.036,.025);
    g.bar(patina,[s*.328,2.067,.143],[s*.54,2.145,.203],.047,.031);
    g.bar(glint,[s*.538,1.91,.331],[s*(s<0?.735:.497),1.563,s<0?.526:.349],.033,.021);
    g.bar(dark,[s*.273,2.498,-.297],[s*.32,1.992,-.364],.036,.052);
  }
  for(let i=0;i<3;i++)g.egg(glint,.015,2.154+i*.113,.113,.034,.044,.033);
  g.bar(patina,[-.072,2.723,.054],[.053,2.737,.082],.094,.06);
  g.bar(bronze,[.291,2.64,-.111],[.583,2.429,-.04],.328,.252);
  g.bar(patina,[.577,2.428,-.04],[.948,2.238,.11],.241,.137);
  g.egg(bronze,1.025,2.237,.158,.24,.14,.184);
  g.bar(bronze,[-.302,2.683,-.115],[-.572,2.411,-.049],.313,.236);
  g.bar(patina,[-.572,2.411,-.049],[-.496,2.782,.111],.235,.144);
  g.egg(bronze,-.471,2.823,.148,.157,.246,.151);
  for(let i=0;i<4;i++){
    g.bar(glint,[.977+i*.037,2.25,.223],[1.022+i*.034,2.18,.251],.024);
    g.bar(glint,[-.518+i*.03,2.825,.211],[-.55+i*.034,2.944-i*.009,.187],.023);
  }
  g.egg(patina,-.03,2.858,-.073,.228,.323,.225);
  portrait(g,-.036,2.887,-.045,.475,bronze,"wave");
}

// Follow the existing model's local axes. All parts stay inside its existing
// 9.2 m envelope. Do not reinstate the lost 1905 pedestal or heraldry.
function moltke(g:Relief){
  const marble=0xe0dcd1,warm=0xb7b1a3,shadow=0x938f86;
  for(const s of [-1,1]){
    g.bar(warm,[s*.232,7.982,.257],[s*.055,7.643,.52],.093,.055);
    g.bar(marble,[s*.58,7.924,.045],[s*.86,7.774,.124],.185,.146);
    for(let i=0;i<4;i++) g.bar(warm,[s*(.64+.054*i),7.83-i*.034,.221],
      [s*(.67+.053*i),7.714-i*.034,.234],.033);
    // Folds framing the crossed legs, cuffs and projecting boot welts.
    g.bar(warm,[s*.417,6.216,.468],[s*.595,5.346,.414],.049,.066);
    g.bar(marble,[s*.445,6.589,.617],[s*.304,6.334,.61],.093);
    g.egg(warm,s*.312,3.789,s>0?.695:.205,.572,.103,.836);
    for(let i=0;i<3;i++) g.bar(warm,[s*.948,5.441-i*.058,-.208],[s*.948,5.441-i*.058,-.143],.052);
    g.bar(shadow,[s*.255,8.626,.382],[s*.06,8.623,.471],.028);
    g.bar(warm,[s*.219,8.476,.399],[s*.124,8.287,.391],.034,.018);
    g.bar(warm,[s*.171,8.071,.274],[s*.484,7.828,.389],.081,.105);
    g.bar(warm,[s*.321,7.834,.353],[s*.493,7.303,.442],.048,.029);
    for(let i=0;i<4;i++)g.egg(shadow,s*.39,6.959+i*.208,.493,.058,.061,.052);
  }
  g.bar(shadow,[-.105,8.353,.411],[.103,8.353,.411],.028);
  g.bar(warm,[-.338,8.856,.569],[.338,8.856,.569],.051);
  g.egg(marble,0,8.906,.48,.123,.128,.057);
  g.bar(warm,[0,7.392,.519],[0,6.898,.432],.044);
  g.egg(marble,.078,6.567,.843,.305,.166,.163);
  for(let i=0;i<4;i++)g.bar(warm,[-.178+i*.074,6.57,.907],[-.135+i*.074,6.435,.91],.044,.03);
}

function statue(g:Relief,x:number,y:number,h:number,tone:number,type:string,profile:string){
  const skirt=type==="dress"||type==="robe"||type==="royal";
  const military=type==="captain"||type==="general"||type==="hussar";
  const stone=tone===tones.marble||tone===tones.stone;
  const edge=stone?ash:dark,lit=stone?light:glint;
  const walk=type==="walker"||type==="captain"||type==="cairn";
  const at=(u:number,t:number,v:number):P=>[x+h*u,y+h*t,h*v];
  const limb=(a:P,b:P,w:number,d:number,c=tone)=>g.bar(c,at(...a),at(...b),w*h,d*h);
  const waist=skirt?.166:.199;
  g.loft(tone,[[y+h*(skirt?.052:.33),h*(skirt?.333:.307),h*(skirt?.29:.2),x,-.018*h],
    [y+h*.56,h*waist,h*.15,x],[y+h*.76,.265*h,.153*h,x],[y+h*.793,.205*h,.125*h,x],
    [y+h*.816,.088*h,.104*h,x],[y+h*.874,.071*h,.08*h,x]],9);
  for(const s of [-1,1]){
    const foot=s>0 && walk ? .132 : -.032;
    g.egg(edge,...at(s*.062,.031,foot+.036),h*.085,h*.055,h*.163);
    if(!skirt){
      limb([.071*s,.443,0],[.056*s,.235,foot*.59],.106,.084);
      limb([.056*s,.253,foot*.59],[.065*s,.05,foot],.085,.06,military ? edge:tone);
    }
    if(skirt){
      limb([.067*s,.549,.038],[.117*s,.078,.073],.027,.049);
      limb([.024*s,.54,.078],[.039*s,.043,.138],.017,.026,edge);
    }
    const raise=type==="wings" || type==="poet" && s<0;
    const folded=s>0 && !raise && type!=="captain" || type==="hussar";
    const elbow:P=raise?[s*.281,.761,.03]:[s*.168,.583,-.012];
    const hand:P=raise?[s*.393,.846,.095]:folded?[s*.034,.603,.124]:[s*.148,.435,.047];
    limb([.108*s,.749,-.009],elbow,.103,.071);
    limb(elbow,hand,.079,.047);
    g.egg(tone,...at(...hand),.058*h,.086*h,.054*h);
    if(!skirt)limb([s*.081,.777,.054],[s*.011,.645,.078],.037,.018,lit);
  }
  if(military){
    for(let i=0;i<4;i++) for(const s of [-1,1])
      g.box(lit,...at(s*.032,.552+i*.041,.076),.013*h,.013*h,.011*h);
    if(type!=="captain")limb([-.136,.527,.023],[-.185,.033,-.157],.026,.018,edge);
    if(type==="hussar"){
      g.loft(edge,[[y+h*.937,h*.136,h*.138,x],[y+h,h*.167,h*.164,x]]);
      for(let i=0;i<4;i++)limb([-.09,.568+i*.038,.072],[.09,.568+i*.038,.072],.013,.013,lit);
    }
  }else if(type==="poet"||type==="robe"){
    g.box(edge,...at(.06,.594,.146),.13*h,.145*h,.029*h);
    g.box(lit,...at(.064,.597,.164),.115*h,.128*h,.009*h);
  }else if(type==="walker"){
    limb([.121,.537,.132],[.16,.028,.239],.017,.018,edge);
  }
  portrait(g,x,y+.842*h,.009*h,.155*h,tone,profile);
}

function seated(g:Relief,y:number,h:number,tone:number,style:string,globe:boolean){
  const at=(u:number,t:number,v:number):P=>[u*h,y+t*h,v*h];
  g.box(tone,...at(0,.177,-.081),.383*h,.354*h,.294*h);
  g.box(tone,...at(0,.553,-.23),.411*h,.497*h,.087*h);
  g.loft(tone,[[y+h*.332,.43*h,.28*h,0,-.067*h],[y+h*.577,h*.322,h*.25,0,-h*.065],
    [y+h*.742,h*.421,h*.25,0,-.071*h],[y+h*.803,.121*h,.113*h,0,-.051*h],[y+h*.849,.085*h,.101*h,0,-.048*h]]);
  for(const s of [-1,1]){
    g.bar(tone,at(.087*s,.401,-.115),at(.128*s,.381,.156),.231*h,.184*h);
    g.bar(tone,at(.128*s,.381,.156),at(.162*s,.072,.184),.184*h,.104*h);
    g.egg(tone,...at(.162*s,.041,.217),h*.129,h*.079,h*.213);
    g.bar(tone,at(.157*s,.738,-.06),at(.225*s,.525,-.06),.122*h,.095*h);
    g.bar(tone,at(.225*s,.525,-.06),at(.14*s,.489,.144),.096*h,.069*h);
    g.egg(tone,...at(.142*s,.49,.143),.084*h,.07*h,.107*h);
  }
  if(globe)g.egg(tone,...at(-.337,.143,.122),h*.29,h*.29,h*.29);
  else g.box(tone,...at(0,.482,.149),.239*h,.028*h,.179*h);
  portrait(g,0,y+.804*h,-.036*h,.191*h,tone,style);
}

function rider(g:Relief){
  // Schlüter's equestrian group. The four lower figures are separate
  // silhouettes attached to the corners, below the horse and its rider.
  pedestal(g,4.52,5.25,3.54);
  for(const s of [-1,1]){
    const z=s*1.812;
    g.egg(light,0,1.984,z,1.734,1.622,.133);
    g.egg(ash,0,1.977,z+s*.054,1.393,1.393,.114);
    for(let i=0;i<20;i++){
      const a=i*Math.PI/10;
      g.egg(light,.735*Math.sin(a),1.984+.72*Math.cos(a),z+s*.095,.212,.199,.129);
    }
    g.box(ash,1.558*s,1.967,0,.081,1.446,2.315);
    for(let i=0;i<7;i++){
      const dz=(i-3)*.296,dx=s*1.635;
      g.egg(light,dx,2.29,dz,.107,.194,.179);
      g.bar(light,[dx,2.177,dz],[dx,1.639,dz-.061],.174,.214);
      g.bar(light,[dx,2.118,dz],[dx,2.176,dz+.252],.104);
    }
  }
  for(const s of [-1,1]) for(const t of [-1,1]){
    const x=s*1.713,z=t*1.99;
    g.egg(dark,x,.785,z,.755,.26,.793);
    g.bar(bronze,[x,.83,z],[x*.933,1.523,z*.922],.501,.462);
    g.egg(bronze,x*.93,1.686,z*.93,.306,.387,.287);
    g.bar(bronze,[x*.918,1.416,z*.965],[x*1.094,1.105,z*.89],.195,.145);
    g.bar(bronze,[x*.936,1.487,z*.937],[x*.816,1.76,z*1.07],.208,.134);
    g.bar(bronze,[x,.83,z],[x*.801,.659,z*1.15],.305,.155);
    const raised=s<0&&t>0;
    g.bar(bronze,[s*.366,5.05,.826*t],[s*.307,4.282,1.046*t],.33,.217);
    g.bar(bronze,[s*.307,4.282,t*1.046],[s*.361,raised?3.891:3.58,t*(raised?.712:1.074)],.213,.145);
  }
  g.egg(bronze,0,5.207,0,1.285,1.38,3.07);
  g.bar(bronze,[0,5.188,.856],[0,6.311,1.429],1.107,.583);
  g.bar(bronze,[0,6.335,1.426],[0,5.927,2.018],.68,.383);
  for(const s of [-1,1]){
    g.bar(bronze,[s*.176,6.496,1.403],[s*.231,6.792,1.349],.146,.053);
    g.egg(dark,s*.285,6.36,1.614,.074,.091,.119);
    g.bar(dark,[s*.262,6.151,1.514],[s*.251,6.134,1.943],.084);
    g.bar(bronze,[s*.227,6.753,-.214],[s*.492,5.811,-.657],.345,.461);
    g.bar(bronze,[s*.236,6.372,1.718],[s*.31,6.155,.618],.041);
    g.bar(bronze,[s*.259,5.781,.101],[s*.673,5.314,.492],.432,.293);
    g.bar(dark,[s*.673,5.314,.492],[s*.761,4.783,.369],.269,.197);
  }
  g.bar(dark,[0,5.33,-1.26],[0,4.126,-1.797],.438,.294);
  g.bar(bronze,[0,5.647,0],[0,6.817,-.109],.701,.84);
  g.bar(bronze,[-.27,6.66,.063],[-.278,6.171,.648],.295,.191);
  g.bar(bronze,[.319,6.676,.023],[.928,6.429,.349],.306,.179);
  portrait(g,0,6.859,-.02,.58,bronze,"mane");
}

function racers(g:Relief) {
  g.box(ash,0,.393,0,3.78,.786,1.87);
  for(const side of [-1,1]){
    const dx=.346*side,z=.475*side;
    for(const s of [-1,1]){
      const x=dx+s*.827;
      for(let i=0;i<12;i++){
        const at=(a:number):P=>[x+.435*Math.cos(a*Math.PI/6),1.221+.435*Math.sin(a*Math.PI/6),z];
        g.bar(dark,at(i),at(i+1),.093);
        if(i%2===0)g.bar(bronze,[x,1.221,z],at(i),.031);
      }
      g.bar(bronze,[x,1.221,z],[dx+.193,1.712,z],.085);
    }
    g.egg(bronze,dx,1.571,z,1.292,.478,.549);
    g.bar(bronze,[dx-.512,1.844,z],[dx+.313,2.23,z],.415,.423);
    g.egg(dark,dx+.495,2.372,z,.37,.449,.403);
    for(const s of [-1,1]){
      g.bar(bronze,[dx+.329,2.24,z+s*.147],[dx+.745,1.816,z+s*.236],.124);
      g.bar(bronze,[dx-.455,1.87,z+s*.116],[dx+.129,1.543,z+s*.278],.211);
    }
  }
}

function marker(g:Relief,kind:string,h:number,paint:number,profile:string){
  if(kind==="cross"){
    const thick=.096*h;
    g.box(ledge,0,.055,0,.37,.11,.343);
    g.box(paint,0,h*.5,0,thick,h,thick*.781);
    g.box(paint,0,h*.719,0,.527*h,thick,.801*thick);
  }else if(kind==="stone"){
    const w=Math.min(1.44,.55+h*.598);
    if(profile==="hewn"){
      g.box(ledge,0,h*.052,0,w,h*.104,.658*w);
      g.box(paint,0,h*.532,0,w*.876,h*.856,.493*w);
      g.box(paint,0,h*.98,0,w*.843,h*.04,.468*w);
    }else if(profile==="granite"){
      g.loft(paint,[[0,.967*w,.645*w],[h*.33,1.02*w,.67*w],[h*.744,w*.853,w*.575,-.07*w],
        [h,w*.533,w*.292,-.116*w]],6);
    }else{
      const top=profile==="low"?.828:.379;
      g.loft(paint,[[0,.889*w,w*.642],[h*.18,1.12*w,.673*w,-.069*w],
        [h*.68,w*.881,w*.659,.04*w],[h*.92,w*.673,w*.443,.106*w],[h,w*top,w*.311,.027*w]],7);
    }
    if(profile==="tablet")g.box(bronze,0,h*.485,w*.318,w*.562,h*.309,.065);
  }else{
    const metal=paint===tones.metal||paint===tones.corten_steel, d=metal?.093:.331;
    g.box(ledge,0,.051,0,profile==="slab"?1.41:.824,.102,d+.161);
    if(kind==="slit"){
      for(const s of [-1,1])g.box(paint,s*.315,(h+.102)/2,0,.557,h-.102,.558);
    }else if(profile==="slab"){
      g.box(paint,0,h*.525,0,1.31,h*.95,d);
    }else if(profile==="split"){
      for(const s of [-1,1])g.box(paint,s*.127,(h+.102)/2,0,.226,h-.102,d);
    }else{
      g.box(paint,0,h*.54,0,.66,h*.92,d);
      g.box(paint,0,h*.077,0,.674,h*.038,d+.018);
      g.box(paint,0,h*.945,0,.669,.017,d+.006);
      if(profile==="tablet")g.box(bronze,0,h*.607,d*.51,.462,h*.258,.042);
    }
  }
}

function add(g:Relief,site:SiteV411,entry:SurroundingChunkGeometry){
  const [id,,x,z,yd,yn,primary,kind,style,h,yaw,material]=site;
  const y=g.native?yn:yd;
  g.begin(x,y,z,yaw);
  const tone=tones[material]??(["n437319063","n437319127","n3058015348","n3058015349","n5350975990"].includes(id)?tones.marble:bronze);
  const width=kind==="rider"?4.55:kind==="racers"?3.78:kind==="heine"?2.18:kind==="bust"?.68:
    kind==="stone"?Math.min(1.44,.55+h*.598):style==="slab"?1.41:kind==="stele"?.825:kind==="cross"?.37:
    kind==="royal"||kind==="pair"?2.16:kind==="slit"?1.2:kind==="cairn"?3.73:Math.min(3.1,h*.512);
  const depth=kind==="rider"?5.25:kind==="heine"?1.69:kind==="racers"?1.87:kind==="bust"?.625:
    kind==="stele"?.49:kind==="cross"?.343:kind==="stone"?width*.67:kind==="pair"||kind==="royal"?1.1:width*.91;
  if(primary.startsWith("horizon409-")){
    // The persistent 2.84 m map lies under a 2.928–3.065 m near-field
    // surface. Seat the bottom course below both to prevent hovering.
    g.box(ledge,0,.127,0,width*.883,.254,depth*.883);
    g.y+=.21;
  }
  if(kind==="heine")heine(g);
  else if(kind==="moltke"){moltke(g); return;} // Solid already owned.
  else if(kind==="rider")rider(g);
  else if(kind==="racers")racers(g);
  else if(kind==="bust")bust(g,h,tone,style);
  else if(["stone","stele","cross","slit"].includes(kind))
    marker(g,kind,h,kind==="stone"&&style==="tablet"?tones.granite:tones[material]??ash,style);
  else{
    const base=kind==="captain"?.028:kind==="cairn"?h*.58:h*(h>4?.49:h>=3?.29:.104);
    if(kind==="cairn"){
      g.loft(ash,[[0,3.73,3.32],[2.12,3.11,2.78],[base,1.892,1.663]],12);
      for(let i=0;i<5;i++)for(let j=0;j<12;j++){
        const a=(j+.37*i)*Math.PI/6,r=1.688-i*.162;
        g.egg([ledge,light,ash][(i+j)%3],Math.sin(a)*r,.453+i*.755,Math.cos(a)*r*.9,.846,.902,.831);
      }
    }else pedestal(g,width,depth,base);
    if(kind==="globe"||kind==="seated")seated(g,base,h-base,tone,style,kind==="globe");
    else if(kind==="pair"||kind==="royal"){
      for(const s of [-1,1])statue(g,s*.451,base,h-base,tone,kind,s<0?"mane":"wave");
    }else{
      statue(g,0,base,h-base,tone,kind,style);
      if(kind==="wings")for(const s of [-1,1]){
        for(let i=0;i<7;i++)g.bar(bronze,[s*.295,base+1.482+i*.083,-.152],[s*(1.677-.09*i),base+1.576+i*.146,-.43],.166,.084);
      }
    }
  }
  const bottom=y-entry.nav.groundY;
  const ring=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{
    const [ex,,ez]=g.point(u*width*.5,0,v*depth*.5);
    return [ex-entry.origin[0],ez-entry.origin[2]];
  });
  entry.nav.buildings.push({ring,holes:[],sourceId:"monument:node/"+id.slice(1)+":v411",
    minHeight:bottom,height:g.y-entry.nav.groundY+h});
}

export function attachEarlyMoltkeV411(entry:SurroundingChunkGeometry,model:Group,base:"drawn"|"native") {
  model.userData.arrivalV411=base;
  model.userData.keepInMinecraft=base==="native";
  model.userData.schwellenraumGeschuetzt=true;
  entry.root.userData.heritageV411=true;
  attachWorldSpaceDetail(entry,model);
}

export function buildPeopleV411(entry:SurroundingChunkGeometry,id:string,native:boolean) {
  const sites=(records as unknown as Record<string,SiteV411[]>)[id];
  const g=new Relief(native);
  for(const site of sites)add(g,site,entry);
  const geo=new BufferGeometry();
  geo.setAttribute("position",new BufferAttribute(new Float32Array(g.positions),3));
  geo.setAttribute("color",new BufferAttribute(new Uint8Array(g.colors),3,true));
  geo.setIndex(g.indices);
  const night=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:.89});
  const day=native ? night:new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
  const mesh=new Mesh(geo,day);
  mesh.name="Berlin · Porträts und Personendenkmäler";
  mesh.userData={dayMaterial:day,nightMaterial:night,blockNative:native,keepInMinecraft:true,textureFree:true,schwellenraumGeschuetzt:true,
    sourcesV411:sites.map(site=>site[0]),geometryStatus:"OSM-positioned interpretive sculpture"};
  attachWorldSpaceDetail(entry,mesh);
}
