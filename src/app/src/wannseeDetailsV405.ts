import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, DoubleSide, Group,
  IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
} from "three";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { justicePalaceV183Boxes } from "./justicePalaceV183Batches";
import { walkingSurface } from "./tegelLandscapeV378";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import type { WannseePacket } from "./wannseeV405";

const timber = [0xb69b77, 0x806956, 0x57534c].map(hex => new Color(hex));
const leaves = [
  0x43623e, 0x557848, 0x668552, 0x527345, 0x729151,
  0x365648, 0x3f6950, 0x477653, 0x426947, 0x53785c,
  0x798249, 0x888949, 0x9a9953, 0xa39a5a, 0xb8a662,
].map(hex => new Color(hex));
const shorts = (encoded: string) => new Int16Array(decodeBase64Bytes(encoded).buffer);

/** The same top triangles drive walking and display. The source water and
 * island polygons are never rewritten, even at the joins of the Havel ways. */
function addDecks(entry: SurroundingChunkGeometry, group: Group, packet: WannseePacket, native: boolean) {
  if (!packet.verts) return;
  const source = shorts(packet.verts);
  const position = new Float32Array(source.length / 4 * 3);
  const color = new Float32Array(position.length);
  for (let i = 0, j = 0; i < source.length; i += 4, j += 3) {
    position[j] = source[i] / 100;
    position[j+1] = source[i+1] / 100;
    position[j+2] = source[i+2] / 100;
    timber[source[i+3]].toArray(color,j);
  }
  const indices = new Uint16Array(decodeBase64Bytes(packet.triangles).buffer);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position",new BufferAttribute(position,3));
  geometry.setAttribute("color",new BufferAttribute(color,3));
  geometry.setIndex(new BufferAttribute(indices,1));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  const night = new MeshStandardMaterial({vertexColors:true,side:DoubleSide,flatShading:true,roughness:1});
  const day = native ? night : new MeshBasicMaterial({vertexColors:true,side:DoubleSide});
  const mesh = new Mesh(geometry,day);
  mesh.name = "Wannsee · Bootsstege und Fährbrücken";
  mesh.userData = {dayMaterial:day,nightMaterial:night,keepInMinecraft:true};
  group.add(mesh);
  if (packet.walk) {
    entry.root.userData.tegelLandscapeFloorV378 = walkingSurface(position,indices,
      new Uint16Array(decodeBase64Bytes(packet.walk).buffer), packet.origin[0], packet.origin[1]);
  }
}

/** Three lobes per crown or clumps of emergent reeds. One instanced geometry
 * per occupied tile. Forest positions are estimates within mapped stands. */
function addPlants(group: Group, plants: Int16Array, boxes: number[][], native: boolean) {
  if (!plants.length) return;
  const geometry = native ? new BoxGeometry(1,1,1) : new IcosahedronGeometry(.5,0);
  geometry.deleteAttribute("uv");
  const material = new MeshStandardMaterial({roughness:1,flatShading:true});
  const mesh = new InstancedMesh(geometry,material,plants.length / 4 * 3);
  const matrix = new Matrix4();
  for (let i=0; i<plants.length; i+=4) {
    const x = plants[i]/100, z = plants[i+1]/100, h = plants[i+2]/10, kind = plants[i+3];
    const reed = kind === 2;
    const ground = reed ? -1.32 : 2.92;
    if (!reed) {
      const row = [x,ground+h*.335,z,h*.026,h*.67,h*.026];
      if (!native) row.push(0);
      row.push(0x6c5a45);
      boxes.push(row);
    }
    const phase = i*.59999;
    for (let j=0; j<3; j++) {
      const angle = phase+j*2.0944;
      const offset = reed ? .83 : kind === 1 || j === 0 ? 0 : h*.113;
      const width = reed ? 1.65 : kind === 1 ? h*(.42-j*.09) : h*(j ? .47 : .56);
      const height = reed ? h*(1-j*.12) : kind === 1 ? h*.31 : h*(j ? .39 : .53);
      const top = reed ? height : kind === 1 ? h*(.66+j*.17) : h*(j ? .86 : 1);
      matrix.makeScale(width,height,reed ? width*.77 : width);
      matrix.setPosition(x+Math.cos(angle)*offset,ground+top-height/2,z+Math.sin(angle)*offset);
      const k = 3*i/4+j;
      mesh.setMatrixAt(k,matrix);
      mesh.setColorAt(k,leaves[5*kind+(i+j)%5]);
    }
  }
  mesh.name = "Wannsee · Ufergehölze und Röhricht";
  mesh.userData = {dayMaterial:material,nightMaterial:material,keepInMinecraft:true};
  mesh.computeBoundingSphere();
  group.add(mesh);
}

export function addWannseeShore(entry: SurroundingChunkGeometry, packet: WannseePacket, native: boolean) {
  const group = new Group();
  group.name = "Wannsee · Inseln, Ufer und Anleger";
  group.position.set(packet.origin[0],0,packet.origin[1]);
  group.userData = {wannseeOwnersV405:packet.owners,keepInMinecraft:true,textureFree:true};
  const boxes: number[][] = [];
  const piles = shorts(packet.piles);
  for (let i=0; i<piles.length; i+=3) {
    const x = piles[i]/100, z = piles[i+1]/100;
    const top = piles[i+2]/100 + .35;
    const post = [x,(top-1.42)/2,z,.2,top+1.42,.2];
    const cap = [x,top+.035,z,.23,.07,.23];
    if (!native) { post.push(0); cap.push(0); }
    post.push(0x53463c);
    cap.push(0xb7bdba);
    boxes.push(post,cap);
  }
  const seats = shorts(packet.seats);
  for (let i=0; i<seats.length; i+=5) {
    const x = seats[i]/100, z = seats[i+1]/100, length = seats[i+3]/100;
    const angle = native ? Math.round(seats[i+2]/(500*Math.PI))*Math.PI/2 : seats[i+2]/1000;
    const c = Math.cos(angle), s = Math.sin(angle);
    const swap = native && Math.abs(s)>.5;
    const slat = (dx:number,y:number,dz:number,w:number,h:number,d:number,hex:number) => {
      const row = [x+c*dx-s*dz,y,z+s*dx+c*dz,swap ? d : w,h,swap ? w : d];
      if (!native) row.push(-angle);
      row.push(hex);
      boxes.push(row);
    };
    for (const sign of [-1,1]) {
      slat(sign*length*.34,3.22,0,.1,.56,.42,0x425049);
      if (seats[i+4]) slat(sign*length*.34,3.73,.24,.08,.54,.07,0x425049);
    }
    for (const dz of [-.16,0,.16]) slat(0,3.53,dz,length,.075,.14,0xb08861);
    if (seats[i+4]) for (const y of [3.77,3.95]) slat(0,y,.205,length,.14,.065,0xa37c54);
  }
  addDecks(entry,group,packet,native);
  addPlants(group,shorts(packet.plants),boxes,native);
  if (boxes.length) {
    const fixtures = justicePalaceV183Boxes(boxes,native);
    fixtures.name = "Wannsee · Dalben, Sitzbänke und Stämme";
    group.add(fixtures);
  }
  attachWorldSpaceDetail(entry,group);
}
