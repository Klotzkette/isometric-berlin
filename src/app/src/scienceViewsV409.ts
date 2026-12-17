import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type XYZ = [number,number,number];
type View = { position: XYZ; target: XYZ; fov: number };
export const scienceViewsV409: Record<string, View> = {};
function add(name:string, target:XYZ, delta:XYZ, ...owners:string[]) {
  scienceViewsV409[name]={target,position:[target[0]+delta[0],target[1]+delta[1],target[2]+delta[2]],fov:48};
  regionalPlaceOwnersV380.set(name,owners);
}
add("Adlershof · Wissenschaftsstadt", [10570,10,9948], [112,136,158], "east200-20_19","east200-21_19");
add("S-Bahnhof Adlershof", [11336,6,9585], [-87,83,66], "science409-29_24","east200-22_18","transport378-22_18");
add("S-Bahnhof Altglienicke", [12444,5,12700], [74,71,-105], "science409-32_33","transport378-24_24");
add("S-Bahnhof Grünbergallee", [11302,6,13546], [54,84,108], "science409-29_35","transport378-22_26");
add("S-Bahnhof Schönefeld", [9317,5,14439], [102,104,112], "science409-24_37","transport378-18_28");
add("S-Bahnhof Grünau", [13524,6,12130], [132,121,96], "science409-35_31");
