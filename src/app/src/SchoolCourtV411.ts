import { BufferGeometry, DoubleSide, Float32BufferAttribute, Mesh, MeshBasicMaterial, MeshStandardMaterial } from "three";

// The LoD2 wing 06XB is part of the same OSM school as 01Eq. Surface 23
// above it only has one exposed storey. The actual courtyard return begins
// at surface 34. Endpoints below are in metres, west to east on the main
// house and south to north on the wing. See docs/school-v411.md.
type Span = [number, number, number, number, number];
const house: Span[] = [
  [2086.813,-852.081, 2095.139,-855.225,3],
  [2095.139,-855.225, 2097.411,-856.084,1],
  [2097.411,-856.084, 2102.859,-858.142,2],
  [2102.859,-858.142, 2104.647,-858.818,0], // lower projecting masonry
  [2104.647,-858.818, 2109.761,-860.750,2],
  [2109.833,-860.368, 2117.075,-862.978,2],
];
const wing: Span[] = [
  [2089.690,-835.794, 2088.300,-839.817,1],
  [2089.717,-840.292, 2089.054,-842.154,1],
  [2087.676,-841.623, 2084.016,-852.218,4],
  [2084.016,-852.218, 2086.401,-853.240,1],
];

// The diagonal cut at the core boundary meets OSM prism 23991471. Only
// the region ABOVE that retained 14.2 m roof is missing. The plan is the
// intersection of the old triangle and the second 06XB footprint. Y is the
// March 2026 roof plane relative to 36.797 m, plus district ground 3 m.
const clippedWing = [
  [2087.700,18.440,-835.200],
  [2072.906,19.695,-853.270],
  [2072.901,19.696,-853.268],
  [2075.812,19.700,-845.263],
  [2080.528,19.696,-832.511],
];
export function schoolWingV411() {
  const positions=clippedWing.flatMap(([x,y,z])=>[x,y,z,x,14.2,z]);
  const triangles=[0,2,4,0,4,6,0,6,8];
  for(let i=0;i<10;i+=2) {
    const j=(i+2)%10;
    triangles.push(i,i+1,j,j,i+1,j+1);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute("position",new Float32BufferAttribute(positions,3));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const dayMaterial=new MeshBasicMaterial({side:DoubleSide,color:0x857669});
  const nightMaterial=new MeshStandardMaterial({side:DoubleSide,color:0x857669,roughness:.9,flatShading:true});
  const mesh=new Mesh(geometry,dayMaterial);
  mesh.name="Kastanienbaum-Grundschule · Westflügel 06XB";
  mesh.userData={dayMaterial,nightMaterial,textureFree:true,sourceOwner:"DEBE01YYK00006XB"};
  return mesh;
}

function nativeCap(rows:number[][]) {
  // Two-metre cell centres inside exactly the clipped fragment above.
  for(const [z,x0,x1] of [
    [-853,2073,2073],[-849,2075,2075],[-847,2077,2077],[-845,2077,2079],
    [-843,2077,2081],[-841,2079,2081],[-839,2079,2083],[-837,2079,2085],
    [-835,2081,2087],[-833,2081,2081],
  ]) {
    rows.push([(x0+x1)/2,16.6,z,x1-x0+2,4.8,2,0x985e46]);
  }
}

// Actual exposed two-metre steps in the Native district. Keep glazing on
// one cardinal wall at a time, independently of the continuous facade.
const nativeHouse: Span[] = [
  [2084,-852,2092,-852,2], [2092,-854,2098,-854,2],
  [2098,-856,2104,-856,2], [2104,-858,2108,-858,2],
  [2108,-860,2116,-860,2], [2116,-862,2118,-862,1],
];
const nativeWing: Span[] = [
  [2090,-836,2090,-838,1], [2088,-838,2088,-840,1],
  [2090,-840,2090,-842,1], [2088,-842,2088,-844,1],
  [2086,-844,2086,-850,2], [2084,-850,2084,-852,1],
];

const dark = 0x713b33, rose = 0xb5664b, stone = 0xd59569, frame = 0x4b342e;
type Member = (u: number,y: number,out: number,w: number,h: number,d: number,c: number) => void;

export function appendSchoolCourtV411(rows: number[][], native: boolean) {
  function facade([x,z,bx,bz,bays]: Span, side: boolean, cap?: number) {
    const length = Math.hypot(bx-x,bz-z), dx = (bx-x)/length, dz = (bz-z)/length;
    const angle = Math.atan2(-dz,dx);
    const add: Member = (u,y,out,w,h,d,c) => {
      const px=x+u*dx-out*dz, pz=z+u*dz+out*dx;
      if (native) rows.push([px,y,pz,dx===0?d:w,h,dx===0?w:d,c]);
      else rows.push([px,y,pz,w,h,d,angle,c]);
    };
    const top = cap ?? (side ? (native ? 19 : 19.73) : (native ? 25 : 23.566));
    // All six old estimated rows end within 13 cm of the wall. A bonded
    // brick facing outside them retains the original mesh, including the
    // low projection on the fourth span and the entire roofline.
    add(length/2,(3+top)/2,.118,length,top-3,.102,side ? 0x9f543e : 0xb86950);
    add(length/2,3.396,.185,length-.019,.785,.161,0x885347);
    add(length/2,3.835,.237,length-.012,.116,.22,0xc38963);
    for (const [offset,c] of [[.13,stone],[.56,dark],[.655,rose]]) {
      add(length/2,top-offset,.278,length-.016,.102,.234,c);
    }
    const n = Math.round(length/.437);
    for (let k=0;k<n;k++) {
      add(length*(k+.5)/n,top-.354,.321,.16,.28,.189,k%4 ? 0xb6704f : 0x9b563d);
    }
    if (!bays) {
      // The stair/porch projection is a separate measured part. Its top
      // stays uncovered and its wall above remains a blind brick pier.
      for (let j=0;5.75+j*.805<top-.75;j++) add(length/2,5.75+j*.805,.193,length-.118,.106,.064,0x9d5643);
      return;
    }
    const bay = length/bays, w = Math.min(1.55,bay-.525);
    for (let j=0;j<(side ? 3 : 4);j++) {
      const y = 5.8+j*4.8;
      if (j===1) {
        add(length/2,y-2.067,.234,length-.016,.154,.196,dark);
        add(length/2,y-1.955,.263,length-.008,.087,.265,stone);
        const teeth = Math.ceil(length/.212);
        for (let k=0;k<teeth;k++) add((k+.5)*length/teeth,y-2.13,.282,.112,.16,.132,rose);
      }
      for (let i=0;i<bays;i++) {
        const u=(i+.5)*bay;
        const tint=(i+j+Math.floor(x))%3;
        // Segmented heads, narrow sashes and the dark jamb reveal are
        // separate from the sky tint on the upper transom.
        add(u,y,.19,w+.216,2.795,.104,dark);
        add(u,y,.24,w,2.65,.054,[0x476271,0x506c75,0x526576][tint]);
        add(u,y+.91,.277,w-.076,.779,.029,tint===1 ? 0x91adb2 : 0x7d99a7);
        add(u,y-.57,.274,w-.105,.732,.028,0x435964);
        for (const offset of [-.5,0,.5]) add(u+w*offset,y,.3,.071,2.72,.085,frame);
        for (const offset of [-1.33,-.46,.481,1.33]) add(u,y+offset,.306,w+.068,.063,.078,frame);
        add(u,y-1.424,.347,w+.286,.121,.34,stone);
        add(u,y-1.505,.254,w+.133,.064,.167,dark);
        for (let k=-5;k<=5;k++) {
          const t=k/5, c = k%2 ? 0xc4815a : 0xa65740;
          add(u+t*(w+.162)/2,y+1.462+.217*(1-t*t),.292,(w+.161)/10-.009,
            k ? .241 : .274,.148,k ? c : 0xd29167);
        }
        if (j===1) medallions(add,u,y-1.741,w);
      }
    }
  }
  for (const span of native ? nativeHouse : house) facade(span,false);
  for (const span of native ? nativeWing : wing) facade(span,true);
  if (native) {
    for (const [x,z] of nativeHouse.slice(1)) facade([x,z+2,x,z,0],false);
    nativeCap(rows);
    facade([2080,-832,2082,-832,1],true);
    facade([2082,-834,2088,-834,2],true);
    facade([2088,-836,2090,-836,1],true);
  } else {
    facade([2080.532,-832.501,2087.700,-835.200,3],true,18.44);
    facade([2087.710,-835.080,2089.690,-835.794,1],true);
    facade([2072.901,-853.268,2075.812,-845.263,3],true,19.695);
    facade([2075.812,-845.263,2080.532,-832.501,4],true,19.696);
  }

  // Dress the retained low projection. The stone cap and timber panels
  // follow its smaller independent footprint, not the wide backing wall.
  const x = native ? 2105 : 2104.3595, z = native ? -856 : -856.9425;
  const a = native ? 0 : Math.atan2(.693,1.887), t = native ? 5 : 5.348;
  function face(u:number,y:number,d:number,w:number,h:number,depth:number,color:number) {
    const p=[x+u*Math.cos(a)+d*Math.sin(a),y,z-u*Math.sin(a)+d*Math.cos(a),w,h,depth];
    rows.push(native ? [...p,color] : [...p,a,color]);
  }
  face(0,(t+3)/2,.086,1.986,t-3,.132,0x935139);
  face(0,t-.057,.148,2.067,.151,.353,0x9d9075);
  for(const sign of [-1,1]) {
    face(sign*.386,(t+3)/2,.175,.734,t-3.16,.093,0x613a2d);
    face(sign*.386,t-.512,.242,.566,.536,.063,0x405762);
    face(sign*.386,3.555,.242,.575,.743,.073,0x784132);
    face(sign*.083,3.96,.307,.041,.217,.06,0xc59054);
  }
}

function medallions(add: Member, u: number, y: number, w: number) {
  add(u,y,.22,w,.344,.082,0x874631);
  for (let k=-2;k<=2;k++) {
    const mid=u+k*w*.192;
    add(mid,y,.282,.183,.182,.065,0xc17a4f);
    add(mid,y,.322,.09,.093,.042,0x90503d);
  }
}

// The detached director's house. Offsets refer to its four v205 axes.
// No solid or embellishment across the open right-hand gateway.
export function finishDirectorHouseV411(add: Member, pitch: number) {
  for (let k=0;k<4;k++) {
    const u=(k-1.5)*pitch;
    medallions(add,u,3.322,1.4);
    if (k===1||k===2) {
      add(u,.286,.274,1.246,.366,.123,frame);
      for (let j=-3;j<=3;j++) add(u+j*.145,.29,.357,.039,.334,.061,0x86736a);
    }
  }
  // White heritage panel with its blue vertical band, bell and 23A plate.
  add(0,1.846,.536,.895,1.365,.116,0xede6d7);
  add(.074,1.846,.608,.134,1.353,.04,0x495c71);
  for (let i=0;i<5;i++) add(-.21,2.323-i*.064,.607,.306,.02,.031,0x7e8181);
  add(-pitch,1.167,.495,.303,.444,.133,0x826550);
  for (let j=0;j<3;j++) add(-pitch,1.041+j*.12,.583,.142,.049,.048,stone);
  add(-pitch,1.986,.499,.468,.282,.126,0xe6e1d3);
  const digits=["111001111100111","111001111001111","010101111101101"];
  digits.forEach((s,i)=>{
    for (let k=0;k<s.length;k++) if(s[k]==="1")
      add(-pitch+(i-1)*.142+(k%3-1)*.036,2.064-Math.floor(k/3)*.039,.575,.037,.04,.034,0x263346);
  });
  const door=-1.5*pitch;
  add(door,2.332,.251,1.876,.585,.064,0x394550);
  for (const j of [-1,0,1]) add(door+j*.416,2.332,.309,.056,.572,.085,frame);
  add(door,1.977,.31,1.891,.139,.108,0x692c25);
  for (let k=0;k<2;k++) add(door,.094+k*.184,.925-k*.258,2.211,.191,.516,0xcab092);
}
