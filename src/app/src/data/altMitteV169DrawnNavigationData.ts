import parts0 from "./altMitteV169Navigation/packet-001.json";
import parts1 from "./altMitteV169Navigation/packet-002.json";
import { readDrawnRoofCoordinates } from "./readDrawnRoofCoordinates";

// These are references to the unchanged generated packets, not a new source.
// Day must not parse the separate native spans or legacy voxel ownership data.
let coordinates: Float64Array | undefined;
export default /*#__PURE__*/ (() => ({
  parts: [...parts0, ...parts1],
  roofTriangles: [],
  get roofTriangleCoordinates() {
    return coordinates ??= readDrawnRoofCoordinates();
  },
}))();
