import { Line, Material, Mesh, Points, Scene, Sprite, type Object3D, type WebGLRenderer } from "three";
import { objectMaterialsIncludingTransferredAlternates } from "./transferableObject3D";

const retiringPrograms = new WeakSet<Material>();

/** Only the synchronous real program-retirement call can qualify this event.
 * Authored disposal outside that scope still ends a material's lifetime. */
export function isSceneMaterialProgramRetirementV321(material: Material): boolean {
  return retiringPrograms.has(material);
}

/**
 * Retire shader programs retained by an earlier drawn-mode presentation.
 * Call once at an actual mode boundary, before warming/rendering the new mode.
 *
 * Three's public Material.dispose() releases renderer-side program references;
 * the same material compiles again when next drawn. It leaves its authored
 * properties, callbacks, uniforms and textures intact. Keep hidden descendants
 * and cached alternates in this pass: they can still own old program variants.
 * Its dispose event also invalidates sceneGpuWarmup's residency epoch.
 *
 * This trades mode-switch recompilation for a bounded program cache on touch
 * devices. It must not run on ordinary lighting refreshes or every frame.
 */
export function retireSceneMaterialPrograms(root: Object3D): number {
  return retireMaterials(sceneMaterials(root));
}

function sceneMaterials(root: Object3D): Set<Material> {
  const materials = new Set<Material>();
  root.traverse((object) => {
    for (const material of objectMaterialsIncludingTransferredAlternates(object)) {
      materials.add(material);
    }
    // The transfer format covers city meshes/line segments. Also retain the
    // live-only snow particles and any ordinary lines/sprites in this lifecycle.
    if (object instanceof Line || object instanceof Points || object instanceof Sprite) {
      const assigned = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of assigned) materials.add(material);
    }
    if (object instanceof Scene && object.overrideMaterial) materials.add(object.overrideMaterial);
  });
  return materials;
}

/** Snapshot outgoing materials while even unassigned seasonal alternates are reachable. */
export function prepareDaylightProgramRetirement(root: Object3D, properties?: WebGLRenderer["properties"]): () => void {
  const outgoing = sceneMaterials(root);
  return () => {
    // Day, winter and flood share most assigned materials. After a switch,
    // keep a single linked variant on still-visible objects. Three checks its
    // exact cache key again on the next draw. Old alternates, hidden owners
    // and materials with multiple cached variants still release their programs.
    const assigned = new Set<Material>();
    if (properties) root.traverseVisible(object => {
      if (object instanceof Mesh || object instanceof Line || object instanceof Points || object instanceof Sprite) {
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
          if (material.visible) assigned.add(material);
        }
      }
      if (object instanceof Scene && object.overrideMaterial?.visible) assigned.add(object.overrideMaterial);
    });
    retireMaterials(outgoing, properties, assigned);
  };
}

function retireMaterials(materials: Set<Material>, properties?: WebGLRenderer["properties"], assigned?: Set<Material>): number {
  let retired = 0;
  for (const material of materials) {
    if (properties) {
      if (!properties.has(material)) continue;
      const state = properties.get(material) as { programs?: Map<string, unknown> };
      if (!state.programs?.size) continue;
      if (state.programs.size === 1 && assigned?.has(material)) {
        material.needsUpdate = true;
        continue;
      }
    }
    retired++;
    const nested = retiringPrograms.has(material);
    retiringPrograms.add(material);
    try {
      material.dispose();
    } finally {
      if (!nested) retiringPrograms.delete(material);
    }
  }
  return retired;
}
