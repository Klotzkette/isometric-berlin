import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type XYZ = [number, number, number];
type View = { position: XYZ; target: XYZ; fov: number };
export const mitteViewsV410: Record<string, View> = {};

const sites: [string, string, XYZ, XYZ, number][] = [
  ["Berlin Metropolitan School", "bms", [1284, 17, -878], [1342, 55, -830], 54],
  ["Kastanienbaum-Grundschule · Gipsstraße 23a", "school", [2079.8, 10.1, -817.1], [2071, 15, -799], 53],
  ["Kastanienbaum-Grundschule · Hof", "school", [2080.25, 22.1, -856.1], [2084, 27, -846.1], 48],
  ["Gipsdreieck", "gips", [1968, 6, -895], [1945, 76, -837], 58],
  ["be smart academy · Alte Seifenfabrik", "soap", [1954.7, 13.7, -1119.65], [1950, 16, -1139], 55],
  ["Choriner Höfe · Zehdenicker Straße", "courts", [2280, 23, -1297], [2272, 35, -1282], 78],
  ["Choriner Höfe · Haus aus Stein", "courts", [2358, 23, -1294], [2371, 32, -1291], 79],
];
for (const [name, host, target, position, fov] of sites) {
  mitteViewsV410[name] = { position, target, fov };
  const district = Math.floor(target[0]/512) + "_" + Math.floor(target[2]/512);
  regionalPlaceOwnersV380.set(name, [district, "mitte410-" + host]);
  placesRequiringAllOwners.add(name);
}
