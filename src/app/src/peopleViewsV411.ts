import records from "./data/peopleBankV411.json";
import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";
import type { SiteV411 } from "./PeopleV411";

type View = { position: [number, number, number]; target: [number, number, number]; fov: number };
export const peopleViewsV411: Record<string, View> = Object.create(null);

for (const [id,items] of Object.entries(records) as [string,SiteV411[]][]) {
  for (const [,title,x,z,yd,yn,primary,kind,,h,angle] of items) {
    const wide = ["pair","royal","racers","wings","heine"].includes(kind);
    const distance = Math.max(3.2,h*(wide ? 2.45 : 1.86));
    const a=angle+(kind==="rider" ? .69 : .31);
    const y = Math.max(yd,yn) + h*(kind === "bust" ? .63 : .53);
    peopleViewsV411[title] = {
      position:[x+Math.sin(a)*distance,y+distance*.27,z+Math.cos(a)*distance], target:[x,y,z], fov:44,
    };
    regionalPlaceOwnersV380.set(title,[id,...(primary ? primary.split(",") : [])]);
    placesRequiringAllOwners.add(title);
  }
}
