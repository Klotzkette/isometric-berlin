import roofs from "./altMitteRoofStorageV198.json";
import { decodeLosslessRoofCoordinates } from "../losslessRoofCoordinates";

export function readDrawnRoofCoordinates(): Float64Array {
  return decodeLosslessRoofCoordinates(roofs);
}
