import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type Point = [number, number, number];
export const legendsViewsV411: Record<string, {position:Point;target:Point;fov:number}> = {};
// Brecht faces local -Z. Look through the gap between the black steles.
// The existing 93-stop route and its longer views keep their saved cameras.
const positions: [string, string, Point, Point, number][] = [
  ["Bertolt Brecht · Drehscheibe", "brecht", [1026.21,5.29,-350.05], [1030.32,6.85,-355.33], 40],
  ["Goethe · Schapers Allegorien", "goethe", [321.58,7.46,574.31], [332.42,9.78,571.25], 46],
  ["Lessing · Genius der Humanität", "lessing", [220.87,7.41,766.84], [226.7,9.6,776.21], 46],
];
for (const [name,id,target,position,fov] of positions) {
  legendsViewsV411[name] = {position, target, fov};
  regionalPlaceOwnersV380.set(name, ["legends411-" + id]);
}
