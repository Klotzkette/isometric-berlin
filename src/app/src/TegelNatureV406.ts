import { BufferAttribute, BufferGeometry, Color, DoubleSide, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial } from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { attachTegelCanopyV378, walkingSurface } from "./tegelLandscapeV378";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

type Packet = {points:string; faces:string; crowns:string; tussocks:string};
const habitat = [
  0x597449, 0xb9a382, 0x858645, 0x556b46, 0x768551, 0x879a55, 0x527f78, 0x729055,
].map(value => new Color(value));
const sedge = [0x94a653,0xbab363,0x829344,0xb2a868,0x76834e].map(value => new Color(value));

function unpack(encoded: string) {
  return new Uint16Array(decodeBase64Bytes(encoded).buffer);
}

/** One shared tuft per tile. The block variant uses crossed, upright quads. */
function tussockGeometry(native: boolean) {
  const points:number[] = [], colors:number[] = [], indices:number[] = [];
  for (let i=0; i<7; i++) {
    const theta=i*2.39996, x=Math.cos(theta), z=Math.sin(theta);
    const r=i===0 ? 0 : .17+.04*i;
    const dx=native ? i%2*.1 : z*.12, dz=native ? (1-i%2)*.1 : -x*.12;
    const u=r*x, v=r*z, h=1.23-i*.088, a=points.length/3;
    points.push(u-dx,0,v-dz, u+dx,0,v+dz);
    colors.push(.23,.35,.15, .23,.35,.15);
    if (native) {
      points.push(u+dx,h,v+dz, u-dx,h,v-dz);
      colors.push(1,1,1, 1,1,1);
      indices.push(a,a+1,a+2,a,a+2,a+3);
    } else {
      points.push(u*2.2,h,v*2.2);
      colors.push(1,1,.76);
      indices.push(a,a+1,a+2);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute("position",new BufferAttribute(new Float32Array(points),3));
  geo.setAttribute("color",new BufferAttribute(new Float32Array(colors),3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function buildTegelNatureV406(entry: SurroundingChunkGeometry, packet: Packet, host: {id:string; marsh:boolean}, native: boolean) {
  const [ox,oz] = host.id.replace(/^tegel406-(Forest|Marsh)-/, "").split("_").map(n=>Number(n)*512);
  const title = host.marsh ? "Tegeler Fließ" : "Tegeler Forst";
  const packed=unpack(packet.points), indices=unpack(packet.faces);
  const xyz=new Float32Array(packed.length/4*3), rgb=new Float32Array(xyz.length);
  for (let i=0,k=0; i<packed.length; i+=4,k+=3) {
    xyz[k]=packed[i]/100;
    xyz[k+1]=packed[i+1]/100;
    xyz[k+2]=packed[i+2]/100;
    const tint=habitat[packed[i+3]];
    // Smooth variation in world space, including across chunk boundaries.
    const shade=packed[i+3]===1 ? 1 :
      1+.08*Math.sin((ox+xyz[k])*.054)+.07*Math.cos((oz+xyz[k+2])*.067);
    rgb[k]=tint.r*shade;
    rgb[k+1]=tint.g*shade;
    rgb[k+2]=tint.b*shade;
  }
  const faces=new Uint16Array(indices.length/3);
  for (let i=0; i<faces.length; i++) faces[i]=i;
  const floor=walkingSurface(xyz,indices,faces,ox,oz);
  if (indices.length) {
    const geo=new BufferGeometry();
    geo.setIndex(new BufferAttribute(indices,1));
    geo.setAttribute("position",new BufferAttribute(xyz,3));
    geo.setAttribute("color",new BufferAttribute(rgb,3));
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const night=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:1});
    const day=native ? night : new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
    const mesh=new Mesh(geo,day);
    mesh.name=title+(host.marsh ? " · Bruchwald und Feuchtwiesen" : " · Höhen und Waldwege");
    mesh.position.set(ox,0,oz);
    mesh.userData={dayMaterial:day,nightMaterial:night,keepInMinecraft:true};
    attachWorldSpaceDetail(entry,mesh);
    entry.root.userData.tegelLandscapeFloorV378=floor;
  }

  const trees=unpack(packet.crowns), crowns:number[][]=[];
  for (let i=0; i<trees.length; i+=3) {
    const x=trees[i]/100, z=trees[i+1]/100, h=trees[i+2]/100;
    const y=floor(ox+x,oz+z) ?? 3.01;
    crowns.push([x,z,h,Math.min(6.7,h*.227),y,y]);
  }
  attachTegelCanopyV378({origin:[ox,oz],crowns},native,entry,title);

  const grass=unpack(packet.tussocks);
  if (!grass.length) return;
  const material=new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
  const night=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:1});
  const tuft=new InstancedMesh(tussockGeometry(native),material,grass.length/3);
  const matrix=new Matrix4();
  for (let i=0; i<grass.length; i+=3) {
    const x=grass[i]/100, z=grass[i+1]/100, h=grass[i+2]/100;
    const y=floor(ox+x,oz+z) ?? 3.01;
    matrix.makeScale(.7+h,h,.7+h).setPosition(x,y-.04,z);
    tuft.setMatrixAt(i/3,matrix);
    tuft.setColorAt(i/3,sedge[grass[i+2]%sedge.length]);
  }
  tuft.position.set(ox,0,oz);
  tuft.name=title+" · Seggen und Röhricht";
  tuft.userData={dayMaterial:material,nightMaterial:night,keepInMinecraft:true};
  tuft.computeBoundingSphere();
  attachWorldSpaceDetail(entry,tuft);
}
