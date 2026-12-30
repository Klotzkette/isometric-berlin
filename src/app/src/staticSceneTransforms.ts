import type { LineSegments, Object3D } from "three";

/** Preserve map annotations from above, but allow nearby walls to occlude them in shallow views. */
export function bindMapLineDepth(lines: LineSegments): void {
  lines.userData.cartographicOverlay = true;
  lines.onBeforeRender = (_renderer, _scene, camera, _geometry, material) => {
    const world = camera.matrixWorld.elements;
    material.depthTest = world[13] < 350 && world[9] < .6;
  };
  lines.onAfterRender = (_renderer, _scene, _camera, _geometry, material) => {
    material.depthTest = false;
  };
}

/** Freeze a fixed container without changing animation policy below it. */
export function freezeStaticSceneTransform<T extends Object3D>(object: T): T {
  if (object.matrixAutoUpdate) object.updateMatrix();
  object.matrixAutoUpdate = false;
  object.matrixWorldNeedsUpdate = true;
  return object;
}

/** Opt in only after an immutable geometry layer has its final local poses. */
export function freezeStaticSceneTransforms<T extends Object3D>(root: T): T {
  root.traverse(freezeStaticSceneTransform);
  // Keep matrixWorldAutoUpdate enabled: attaching this layer to a moved parent
  // must still update its world transforms, bounds and raycast coordinates.
  return root;
}
