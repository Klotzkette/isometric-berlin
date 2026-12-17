import { regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";
import views from "./data/palacesViewsV409.json";

type XYZ = [number, number, number];
type View = { position: XYZ; target: XYZ; fov: number };

/** Only camera coordinates are needed before the initial stream opens. */
export const palacesViewsV409: Record<string, View> = {};
for (const [name, row] of Object.entries(views)) {
  const [id, position, target, fov] = row as [string, XYZ, XYZ, number];
  palacesViewsV409[name] = { position, target, fov };
  regionalPlaceOwnersV380.set(name, [id]);
}
