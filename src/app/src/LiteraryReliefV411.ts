import { paintCarvingV411 } from "./sculptureColourV411";
import { BoxGeometry, CylinderGeometry, LatheGeometry, Vector2, Group, Quaternion, SphereGeometry, Vector3, type BufferGeometry } from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { createBuilder, finishDrawnGroup, paintGeometry } from "./drawnKit";
import { createBrechtMemorial, createMinecraftBrechtMemorial, BERLINER_ENSEMBLE_PUBLIC_ART_PROFILE } from "./BerlinerEnsembleMemorials";
import { createGoetheMemorial, createLessingMemorial, createTiergartenLiteraryMemorialsMinecraft,
  TIERGARTEN_LITERARY_MEMORIALS_PROFILE as tiergarten } from "./TiergartenLiteraryMemorials";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import type { HeritageBaseV411 } from "./heritageArrivalV411";

type Point = [number, number, number];
type Writer = ReturnType<typeof relief>;
const marble = 0xe6e1d3, edge = 0xfcf7e9, fold = 0xbfb8a7, recess = 0x918b7d;

// An indexed, vertex-coloured mesh per portrait. Section lines follow the
// existing local figure axes. In block mode use stepped cuboids throughout.
function relief(native: boolean) {
  const builder = createBuilder();
  function part(g: BufferGeometry, color: number) {
    if (native) paintGeometry(g, color);
    else paintCarvingV411(g, color);
    builder.parts.push(g);
  }
  function box(p: Point, size: Point, color: number, yaw = 0) {
    part(new BoxGeometry(...size).rotateY(yaw).translate(...p), color);
  }
  function oval(p: Point, radii: Point, color: number, tilt = 0) {
    if (native) box(p, [radii[0]*2,radii[1]*2,radii[2]*2], color);
    else part(new SphereGeometry(1,8,5).scale(...radii).rotateZ(tilt).translate(...p), color);
  }
  function seam(start: Point, end: Point, r: number, color: number) {
    const a = new Vector3(...start), b = new Vector3(...end);
    const length = b.distanceTo(a);
    if (native) {
      const n = Math.max(1, Math.ceil(length / Math.max(.09, r*2)));
      const d = b.clone().sub(a);
      const size: Point = [Math.abs(d.x)/n + r*1.6, Math.abs(d.y)/n + r*1.6, Math.abs(d.z)/n + r*1.6];
      for (let i=0;i<n;++i) box(a.clone().lerp(b,(i+.5)/n).toArray(), size, color);
    } else {
      const unit = b.sub(a).normalize();
      const direction = new Vector3(0,1,0);
      const center = a.addScaledVector(unit, length/2);
      const rod = new CylinderGeometry(r,r,length,6,1,true);
      rod.applyQuaternion(new Quaternion().setFromUnitVectors(direction, unit));
      part(rod.translate(center.x, center.y, center.z), color);
    }
  }
  return { box, oval, seam, part, finish: (name:string) => finishDrawnGroup(builder,{name})! };
}

function marbleFace({oval,seam}:Writer, y:number, turn:number, native:boolean) {
  const z = native ? .288 : .276;
  const x = .055 * turn;
  oval([x,y-.128,z-.047],[.125,.105,.067],marble);
  oval([x,y,z+.012],[.045,.076,.054],edge);
  seam([x-.056,y-.095,z+.013],[x+.047,y-.096,z+.015],.009,recess);
  for (const s of [-1,1]) {
    const offset = s * .091;
    seam([x+offset*.36,y+.052,z+.008],[x+offset*1.7,y+.071,z-.029],.024,edge);
    oval([x+offset,y+.018,z-.005],[.041,.014,.017],recess);
    oval([s*.263,y-.02,.029],[.044,.073,.046],fold);
    oval([s*.27,y-.01,.054],[.026,.061,.022],marble);
  }
}

function goethe(w:Writer,native:boolean) {
  const {oval,seam,box} = w;
  marbleFace(w,5.79,-1,native);
  // Swept hair, cape over the shoulder, gathered mantle and scroll.
  for (let k=0;k<8;k++) {
    const a = k*Math.PI/7;
    oval([.234*Math.cos(a),5.87+.119*Math.sin(a),.116],[.077,.079,.084], k%3 ? marble : fold, .7-a);
  }
  for(const s of [-1,1]) {
    oval([s*.334,5.263,.08],[.282,.139,.243],marble,-s*.44);
    seam([s*.1,5.332,.31],[s*.414,5.036,.327],.046,edge);
    oval([s*.504,4.657,s<0?.423:.171],[.101,.129,.124],edge);
  }
  for(let i=0;i<4;i++) {
    const x=.29+i*.083;
    seam([.498,4.71,.135],[x,4.02,.185-i*.076],.076,i%2 ? fold:marble);
    seam([x,4.02,.185-i*.076],[x+.09,3.456,.246-i*.093],.081,i%2 ? marble:edge);
  }
  for (let i=0;i<3;i++) {
    seam([-.496,4.65,.39],[-.17+i*.092,4.34-i*.034,.398],.043, i===1?fold:edge);
    oval([-.509+i*.036,4.682,.519],[.017,.06,.02],fold);
  }
  for (const s of [-1,1]) {
    seam([s*.358,5.208,.258],[s*.188,4.843,.408],.02,fold);
    seam([s*.188,4.843,.408],[s*.232,4.571,.404],.023,edge);
  }
  // The left shoulder of the mantle hangs low over the supporting stump.
  oval([.51,4.079,-.18],[.158,.623,.262],marble,.11);
  oval([.34,3.588,-.235],[.186,.163,.311],fold,-.28);
  oval([-.509,4.63,.67],[.038,.038,.012],recess);
  // The three allegories sit 120 degrees apart on the drum.
  for (const {angleDeg} of tiergarten.goethe.allegories) {
    const a=angleDeg*Math.PI/180;
    const at=(t:number,y:number,r:number):Point=>[t*Math.cos(a)-r*Math.sin(a),y,t*Math.sin(a)+r*Math.cos(a)];
    oval(at(-.24,2.025,2.83),[.055,.075,.05],edge);
    for(let i=-1;i<=1;i++) {
      seam(at(-.24+i*.12,1.31,2.84),at(-.21+i*.23,.99,3.081),.1,marble);
      seam(at(-.21+i*.23,.99,3.081),at(-.27+i*.21,.48,3.18),.102,i===0?fold:edge);
    }
  }
  // Low clipped planting, set inside the original iron railings.
  for(let i=-4;i<=4;i++) for (const s of [-1,1]) {
    const green = (i+s)%3 ? 0x405b36 : 0x4c633a;
    box([i*.83,.252,3.743*s],[.838,.548,.439],green);
    if(Math.abs(i)<4) box([3.743*s,.252,i*.938],[.439,.54,.945],green);
  }
}

function lessing(w:Writer,native:boolean) {
  const {oval,seam,box} = w;
  marbleFace(w,6.7,1,native);
  // Fingered book and the broad mantle spilling over the plinth.
  const front=native ? .793:.801;
  for(let i=0;i<3;i++) {
    seam([.436+i*.05,5.284,.49],[.42+i*.053,5.247,.722],.022,edge);
    seam([.42+i*.053,5.247,.722],[.421+i*.053,5.212,front],.019,fold);
    seam([.11+i*.116,5.117,-.308],[.218+i*.149,4.08,-.362],.13,i===1 ? fold : marble);
    seam([.218+i*.149,4.08,-.362],[.225+i*.197,3.884,-.485],.137,i===1 ? marble : edge);
  }
  box([.549,5.168,front],[.439,.052,.027],fold,.08);
  for(const s of [-1,1]) {
    const z=native ? .31:.37;
    seam([s*.405,5.94,z-.147],[s*.172,5.572,z+.05],.035,fold);
    seam([s*.345,5.954,z-.115],[s*.121,5.572,z+.057],.025,edge);
    seam([s*.096,6.25,.331],[s*.059,5.92,.454],.055,marble);
    oval([s*.213,4.741,.177],[.136,.067,.088],fold);
    box([s*.231,4.157,.421],[.129,.065,.054],recess);
    box([s*.231,4.162,.45],[.074,.039,.014],edge);
  }
  // Flame bowl, reclining genius and the trailing plumage of the wings.
  const bronze=0x45665c, lit=0x81a090;
  for (let i=0;i<4;i++) {
    oval([-.788+i*.043,3.073+i*.027,1.89],[.044,.127,.039],i%2 ? lit : bronze,.23-i*.18);
    for (const s of [-1,1]) seam([s*.31,2.04,1.63],[s*(.811+.097*i),2.02+.103*i,1.56],.062,i%2 ? lit : bronze);
  }
  seam([.28,1.234,1.941],[.879,.858,2.015],.121,bronze);
  oval([.955,.813,2.073],[.208,.081,.087],lit,-.29);
  oval([-.47,2.19,1.907],[.045,.052,.047],lit);
}

function brecht(w:Writer,native:boolean) {
  const {oval,box,seam}=w;
  const x=-.28, dark=0x303533, glow=0x89887a, bronze=0x63675f;
  for (const s of [-1,1]) {
    // Worn tips, unoccupied side of Cremer's open bench, sleeve creases.
    oval([x+s*.245,native ? .278:.312,-1.014],[.12,.054,.107],0xa38862);
    box([s<0?-.72:.92,.349,.001],[.039,.044,.689],dark);
    for (let i=0;i<3;i++) {
      seam([x+s*.408,1.51+i*.094,-.119],[x+s*.244,1.381+i*.091,-.259],.029,i===1?bronze:dark);
    }
    const z=native?-.257:-.282;
    seam([x+s*.151,1.961,-.137],[x,1.903,z],.037,bronze);
    seam([x,1.903,z],[x+s*.111,1.797,z-.029],.025,glow);
    seam([x+s*.115,2.392,-.177],[x+s*.19,2.325,-.139],.012,glow);
  }
  box([.095,.346,.305],[1.624,.046,.039],dark);
  for (let i=0;i<3;i++) oval([x,1.782-i*.115,native?-.173:-.257-i*.019],[.017,.017,.024],glow);
  // Individual radial joints in the pale stone edge, no text textures.
  if (native) return;
  const edgeProfile = [[3,.146],[3,.302],[2.99,.317],[2.722,.317],[2.704,.298],[2.704,.211]];
  w.part(new LatheGeometry(edgeProfile.map(([r,y])=>new Vector2(r,y)),48),0xbab9b1);
  for(let i=0;i<24;i++) {
    const a=i*Math.PI/12;
    box([2.852*Math.sin(a),.317,2.852*Math.cos(a)],[.013,.007,.268],0x746e64,a);
  }
}

export function buildLiteraryReliefV411(entry:SurroundingChunkGeometry, site:"goethe"|"lessing"|"brecht",
  native:boolean, arrival?:HeritageBaseV411) {
  const w = relief(native);
  const group = new Group();
  group.name = "Dichterdenkmäler · " + site;
  group.userData = {blockNative:native, keepInMinecraft:native, textureFree:true, schwellenraumGeschuetzt:true};
  const isBrecht = site === "brecht";
  const profile = isBrecht ? BERLINER_ENSEMBLE_PUBLIC_ART_PROFILE.brecht.focus : tiergarten[site];
  const anchor = "targetWorldM" in profile ? profile.targetWorldM : profile.worldM;
  const yaw = "rotationY" in profile ? profile.rotationY : -.62;
  if (arrival) {
    const model = isBrecht ? (native ? createMinecraftBrechtMemorial() : createBrechtMemorial())
      : native ? createTiergartenLiteraryMemorialsMinecraft(site)
      : site === "lessing" ? createLessingMemorial() : createGoetheMemorial();
    model.userData.arrivalV411=arrival;
    group.add(model);
  }
  ({goethe,lessing,brecht})[site](w,native);
  const accents = w.finish("Bildhauerische Details · "+site);
  accents.position.set(anchor[0], anchor[1], anchor[2]);
  accents.rotation.y=yaw;
  group.add(accents);
  attachWorldSpaceDetail(entry,group);
}
