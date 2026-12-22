import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type Camera = { position: [number, number, number]; target: [number, number, number]; fov: number };
export const estateViewsV416: Record<string, Camera> = {};

function view(name: string, id: string, position: Camera["position"], target: Camera["target"], fov = 48) {
  estateViewsV416[name] = { position, target, fov };
  regionalPlaceOwnersV380.set(name, [id]);
}

// The original wider Marzahn and Hellersdorf links keep their established cameras.
view("Marzahn · Loggien", "marzahn405-23_-6", [14067,31,-3287], [14015,13,-3320], 45);
view("Schlangenbader Straße · Autobahnüberbauung", "schlange416", [-4352,89,5024], [-4520,20,4910], 51);
view("Märkisches Viertel · Hochhäuser", "estates416--1_-16", [-391,60,-9104], [-460,25,-9137], 47);
view("Lichtenberg · Friedrichsfelde", "outer187-18_2", [9696,44,1024], [9662,20,1093]);
view("Lichtenberg · Hohenschönhausen", "east200-19_-11", [10184,38,-5618], [10154,14,-5556]);
view("Schlangenbader Straße · Nordportal", "schlange416", [-4476,26,4664], [-4504,22,4758], 40);
view("Lichtenberg · Fennpfuhl", "estates416-11_-2", [6975,80,-998], [6877,39,-1061], 47);
view("Gropiusstadt · Hochhaus", "estates416-10_17", [6550,80,10611], [6446,45,10529]);
view("Falkenhagener Feld · Wohnhochhaus", "estates416--22_-7", [-12983,63,-3674], [-13064,29,-3738]);
view("Staaken · Großsiedlung", "estates416--24_-2", [-14049,72,-629], [-14141,27,-706]);
view("Marienfelde · Wohnhochhaus", "estates416--3_19", [-1378,77,11805], [-1471,35,11734]);
view("Buch · Wohnhochhaus", "estates416-14_-21", [8880,50,-12482], [8807,19,-12558]);
