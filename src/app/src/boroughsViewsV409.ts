import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type XYZ = [number, number, number];
type View = { position: XYZ; target: XYZ; fov: number };
export const boroughsViewsV409: Record<string, View> = {};

// Camera anchors are the mapped pumps. Wider framings include their
// neighbouring columns, cycle stands or garden edges where present.
const sites: [string,string,XYZ,XYZ][] = [
  ["Linienstraße in Mitte", "1_-2", [1146.91,6.35,-804.08], [1152.2,11,-796.4]],
  ["Triftstraße im Wedding", "-1_-4", [-674.11,6.25,-2863.97], [-686,14,-2857]],
  ["Gartenplatz in Gesundbrunnen", "1_-3", [812.23,6.25,-2054.65], [805,13,-2060]],
  ["Werftstraße in Moabit", "-2_-1", [-818.4,5.86,-387.58], [-822,12,-378]],
  ["Bartningallee im Hansaviertel", "-3_-1", [-1730.49,6.35,-62.88], [-1734,9,-57]],
  ["Pohlstraße in Tiergarten", "-1_2", [-604.21,6.35,1992.82], [-609,10,1998]],
  ["Heinrich-Roller-Straße im Prenzlauer Berg", "4_-2", [3509.74,4.1,-1246.07], [3505,10,-1237]],
  ["Maximilianstraße in Pankow", "3_-7", [2340.87,4,-4682.73], [2338,12,-4671]],
  ["Jungstraße in Friedrichshain", "8_0", [6492.93,4,671.65], [6489,7,677]],
  ["Bergmannstraße in Kreuzberg", "1_4", [1397.56,4.1,3327.72], [1403,10,3339]],
  ["Eisenacher Straße in Schöneberg", "-3_4", [-1568.8,4,3391.42], [-1578,9,3388]],
  ["Althoffplatz in Steglitz", "-4_8", [-2871.44,4,6814.01], [-2880,9,6809]],
];
for (const [street,host,target,position] of sites) {
  const name = "Straßenbrunnen · " + street;
  boroughsViewsV409[name] = { position, target, fov: 47 };
  regionalPlaceOwnersV380.set(name, ["borough409-"+host]);
}
