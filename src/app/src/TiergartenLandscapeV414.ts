import {
  Color, CylinderGeometry, Group, InstancedMesh, Matrix4, MeshLambertMaterial,
  OctahedronGeometry, Quaternion, SphereGeometry, Vector3, type Scene,
} from "three";
import rows from "./data/tiergartenLandscapeV414.json";

// See scripts/bake-tiergarten-landscape-v414.ts for the measured inputs.
// The plants, relief figures and garments themselves are illustrative.
const palettes = [
  [0xc65485,0xf4c6cf,0x823966], // Fuchsiengarten
  [0xca994d,0xddd0ac,0x9186a6], // Steppengarten
  [0xf3ebdc,0xc17a68,0x9184ae], // Lesegarten
  [0x9d475f,0xe9aa8c,0xefe3b6], // Englischer Garten
  [0xaa9054,0xa994ad,0xdedacc], // Urgarten
];
const radius = 512;
const cells = new Map<number,number[][]>();
for (const row of rows) {
  const x = Math.floor(row[1] / (radius*100)), z = Math.floor(row[3] / (radius*100));
  const key = row[0]>=9 ? 10000 : x * 100 + z;
  let cell = cells.get(key);
  if (!cell) cells.set(key,cell=[]);
  cell.push(row);
}

type Form = (x:number,y:number,z:number,rx:number,ry:number,rz:number,color:number,
  yaw?:number,tilt?:number)=>void;

// Add to the existing TiergartenMonuments.ts figures without replacing the
// protected models or claiming a second monument at any of their OSM nodes.
function sculpture(type:number, x:number,y:number,z:number, shape:Form, round:Form) {
  const light=0xf2ebd8, mid=0xe0d9c6, dark=0xc3bba7;
  if (type===9) {
    // Encke's relief drum, cornice and procession, with the queen facing north.
    for(const [h,r,half,paint] of [[.46,2.18,.12,mid],[1.26,1.9,.75,dark],
      [.62,1.99,.09,light],[1.89,1.97,.07,mid],[2.12,2.1,.18,light]]) {
      round(x,y+h,z,r,half,r,paint);
    }
    for(let i=0;i<24;i++) {
      const t=i*Math.PI/12, dx=1.89*Math.sin(t), dz=1.89*Math.cos(t);
      shape(x+dx,y+1.1,z+dz,.25,.44,.145,mid,t,i%2?.13:-.13);
      shape(x+dx,y+1.62,z+dz,.14,.16,.13,light,t);
    }
    for(let i=0;i<20;i++) {
      const t=i*Math.PI/10;
      shape(x+.85*Math.sin(t),y+3.8,z+.66*Math.cos(t),.21,1.56,.16,
        i%2?light:mid,t,.102);
    }
    shape(x,y+2.52,z,1.13,.29,.93,mid);
    shape(x,y+5.27,z,.96,.53,.74,mid);
    for(const s of [-1,1]) {
      shape(x+s*.74,y+5.06,z-.19,.28,.7,.35,light,0,s*.14);
      shape(x+s*.44,y+4.58,z-.61,.23,.49,.23,mid,0,-s*.98);
      shape(x+s*.16,y+4.44,z-.77,.2,.18,.18,light);
    }
    shape(x,y+5.68,z,.58,.31,.47,light);
    shape(x,y+5.92,z-.07,.24,.35,.21,mid);
    shape(x,y+6.16,z-.15,.32,.33,.31,light,0,.12);
    shape(x,y+6.15,z-.45,.05,.077,.055,mid);
    shape(x,y+6.36,z+.015,.37,.21,.36,mid);
    shape(x,y+6.35,z+.33,.19,.17,.17,mid);
    // Individual blooms within the sixteen established Schmuckbeete.
    for(let i=0;i<16;i++) {
      const a=i*Math.PI/8;
      for(let j=-2;j<=2;j++) {
        const d=(i%2?6.3:8.2)+j*.48;
        shape(x+d*Math.cos(a),y+.26,z+d*Math.sin(a),.34,.16,.37,
          [0xc34a55,0xf4ce6f,0xf8f2da,0xe4929f][i%4]);
      }
    }
  } else if (type===10) {
    // King's mantle folds over the south face and continues around the back.
    for(const side of [-1,1]) {
      for(let i=-2;i<=2;i++)
        shape(x+i*.33,y+4.54,z+side*.69,.23,1.51,.21,mid,0,i*.05);
      shape(x+side*.58,y+5.74,z+.73,.61,.22,.21,light,0,side*.36);
      shape(x+side*.94,y+3.8,z+.08,.22,.27,.29,mid);
      round(x,y+1.48,z+side*1.5,.4,.06,.5,mid,Math.PI/2,Math.PI/2);
    }
    shape(x,y+6.36,z+.19,.31,.32,.28,light);
    shape(x,y+6.56,z-.08,.46,.17,.4,mid);
  } else {
    // Brütt's young officer. Bridge the old cap and neck gap and give the
    // sword hand a guard and scabbard running down to the pedestal.
    shape(x,y+5.4,z,.41,.42,.29,mid);
    shape(x,y+5.91,z+.12,.26,.29,.26,light);
    shape(x,y+6.13,z+.26,.33,.06,.21,dark);
    shape(x+.54,y+4.11,z+.23,.18,.18,.24,light);
    round(x+.55,y+3.93,z+.26,.18,.047,.18,dark);
    round(x+.62,y+3.49,z+.26,.055,.47,.055,mid,0,.15);
    shape(x-.43,y+4.52,z+.18,.19,.72,.21,mid,0,-.17);
  }
}

/** Progressive detail, independent of the first-canopy → full-canopy handoff.
 * No global tick, textures, new route ribbons, water surfaces or tree crowns. */
export function createTiergartenLandscapeV414(scene:Group|Scene) {
  const root = new Group();
  root.name="Großer Tiergarten · Uferröhricht, Säume und Luiseninsel";
  const foliage = new OctahedronGeometry(1);
  const relief = new CylinderGeometry(1,1,2,24);
  const marble = new SphereGeometry(1,10,7);
  const paint = new MeshLambertMaterial({flatShading:true});
  const stone = new MeshLambertMaterial({flatShading:true});
  const matrix = new Matrix4(), color = new Color();
  const queue = [...cells.values()];
  scene.add(root);
  function build(cell:number[][]) {
    // Count using exactly the same recipe. Allocate no per-instance objects.
    let count=0, drums=0;
    function populate(shape:Form, round:Form) {
      for (const [type,cx,cy,cz,turn,v] of cell) {
        const x=cx/100,y=cy/1000,z=cz/100,a=turn/100;
        const u=Math.cos(a), w=Math.sin(a);
        if (type<=1) {
          const s=type===1?.4:1;
          // Slender rushes with alternating stems, seed spikes and occasional
          // floating leaves on the water side, including island banks.
          for(let j=-2;j<=2;j++) {
            const h=(.38+.06*((v+j+2)%5))*s;
            shape(x+u*j*.2*s,y+h-.035,z+w*j*.2*s,.10*s,h+.04,.12*s,
              j%2?0x718445:0x91a968,-a,-j*.13);
          }
          shape(x,y+.95*s,z,.053*s,.19*s,.053*s,0x896037);
          if(type===0&&v%2) {
            for(let j=-1;j<2;j++)
              shape(x-w*.4+u*j*.31,y+.055,z+u*.4+w*j*.31,.22,.044,.18,0x708e69,-a);
            shape(x-w*.4,y+.14,z+u*.4,.11,.08,.11,0xf4edcf);
          }
        } else if (type<7) {
          for(let j=-1;j<=1;j++) {
            const h=.29+(j+v+1)%3*.085, dx=x+u*j*.42,dz=z+w*j*.42;
            shape(dx,y+h*.54,dz,.37,h*.71,.39,0x62834f,-a);
            shape(dx,y+h*1.18,dz,.25,.17,.21,palettes[type-2][(v+j+1)%3],-a);
          }
        } else if (type===7) {
          // A soft scalloped edge, outside the actual mitred trail width.
          for(let j=-1;j<=1;j++) {
            const h=.15+((v+j+1)%3)*.035;
            shape(x+u*.68*j,y+h*.66,z+w*.68*j,.59,h,.26,
              [0x92a664,0x758f53,0xa7ac6e][(v+j+1)%3],-a);
          }
        } else if (type===8) {
          // Buttress roots attached below the trunk collar. Do not extend
          // past the crown, replace a trunk or expand the canopy envelope.
          const r=v/1000;
          for(let j=0;j<5;j++) {
            const t=a+j*Math.PI*.4;
            shape(x+r*Math.cos(t),y+.54*r,z+r*Math.sin(t),.51*r,1.62*r,.48*r,
              j%2?0x655441:0x594a3c,-t,.67);
          }
        } else sculpture(type,x,y,z,shape,round);
      }
    }
    populate(()=>count++,()=>drums++);
    function batch(n:number,isStone:boolean) {
      const figure=cell[0][0]>=9;
      const mesh=new InstancedMesh(isStone?relief:figure?marble:foliage,figure?stone:paint,n);
      mesh.name=figure?"Luiseninsel · Marmorfiguren und Sockel":"Tiergarten · Ufer und Vegetation";
      mesh.matrixAutoUpdate=false;
      root.add(mesh);
      let i=0;
      const rotation=new Quaternion(), tip=new Quaternion();
      const around=new Vector3(0,1,0), lean=new Vector3(0,0,1);
      const position=new Vector3(), scale=new Vector3();
      const put:Form=(x,y,z,rx,ry,rz,c,yaw=0,tilt=0)=>{
        rotation.setFromAxisAngle(around,yaw).multiply(tip.setFromAxisAngle(lean,tilt));
        matrix.compose(position.set(x,y,z),rotation,scale.set(rx,ry,rz));
        mesh.setMatrixAt(i,matrix);
        mesh.setColorAt(i++,color.setHex(c));
      };
      return put;
    }
    populate(batch(count,false),drums?batch(drums,true):()=>{});
  }
  return {
    root,
    update(target:Vector3,show:boolean,snow:boolean) {
      let changed=root.visible!==show;
      root.visible=show;
      if(!show)return changed;
      if(root.userData.snow!==snow) {
        root.userData.snow=snow;
        paint.emissive.setHex(snow?0x607172:0);
        changed=true;
      }
      if(queue.length) {
        const score=(r:number[]) => (r[1]/100-target.x)**2+(r[3]/100-target.z)**2;
        queue.sort((a,b)=>score(b[0])-score(a[0]));
        build(queue.pop()!);
        changed=true;
      }
      return changed;
    },
    dispose() {
      root.removeFromParent();
      for(const mesh of root.children) (mesh as InstancedMesh).dispose();
      root.clear();
      foliage.dispose();
      relief.dispose();
      marble.dispose();
      paint.dispose();
      stone.dispose();
    },
  };
}
