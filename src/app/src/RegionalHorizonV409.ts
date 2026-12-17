import { BufferAttribute, BufferGeometry, Color, DoubleSide, Mesh, MeshBasicMaterial } from "three";
import { readRegionalFrameV409 } from "./regionalFrameV409";
import { releaseScratchBuffer } from "./releaseScratchBuffer";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";
import { attachWorldSpaceDetail } from "./attachWorldSpaceDetail";

const palette = [
  0xacb49a, 0xc3bcae, 0xb5b3ac, 0xc4b996, 0xc4b574, 0x9ca463, 0x94a778,
  0x8aa276, 0xa2b77c, 0x99b47d, 0x627f59, 0x7d915d, 0xac9976, 0x799581, 0x69969f,
].map(c => new Color(c).toArray().map(value => Math.round(255*value)));

export function horizonUrlV409(x: number, z: number) {
  return new URL(`./data/horizonV409/h-${x}_${z}.bin?no-inline`, import.meta.url);
}

// No geometry or decoded map in the module cache. The transferred byte count
// and the output of the fixed-size inflate are checked before any GPU work.
export async function buildHorizonV409(entry: SurroundingChunkGeometry,
    [x,z,bytes,decoded]: number[], signal: AbortSignal) {
  const url = horizonUrlV409(x,z);
  const raw = await readRegionalFrameV409(url,signal,0,bytes,decoded,"Horizon");
  try {
    signal.throwIfAborted();
    attachHorizonSurfaceV409(entry,x,z,raw);
  } finally {
    releaseScratchBuffer(raw.buffer);
  }
}

/** One tile-local indexed draw. Habitat fills are ordered in the offline
 * packet and lie behind the visible fine-scale surveys. */
export function attachHorizonSurfaceV409(entry: SurroundingChunkGeometry, x: number, z: number, raw: Uint8Array) {
  const packet = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const count = packet.getUint32(0,true), faces = packet.getUint32(4,true);
  if (!count || count > 65535 || !faces || faces%3 || 8+count*5+faces*2 !== raw.byteLength)
    throw Error("Invalid regional ground dimensions");
  const positions = new Float32Array(count*3), colors = new Uint8Array(count*3);
  const labels = 8+count*4+faces*2;
  for (let i=0; i<count; i++) {
    positions[3*i]=packet.getUint16(8+i*4,true)/10;
    positions[3*i+2]=packet.getUint16(10+i*4,true)/10;
    const colour = palette[raw[labels+i]];
    if (!colour) throw Error("Unknown regional terrain class");
    colors.set(colour,3*i);
  }
  const index = new Uint16Array(faces);
  for (let i=0; i<faces; i++) {
    const n=packet.getUint16(8+count*4+i*2,true);
    if (n>=count) throw Error("Invalid regional surface index");
    index[i]=n;
  }
  const geo=new BufferGeometry();
  geo.setAttribute("position",new BufferAttribute(positions,3));
  geo.setAttribute("color",new BufferAttribute(colors,3,true));
  geo.setIndex(new BufferAttribute(index,1));
  const day=new MeshBasicMaterial({side:DoubleSide,vertexColors:true,depthWrite:true});
  const night=day.clone();
  night.color.setHex(0x536076);
  const mesh=new Mesh(geo,day);
  mesh.name="Landschaft im Berliner Ring · Fernansicht";
  mesh.position.set(x,2.84,z);
  mesh.renderOrder=-2;
  mesh.userData={dayMaterial:day,nightMaterial:night,keepInMinecraft:true,textureFree:true};
  mesh.raycast=()=>{};
  attachWorldSpaceDetail(entry,mesh);
}
