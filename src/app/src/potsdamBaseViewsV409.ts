import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";
import { potsdamBaseHostsV409 } from "./potsdamBaseIndexV409";

type XYZ = [number,number,number];
type Camera = {position:XYZ;target:XYZ;fov:number};

// Anchors are mapped squares, roads, platforms or land-use centres in viewer
// metres. They remain optional directed views, outside the 93-stop tour.
const sites: [string,number,number,number,number,number][] = [
  ["Potsdam",-21559,12879,-215,282,-396], // Platz der Einheit
  ["Holländisches Viertel",-21530,12384,-66,55,105], // Mittelstraße
  ["Heiliger See",-20667,11348,-200,360,597],
  ["Kleinmachnow",-10579,12543,85,119,155], // Rathausmarkt
  ["Babelsberg",-19281,13718,107,104,144],
  ["Park Babelsberg",-19390,12355,-197,275,302],
  ["Schiffbauergasse",-20431,12383,157,83,31], // Hans Otto Theater
  ["Speicherstadt Potsdam",-21591,13980,158,124,-99],
  ["Volkspark Potsdam",-22266,10204,191,209,225],
  ["Campus Jungfernsee",-21742,9147,194,163,161],
  ["Krampnitz",-22483,5948,241,199,282],
  ["Am Stern",-16855,15555,178,121,225],
  ["Potsdam · Schlaatz",-19208,15190,135,138,178],
  ["Kirchsteigfeld",-16477,17452,137,123,143],
];
export const potsdamBaseViewsV409:Record<string,Camera>={};
for(const [name,x,z,dx,y,dz] of sites) {
  const tile=potsdamBaseHostsV409.find(({bounds:[a,b,c,d]})=>x>=a && z>=b && x<c && z<d);
  if (!tile) continue;
  potsdamBaseViewsV409[name]={position:[x+dx,y,z+dz],target:[x,8,z],fov:51};
  regionalPlaceOwnersV380.set(name,[tile.id]);
}
