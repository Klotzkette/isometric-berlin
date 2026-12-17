import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type XYZ = [number,number,number];
export const weddingViewsV411:Record<string,{position:XYZ;target:XYZ;fov:number}> = {
  "Amtsgericht Wedding · Brunnenplatz":{position:[445,37,-3436],target:[364.98,22,-3541.95],fov:39},
  "Amtsgericht Wedding · Doppelportal":{position:[391,15,-3520],target:[364.98,17,-3541.95],fov:44},
  "Altes Kuppelkreuz · Domfriedhof":{position:[390.3,9.7,-2125],target:[400.639,9.45,-2118.641],fov:51},
};
for(const name of ["Amtsgericht Wedding",...Object.keys(weddingViewsV411)])
  regionalPlaceOwnersV380.set(name,[name.startsWith("Amtsgericht")?"wedding411-brunnenplatz":"wedding411-domfriedhof"]);
