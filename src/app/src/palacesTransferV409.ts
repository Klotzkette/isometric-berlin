import { decodeBase64Bytes, encodeBase64Bytes } from "./decodeBase64Bytes";
import { surroundingPacketFingerprint, surroundingLineFingerprint } from "./surroundingPacketFingerprint";
import { buildPalacesV409 } from "./PalacesV409";
import type { SurroundingChunkGeometry, SurroundingCityChunk } from "./SurroundingCityGeometry";

/** Half-open triangle runs and ink counts are proved against every original
 * position by palacesV409.test.ts. No change to source files or resident assets. */
const receipts = [
  {mesh:4063334675,ink:4090150623,ring:1517906331,start:851,end:925,lines:25,
    sha:"b5a7b7459948fa2f688af3ea7df57d27ea0ed3d5dbd53640503faf77043678db"},
  {mesh:896145981,ink:2166136261,ring:3380326169,start:4686,end:4765,lines:0,
    sha:"70627fe7e4724847b0a6f1842e588929f019a57e090d47b5094f9f4247897065"},
  {mesh:3657419226,ink:2264788160,ring:726933986,start:225,end:236,lines:4,
    sha:"907772218bf3418707a74ef99531ba7ae483ad5922111316874c28f33a0543d8"},
  {mesh:2487936705,ink:2166136261,ring:3470845994,start:1113,end:1135,lines:0,
    sha:"61ef582bc86f39ddd0b700703709458814c80cf3b237bd352e3d498374df8cb2"},
];
function complete(hash:Generator<void,number>) {
  for(;;) {
    const step=hash.next();
    if(step.done)return step.value;
  }
}

export async function replaceSacrowV409(
  source:SurroundingCityChunk,id:string,native:boolean,signal?:AbortSignal,
) {
  const east=id==="outer187--37_19";
  if(!east && id!=="outer187--38_19")return;
  const r=receipts[(east?0:2)+(native?1:0)];
  const [x,y,z]=source.origin;
  const matches=source.nav.buildings.filter(row=>row.sourceId==="OSM-way-19606386");
  const part=source.meshes[0], lines=source.lines;
  if(x!==(east?-18944:-19456) || y!==-10 || z!==9728 || source.nav.groundY!==3 ||
    matches.length!==1 || matches[0].height!==14 || matches[0].minHeight!==0 ||
    matches[0].holes.length || part?.kind!=="city" || part.positionType!=="u16cm" ||
    complete(surroundingPacketFingerprint(part))!==r.mesh ||
    complete(surroundingLineFingerprint(lines??{positions:""}))!==r.ink)return;

  const ring=matches[0].ring.flat().map(n=>Math.round(n*100)).join(",");
  if(complete(surroundingLineFingerprint({positions:ring}))!==r.ring)return;
  // HTTP-only local hosts may lack WebCrypto. They retain the same three
  // independent stream checks as the other exact packet transfers.
  if(globalThis.crypto?.subtle){
    const text=part.positions+part.colors+part.indices+(lines?.positions??"")+(lines?.colors??"")+ring;
    const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text)).catch(()=>undefined);
    signal?.throwIfAborted();
    if(!digest || Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,"0")).join("")!==r.sha)return;
  }

  const bytes=decodeBase64Bytes(part.indices);
  const index=new Uint32Array(bytes.buffer,bytes.byteOffset,bytes.byteLength/4);
  for(let i=r.start*3;i<r.end*3;i+=3)index[i+1]=index[i+2]=index[i];
  const meshes=[{...part,indices:encodeBase64Bytes(bytes)},...source.meshes.slice(1)];
  const chunk:SurroundingCityChunk={...source,meshes,nav:{...source.nav,
    buildings:source.nav.buildings.filter(b=>b!==matches[0]),
  }};
  if(lines && r.lines){
    const data=decodeBase64Bytes(lines.positions);
    for(let i=0;i<r.lines*12;i+=12)data.copyWithin(i+6,i,i+6);
    chunk.lines={...lines,positions:encodeBase64Bytes(data)};
  }
  return {chunk, attach(entry:SurroundingChunkGeometry){
    buildPalacesV409(entry,"palace409-sacrow",native,east?"church":"campanile");
    entry.root.userData.sacrowV409={sourceId:matches[0].sourceId,triangles:r.end-r.start,lines:r.lines};
  }};
}

