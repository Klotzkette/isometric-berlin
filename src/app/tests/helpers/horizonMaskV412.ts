import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import terrain from "../../src/data/horizonHostsV409.json";

/** Query the exact base triangles of the unchanged regional meshes. Test the
 * centre of each 256 m cell in tile-local decimetres, including shared edges.
 * Regenerate from src/app with bun tests/helpers/horizonMaskV412.ts. */
export function horizonMaskV412() {
  const packed = Buffer.alloc(32 * terrain.length);
  for (const [t,[x,z]] of terrain.entries()) {
    const bytes = gunzipSync(readFileSync(new URL(
      `../../src/data/horizonV409/h-${x}_${z}.bin`,import.meta.url)));
    const vertices = bytes.readUInt32LE(0), indices = bytes.readUInt32LE(4);
    const start = 8+vertices*4, labels = start+indices*2;
    const px = (i: number) => bytes.readUInt16LE(8+4*i);
    const pz = (i: number) => bytes.readUInt16LE(10+4*i);
    for (let offset=start; offset<labels; offset+=6) {
      const a=bytes.readUInt16LE(offset), b=bytes.readUInt16LE(offset+2), c=bytes.readUInt16LE(offset+4);
      if (bytes[labels+a] !== 0) break;
      const ax=px(a), az=pz(a), bx=px(b), bz=pz(b), cx=px(c), cz=pz(c);
      if ((bx-ax)*(cz-az) === (bz-az)*(cx-ax)) continue;
      const west=Math.ceil(Math.min(ax,bx,cx)/2560-.5), east=Math.max(ax,bx,cx)/2560-.5;
      const north=Math.ceil(Math.min(az,bz,cz)/2560-.5), south=Math.max(az,bz,cz)/2560-.5;
      for (let row=north; row<=south; row++) for (let col=west; col<=east; col++) {
        const u=(col+.5)*2560,v=(row+.5)*2560;
        const ab=(bx-ax)*(v-az)-(bz-az)*(u-ax);
        const bc=(cx-bx)*(v-bz)-(cz-bz)*(u-bx);
        const ca=(ax-cx)*(v-cz)-(az-cz)*(u-cx);
        if (Math.min(ab,bc,ca) >= 0 || Math.max(ab,bc,ca) <= 0)
          packed[32*t+2*row+(col>>3)] |= 1<<(col&7);
      }
    }
  }
  return packed.toString("base64");
}

if (import.meta.main) {
  await Bun.write(new URL("../../src/data/horizonMaskV412.json",import.meta.url),
    JSON.stringify(horizonMaskV412())+"\n");
}
