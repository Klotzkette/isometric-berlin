import { Matrix4, type Camera } from "three";

type GroundPoint = { x: number; z: number };

// With the normal 18% margin the upper edge can cross the horizon and
// request much of Berlin from Potsdam even when the real lens points down.
// In a long queue, protect the real viewport plus 4% at the top and another
// whole 512 m around each candidate. Keep the existing side and lower margins.
// This is an admission check on speculative work only. Owners and the opening
// ground are submitted separately, and live geometry keeps its normal lifetime.
export function createUpperMarginV410() {
  const clip = new Matrix4();
  let a = 0, c = 0, offset = 0;
  let focusX = 0, focusZ = 0, eyeX = 0, eyeZ = 0;
  const beyondTop = ([west, north, east, south]: readonly number[]) => {
    // Evaluate the furthest point *inside* the half-space. A rejected box
    // including the safety margin must lie entirely above the actual lens.
    if (!(a * (a < 0 ? west : east) + c * (c < 0 ? north : south) + offset < 0)) return false;
    return (eyeX < west - 3072 || eyeX > east + 3072 || eyeZ < north - 3072 || eyeZ > south + 3072)
      && (focusX < west - 3072 || focusX > east + 3072 || focusZ < north - 3072 || focusZ > south + 3072);
  };
  return (camera: Camera, eye: GroundPoint, focus: GroundPoint, count: number) => {
    if (count < 192 || camera.projectionMatrix.elements[11] !== -1) return;
    clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const m = clip.elements;
    // 1.04 * homogeneous W - clip Y >= 0. No perspective divide, including
    // when the camera rolls or the projection has an off-centre view offset.
    a = 1.04 * m[3] - m[1];
    const b = 1.04 * m[7] - m[5];
    c = 1.04 * m[11] - m[9];
    // Use a taller slab than the viewer's [-12, 410] survey envelope.
    offset = 1.04 * m[15] - m[13] + b * (b < 0 ? -64 : 512) +
      512 * (Math.abs(a) + Math.abs(c));
    eyeX = eye.x; eyeZ = eye.z;
    focusX = focus.x; focusZ = focus.z;
    return beyondTop;
  };
}
