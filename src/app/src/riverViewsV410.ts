import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";
import { potsdamBaseHostsV409 } from "./potsdamBaseIndexV409";

type XYZ = [number, number, number];
export const riverViewsV410: Record<string, { position: XYZ; target: XYZ; fov: number }> = {};

const cameras: [string, XYZ, XYZ, number, string[]][] = [
  ["Luisenplatz Potsdam", [-22369,48,12755], [-22301,10,12729], 44, ["havel410-luisen","palace409-tor"]],
  ["Nikolaikirche Potsdam", [-21344,46,13179], [-21432,39,13114], 52, ["palace409-nikolai"]],
  ["Landtag Brandenburg", [-21425,31,13154], [-21453,17,13196], 53, ["palace409-stadtschloss"]],
  ["Alte Fahrt Potsdam", [-21251,49,13348], [-21333,11,13261], 54, ["havel410-ufer","palace409-barberini"]],
];
for (const [name, position, target, fov, owners] of cameras) {
  const [x,,z] = target;
  const tile = potsdamBaseHostsV409.find(({bounds:[w,n,e,s]}) => x>=w && x<e && z>=n && z<s);
  regionalPlaceOwnersV380.set(name, tile ? [tile.id,...owners] : owners);
  placesRequiringAllOwners.add(name);
  riverViewsV410[name] = { position, target, fov };
}
