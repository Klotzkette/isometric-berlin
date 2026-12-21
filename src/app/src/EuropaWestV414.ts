import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Mesh, MeshBasicMaterial, MeshStandardMaterial } from "three";
import { GendarmenmarktFacadeBuilder, type PerimeterFacadeEdge } from "./GendarmenmarktFacadeBuilder";

// LoD2 387_5818, DEBE04YY5000019X, X/Z in the viewer frame. The V161
// office bar (OSM 26408381) is NORTH of these roofs. Keep both owners.
type Plan = [number, number];
type Point = [number, number, number];
type Hip = { rim: [Plan, Plan, Plan, Plan]; ridge: [Plan, Plan]; eave: number; top: number };
const west: Hip = {
  rim: [[-2371.90,1504.81],[-2347,1509],[-2357.58,1570.23],[-2382.43,1566.08]],
  ridge: [[-2361.87,1520.63],[-2367.46,1553.15]], eave: 26.70, top: 29.25,
};
const hall: Hip = {
  rim: [[-2341.24,1547.30],[-2311.34,1552.44],[-2316.05,1580.43],[-2346.01,1575.38]],
  ridge: [[-2342.77,1556.29],[-2327.54,1558.89]], eave: 19.19, top: 22.61,
};
const metal = 0xc5d0ce, dark = 0x344348, zinc = 0x748185;
const mix = (a:Plan,b:Plan,t:number):Plan => [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const at = (p:Plan,y:number):Point => [p[0],y,p[1]];
const span = (a:Plan,b:Plan) => Math.hypot(a[0]-b[0],a[1]-b[1]);

function edge(startXZ:Plan, endXZ:Plan):PerimeterFacadeEdge {
  return {startXZ, endXZ, outwardSide:-1, wallBaseY:5.2, wallTopY:west.eave,
    street:"Breitscheidplatz", prismId:"54276972"};
}

/** The podium's west edge is longer and further west than the office glass.
 * Leave the surveyed shop windows along its southern return untouched. */
function arcade(b:GendarmenmarktFacadeBuilder) {
  const a:Plan=[-2384.8,1567.7], c:Plan=[-2373.9,1501.9], wall=edge(a,c);
  const mid=span(a,c)/2, pitch=(mid*2-2)/18;
  const strip=(y:number,h:number,d:number,tint:number,out:number) =>
    b.face(wall,mid,y,18*pitch,h,d,tint,out);
  strip(9.84,8.52,.23,dark,.17);
  for(let i=0;i<18;i++) {
    const u=1+(i+.5)*pitch, entrance=i>=7 && i<11;
    b.face(wall,u,12.41,pitch-.20,2.50,.11,0x557178,.34);
    b.face(wall,u,8.02,pitch-.23,4.44,.14,entrance ? 0x29414a : 0x456069,.36);
    b.face(wall,u,8.05,.10,4.52,.20,metal,.45);
    if(!entrance) b.face(wall,u,6.12,pitch-.26,.70,.19,0xa49d90,.46);
  }
  for(let i=0;i<=18;i++) b.face(wall,1+i*pitch,9.79,.22,8.54,.35,metal,.47);
  strip(10.65,.53,.49,zinc,.56);
  strip(14.03,.39,.86,metal,.51);
  b.face(wall,mid,10.36,4*pitch+.68,.37,2.62,dark,1.52);
  b.face(wall,mid,10.56,4*pitch+.81,.16,2.73,metal,1.53);
  b.sign(wall,"EUROPA-CENTER",mid,11.67,1.03,4*pitch-.35,0xf5ebd6,dark,.84);
}

/** Above the 9 m OSM podium. Framing follows each source edge independently. */
function wings(b:GendarmenmarktFacadeBuilder) {
  for(const roof of [west,hall]) for(let i=0;i<4;i++) {
    const a=roof.rim[i], c=roof.rim[(i+1)%4], wall=edge(a,c);
    const length=span(a,c), height=roof.eave-14.1, office=roof===west;
    const count=office ? (i%2 ? 20 : 8) : 10, pitch=length/count;
    const strip=(y:number,h:number,d:number,tint:number,out:number) =>
      b.face(wall,length/2,y,length+.12,h,d,tint,out);
    strip(14.1+height/2,height,.50,dark,-.24);
    const rows=office ? 3 : 1, step=height/rows;
    for(let j=0;j<rows;j++) {
      const base=14.1+step*j;
      strip(base+.55,1.06,.27,zinc,.09);
      strip(base+1.10,.14,.42,metal,.15);
      strip(base+step-.28,.13,.19,0x97aaa9,.15);
      for(let k=0;k<count;k++) {
        const glass=[0x52828a,0x54818a,0x456f79,0x4c7881,0x679298][(k*3+2*j+i)%5];
        b.face(wall,(k+.5)*pitch,base+step/2+.38,pitch-.14,step-1.42,.09,glass,.08);
      }
    }
    for(let k=0;k<=count;k++)
      b.face(wall,k*pitch,14.1+height/2,.15,height,.28,metal,.18);
    strip(roof.eave-.11,.28,.76,0xd4dbd9,.08);
  }
}

/** Native masonry follows the retained 4 m podium runs, not an oblique
 * extrusion of the drawn model. Each tuple is [x0, x1, z0, z1]. */
function blockWest() {
  const b=new GendarmenmarktFacadeBuilder(true,false,0);
  type Run=[number,number,number,number];
  function slab([x0,x1,z0,z1]:Run,base:number,top:number,color:number) {
    b.box([(x0+x1)/2,(base+top)/2,(z0+z1)/2],[x1-x0,top-base,z1-z0],color);
  }
  // Existing surface runs in minecraft-voxels.json end at 17.2 m.
  for(const [x,z0,z1] of [[-2376,1504,1528],[-2380,1528,1552],[-2384,1552,1568]]) {
    for(let z=z0;z<z1;z+=4) {
      slab([x-.40,x,z+.12,z+3.88],5.65,16.9,dark);
      for(const y of [6.05,11.9]) slab([x-.55,x-.38,z+.34,z+3.66],y,y+4.30,0x486570);
      slab([x-.68,x-.50,z+1.90,z+2.10],6,16.4,metal);
    }
    slab([x-.8,x,z0,z1],10.6,11.2,zinc);
    slab([x-.9,x,z0,z1],16.8,17.2,metal);
  }
  slab([-2383,-2380,1528,1544],11.32,11.8,metal);
  const runs:Run[]=[[-2372,-2352,1504,1508],[-2372,-2348,1508,1528],
    [-2376,-2352,1528,1552],[-2380,-2356,1552,1568],[-2372,-2356,1568,1572]];
  for(const run of runs) {
    const [x0,x1,z0,z1]=run;
    slab(run,17.2,26.35,dark);
    slab(run,26.35,26.7,metal);
    for(const x of [x0,x1]) {
      const out=x===x0 ? -1 : 1;
      for(let z=z0+2;z<z1;z+=4) {
        b.box([x+out*.30,21.8,z-1.9],[.35,9.2,.2],metal);
        for(let j=0;j<3;j++)
          b.box([x+out*.1,19.1+j*3,z],[.32,2.1,3.8],j===1?0x467583:0x578890);
      }
    }
  }
  for(const [x0,x1,z] of [[-2372,-2352,1504],[-2372,-2356,1572]])
    for(let x=x0+2;x<x1;x+=4) for(let j=0;j<3;j++)
      b.box([x,19.1+j*3,z],[3.6,2.1,.48],0x50818a);
  for(const [i,run] of ([
    [-2372,-2352,1508,1528],[-2376,-2356,1528,1552],[-2380,-2360,1552,1564],
  ] as Run[]).entries()) {
    slab(run,26.7,27.55,zinc);
    const [x0,x1,z0,z1]=run;
    slab([x0+4,x1-4,z0+(i===0?4:0),z1-(i===2?4:0)],27.55,28.40,0x677579);
  }
  slab([-2364,-2360,1520,1536],28.40,29.25,metal);
  slab([-2368,-2360,1536,1552],28.40,29.25,metal);
  // Off-centre ridge over the glazed courtyard.
  for(const run of [[-2340,-2328,1548,1552],[-2344,-2312,1552,1560],
    [-2344,-2316,1560,1576],[-2332,-2316,1576,1580]] as Run[])
    slab(run,17.2,19.19,0x52727c);
  slab([-2344,-2316,1552,1576],19.19,20.33,0x73949e);
  slab([-2340,-2320,1552,1568],20.33,21.47,0x84a8ad);
  slab([-2340,-2328,1556,1560],21.47,22.61,metal);
  return b.finish("Europa-Center · Westflügel und Lichthof");
}

/** Source hip roofs and off-centre ridge endpoints. */
export function createEuropaWestV414(native:boolean) {
  if(native) return blockWest();
  const b=new GendarmenmarktFacadeBuilder(false,false,0);
  arcade(b);
  wings(b);
  const vertices:number[]=[], colors:number[]=[], tint=new Color();
  for(const roof of [west,hall]) {
    const atrium=roof===hall;
    const [p,q]=roof.ridge;
    const ends = atrium ? [p,q,q,p] : [p,p,q,q];
    for(let i=0;i<4;i++) {
      const next=(i+1)%4;
      const a=roof.rim[i], c=roof.rim[next], r=ends[i], s=ends[next];
      const face=atrium ? [0x63848e,0x73949e,0x84a8ad,0x648791] : [0x636e74,0x748086,0x828d90,0x6a777c];
      const point=(v:Plan,y:number)=>{vertices.push(...at(v,y));colors.push(...tint.setHex(face[i]).toArray());};
      point(a,roof.eave);point(r,roof.top);point(c,roof.eave);
      if(r!==s) {point(r,roof.top);point(s,roof.top);point(c,roof.eave);}
      const n=atrium ? 12 : 1;
      for(let k=0;k<n;k++) b.beam(at(mix(a,c,k/n),roof.eave),at(mix(r,s,k/n),roof.top),.14,metal);
      if(atrium) for(let k=1;k<5;k++) {
        const t=k/5, y=roof.eave+(roof.top-roof.eave)*t;
        b.beam(at(mix(a,r,t),y),at(mix(c,s,t),y),.115,metal);
      }
    }
    b.beam(at(p,roof.top),at(q,roof.top),.26,metal);
  }
  const group=b.finish("Europa-Center · Westflügel und Lichthof");
  const geometry=new BufferGeometry();
  geometry.setAttribute("position",new Float32BufferAttribute(vertices,3));
  geometry.setAttribute("color",new Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const dayMaterial=new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
  const nightMaterial=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true});
  const roofs=new Mesh(geometry,dayMaterial);
  roofs.name="Europa-Center · Dachflächen";
  roofs.userData={dayMaterial,nightMaterial,textureFree:true};
  group.add(roofs);
  return group;
}
