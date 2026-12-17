import { regionalPlaceOwnersV380, placesRequiringAllOwners } from "./openingSiteOwnerV379";

type XYZ = [number,number,number];
type Camera = {position:XYZ; target:XYZ; fov:number};
export const kreuzViewsV410: Record<string,Camera> = {};

function view(name:string, target:XYZ, position:XYZ, host:string, parcel:string) {
  kreuzViewsV410[name]={target,position,fov:47};
  regionalPlaceOwnersV380.set(name,[parcel,"kreuz410-"+host]);
  placesRequiringAllOwners.add(name);
}
view("Forster Straße", [4151,10,2708], [4214,34,2614], "forster", "8_5");
view("Forster Straße · Unter den Bäumen", [4178.54,5.0,2665.81], [4193.91,5.3,2641.64], "forster", "8_5");
view("Forster Straße · Wiener Straße", [4229,7,2586], [4182,53,2660], "forster", "8_5");
view("Görlitzer Park", [4367,5,2513], [4525,143,2675], "platz", "8_4");
view("Sportplatz Wiener Straße", [4623,4,2734], [4693,90,2866], "ost", "9_5");
view("Görlitzer Parkteich", [4848,4,2759], [4898,63,2826], "ost", "9_5");
