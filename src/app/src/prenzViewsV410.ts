import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type XYZ = [number, number, number];
type View = { position: XYZ; target: XYZ; fov: number };
export const prenzViewsV410: Record<string, View> = {};

const sites: [string, XYZ, XYZ, string[]][] = [
  ["Kulturbrauerei", [2968,77,-2139], [2908,14,-2211], ["5_-5", "prenz410-kesselhof"]],
  ["Hagenauer Straße", [3092,21,-2156], [3101,10,-2180], ["6_-5", "prenz410-hagenauer"]],
  ["Sredzkistraße", [3171,22,-2093], [3121,10,-2101], ["6_-5", "prenz410-sredzki-west", "ryke381-6_-5", "kiez209-6_-5"]],
];

for (const [name, position, target, owners] of sites) {
  prenzViewsV410[name] = { position, target, fov: 51 };
  regionalPlaceOwnersV380.set(name, owners);
  placesRequiringAllOwners.add(name);
}
