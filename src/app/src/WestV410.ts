import { Matrix4, Vector3, Quaternion, BufferGeometry, BufferAttribute, Mesh, Color, MeshBasicMaterial, MeshStandardMaterial, DoubleSide, Group, CylinderGeometry, Uint8BufferAttribute } from "three";
import { gunzipSync } from "three/examples/jsm/libs/fflate.module.js";
import packed from "./data/westPacketsV410.json";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { terrainGroundAt } from "./weinbergTerrainV176";
import { coreParkReliefContains, parkReliefAt } from "./parkReliefV182";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

const iron = 0x354549, zinc = 0x8b9994, enamel = 0xe7e2ce;
const canvas = [0x36726b, 0x994a3f, 0x465b6c, 0xb27b39, 0x68805a];
const records:Record<string,string> = packed;
type Frame = (u:number,y:number,n:number,w:number,h:number,d:number,c:number) => void;

function streetFittings(draw: Frame, kind: number, variant: number) {
  switch (kind) {
    case 0: // Parkscheinautomat
      draw(0,.37,0,.24,.92,.19,iron);
      draw(0,1.14,0,.42,.89,.28,0x596875);
      draw(0,1.57,0,.46,.085,.31,0x1e6087);
      draw(0,1.42,.15,.37,.11,.027,0x2d6c9d);
      draw(0,1.23,.15,.29,.16,.017,iron);
      draw(-.05,1.24,.16,.14,.08,.019,0x91aba5);
      draw(.114,1.05,.15,.059,.059,.025,0xe9a75c);
      draw(0,.9,.155,.25,.055,.029,0x283335);
      break;
    case 2: // BSR basket with steel upright and recessed mouth
      draw(0,.53,-.147,.056,1.28,.051,zinc);
      draw(0,.68,0,.33,.52,.30,0xe27836);
      draw(0,.96,-.05,.33,.12,.19,0xc45b24);
      draw(0,.945,.09,.26,.071,.091,iron);
      draw(0,1.03,0,.36,.055,.32,0xdd7338);
      draw(0,.75,.152,.19,.035,.02,enamel);
      break;
    case 3: // Charger on its mapped point, with socket faces on both sides
      draw(0,.67,0,.36,1.57,.32,enamel);
      draw(0,1.47,0,.34,.15,.30,0x4d817a);
      draw(0,1.17,.155,.26,.45,.042,iron);
      draw(0,1.24,.187,.17,.08,.025,0x9ec5c8);
      for(const s of [-1,1]) {
        draw(.18*s,.98,0,.07,.29,.21,iron);
        draw(.215*s,.98,0,.04,.12,.12,0x738a89);
      }
      break;
    case 4: // Sorting containers
      draw(0,.56,0,1.10,1.36,.94,variant ? 0xb1b5b4 : 0x557366);
      draw(0,1.33,0,1.02,.18,.84,variant ? 0x949997 : 0x455b53);
      draw(0,1.44,0,.82,.08,.70,iron);
      draw(0,1.08,.47,.68,.18,.04,iron);
      draw(0,.69,.47,.48,.21,.03,0xd3cdbf);
      break;
    case 5: { // Freestanding street mail boxes, no logo or collection times
      const color=variant ? 0xeabb33 : 0x579f50;
      draw(0,.40,0,.09,1,.09,iron);
      draw(0,1.08,0,.54,.56,.34,color);
      draw(0,1.37,0,.58,.06,.37,color);
      draw(0,1.205,.17,.42,.04,.025,iron);
      draw(0,1.252,.189,.45,.041,.08,color);
      draw(0,.993,.17,.245,.15,.025,enamel);
    }
  }
}

// A little enamel trade sign hangs beneath the awning. The OSM trade
// determines the pictogram, never a business name or a guessed brand.
function tradeSign(f:Frame,width:number,hue:number,trade:number){
  const u=width*.5-.25;
  f(u,2.794,.49,.089,.51,.56,iron);
  f(u,2.794,.49,.096,.45,.50,hue);
  for(const z of [.32,.66]) f(u,3.126,z,.037,.239,.038,zinc);
  const mark=(x:number,y:number,w:number,h:number,c=enamel)=>
    f(u,2.794+y,.49+x,.112,h,w,c);
  if(trade===1){ // fork and knife
    mark(-.072,0,.033,.31);
    for(const x of [-.13,-.014])mark(x,.105,.023,.097);
    mark(-.072,.061,.14,.026);
    mark(.098,0,.029,.31);mark(.076,.073,.047,.165);
  }else if(trade===2){ // coffee cup
    mark(-.026,-.036,.227,.157);mark(0,-.139,.34,.025);
    mark(.14,-.021,.067,.067);
    for(const s of [-1,1]) mark(s*.047,.111,.023,.073);
  }else if(trade===3){ // loaf
    mark(0,-.036,.35,.131);mark(0,.052,.247,.067);
  }else if(trade===4){ // barber pole
    mark(0,0,.135,.32);
    for(const s of [-1,0,1]) for(const i of [-1,0,1])
      f(u,2.794+.104*s+i*.024,.49+i*.043,.128,.045,.045,0xb5493a);
  }else if(trade===5 || trade===7){ // spectacles or wheels
    for(const s of [-1,1]){
      mark(s*.102,0,.14,.148);
      f(u,2.794,.49+s*.102,.124,.091,.088,hue);
    }
    mark(0,trade===7?.066:.029,.09,.028);
    if(trade===7)mark(-.039,.094,.035,.109);
  }else if(trade===6){
    mark(0,-.066,.028,.193);
    for(const s of [-1,1]){
      mark(s*.105,.042,.077,.073);mark(0,.046+s*.103,.071,.061);
    }
    mark(0,.046,.069,.069,0xffcf68);
  }else if(trade===8){
    for(const s of [-1,1])mark(s*.091,0,.151,.239);
  }
}

function awning(f:Frame,width:number,variant:number,trade:number) {
  const hue=canvas[variant];
  if(trade)tradeSign(f,width,hue,trade);
  const stripes=2*Math.floor(width/.86)+1;
  f(0,3.54,.085,width,.24,.24,iron);
  for(const s of [-1,1]) {
    f(s*(width/2-.14),3.29,.116,.07,.55,.25,zinc);
    f(s*(width/2-.14),3.14,.41,.07,.055,.76,iron);
  }
  for(let i=0;i<stripes;i++){
    const u=((i+.5)/stripes-.5)*width;
    const c=variant%2 && i%2 ? 0xe0d5bb : hue;
    f(u,3.52,.23,width/stripes,.091,.41,c);
    f(u,3.418,.56,width/stripes,.121,.34,c);
    f(u,3.32,.90,width/stripes,.12,.37,c);
    f(u,3.19,1.05,width/stripes,.18,.05,c);
  }
  f(0,3.123,1.08,width,.026,.031,enamel);
}

// All east-side runs, including the small chords at the south return, are
// the rendered paired wall triangles of the SSC. Widths here are local.
function retail(f:Frame,length:number,height:number,z:number){
  const w=length-.033;
  const curve=z>5935;
  const bays=Math.max(1,Math.round(length/2.95)), pitch=w/bays;
  const glass=[0x42606a,0x506f79,0x60818b,0x577483];
  for(let i=0;i<bays;i++){
    const u=(i+.5)*pitch-w/2;
    const v=Math.abs(Math.floor(z*10)+i);
    for(let j=0;j<(curve?4:2);j++){
      const centre=2.5+j*4.8;
      f(u,centre,.11,pitch-.10,4.35,.17,glass[(v+j)%4]);
      f(u,centre+.94,.24,pitch-.09,.079,.13,zinc);
      f(u,centre+1.53,.21,pitch-.136,.89,.053,glass[(v+j+2)%4]);
      f(u,centre,.24,.051,4.28,.14,iron);
    }
    const ht=curve?19.5:9.9;
    f(u-pitch/2+.03,ht/2,.27,.12,ht,.38,0xc4c6bc);
    if(!curve){
      f(u,16.3,.19,.115,12.37,.406,0xe7e2d2);
      f(u-.068,16.3,.18,.048,12.37,.36,0x998e80);
    }
  }
  for(const y of [4.78,9.58,...(curve?[14.38,19.18]:[])]){
    f(0,y,.25,w,.37,.48,iron);
    f(0,y+.11,.47,w,.13,.09,0xb7bbb3);
  }
  for(const y of [22.65,height-.36]){
    f(0,y,.14,w,.32,.61,0xafaba3);
    f(0,y-.20,.15,w,.096,.52,0x595c5f);
  }
  f(0,4.06,.54,w,.16,1.23,0xa6b8b5);
  f(0,4,1.14,w,.13,.09,0x534b48);
  for(let i=0;i<bays;i++){
    const u=(i+.5)*pitch-w/2;
    f(u,4.18,.56,.091,.13,1.15,zinc);
  }
}

// Work from the surviving aperture rows. Profiles cross the depth of the
// existing pane and leave the v341 beads and older leadwork in place.
function jamb(f:Frame,w:number,h:number) {
  const aula=h>3.7;
  const ivory=0xeee4c9, brick=0x884a37;
  const side=w*.5;
  const spring=h*.5;
  f(0,-spring-.115,0,w+.18,.083,.46,0xab7055);
  f(0,-spring-.16,0,w+.12,.041,.39,0x683f33);
  for(const sign of [-1,1]){
    f(sign*(side+.06),0,0,.065,h-.055,.31,0xb36a4a);
    f(sign*(side+.06),spring-.067,0,.148,.127,.37,ivory);
    f(sign*(side+.06),-spring+.076,0,.148,.136,.37,ivory);
    // Faint blue-green reflected edge, inside the original glazing.
    f(sign*(side-.148),-.76,0,.039,Math.min(h*.33,1.0),.09,0xa4b9b8);
    if(!aula){
      f(sign*side*.66,spring+.28,0,.081,.15,.35,brick);
      f(sign*side*.88,spring+.19,0,.065,.14,.34,0xbc7652);
    }
  }
  if(aula){
    f(0,spring+.04,0,w,.089,.42,ivory);
    for(const sign of [-1,1]) f(sign*.29,0,0,.028,h-.26,.124,0xbdb6a4);
  }else{
    f(0,spring+.375,0,.19,.22,.441,0xc48b62);
    f(0,spring+.485,0,.23,.051,.486,ivory);
    f(0,spring+.35,0,.093,.092,.458,0x8f4b39);
  }
}

// Measured clock-gable arch centres from the existing v251 photograph fit.
// Native columns have their own face positions, independent of the yawed skin.
function clock(frame:(x:number,y:number,z:number,yaw:number)=>Frame,native:boolean) {
  const yaw=native ? -Math.PI/2 : -1.625;
  const f=frame(native?-3222.29:-3221.31,16.05,native?6824.34:6824.32,yaw);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    f(Math.sin(a)*.401,Math.cos(a)*.401,.092,i%3?.044:.071,i%3?.058:.102,.20,0x604737);
  }
  f(0,0,.10,.085,.085,.19,0xc4a459);
  for(const s of [-1,1]){
    const door=frame(native?(s<0?-3221.15:-3222.15):(s<0?-3220.99:-3221.36),
      6.4,native?(s<0?6820.95:6827.74):(s<0?6820.94:6827.73),yaw);
    door(0,0,.045,.072,3.02,.128,0x744c34);
    for (const sign of [-1,1]) {
      door(.687*sign,0,.054,.074,3.02,.14,0x946548);
      door(.11*sign,-.04,.132,.055,.37,.068,0xbd9a63);
      door(.35*sign,.58,.034,.51,1.10,.066,0x50646a);
      door(.35*sign,.58,.091,.03,1.11,.056,0xae9e87);
      door(.35*sign,.58,.093,.52,.034,.057,0xae9e87);
      for (const y of [-1.12,-.55]) door(.35*sign,y,.055,.48,.45,.092,0x71523c);
    }
    for (const y of [-1.39,-.82,-.23,1.18,1.48]) door(0,y,.07,1.45,.055,.104,0x9c7658);
    for (let j=0;j<=10;j++){
      const a=j*Math.PI/10;
      door(.936*Math.cos(a),1.54+Math.sin(a),.112,.125,.133,.188,j===5?0xd4a26a:0xaa6745);
    }
  }
  // Three timber leaves on the Heesestraße front, clipped at both Native
  // wall steps of the existing v250 opening.
  for(const [a,b] of [[-1.72,-.66],[-.53,.54],[.666,1.71]]){
    const cuts=native && a<.50 && b>.50 ? [a,.50,b] : [a,b];
    for(let i=1;i<cuts.length;i++){
      const left=cuts[i-1],right=cuts[i],u=(left+right)*.5,w=right-left;
      if(w<.075)continue;
      const front=frame(native?(u<.50?-3198.82:-3199.82):-3199.887,8.9,
        native?6825.50:6825.504,native?Math.PI*.5:1.51699);
      front(-u,-.65,.073,w,2.44,.103,0x71442d);
      front(-u,.02,.15,w-.116,1.08,.085,0x506671);
      front(-u,1.52,.092,w-.09,.93,.107,0x6a8083);
      front(-u,1.52,.19,.055,.93,.087,0xad875f);
      front(-u,-1.15,.151,w-.15,.72,.097,0x805337);
      front(-u,-1.92,.17,w,.096,.073,0xb99864);
      front(-u,.42,.18,w-.11,.041,.09,0xb48f69);
      front(-u+.405,-.585,.226,.051,.37,.075,0xd3b36e);
    }
  }
}

function aula(f:Frame,width:number,height:number){
  // Preserve the photographed blue wall above the low row of glazing.
  const bays=Math.max(2,Math.round(width/1.26)),step=width/bays;
  const enamelBlue=[0x769fae,0x80a5b2,0x759cae,0x84a8b6];
  for(let j=0;j<bays;j++){
    const u=(j+.5)*step-width*.5;
    f(u,height/2,.048,step-.021,height-.05,.093,enamelBlue[j%4]);
    f(u-step/2+.033,height/2,.097,.045,height-.065,.062,0x668d9a);
    f(u-step/2+.082,height/2,.111,.038,height-.065,.046,0x9abdc5);
  }
  for(const v of [0,height-.15]) {
    f(0,v,.12,width-.015,.105,.18,0x597883);
    f(0,v+.076,.132,width-.015,.055,.21,0xc0ccd0);
  }
}

// The four direct views have individual front runs, clipped at every
// vertical change of the source walls. Distances are local to each run.
function streetFront(f:Frame,width:number,height:number,family:number,shop:number,opening:number) {
  const fascia=[0x476058,0x77563d,0x775044,0x355360][family];
  const render=[0xd4b996,0xd7d4be,0xe2d6be,0xcac9be][family];
  const trim=[0xf1dfbf,0xeae5d7,0xf3ebd7,0xe0e2d9][family];
  const shadow=[0x907363,0x8e897e,0x9b8973,0x859191][family];
  const w=width-.027;
  const left=-w/2,right=w/2;
  const floorCount=Math.max(1,Math.round((height-4.1)/(family===2?3.9:3.34)));
  const step=(height-4.28)/floorCount;
  const seed=Math.floor(Math.abs(shop)*11);
  const pane=[0x4e6977,0x65818a,0x52717b,0x7b939b,0x4e6570,0x556b70];
  // Render and cornice are shallow enough to leave existing relief legible.
  f(0,height/2,.016,w,height-.08,.067,render);
  f(0,height-.15,.106,w,.24,.31,trim);
  f(0,height-.353,.072,w,.16,.149,shadow);
  f(0,3.98,.16,w,.162,.384,trim);
  f(0,3.812,.111,w,.16,.22,shadow);
  f(0,3.696,.146,w,.095,.34,trim);
  const columns=Math.max(1,Math.round(w/[3.01,3.55,2.52,3.72][family]));
  const stride=w/columns;
  for(let j=0;j<floorCount;j++){
    const y=4.02+step*(j+.5);
    const h=Math.min(family===3?1.88:2.26,step*.632);
    const modern=family===1 || family===3;
    if(family!==1)f(0,y-h*.5-.19,.065,w,.085,.135,shadow);
    if(family===2 || (j===0 && family===0))f(0,y-h*.5-.086,.131,w,.095,.26,trim);
    for(let i=0;i<columns;i++){
      const u=left+stride*(i+.5);
      const n=(seed+i*3+j*11)%23;
      const span=Math.min(stride*(modern ? .762 : .603),modern?2.45:1.55);
      f(u,y,.08,span+.18,h+.17,.115,shadow);
      f(u,y,.148,span,h,.067,pane[n%pane.length]);
      for(const sign of [-1,1]){
        f(u+sign*(span/2+.033),y,.156,.085,h+.175,.154,trim);
        f(u+sign*(span*.5-.075),y,.185,.049,h,.067,0xd5cdb9);
      }
      f(u,y-h*.5-.027,.2,span+.29,.121,.421,trim);
      f(u,y+h*.5+.036,.165,span+.21,.133,.188,trim);
      if(!modern){
        f(u,y+h*.5+.149,.198,span+.39,.119,.312,trim);
        if(family===2 || j===0)f(u,y+h*.5+.195,.245,.31,.248,.278,0xc8b89e);
      }
      if(n%4===0){
        f(u,y+h*.278,.189,span-.08,h*.42,.019,0xbaa98c);
        f(u,y+h*.063,.197,span-.08,.044,.019,0x866d51);
      }
      if(n%3===0) f(u-span*.344,y,.19,span*.181,h-.086,.014,0x92a6a4);
      const sashes=span>1.91 ? 3:2;
      for(let k=1;k<sashes;k++)f(u+span*(k/sashes-.5),y,.215,.062,h,.074,trim);
      f(u,y+h*.207,.219,span,.067,.071,trim);
      if((family===0 || family===2) && n%5===1){
        f(u,y-h*.5+.165,.337,span*.78,.215,.29,0x864e3b);
        for(let k=-2;k<=2;k++)
          f(u+k*span*.15,y-h*.5+.342,.357,span*.175,.201+(k%2)*.078,.25,k%2 ? 0x607047:0x475f36);
      }
    }
  }

  function display(a:number,b:number,main:boolean) {
    const length=b-a;
    if(length<.47)return;
    const u=(a+b)*.5;
    const bays=Math.max(1,Math.round(length/(main?1.24:2.42)));
    const pitch=length/bays;
    const door=main ? Math.min(bays-1,1):Math.floor(bays*.64);
    f(u,1.81,.081,length-.03,3.68,.112,main?fascia:shadow);
    f(u,3.33,.176,length-.07,.496,.14,main?fascia:trim);
    f(u,3.037,.198,length-.06,.063,.17,0xab9d80);
    f(u,.098,.156,length-.046,.267,.196,0x656765);
    for(let j=0;j<bays;j++){
      const v=a+pitch*(j+.5);
      const isDoor=door===j && pitch<2.77;
      const span=pitch-.145;
      f(v,1.555,.151,span,2.842,.105,main?0x36505a:0x4a626b);
      f(v,2.704,.21,span,.455,.027,pane[(seed+j)%6]);
      f(v,2.421,.245,span,.083,.162,main?fascia:iron);
      f(v-pitch/2+.068,1.556,.23,.123,2.96,.171,main?fascia:trim);
      f(v+span*.367,1.357,.211,span*.088,1.965,.019,0x819d9d);
      if(isDoor){
        f(v,1.12,.242,span*.96,.056,.075,0xab9771);
        f(v+span*.287,1.272,.291,.051,.572,.124,0xd2ba85);
        f(v,.293,.246,span,.266,.066,fascia);
        f(v-.056,1.735,.214,.298,.172,.051,enamel);
      }else{
        f(v,.39,.244,span,.436,.087,fascia);
        f(v,.632,.271,span,.071,.202,0xbaa98e);
        if(!main){
          f(v,1.595,.243,.064,1.956,.109,iron);
          continue;
        }
        f(v,2.31,.23,span*.7,.044,.086,0xd9bf8e);
        // Fitted display contents follow the actual enterprise type.
        if(family===0 || family===2) {
          f(v,1.486,.22,span*.54,.967,.019,0x9b7f5f);
          f(v,1.486,.24,span*.468,.886,.026,0x718992);
          f(v,.965,.274,span*.79,.104,.131,0xc3ac8b);
          for(let k=-1;k<=1;k++){
            f(v+k*.136,1.097,.293,.075,.195,.065,[0x9e7052,0xe4cfa6,0x99b3ae][k+1]);
          }
        }else{
          for(let k=0;k<3;k++){
            f(v,.841+k*.467,.248,span*.877,.076,.147,0xae8755);
            if(family===1){
              for(let s=-2;s<=2;s++)
                f(v+s*.163,.974+k*.467,.273,.137,.171,.09,[0xb65932,0xd5ae46,0x78914d][k]);
            }else{
              f(v,.943+k*.467,.27,.39,.11,.08,k===1?enamel:iron);
              f(v-.104,1.023+k*.467,.27,.179,.119,.08,k===1?enamel:iron);
            }
          }
        }
      }
    }
    for(const s of [-1,1]) {
      f(u+s*(length*.5-.043),1.85,.22,.11,3.65,.23,main?fascia:trim);
      f(u+s*(length*.5-.047),.379,.246,.14,.686,.251,shadow);
    }
  }
  if(opening){
    display(left,shop-opening/2,false);
    display(shop-opening/2,shop+opening/2,true);
    display(shop+opening/2,right,false);
  }else display(left,right,false);
  if(family<2){
    // Close the frontage to the footway inside the first three metres.
    f(0,.01,1.61,w,.09,3.22,0xc8c0af);
    for(let j=0;j<3;j++)f(0,.061,.335+j*1.04,w,.02,.055,0x9d978c);
    const paving=Math.max(1,Math.round(w/1.53));
    for(let i=0;i<paving;i++){
      for(let j=0;j<2;j++)
        f(left+(i+.29+j*.5)*w/paving,.061,.847+j*1.04,.024,.021,.976,0xb0a899);
    }
  }
}

// Reuse the exact photographed-school model's occupied surfaces, including
// the previous paint corrections. Offset just the depth buffer away from
// the viewer so the full landmark, when resident, has priority at every pixel.
function schoolArrival(group:Group, native:boolean, encoded:string) {
  const [shell,details,rods=[]]:number[][][]=JSON.parse(new TextDecoder().decode(gunzipSync(decodeBase64Bytes(encoded))));
  const rows:number[][]=[];
  const enrol=(mesh:Mesh)=>{
    for(const material of [mesh.userData.dayMaterial,mesh.userData.nightMaterial]) {
      material.polygonOffset=true;
      material.polygonOffsetFactor=1;
      material.polygonOffsetUnits=6;
    }
    mesh.name=native?"Steglitz · Schulblöcke":"Steglitz · Schulhof";
    mesh.userData.westSchoolV410=true;
    group.add(mesh);
  };
  if(native) {
    for(const [x,y,z,w,h,d,c] of shell)rows.push([x/2-3200,y/2,z/2+6800,w/2,h/2,d/2,c]);
  }else{
    const positions=new Float32Array(shell.length*9),colors=new Float32Array(shell.length*9),ink=new Color();
    let i=0;
    for(const tri of shell) {
      ink.setHex(tri[0]);
      for(let j=1;j<=7;j+=3) {
        ink.toArray(colors,i);
        positions[i++]=tri[j]/1000-3200;
        positions[i++]=tri[j+1]/1000;
        positions[i++]=tri[j+2]/1000+6800;
      }
    }
    const geometry=new BufferGeometry();
    geometry.setAttribute("position",new BufferAttribute(positions,3));
    geometry.setAttribute("color",new BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    const dayMaterial=new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
    const nightMaterial=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:.87});
    const mesh=new Mesh(geometry,dayMaterial);
    mesh.userData={dayMaterial,nightMaterial,textureFree:true};
    enrol(mesh);
  }
  for(const [x,y,z,w,h,d,a,c] of details) {
    const row=[x/1000-3200,y/1000,z/1000+6800,w/1000,h/1000,d/1000];
    if(!native)row.push(a/1e5);
    row.push(c);
    rows.push(row);
  }
  const offset=rows.length;
  for(const r of rods)rows.push([0,0,0,1,1,1,0,r[7]]);
  const body=justicePalaceV183Boxes(rows,native);
  if(rods.length){
    const from=new Vector3(),to=new Vector3(),dir=new Vector3(),up=new Vector3(0,1,0);
    const rotation=new Quaternion(),size=new Vector3(),matrix=new Matrix4();
    rods.forEach(([x,y,z,u,v,w,d],i)=>{
      from.set(x/100-3240,y/100,z/100+6820);
      to.set(u/100-3240,v/100,w/100+6820);
      dir.subVectors(to,from);
      const length=dir.length();
      rotation.setFromUnitVectors(up,dir.normalize());
      matrix.compose(from.add(to).multiplyScalar(.5),rotation,size.set(d/100,length,d/100));
      body.setMatrixAt(offset+i,matrix);
    });
    body.computeBoundingBox();
    body.computeBoundingSphere();
  }
  enrol(body);
}


function finish(group:Group,rows:number[][],native:boolean,turned:boolean) {
  if (!rows.length) return;
  const mesh=justicePalaceV183Boxes(rows,native);
  if (turned) {
    mesh.geometry.dispose();
    mesh.geometry=new CylinderGeometry(.5,.5,1,10);
    mesh.geometry.deleteAttribute("uv");
  }
  const normals=mesh.geometry.attributes.normal;
  const shade=new Uint8Array(normals.count*3);
  for(let i=0;i<normals.count;i++){
    const value=.851+.143*normals.getY(i)-.084*normals.getX(i)+.074*normals.getZ(i);
    shade.fill(Math.round(value*255),i*3,i*3+3);
  }
  mesh.geometry.setAttribute("color",new Uint8BufferAttribute(shade,3,true));
  mesh.userData.dayMaterial.vertexColors=true;
  mesh.userData.nightMaterial.vertexColors=true;
  mesh.name=turned?"West · Poller":"West · Fassaden und Straßenraum";
  group.add(mesh);
}

export function buildWestV410(entry:SurroundingChunkGeometry,id:string,native:boolean,school?:string) {
  const members:number[][]=JSON.parse(new TextDecoder().decode(gunzipSync(decodeBase64Bytes(records[id]))));
  const group=new Group(), blocks:number[][]=[],turned:number[][]=[];
  const counts=Array<number>(12).fill(0);
  group.name=id;
  group.userData={westV410:true,textureFree:true,blockNative:native,keepInMinecraft:native,counts};
  function frame(x:number,y:number,z:number,yaw:number):Frame {
    const angle=native?Math.round(yaw/(Math.PI/2))*Math.PI/2:yaw;
    const c=Math.cos(angle),s=Math.sin(angle),flip=Math.abs(c)<.5;
    return (u,v,n,w,h,d,color)=>{
      const px=x+u*c+n*s,pz=z-u*s+n*c;
      blocks.push(native?[px,y+v,pz,flip?d:w,h,flip?w:d,color]:[px,y+v,pz,w,h,d,angle,color]);
    };
  }
  for(const [i,row] of members.entries()) {
    const [kind,p,q,r,h,t,a]=row;
    if(kind>=7 && p!==Number(native))continue;
    counts[kind]++;
    if(kind<6){
      const x=p/100,z=q/100,base=(native?h:r)/100;
      const y=base?(coreParkReliefContains(x,z)?parkReliefAt(x,z,base,native):base):terrainGroundAt(x,z,3,native);
      if(kind===1){
        const post=(offset:number,d:number,height:number,color:number)=>
          (native?blocks:turned).push(native ? [x,y+offset,z,d,height,d,color] : [x,y+offset,z,d,height,d,0,color]);
        post(.37,.131,1.02,a ? 0xb54b37 : iron);
        post(.88,.145,.07,iron);
        post(.71,.14,.08,a ? enamel : zinc);
        post(.13,.155,.091,iron);
      }else streetFittings(frame(x,y,z,t*.0001),kind,a);
      // The collision footprint is confined to the fixed, low street object.
      const d=[.20,.068,.14,.18,.48,.175][kind];
      const px=x-entry.origin[0],pz=z-entry.origin[2];
      entry.nav.buildings.push({
        sourceId:id+"-"+i,
        ring:[[px-d,pz-d],[px+d,pz-d],[px+d,pz+d],[px-d,pz+d],[px-d,pz-d]],holes:[],
        groundOffset:y-entry.nav.groundY,minHeight:0,height:[1.61,.91,1.16,1.54,1.48,1.4][kind],
      });
    }else{
      const k=kind===6 && native?8:2;
      const x=row[k]/100,z=row[k+1]/100,yaw=row[k+2]/1e5,w=row[k+3]/100;
      const y=row[k+4]/100,other=row[k+5]/100;
      const f=frame(x,y,z,yaw);
      if(kind===6) awning(f,w,p,row[14]);
      if(kind===7) retail(f,w,other-y,z);
      if(kind===8) jamb(f,w,other);
      if(kind===11)streetFront(f,w,other-y,row[8],row[9]/100,row[10]/100);
      if(kind===10) aula(f,w,other-y);
      if(kind===9){
        // Each existing sill is already parallel to the visible window. The
        // Native sill is split into independently supported cardinal sections.
        f(0,-.073,0,w,.079,other+.083,0x646e70);
        f(0,.026,0,w,.053,other+.164,0xf2f1e8);
        if(!native)for(const sign of [-1,1])f(sign*(w/2-.078),-.125,0,.112,.14,.19,0xc0c7c4);
      }
    }
  }
  if(counts[8])clock(frame,native);
  if(school)schoolArrival(group,native,school);
  finish(group,blocks,native,false);
  finish(group,turned,native,true);
  attachWorldSpaceDetail(entry,group);
}
