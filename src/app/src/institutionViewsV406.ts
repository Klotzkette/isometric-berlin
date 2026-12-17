import table from "./data/institutionViewsV406.json";
import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type View = { position: [number, number, number]; target: [number, number, number]; fov: number };
export const institutionViewsV406: Record<string, View> = Object.create(null);
export const staticInstitutionViewsV406: Record<string, View> = Object.create(null);

// This catalogue is imported only when the user requests places or a deep link.
// Each camera waits for the actual host, even on a shared campus.
for (const [name,x,z,y,d,owner] of table as [string,number,number,number,number,string][]) {
  const view: View = {position: [x + d*.76, y + d*.72, z + d*.65], target: [x,y,z], fov: 51};
  // The hilltop building is approached from the west, above the 73 steps.
  if (name === "Das Buddhistische Haus" && owner === "buddhist347--9_-26") {
    view.position = [-4399.4,45.3,-13087];
    view.target = [-4348.4,18.3,-13100];
  }
  institutionViewsV406[name] = view;
  if (owner) regionalPlaceOwnersV380.set(name,[owner]);
  else staticInstitutionViewsV406[name] = view;
}
