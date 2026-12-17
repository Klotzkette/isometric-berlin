import records from "./data/monumentBankV406.json";
import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";
import type { MonumentV406 } from "./MonumentsV406";

type View = { position: [number, number, number]; target: [number, number, number]; fov: number };
export const monumentViewsV406: Record<string, View> = Object.create(null);

for (const [id,items] of Object.entries(records) as [string,MonumentV406[]][]) {
  for (const [,name,x,z,yd,yn,primary,kind,h,width] of items) {
    const title = /denkmal|mahnmal|gedenk|büste|obelisk|stele/i.test(name) ? name
      : (kind === "bust" ? "Büste · " : "Denkmal · ") + name;
    const distance = Math.max(4.4,h*2.15,width*1.6);
    const y = Math.max(yd,yn) + h*(kind === "bust" ? .69 : .48);
    monumentViewsV406[title] = {
      position: [x+distance*.45, y+distance*.34, z+distance], target: [x,y,z], fov: 47,
    };
    regionalPlaceOwnersV380.set(title,[id,primary]);
    placesRequiringAllOwners.add(title);
  }
}
