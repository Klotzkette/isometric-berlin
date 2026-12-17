import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";
import { orbitalHostsV409 } from "./orbitalIndexV409";

type XYZ = [number, number, number];
type View = { position: XYZ; target: XYZ; fov: number };
export const orbitalViewsV409: Record<string, View> = {};

/** Aim inward from the orbital road, toward the newly mapped country. */
function view(title:string, x:number, z:number, dx:number, dy:number, dz:number) {
  const tile = orbitalHostsV409.find(({bounds:[a,b,c,d]})=>x>=a && x<c && z>=b && z<d);
  if (!tile) return;
  orbitalViewsV409[title]={target:[x,3,z],position:[x+dx,3+dy,z+dz],fov:48};
  regionalPlaceOwnersV380.set(title,[tile.id]);
}

view("A10 · Schönefelder Kreuz",11970,22237,-80,423,280);
view("A10 · Kreuz Oranienburg",-11015,-20735,58,345,-200);
view("A10 · Dreieck Barnim",12430,-10208,30,360,-210);
view("A10 · Dreieck Nuthetal",-19900,23470,-83,440,275);
view("A10 · Falkensee",-26252,-11630,-238,365,-106);
view("A10 · Erkner",27716,11700,212,303,7);

