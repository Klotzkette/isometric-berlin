import { Frustum, Group, Material, Matrix4, Mesh, MeshBasicMaterial, type Object3D, PerspectiveCamera, Sphere, WebGLCoordinateSystem } from "three";
import { groundRangeShaderSafeV383 } from "./groundRangeShaderProvenanceV383";
import { hasPassiveDrawObservers } from "./inkDrawVisibility";

const clip = new Matrix4(), world = new Matrix4(), local = new Matrix4(), frustum = new Frustum(), sphere = new Sphere();

function excludesSphere(matrix: Matrix4, camera: PerspectiveCamera): boolean {
  if (!matrix.elements.every(Number.isFinite) || matrix.determinant() === 0) return false;
  frustum.setFromProjectionMatrix(matrix, camera.coordinateSystem, camera.reversedDepth);
  return frustum.planes.some(plane => plane.distanceToPoint(sphere.center) < -sphere.radius);
}

/** The ordinary renderer culls this exact, static, non-shadowing asphalt mesh
 * before any material callback. Use its current post-cut/transformed sphere. */
export function outsideRestoredAsphalt(root: Group, id: string, camera: PerspectiveCamera, submittedClip?: Matrix4): boolean {
  if (!/^restored-asphalt--?\d+--?\d+$/.test(id) || root.name !== id || root.userData.exactSourceRoad !== true ||
      root.children.length !== 1 || !root.visible || camera.coordinateSystem !== WebGLCoordinateSystem ||
      camera.parent || !camera.matrixAutoUpdate || !camera.matrixWorldAutoUpdate || "isArrayCamera" in camera) return false;
  const mesh = root.children[0];
  if (!(mesh instanceof Mesh) || mesh.constructor !== Mesh || mesh.children.length || mesh.name !== "smooth carriageways" ||
      !mesh.visible || !mesh.frustumCulled || mesh.castShadow || mesh.receiveShadow || !hasPassiveDrawObservers(mesh) ||
      !camera.layers.test(mesh.layers) || !mesh.geometry.index || !mesh.geometry.getAttribute("position") ||
      Object.keys(mesh.geometry.morphAttributes).length || "boundingSphere" in mesh) return false;
  const mat = mesh.material, bounds = mesh.geometry.boundingSphere;
  if (!(mat instanceof MeshBasicMaterial) || mat.constructor !== MeshBasicMaterial || !mat.visible ||
      mat.onBeforeRender !== Material.prototype.onBeforeRender || !groundRangeShaderSafeV383(mat) ||
      !bounds || !Number.isFinite(bounds.radius) || bounds.radius < 0) return false;
  camera.updateWorldMatrix(true, false);
  // An attachment can precede the renderer's propagation of a moved parent's
  // matrix to frozen children. Reconstruct it without disturbing dirty flags.
  world.identity();
  for (let node: Object3D | null = mesh; node; node = node.parent) {
    if (!node.matrixWorldAutoUpdate) return false;
    world.premultiply(node.matrixAutoUpdate ? local.compose(node.position, node.quaternion, node.scale) : node.matrix);
  }
  clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  sphere.copy(bounds).applyMatrix4(world);
  if (![sphere.center.x, sphere.center.y, sphere.center.z, sphere.radius].every(Number.isFinite)) return false;
  // Fail open for invalid camera matrices. Include an additional metre of
  // margin so rendering at the edge follows the existing path.
  sphere.radius += 1;
  return excludesSphere(clip, camera) && (!submittedClip || submittedClip.equals(clip) || excludesSphere(submittedClip, camera));
}
