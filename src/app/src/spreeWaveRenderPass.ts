import {
  Box3, BufferAttribute, Frustum, Material, Matrix4, Mesh, MeshPhysicalMaterial,
  PerspectiveCamera, Vector3, WebGLCoordinateSystem,
} from "three";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { groundRangeShaderSafeV383 } from "./groundRangeShaderProvenanceV383";
import { hasPassiveDrawObservers } from "./inkDrawVisibility";

const ribbons = new WeakMap<Mesh, ReturnType<typeof captureRibbon>>();

/** Consecutive indexed triangles form eight-row sections of the authored river. */
function captureRibbon(water: Mesh, position: BufferAttribute, index: BufferAttribute) {
  const boxes: Box3[] = [], point = new Vector3();
  const indicesPerSection = 8 * 10 * 6;
  for (let start = 0; start < index.count; start += indicesPerSection) {
    const box = new Box3();
    const end = Math.min(start + indicesPerSection, index.count);
    for (let i = start; i < end; i++) box.expandByPoint(point.fromBufferAttribute(position, index.getX(i)));
    boxes.push(box.expandByScalar(1));
  }
  return {
    boxes, material: water.material, geometry: water.geometry,
    position, positionVersion: position.version, positions: position.array.slice(),
    index, indexVersion: index.version, indices: index.array.slice(),
  };
}

/** The constructor registers the exact mesh before it enters any mutable scene. */
export function registerSpreeWaveRibbon(water: Mesh): void {
  const position = water.geometry.getAttribute("position"), index = water.geometry.index;
  if (!(position instanceof BufferAttribute) || position.itemSize !== 3 || position.normalized ||
      !(position.array instanceof Float32Array) || !index || !(index.array instanceof Uint16Array) ||
      index.itemSize !== 1 || index.normalized || index.count !== 224 * 10 * 6) return;
  ribbons.set(water, captureRibbon(water, position, index));
}

function matches(values: ArrayLike<number>, source: ArrayLike<number>): boolean {
  if (values.length !== source.length) return false;
  for (let i = 0; i < source.length; i++) if (values[i] !== source[i]) return false;
  return true;
}

function outsideSidePlanes(box: Box3, frustum: Frustum, point: Vector3): boolean {
  // Test left, right, top and bottom. The decision is independent of depth encoding.
  for (let i = 0; i < 4; i++) {
    const plane = frustum.planes[i], n = plane.normal;
    point.set(n.x < 0 ? box.min.x : box.max.x, n.y < 0 ? box.min.y : box.max.y, n.z < 0 ? box.min.z : box.max.z);
    if (plane.distanceToPoint(point) < 0) return true;
  }
  return false;
}

/** Three schedules a second full opaque-city draw for a single transmissive
 * render item. Refine the original bounding sphere before it makes that decision. */
export class SpreeWaveRenderPass extends RenderPass {
  private readonly clip = new Matrix4();
  private readonly frustum = new Frustum();
  private readonly point = new Vector3();

  override render(...args: Parameters<RenderPass["render"]>): void {
    const renderer = args[0], {scene, camera} = this;
    if (!("isWebGLRenderer" in renderer) || renderer.isWebGLRenderer !== true || renderer.xr.isPresenting || !(camera instanceof PerspectiveCamera) ||
        "isArrayCamera" in camera || camera.coordinateSystem !== WebGLCoordinateSystem) {
      return super.render(...args);
    }
    // A restored WebGL context has a new set of lists. Nested renders have
    // their own list at a different depth, including secondary camera views.
    const list = renderer.renderLists.get(scene, 0), finish = list.finish;
    list.finish = () => {
      finish.call(list);
      if (list.transmissive.length !== 1 || scene.overrideMaterial) return;
      const {object, geometry, material, group} = list.transmissive[0];
      if (!(object instanceof Mesh) || !object.frustumCulled || object.castShadow || group ||
          !hasPassiveDrawObservers(object) || !(material instanceof MeshPhysicalMaterial) ||
          material.displacementMap || material.wireframe ||
          !material.defines || material.defines.STANDARD !== "" || material.defines.PHYSICAL !== "" ||
          Object.keys(material.defines).length !== 2 ||
          material.onBeforeRender !== Material.prototype.onBeforeRender ||
          !groundRangeShaderSafeV383(material)) return;
      const proof = ribbons.get(object);
      if (!proof || proof.geometry !== geometry || object.geometry !== geometry || geometry.morphAttributes.position?.length ||
          proof.material !== material || object.material !== material ||
          proof.position !== geometry.getAttribute("position") || proof.index !== geometry.index ||
          proof.position.version !== proof.positionVersion || proof.index.version !== proof.indexVersion) return;
      // Three has updated the world and camera matrices before filling its list.
      this.clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(object.matrixWorld);
      this.frustum.setFromProjectionMatrix(this.clip, WebGLCoordinateSystem, camera.reversedDepth);
      if (!proof.boxes.every(box => outsideSidePlanes(box, this.frustum, this.point))) return;
      // Detect unversioned edits before upload as well. The two original arrays
      // total 56,580 bytes, individually below the static parking threshold.
      if (proof.position.itemSize !== 3 || proof.position.normalized || proof.index.itemSize !== 1 || proof.index.normalized ||
          !(proof.position.array instanceof Float32Array) || !(proof.index.array instanceof Uint16Array) ||
          !matches(proof.position.array, proof.positions) || !matches(proof.index.array, proof.indices)) return;
      list.transmissive.length = 0;
    };
    try {
      super.render(...args);
    } finally {
      list.finish = finish;
    }
  }
}
