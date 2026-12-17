import { BufferAttribute, BufferGeometry, Color, DoubleSide, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Group } from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import data from "./data/humboldtGroundV407.json";

// © OpenStreetMap contributors, Berlin extract 2026-12-15. All courses are
// clipped against the retained civic ground before triangulation.
const colours = [0xabb795,0x686b6a,0x908e88,0xb38a73,0xcac1ae,0xe1dbcd,0xbdb9ad,
  0x7aa471,0x879f70,0x657f54,0x91ac74,0x849a70,0x93a37a,0xa2ad84,0xb7b9a2,0xbcb7a8];
const x=(i:number)=>-5500+data.points[2*i]/100;
const z=(i:number)=>-8800+data.points[2*i+1]/100;

export function attachHumboldtGroundV407(entry: SurroundingChunkGeometry, native: boolean) {
  const part=new Group();
  part.name="Ziekowstraße · Wege und Bäume am Humboldt-Gymnasium";
  const points:number[]=[], colors:number[]=[], faces:number[]=[];
  const surface=(geometry:BufferGeometry, count?:number) => {
    const night=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:.96});
    const day=native ? night : new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
    const mesh=count===undefined ? new Mesh(geometry,day) : new InstancedMesh(geometry,day,count);
    mesh.userData.dayMaterial=day;
    mesh.userData.nightMaterial=night;
    mesh.userData.blockNative=native;
    part.add(mesh);
    return mesh;
  };
  function vertex(px:number,py:number,pz:number,colour:Color,shade=1) {
    points.push(px,py,pz);
    for(const c of [colour.r,colour.g,colour.b]) colors.push(Math.round(255*shade*c));
  }
  function finish() {
    const geo=new BufferGeometry();
    geo.setAttribute("position",new BufferAttribute(new Float32Array(points),3));
    geo.setAttribute("color",new BufferAttribute(new Uint8Array(colors),3,true));
    geo.setIndex(faces);
    points.length=colors.length=faces.length=0;
    return geo;
  }
  for(const [kind,indices] of data.faces as [number,number[]][]) {
    const local=new Map<number,number>(), tint=new Color(colours[kind]);
    for (const i of indices) {
      let idx=local.get(i);
      if (idx===undefined) {
        idx=points.length/3;
        vertex(x(i),3,z(i),tint);
        local.set(i,idx);
      }
      faces.push(idx);
    }
  }
  surface(finish());
  const outline=(rings:number[][])=>{
    const at=(ring:number[])=>ring.map(i=>[x(i)-entry.origin[0],z(i)-entry.origin[2]]);
    return {ring:at(rings[0]),holes:rings.slice(1).map(at)};
  };
  entry.nav.ground.push(...data.nav.map(outline));
  (entry.nav.roads ??= []).push(...data.roads.map(outline));

  // One shared tree mesh at all mapped tree locations. Heights are display estimates.
  function band(y0:number,y1:number,r0:number,r1:number,paint:number) {
    const n=native ? 4 : 9, tint=new Color(paint);
    const start=points.length/3;
    for(let i=0;i<n;i++) {
      const t=2*Math.PI*i/n+(native ? Math.PI/4 : 0);
      vertex(r0*Math.cos(t),y0,r0*Math.sin(t),tint,.65);
      vertex(r1*Math.cos(t),y1,r1*Math.sin(t),tint,1);
      const a=start+2*i, b=start+2*((i+1)%n);
      faces.push(a,a+1,b,b,a+1,b+1);
      if(i>0 && i<n-1) faces.push(start+1,b+1,a+1,start,a,b);
    }
  }
  band(0,4,.21,.21,0x715242);
  if(native) {
    band(3,5.5,2.1,2.1,0x647e48);
    band(5.5,8,2.85,2.85,0x729252);
    band(8,9.5,1.9,1.9,0x86a25e);
  } else {
    band(3,5.4,1.1,2.75,0x68844f);
    band(5.4,7.7,2.75,2.3,0x779459);
    band(7.7,9.5,2.3,.52,0x89a664);
  }
  const trees=surface(finish(),data.trees.length) as InstancedMesh;
  const matrix=new Matrix4();
  for(const [i,[osm,u,v]] of data.trees.entries()) {
    const factor=.8+(osm%29)*.013;
    matrix.makeScale(factor,factor,factor).setPosition(-5500+u/100,3,-8800+v/100);
    trees.setMatrixAt(i,matrix);
  }
  attachWorldSpaceDetail(entry,part);
}
