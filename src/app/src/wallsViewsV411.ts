import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type XYZ = [number,number,number];
export const wallsViewsV411:Record<string,{position:XYZ;target:XYZ;fov:number}> = {};
const sites:[string,XYZ,XYZ,number,string,string?][] = [
  ["Berliner Stadtmauer · Waisenstraße",[2845,6.6,179],[2854,4.55,177],49,"stadt","5_0"],
  ["Zur letzten Instanz · Waisenstraße 14–16",[2854.15,6.26,237.8],[2865,7.54,235],57,"stadt","5_0"],
  ["Berliner Mauer · Gropius Bau",[751,6.65,1308.1],[759,5.6,1315.4],40,"gropius"],
  ["Berliner Stadtmauer · Littenstraße",[2893.5,7.2,275],[2883,4.6,279],51,"stadt","5_0"],
  ["Hinterlandmauer · Park am Nordbahnhof",[858,11.1,-1792],[844,6.85,-1790],48,"nordbahnhof"],
  ["Hinterlandmauer · Bernauer Straße",[1223,8.6,-1624],[1231,6.7,-1619],50,"bernauer"],
  ["Berliner Mauer · Liesenstraße",[597,9.3,-2331],[591,6.9,-2338],49,"liesen"],
  ["Berliner Mauer · Vorfeldsicherung",[232,9.2,-1889],[228,6.9,-1898],49,"vorfeld"],
  ["Hinterlandmauer · Bornholmer Straße",[2059,8.1,-3966],[2044,4.6,-3956],48,"bornholmer","3_-8"],
];
for (const [name,position,target,fov,site,tile] of sites) {
  wallsViewsV411[name]={position,target,fov};
  const id="walls411-"+site;
  regionalPlaceOwnersV380.set(name,tile?[tile,id]:[id]);
  if (tile) placesRequiringAllOwners.add(name);
}
