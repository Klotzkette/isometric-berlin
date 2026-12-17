import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, DoubleSide, Group,
  InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, ShapeUtils, Vector2,
} from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

export type PalacePlanV409 = { id: number; rings: number[][][] };
type XYZ = [number, number, number];

/** Source plans are in metres, relative to the main facade. Each site owns
 * one set of fittings and (in drawn styles only) one faceted surface. */
export function stoneworkV409(entry: SurroundingChunkGeometry, native: boolean,
  label: string, origin: number[], yaw: number) {
  const x0=origin[0], z0=origin[1], base=3;
  const cos=Math.cos(yaw), sin=Math.sin(yaw), tint=new Color(), mat=new Matrix4();
  const positions:number[]=[], colors:number[]=[], indices:number[]=[], runs:number[]=[];
  const point=([x,z]:number[]) => [cos*x-sin*z, sin*x+cos*z];

  function block(x:number,y:number,z:number,w:number,h:number,d:number,hex:number,a=0) {
    const c=Math.cos(a), s=Math.sin(a);
    runs.push(w*c,0,w*s,0, 0,h,0,0, -d*s,0,d*c,0, x,y,z,1,hex);
  }

  // Local axis y is the centre of a fitting. Native profiles step along
  // the measured bearing while all exposed faces remain cardinal.
  function box(x:number,y:number,z:number,w:number,h:number,d:number,hex:number,a=0) {
    const [u,v]=point([x,z]);
    if (!native) return block(u,y,v,w,h,d,hex,yaw+a);
    if (w<d) { [w,d]=[d,w]; a+=Math.PI/2; }
    const c=Math.cos(yaw+a), s=Math.sin(yaw+a);
    const n=Math.max(1,Math.ceil(Math.min(Math.abs(c),Math.abs(s))*w/Math.max(.38,d*.28)));
    const width=Math.abs(c)*w/n+Math.abs(s)*d, depth=Math.abs(s)*w/n+Math.abs(c)*d;
    for(let i=0;i<n;i++) {
      const t=((i+.5)/n-.5)*w;
      block(u+t*c,y,v+t*s,width,h,depth,hex);
    }
  }

  function face(hex:number,light:number,...pts:XYZ[]) {
    const start=positions.length/3;
    tint.setHex(hex).multiplyScalar(light);
    for(const [x,y,z] of pts) {
      positions.push(x*cos-z*sin,y,x*sin+z*cos);
      colors.push(Math.min(255,Math.round(tint.r*255)),Math.min(255,Math.round(tint.g*255)),
        Math.min(255,Math.round(tint.b*255)));
    }
    indices.push(start,start+1,start+2);
    if(pts.length===4) indices.push(start,start+2,start+3);
  }

  // Even-odd fill retains each measured courtyard in the native version.
  function rows(rings:number[][][],low:number,high:number,hex:number) {
    const world=rings.map(ring=>ring.map(point));
    const zz=world[0].map(p=>p[1]), lo=Math.min(...zz), hi=Math.max(...zz);
    const n=Math.max(1,Math.ceil((hi-lo)/.42)), step=(hi-lo)/n;
    for(let i=0;i<n;i++) {
      const z=lo+(i+.5)*step, xs:number[]=[];
      for(const path of world) for(let j=0;j<path.length;j++) {
        const [x0,z0]=path[j], [x1,z1]=path[(j+1)%path.length];
        if((z0>z)!==(z1>z)) xs.push(x0+(z-z0)*(x1-x0)/(z1-z0));
      }
      xs.sort((a,b)=>a-b);
      for(let j=1;j<xs.length;j+=2)if(xs[j]>xs[j-1])
        block((xs[j]+xs[j-1])/2,(high+low)/2,z,xs[j]-xs[j-1],high-low,step,hex);
    }
  }

  function shell(plan:PalacePlanV409,low:number,high:number,wall:number,roof:number,solid=true) {
    const local=plan.rings.map(r=>r.map(p=>{
      const [x,z]=point(p);
      return [x+x0-entry.origin[0],z+z0-entry.origin[2]];
    }));
    const floor=base-entry.nav.groundY;
    if(solid)entry.nav.buildings.push({ring:local[0],holes:local.slice(1),
      sourceId:"palace409:"+(plan.id<0?"relation/":"way/")+Math.abs(plan.id),
      minHeight:low+floor,height:high+floor});
    if(native) {
      if(solid)rows(plan.rings,low,high-.19,wall);
      rows(plan.rings,solid?high-.19:low,high,roof);
      return;
    }
    const vectors=plan.rings.map(r=>r.map(([x,z])=>new Vector2(x,z)));
    const top=plan.rings.flat().map(([x,z]):XYZ=>[x,high,z]);
    for(const [a,b,c] of ShapeUtils.triangulateShape(vectors[0],vectors.slice(1)))
      face(roof,1,top[c],top[b],top[a]);
    for(const ring of plan.rings)for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i], [u,v]=ring[(i+1)%ring.length];
      const dir=Math.atan2(v-z,u-x)+yaw;
      face(wall,.83+.14*Math.cos(dir)+.08*Math.sin(dir),
        [x,low,z],[u,low,v],[u,high,v],[x,high,z]);
    }
  }

  /** Courses contain elevation, X and Z radii, material, optional offsets.
   * The colour belongs to the rise ending at that course. */
  function lathe(x:number,z:number,courses:number[][],n=24,ribs=0) {
    let last:XYZ[]=[];
    for(const [j,[y,w,d,hex,dx=0,dz=0]] of courses.entries()) {
      if(native) {
        if(j===0)continue;
        const [ly,lw,ld,,lx=0,lz=0]=courses[j-1];
        const radiusX=(w+lw)/2, radiusZ=(d+ld)/2;
        const sections=Math.max(1,Math.ceil(Math.max(radiusX,radiusZ)*1.6));
        const [u,v]=point([x+(dx+lx)/2,z+(dz+lz)/2]);
        // Scanline widths of a rotated ellipse, centred on each chord.
        const r2=sin*sin*radiusX**2+cos*cos*radiusZ**2;
        if(!r2 || ly>=y)continue;
        const step=2*Math.sqrt(r2)/sections;
        for(let i=0;i<sections;i++) {
          const t=((i+.5)/sections-.5)*2;
          const cx=t*cos*sin*(radiusX**2-radiusZ**2)/Math.sqrt(r2);
          const width=2*radiusX*radiusZ*Math.sqrt((1-t*t)/r2);
          block(u+cx,(ly+y)/2,v+t*Math.sqrt(r2),width,y-ly,step,hex);
        }
        continue;
      }
      const ring:XYZ[]=[];
      for(let i=0;i<n;i++) {
        const a=i*Math.PI*2/n;
        ring.push([x+dx+w*Math.cos(a),y,z+dz+d*Math.sin(a)]);
      }
      for(let i=0;i<last.length;i++) {
        const k=(i+1)%n, bearing=(i+.5)*2*Math.PI/n+yaw;
        const l=.83+.11*Math.sin(bearing)-.11*Math.cos(bearing);
        face(hex,l*(ribs && i%ribs===0?1.18:1),last[i],ring[i],ring[k],last[k]);
      }
      if(j===courses.length-1)for(let i=1;i<n-1;i++)
        face(hex,1,ring[0],ring[i+1],ring[i]);
      last=ring;
    }
  }

  function finish() {
    const root=new Group();
    root.name=label;
    root.position.set(x0,base,z0);
    function attach(geo:BufferGeometry, count=0) {
      const night=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:.82});
      const day=native ? night : new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
      const mesh=count?new InstancedMesh(geo,day,count):new Mesh(geo,day);
      if(mesh instanceof InstancedMesh)for(let i=0;i<count;i++) {
        mesh.setMatrixAt(i,mat.fromArray(runs,i*17));
        mesh.setColorAt(i,tint.setHex(runs[i*17+16]));
      }
      geo.computeBoundingSphere();
      if(mesh instanceof InstancedMesh)mesh.computeBoundingSphere();
      mesh.name=label+(count?" · Fassungen":" · Baukörper");
      mesh.userData={dayMaterial:day,nightMaterial:night,blockNative:native,keepInMinecraft:native,textureFree:true};
      root.add(mesh);
    }
    if(runs.length) {
      const geo=new BoxGeometry();
      geo.deleteAttribute("uv");
      const normal=geo.getAttribute("normal"), shade=new Float32Array(normal.count*3);
      for(let i=0;i<normal.count;i++) {
        const level=native ? 1 : .86+.16*normal.getY(i)+.08*normal.getZ(i)-.065*normal.getX(i);
        shade.fill(level,i*3,i*3+3);
      }
      geo.setAttribute("color",new BufferAttribute(shade,3));
      attach(geo,runs.length/17);
    }
    if(positions.length) {
      const geo=new BufferGeometry();
      geo.setAttribute("position",new BufferAttribute(new Float32Array(positions),3));
      geo.setAttribute("color",new BufferAttribute(new Uint8Array(colors),3,true));
      geo.setIndex(indices);
      attach(geo);
    }
    attachWorldSpaceDetail(entry,root);
  }
  return {native,box,shell,lathe,face,finish};
}

