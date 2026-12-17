import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type XYZ = [number,number,number];
export const museumsViewsV411:Record<string,{position:XYZ;target:XYZ;fov:number}> = {};
const sites:[string,XYZ,XYZ,number,string][] = [
  ["Altes Museum · Säulenhalle",[1908.33,15,35.28],[1868.37,14,-0.22],37,"altes"],
  ["Alte Nationalgalerie · Freitreppe",[1865.32,15,-111.1],[1841.03,18,-155.15],49,"national"],
  ["Neues Museum · Treppenhalle",[1829.73,15,-131.01],[1801.61,19.5,-113.96],58,"neues"],
  ["Pergamonmuseum · Nordflügel",[1602.17,19,-141.9],[1628.54,18,-179.8],45,"pergamon"],
  ["Bode-Museum · Monbijoubrücke",[1505.92,18,-345.99],[1540.5,22,-312.46],47,"bode"],
];
for (const [name,position,target,fov,id] of sites) {
  museumsViewsV411[name] = {position,target,fov};
  regionalPlaceOwnersV380.set(name,["museums411-"+id]);
}
