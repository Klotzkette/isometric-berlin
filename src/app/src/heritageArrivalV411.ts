import type { Object3D } from "three";

export type HeritageBaseV411 = "drawn" | "native" | "literature" | "ensemble" | "justiceDrawn" | "justiceNative";

type Scene = {
  scene: Object3D;
  outerThinOutlines?: Object3D | null;
  isoWorld: Object3D | null;
  voxelWorld: Object3D | null;
  monuments: Object3D;
  centralDetails: Object3D;
  surroundingCity?: { root: Object3D };
  pergamonReveal?: { revealed: boolean };
};

// The two smooth literary owners arrive independently of the city shell.
// A cold deep link can mount the same work early. Retire only that copy
// when the parent world is published, reversing the decision on rollback.
export function heritageReadyV411(scene: Scene, owner: HeritageBaseV411) {
  switch (owner) {
    case "justiceDrawn":
    case "justiceNative":
      return scene.outerThinOutlines?.userData.hasKlosterruineV288?.(owner === "justiceNative" ? "minecraft" : "day") === true;
    case "native": return scene.voxelWorld?.parent === scene.scene;
    case "drawn": return scene.isoWorld?.parent === scene.scene;
    case "ensemble": return scene.centralDetails.userData.ensembleV411 === true;
    case "literature": return scene.monuments.userData.literatureV411 === true;
  }
}

export function syncHeritageV411(scene: Scene, entry?: Object3D) {
  const update = (root: Object3D) => {
    if (!root.userData.heritageV411) return;
    root.traverse(part => {
      const owner: HeritageBaseV411 | undefined = part.userData.arrivalV411;
      if (owner) {
        const base = part.userData.justiceV411 ? (owner === "native" ? "justiceNative" : "justiceDrawn") : owner;
        part.visible = !heritageReadyV411(scene, base);
      }
      // The exterior marker belongs inside, never on, a temporary shell.
      if (part.userData.pergamonExterior && scene.pergamonReveal?.revealed) part.visible = false;
    });
  };
  if (entry) update(entry);
  else scene.surroundingCity?.root.children.forEach(update);
}
