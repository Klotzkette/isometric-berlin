import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

import type { HeritageBaseV411 } from "./heritageArrivalV411";

type Host = {id:string; bounds:[number,number,number,number]};
export const museumsHostsV411:Host[] = [
  {id:"museums411-altes", bounds:[1802,-69,1910,28]},
  {id:"museums411-national", bounds:[1784,-224,1875,-121]},
  {id:"museums411-neues", bounds:[1737,-160,1838,-47]},
  {id:"museums411-pergamon", bounds:[1613,-273,1785,-101]},
  {id:"museums411-bode", bounds:[1533,-328,1684,-217]},
];

// Only the selected museum's compact structural support is needed for arrival.
// The full island, sculpture and interiors retain their existing city owners.
export async function attachMuseumsV411(entry:SurroundingChunkGeometry,id:string,native:boolean,signal:AbortSignal,
  ready?:(owner:HeritageBaseV411)=>boolean) {
  const support = id==="museums411-altes" ? ()=>import("./data/museumsAltesV411.json")
    : id==="museums411-national" ? ()=>import("./data/museumsNationalV411.json")
    : id==="museums411-neues" ? ()=>import("./data/museumsNeuesV411.json")
    : id==="museums411-pergamon" ? ()=>import("./data/museumsPergamonV411.json")
    : id==="museums411-bode" ? ()=>import("./data/museumsBodeV411.json") : undefined;
  if (!support || entry.root.userData.heritageV411) return;
  signal.throwIfAborted();
  const hot=()=>ready?.(native?"native":"drawn");
  const [{buildMuseumsV411}, data] = await Promise.all([import("./MuseumsV411"),hot()?undefined:support()]);
  signal.throwIfAborted();
  // A provisional core may have rolled back while the module loaded.
  const packet=hot()?undefined:data??await support();
  signal.throwIfAborted();
  if (entry.root.userData.heritageV411) return;
  buildMuseumsV411(entry,id,native,packet?.default.support);
  entry.root.userData.heritageV411=true;
}
