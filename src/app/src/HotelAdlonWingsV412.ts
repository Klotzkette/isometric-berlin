import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, ShapeUtils, Uint8BufferAttribute, Vector2,
} from "three";
import { ADLON_LETTER_PIXELS, HOTEL_ADLON_PROFILE as hotel } from "./HotelAdlonProfile";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";

type Point = readonly [number, number];
type Ring = readonly Point[];
type Bay = (x: number, y: number, out: number, width: number, height: number, depth: number, paint: number) => void;

const cream = 0xead8bb, edge = 0xf6e9d3, stone = 0xcbb9a1, shadow = 0x847465;
const iron = 0x354041, glass = 0x3c545d, inset = 0x223139, copper = 0x78a39c, seam = 0x416861;
const slate = 0x637b77, wine = 0x782633, brass = 0xe7be78;
const { eavesWorldY: eaves, groundWorldY: base } = hotel.heights;
const measuredTop = base + hotel.heights.lod2MeasuredHeightM;

// Exterior references and measured coordinates are documented in docs/adlon-v412.md.
// Only the part behind the existing 22 m deep mansard is new. The back edge
// cuts the north corners of the first courtyard, so that court forms a notch,
// not a hole touching the edge of a triangulated polygon.
const outer = hotel.osm.outerRingWorldM;
const courts = hotel.osm.courtyardRingsWorldM;
function headEnd(side: typeof hotel.returns[keyof typeof hotel.returns]): Point {
  const [x,z] = side.startWorldM, ratio = hotel.publicFacade.frontHeadDepthM / side.lengthM;
  return [x + (side.endWorldM[0]-x)*ratio, z + (side.endWorldM[1]-z)*ratio];
}
const west = headEnd(hotel.returns.west), east = headEnd(hotel.returns.east);
function clipped(p: Point, q: Point): Point {
  const at = (a: Point) => a[1] - west[1] - (a[0]-west[0])*(east[1]-west[1])/(east[0]-west[0]);
  const fraction = at(p)/(at(p)-at(q));
  return [p[0]+(q[0]-p[0])*fraction,p[1]+(q[1]-p[1])*fraction];
}
const first = courts[0];
const notch = [clipped(first[0],first[4]),first[4],first[3],first[2],clipped(first[1],first[2])];
// South edge uses the exact *visible* decimetre prism limits. The difference
// from the OSM way is enough to bury a thin window at street level.
const southWest: Point = [568,451.6], southEast: Point = [605.1,440.8];
const contour: Ring = [west,...notch,east,outer[20],outer[21],outer[22],outer[23],outer[24],
  southEast,southWest,...outer.slice(28),...outer.slice(0,11)];

// Topmost 4 m source cells with the Adlon's low roof, in z order. No new
// columns outside those existing cells. Courtyard rectangles fit inside
// them on a finer cardinal grid for the three upper-storey openings.
const steps: readonly (readonly [number,number,number,number])[] = [
  [336,344,560,632],[344,348,560,636],[348,352,560,624],[352,356,560,612],
  [356,368,560,600],[368,372,564,600],[372,404,568,600],[404,416,568,604],
  [416,432,572,604],[432,440,568,604],[440,444,568,600],[444,448,568,588],
  [448,452,568,572],
];
const nativeCourts: Ring[] = [
  [[580,340],[610,340],[610,350],[580,350]],
  [[586,366],[598,366],[598,382],[586,382]],
  [[590,408],[602,408],[602,422],[590,422]],
];

export function createHotelAdlonWingsV412(native = false): Group {
  const group = new Group();
  group.name = "Adlon · Behrenstraße and three light courts";
  const boxes: number[][] = [];
  let openings = 0, dormers = 0;
  const box = (x:number,y:number,z:number,w:number,h:number,d:number,a:number,c:number) => {
    boxes.push(native ? [x,y,z,w,h,d,c] : [x,y,z,w,h,d,a,c]);
  };
  // Local +x points to the right as seen from the street, +z out to the viewer.
  function face(p: Point, q: Point) {
    const length = Math.hypot(q[0]-p[0],q[1]-p[1]);
    const ux = (q[0]-p[0])/length, uz = (q[1]-p[1])/length;
    const angle = Math.atan2(-uz,ux);
    const add: Bay = (x,y,n,w,h,d,c) => box(p[0]+ux*x-uz*n,y,p[1]+uz*x+ux*n,
      native && uz !== 0 ? d : w,h,native && uz !== 0 ? w : d,angle,c);
    return {add,length};
  }
  function windowAt(add: Bay, x:number, y:number, w:number, h:number, formal:boolean) {
    openings++;
    add(x,y,.10,w+.24,h+.28,.23,shadow);
    add(x,y,.23,w,h,.064,formal ? glass : 0x526467);
    add(x,y-h/2-.078,.30,w+.45,.15,.38,edge);
    add(x,y,.285,.063,h,.058,cream);
    if (!formal) return;
    add(x,y+.34*h,.298,w,.067,.052,edge);
    for(const s of [-1,1]) add(x+s*(w/2+.065),y,.292,.14,h+.08,.18,cream);
    add(x,y+h/2+.124,.32,w+.38,.15,.3,stone);
  }
  function rail(add: Bay, x:number, y:number, w:number) {
    add(x,y-.05,.49,w+.32,.17,.84,stone);
    for(const level of [.09,.78]) add(x,y+level,.89,w,.074,.076,iron);
    const n = Math.round(w/.32);
    for(let i=0;i<=n;i++)add(x-w/2+w*i/n,y+.43,.89,.043,.66,.056,iron);
  }
  function dormer(add: Bay, x:number, w:number) {
    dormers++;
    add(x,28.52,-1.62,w,2.52,3.38,seam);
    add(x,28.57,.14,w-.27,2.03,.22,glass);
    add(x,28.57,.284,.071,2.04,.09,edge);
    add(x,29.14,.287,w-.26,.068,.082,edge);
    add(x,29.85,-1.46,w+.18,.155,3.70,copper);
    add(x,29.99,-1.49,w+.083,.14,3.55,seam);
  }
  function wing(p:Point,q:Point,kind:"court"|"west"|"east"|"party"|"head",lower=false) {
    const {add:surface,length:L} = face(p,q);
    const floor = lower ? base : measuredTop;
    const inner = kind==="court";
    // The survey and footprint differ by a few decimetres along these
    // returns. Seat the outer jambs clear of the retained lower prism.
    const add: Bay = lower && !native
      ? (x,y,n,w,h,d,c) => surface(x,y,n+.24,w,h,d,c)
      : surface;
    if (lower) surface(L/2,(floor+eaves)/2,native ? -.024 : .066,L+.02,eaves-floor,.32,cream);
    else if (!native && kind!=="head") add(L/2,(floor+eaves)/2,-.093,L+.02,eaves-floor,.20,inner?0xd4c3a9:cream);
    if (kind==="party" || L<1.6) return;
    for(const y of [eaves-.22,22.94,...(lower?[10.17,16.51]:[])])
      add(L/2,y,.121,L,.195,.345,y===22.94?stone:edge);
    const n = Math.max(1,Math.floor(L/(inner?3.6:3.2)));
    for(let i=0;i<n;i++) {
      const x = L*(i+.5)/n;
      for(const y of lower?[7.52,11.86,15.10,18.42,21.64,24.82]:[18.42,21.64,24.82]) {
        windowAt(add,x,y,Math.min(L/n-.8,kind==="east"?1.94:1.45),y<8?3.48:2.11,kind==="east" || kind==="west");
      }
    }
    if (!inner && kind!=="head") add(L/2,eaves+.14,-.11,L,.33,.61,seam);
  }

  // The actual Behrenstraße entrance is east of centre. Pale rustication,
  // groups of French windows, continuous top rail and wine-coloured hood.
  function street(p:Point,q:Point,count:number,entrance:number) {
    const {add,length:L} = face(p,q);
    const pitch=L/count, door=(entrance+.5)*pitch;
    add(L/2,(base+eaves)/2,.022,L,eaves-base,.20,cream);
    add(L/2,7.59,.131,L,5.51,.11,stone);
    for(let i=0;i<9;i++) add(L/2,5.23+i*.565,.20,L,.50,.092,0xe3d3bb);
    for(const y of [5.06,9.96,10.26,13.43,16.64,23.18,26.61,27.04]) {
      add(L/2,y,.27,L+.08,.167,.39,edge);
      add(L/2,y-.132,.21,L+.04,.07,.29,shadow);
    }
    for (let i=0;i<count;i++) {
      const x=pitch*(i+.5);
      const middle=i===entrance;
      if (Math.abs(i-entrance)>1 || entrance<0) {
        add(x,7.33,.297,pitch*.68,4.14,.17,inset);
        for(const s of [-1,1]) add(x+s*pitch*.159,7.4,.419,pitch*.275,3.8,.084,glass);
        add(x,8.44,.491,pitch*.7,.096,.125,brass);
        if (i%2===0) add(x,8.95,.685,pitch*.82,.23,.94,wine);
      }
      for(const y of [11.84,15.08,18.38,21.68,24.89]) {
        windowAt(add,x,y,pitch*(middle?.70:.56),2.18,true);
      }
      if (i%5===2 || middle) {
        for(const y of [13.96,17.26])rail(add,x,y,pitch*.94);
        add(x,22.98,.494,pitch*.96,.147,.38,edge);
      }
      dormer(add,x,pitch*.72);
    }
    rail(add,L/2,23.73,L-.42);
    if(entrance<0)return;
    const w=2.06*pitch;
    add(door,7.17,.308,w,4.7,.18,inset);
    for (const side of [-1,1]) {
      add(door+side*w*.32,7.05,.438,w*.28,4.33,.091,glass);
      add(door+side*w*.31,6.52,.535,.096,3.3,.24,brass);
      add(door+side*w*.54,7.16,.47,.44,4.92,.52,edge);
      add(door+side*w*.55,7.42,.91,.34,.64,.32,brass);
      add(door+side*w*.55,7.81,.91,.45,.17,.44,iron);
      add(door+side*w*.45,6.53,3.15,.095,3.63,.092,brass);
    }
    // A series of nested, narrower lintels rounds the hood without textures.
    for(let j=0;j<7;j++)add(door,8.23+j*.183,1.91,(w+.39)*Math.sqrt(1-(j/7)**2),.188,3.29,j%2?0x812d36:wine);
    add(door,10.61,.436,6.18,1.03,.30,iron);
    const title="HOTEL ADLON";
    for(let k=0;k<title.length;k++) {
      const glyph=ADLON_LETTER_PIXELS[title[k]];
      if(!glyph)continue;
      glyph.forEach((row,r)=>{
        for(const piece of row.matchAll(/1+/g)) {
          const u=(k-5)*.546+(piece.index!-2+(piece[0].length-1)/2)*.08;
          add(door+u,10.61+(3-r)*.098,.626,piece[0].length*.08,.096,.076,brass);
        }
      });
    }
  }

  if (native) {
    // Intersect each surveyed column run with court boundaries. All top runs
    // are axis-aligned and stop at either the court or the outer step.
    for(const [z,end,left,right] of steps) {
      for(let t=z;t<end;t+=2) {
        const opening=nativeCourts.find(c=>t>=c[0][1]&&t<c[2][1]);
        const spans=opening?[[left,opening[0][0]],[opening[1][0],right]]:[[left,right]];
        for(const [a,b] of spans) {
          if(b<=a) continue;
          box((a+b)/2,21.7,t+1,b-a,10.96,2,0,cream);
          box((a+b)/2,27.28,t+1,b-a,.22,2,0,slate);
        }
      }
    }
    // The upper walls follow the same steps as the existing block streets.
    for (const [a,b,z,bays,door] of [[568,572,452,2,-1],[572,588,448,6,-1],
      [588,600,444,5,2],[600,604,440,2,-1]]) {
      street([a,z],[b,z],bays,door);
      for(let j=0;j<4;j++)box((a+b)/2,28+j*1.14,z-5.7-j*.42,b-a,1.19,11.38-j*.88,0,j%2?seam:copper);
    }
    wing([556,320],[556,336],"west",true);
    wing([560,336],[560,368],"west",true);
    wing([568,372],[568,416],"west",true);
    wing([572,416],[572,432],"west",true);
    wing([628,332],[628,316],"east",true);
    wing([632,344],[632,332],"east",true);
    for(const ring of nativeCourts) for(let j=0;j<4;j++) wing(ring[j],ring[(j+1)%4],"court");
  } else {
    street(southWest,southEast,15,10);
    // Party walls on the eastern boundary are not public window registers.
    for(let i=20;i<25;i++)wing(i===24?southEast:outer[i+1],outer[i],"party");
    wing(outer[28],southWest,"party");
    wing(outer[29],outer[28],"party");
    for(let i=0;i<10;i++)wing(outer[i+1],outer[i],i===8 || i===0 || i===2 || i===4 || i===6?"party":"west",i!==8);
    wing(outer[0],outer[29],"west",true);
    wing(outer[10],west,"west",true);
    wing(outer[11],west,"head");
    wing(outer[20],east,"east",true);
    // Complete the missing lower registers on the two existing front returns.
    for(const [p,q] of [[west,outer[11]],[east,outer[19]]] as const) {
      const wall=p===west?face(q,p):face(p,q);
      wall.add(wall.length/2,(base+measuredTop)/2,.092,wall.length,measuredTop-base,.42,cream);
      const add: Bay = (x,y,n,w,h,d,c) => wall.add(x,y,n+.30,w,h,d,c);
      const count = p===west ? 6 : 4;
      for(let i=0;i<count;i++)for(const y of [7.56,11.84,15.10]) {
        windowAt(add,wall.length*(i+.5)/count,y,p===west?1.91:3.05,y<8?3.72:2.08,true);
      }
    }
    for(let j=0;j<notch.length-1;j++)wing(notch[j+1],notch[j],"court");
    wing(notch[0],notch[4],"head");
    for(const ring of [courts[1],courts[2]]) {
      for(let i=0;i<ring.length;i++)wing(ring[i],ring[(i+1)%ring.length],"court");
    }
    // Low zinc cap with actual openings, plus the narrower hipped copper roof
    // observed above the Behrenstraße entrance. Each facet has a fixed shade.
    const positions:number[]=[],colors:number[]=[],tint=new Color();
    const vertex=(point: Point, height:number, colour:number) => {
      positions.push(point[0],height,point[1]);tint.setHex(colour);
      colors.push(Math.round(tint.r*255),Math.round(tint.g*255),Math.round(tint.b*255));
    };
    const vec=(points:Ring)=>points.map(p=>new Vector2(...p));
    const points=[...contour,...courts[1],...courts[2]];
    const triangles=ShapeUtils.triangulateShape(vec(contour),[vec(courts[1]),vec(courts[2])]);
    for(const [i,j,k] of triangles){
      vertex(points[k],eaves,slate);vertex(points[j],eaves,slate);vertex(points[i],eaves,slate);
    }
    const rim=[southWest,southEast,[603.84,428.16],[568.39,438.63]] as const;
    const crest=[[571.65,443.63],[600.86,435.12]] as const;
    for(let i=0;i<4;i++) {
      const a=rim[i],b=rim[(i+1)%4],r=crest[i===0||i===3?0:1],s=crest[i<2?1:0];
      const c=[0x709b93,0x597e7c,0x577975,0x557672][i];
      vertex(a,eaves,c);vertex(b,eaves,c);vertex(s,32.85,c);
      if (r!==s) { vertex(a,eaves,c);vertex(s,32.85,c);vertex(r,32.85,c); }
    }
    const roof=new BufferGeometry();
    roof.setAttribute("position",new Float32BufferAttribute(positions,3));
    roof.setAttribute("color",new Uint8BufferAttribute(colors,3,true));
    roof.computeVertexNormals();roof.computeBoundingSphere();
    const day = new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
    const night = new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true});
    const roofMesh = new Mesh(roof,day);
    roofMesh.name="Adlon · copper hips and open courtyard roof";
    Object.assign(roofMesh.userData,{dayMaterial:day,nightMaterial:night,textureFree:true});
    group.add(roofMesh);
    const cap=face(crest[0],crest[1]);
    cap.add(cap.length/2,32.87,0,cap.length+.20,.14,.38,seam);
    // Patinated caps follow the two projecting bays on the west wall.
    for(const idx of [1,5]) {
      const x=outer[idx][0]+.65,z=outer[idx][1]-1.60;
      box(x,28.28,z,1.18,2.14,2.95,.078,seam);
      box(x,29.42,z,1.32,.19,3.09,.078,copper);
    }
  }

  const details=justicePalaceV183Boxes(boxes,native);
  details.name="Adlon · rear portal, balconies, windows and dormers";
  // Single baked normal grade for all the mouldings. No extra light, texture,
  // frame callback, depth bias or draw pass.
  const normals=details.geometry.getAttribute("normal");
  const shade=new Uint8Array(normals.count*3);
  for(let i=0;i<normals.count;i++){
    const level=.80+.18*normals.getY(i)-.12*normals.getX(i)+.11*normals.getZ(i);
    shade.fill(Math.round(255*level),3*i,3*i+3);
  }
  details.geometry.setAttribute("color",new Uint8BufferAttribute(shade,3,true));
  details.userData.dayMaterial.vertexColors=details.userData.nightMaterial.vertexColors=true;
  group.add(details);
  group.userData={lod2BuildingId:hotel.lod2BuildingId,sourcePrismSuppressed:false,
    courtyardWayIds:hotel.osm.courtyardWayIds, blockNative:native, keepInMinecraft:native,
    openings,dormers, entrance:"Behrenstraße", estimatedDetails:true};
  return group;
}
