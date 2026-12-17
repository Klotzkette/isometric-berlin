import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import { stoneworkV409 } from "./palacesStoneworkV409";
import packet from "./data/riverV410.json";

const iron=0x34433f, cap=0xcabda6, ashlar=0x90897e, water=0x568b95;

/** Detail only. The regional layer owns water and path navigation. */
export function buildRiverV410(entry:SurroundingChunkGeometry,id:string,native:boolean) {
  const town=id==="havel410-luisen";
  const [u,v]=town?[-22300,12700]:[-21300,13300];
  const {box,lathe,shell,finish}=stoneworkV409(entry,native,
    town?"Luisenplatz · Potsdam":"Alte Fahrt · Freundschaftsinsel",[u,v],0);
  const local=([x,z]:number[])=>[x-u,z-v];
  const way=(key:number)=>(packet.ways as Record<number,number[][]>)[key].map(local);
  const surface=(key:number,h:number,tone:number)=>shell({id:key,rings:[way(key)]},.14,h,ashlar,tone,false);
  function segments(points:number[][],style:"kerb"|"quay"|"bank"|"rail"|"wall"|"pier") {
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[a,b]=points[i],w=Math.hypot(a-x,b-z);
      if(w<.1)continue;
      const yaw=Math.atan2(b-z,a-x),mx=(a+x)/2,mz=(b+z)/2;
      if(style==="pier"){
        box(mx,.478,mz,w,.254,1.34,0x927157,yaw);
        continue;
      }
      const soft=style==="bank", high=style==="wall";
      const top=soft?.399:high?1.56:style==="kerb"?.55:.634;
      box(mx,top/2,mz,w+.08,top,soft?.223:.342,soft?0x718365:ashlar,yaw);
      if(soft || style==="rail"){
        // Small blue-grey reflections next to the stone edge and a narrow
        // sedge fringe on the island. Water navigation stays unchanged.
        const nx=(z-b)/w,nz=(a-x)/w;
        const n=Math.max(1,Math.floor(w/4.15));
        for(let j=0;j<n;j++){
          const t=(j+.5)/n;
          const px=x+(a-x)*t,pz=z+(b-z)*t;
          const k=(j*7+i*3)%11;
          if(soft&&k<6){
            box(px,.49,pz,Math.min(w,2.1+k*.36),.37+k*.076,.626,k%2?0x637b45:0x7d8f52,yaw);
          }
          if(w>6) {
            const d=.65+k*.217;
            box(px+nx*d,.275,pz+nz*d,1.34+.218*k,.036,.16,
              k%3?0x548490:0x80aab3,yaw);
          }
        }
      }
      if(soft)continue;
      box(mx,top+.035,mz,w+.09,.096,.406,high?0xac9f87:cap,yaw);
      if(style!=="rail"&&style!=="quay")continue;
      const rail=style==="rail",n=Math.ceil(w/(rail?2.45:9));
      if(rail) for(const dy of [.4,.742,1.036])
        box(mx,top+dy,mz,w+.05,.067,.078,iron,yaw);
      for(let j=0;j<n;j++){
        const t=(j+.5)/n;
        const px=x+(a-x)*t,pz=z+(b-z)*t;
        if(rail)box(px,top+.54,pz,.091,1.062,.091,iron,yaw);
        else {
          box(px,top+.24,pz,.217,.43,.229,iron,yaw);
          box(px,top+.45,pz,.36,.114,.29,iron,yaw);
        }
      }
    }
  }

  if(town) {
    // All five holes of relation 4127339 remain open.
    const rings=[297154293,205236920,205236919,205236916,205236922,116034268].map(way);
    shell({id:-4127339,rings},.18,.394,ashlar,0xcac1b2,false);
    // Link the eastern rim of Luisenplatz to the start of Brandenburger
    // Straße. This apron is an interpolation between mapped path endpoints.
    const apron=[[-22326.15,12688.78],[-22290.66,12701.48],[-22284.57,12709.48],
      [-22261,12717.23],[-22259.57,12725.86],[-22265.65,12740.37],[-22276.9,12742.36],
      [-22281.07,12751.15],[-22313.92,12758.69],[-22317.14,12745.66],[-22319.35,12732.39],
      [-22321.53,12719.27],[-22324.31,12700.93]].map(local);
    shell({id:0,rings:[apron]},.17,.423,ashlar,0xc6beb1,false);
    // Paving bands align with the three through routes.
    for(const z of [-8,-3.55,3.55,8]) {
      box(1.94+.184*z,.46,28.44+.983*z,42,.083,.32,0xa69886,-.185);
    }
    const basin=rings[5];
    segments([...basin,basin[0]],"kerb");
    surface(116034268,.49,water);
    const x=-47.2,z=37.69;
    lathe(x,z,[[.49,1.65,1.65,water],[.62,1.32,1.32,0xb4dae0],[1,.59,.56,0xc9dfe0],
      [4.78,.16,.17,0xe1eded],[5.41,.02,.02,0xc0e2e8]],14);
    for(let i=0;i<13;i++){
      const a=i*2*Math.PI/13,r=.32+(i%3)*.131;
      box(x+r*Math.sin(a),1.69,z+r*Math.cos(a),.106,1.83+i%5*.28,.104,0xa9d2dc);
    }
  } else {
    // Trace the two banks separately. The open ends connect to the Havel
    // and may not acquire a cross-channel wall. Keep the bridge clear.
    const alte=way(52510566);
    segments(alte.slice(0,12),"bank");
    segments(alte.slice(22,28),"rail");
    segments(alte.slice(27,39),"kerb");
    surface(429320688,.404,0xbdb7aa);
    // The rear threshold joins the mapped promenade. The inner edge is
    // an estimate between the two wings, below the public path layer.
    shell({id:0,rings:[[[-21333.5,13259.7],[-21321.5,13248.0],
      [-21308.8,13261.97],[-21323.7,13276.89]].map(local)]},.127,.302,ashlar,0xcac1b2,false);
    for(const key of [733581579,1206169075])segments(way(key),"quay");
    for(const key of [493510580,1030508733])segments(way(key),"wall");
    segments(way(690027836),"pier");
    // Shared pedestrian and cycleways on the upstream and downstream
    // faces of Lange Brücke. Positive normal faces out for both directions.
    for(const key of [49447839,409440501,409440502]){
      const [[x,z],[a,b]]=way(key);
      const yaw=Math.atan2(b-z,a-x),w=Math.hypot(a-x,b-z);
      const dx=-1.96*Math.sin(yaw),dz=1.96*Math.cos(yaw);
      box((x+a)/2,.47,(z+b)/2,w,.34,4,0x837e76,yaw);
      segments([[x+dx,z+dz],[a+dx,b+dz]],"rail");
    }
    // Paved verge along Humboldtstraße to the museum.
    const street=[...way(998591536),...way(455145892).slice(1)];
    for(let i=1;i<street.length;i++){
      const [x,z]=street[i-1],[a,b]=street[i],yaw=Math.atan2(b-z,a-x);
      const w=Math.hypot(a-x,b-z);
      box((a+x)/2,.211,(z+b)/2,w+1.94,.174,14.4,0xbfb5a6,yaw);
    }
    shell({id:0,rings:[[[-21404.98,13242],[-21371,13206],[-21362,13190],
      [-21379,13179],[-21411,13230]].map(local)]},.14,.309,ashlar,0xcac0ac,false);
    const basin=way(44582906);
    surface(44582906,.372,water);
    segments([...basin,basin[0]],"kerb");
  }
  for(const key of town?[1395174410,1395174411]:[365260406,673664904,673664905,673664906,
    673664907,673664908,673664909,673664910,673664911]){
    const path=way(key);
    surface(key,.578,0x547b44);
    segments([...path,path[0]],"kerb");
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[a,b]=path[i];
      box((x+a)/2,.697,(z+b)/2,Math.hypot(a-x,b-z),.222,.295,key%2?0xa15551:0xdbb57d,Math.atan2(b-z,a-x));
    }
  }
  const furniture=town?packet.luisen:packet.ufer;
  for(const [,X,Z] of furniture.lamp) {
    const x=X-u,z=Z-v;
    box(x,.83,z,.266,1.13,.266,iron);
    box(x,2.52,z,.103,3.247,.103,iron);
    box(x,4.27,z,.365,.587,.365,0xede2c9);
    for(const h of [3.99,4.58])box(x,h,z,.48,.098,.48,iron);
    box(x,4.72,z,.238,.212,.238,iron);
  }
  for(const [,X,Z] of furniture.bench){
    const x=X-u,z=Z-v;
    const a=town?-.19:-.842;
    box(x,.837,z,1.91,.121,.547,0x8c6343,a);
    for(const d of [-.694,.694])box(x+d*Math.cos(a),.566,z+d*Math.sin(a),.118,.456,.484,iron,a);
  }
  finish();
}
