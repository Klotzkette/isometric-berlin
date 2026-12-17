import { placesRequiringAllOwners, regionalPlaceOwnersV380 } from "./openingSiteOwnerV379";

type XYZ = [number, number, number];
type View = { position: XYZ; target: XYZ; fov: number };
const name = "Blauer Spielplatz im Weinbergspark";
export const schoolViewsV411: Record<string, View> = {
  [name]: { target: [2188,21.3,-1515], position: [2200,28.5,-1500], fov: 47 },
};

regionalPlaceOwnersV380.set(name, ["4_-3", "school411-blue"]);
placesRequiringAllOwners.add(name);
