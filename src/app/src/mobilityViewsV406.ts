import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";
import views from "./data/mobilityViewsV406.json";

type XYZ = [number, number, number];
type View = { position: XYZ; target: XYZ; fov: number };

/** Only camera coordinates are needed before the initial stream opens. */
export const mobilityViewsV406: Record<string, View> = {};
for (const [name, row] of Object.entries(views)) {
  const [id, position, target, fov] = row as [string, XYZ, XYZ, number];
  mobilityViewsV406[name] = { position, target, fov };
  regionalPlaceOwnersV380.set(name, [id]);
}
