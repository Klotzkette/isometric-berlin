// Detail estimates tied to the nine measured façade axes and the existing
// merlons. Keep the top of the surveyed Juliusturm and every old member.
export function citadelMembersV405(key: string, rods: number[][], blocks: number[][], native: boolean) {
  const source = native ? blocks : rods;
  if (!key.startsWith("Zitadelle ")) return source;
  const rows = source.slice();
  if (key.startsWith("Zitadelle Palas:")) {
    for (let i=0; i<rods.length; i+=4) {
      const [x,y,z,,spring] = rods[i], other = rods[i+1];
      const dx=other[0]-x, dz=other[2]-z, rise=rods[i+2][4]-spring;
      // Slender vertical panes follow each lancet up to the two raking jambs.
      const count = native ? 7 : 15;
      const section = Math.hypot(dx,dz) / count;
      for (let j=0; j<count; j++) {
        const t=(j+.5)/count, px=x+t*dx, pz=z+t*dz;
        const top=spring+rise*(1-Math.abs(2*t-1))-.055;
        const mullion=j===(count-1)/2;
        const width=mullion ? section*1.14 : section*1.015;
        const glass=mullion ? 0x9d8163 : t<.5 ? 0x435258 : 0x4c6066;
        if (native) {
          rows.push([px,(y+top)/2,pz,width,top-y,width,glass]);
          rows.push([px,y+.03,pz,width*1.28,.14,width*1.28,0xb88563]);
        } else {
          rows.push([px,y,pz,px,top,pz,width,glass]);
        }
      }
      if (!native) {
        rows.push([x,y,z,x+dx,y,z+dz,.18,0xc69772]);
        rows.push([x,spring,z,x+dx,spring,z+dz,.114,0xab8969]);
      }
    }
  } else if (key.startsWith("Zitadelle Juliusturm:")) {
    if (native) {
      for (const [x,y,z,w,h,d] of blocks) {
        rows.push([x,y+h/2-.078,z,w+.07,.142,d+.07,0xcf9d75]);
      }
    } else {
      for (const [x,y,z,u,,v,w] of rods) {
        const nx=(v-z)/Math.hypot(u-x,v-z), nz=-(u-x)/Math.hypot(u-x,v-z);
        const px=nx*(w/2-.026), pz=nz*(w/2-.026), h=y+w/2-.09;
        rows.push([x+px,h,z+pz,u+px,h,v+pz,.14,0xcf9d75]);
      }
    }
  }
  return rows;
}
