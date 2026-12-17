import { regionalPlaceOwnersV380, placesRequiringAllOwners } from "./openingSiteOwnerV379";

type XYZ = [number,number,number];
export const westViewsV410:Record<string,{position:XYZ;target:XYZ;fov:number}> = {};
const sites:[string,XYZ,XYZ,number,string,string?][] = [
  ["Gymnasium Steglitz · Uhrengiebel",[-3248,14,6821],[-3216,15,6824],51,"-7_13","ring182--7_13"],
  ["Gymnasium Steglitz · Heesestraße",[-3179,15,6826],[-3200,14,6826],65,"-7_13","ring182--7_13"],
  ["Gymnasium Tiergarten · Altonaer Straße",[-2100,42,-42],[-2153,20,-115],43,"-5_-1"],
  ["Walther-Schreiber-Platz",[-3040,25,5895],[-3085,14,5889],54,"-7_11","ring182--7_11"],
  ["Moabit · Turmstraße",[-1406.5,9.96,-862.1],[-1409.86,9.04,-874.59],47,"-3_-2"],
  ["Moabit · Birkenstraße",[-1816.5,9.45,-1458.1],[-1812.47,8.35,-1467.47],49,"-4_-3"],
  ["Friedenau · Rheinstraße",[-2711.4,8.06,5424.8],[-2701.76,6.43,5428.57],48,"-6_10","ring182--6_10"],
  ["Friedenau · Bundesallee",[-3061,7.77,5543],[-3072.3,6.28,5539.66],47,"-7_10","ring182--7_10"],
];
for (const [name,position,target,fov,id,extra] of sites) {
  westViewsV410[name] = {position,target,fov};
  regionalPlaceOwnersV380.set(name,extra ? [extra,"west410-"+id] : ["west410-"+id]);
  if(extra) placesRequiringAllOwners.add(name);
}
