import type { Object3D } from "three";

export const ringOpeningNameV408 = (native: boolean) =>
  native ? "Ringbahn · native station structures v408" : "Ringbahn · drawn station structures v408";

// A committed transaction can be checked on every frame. Resolve its staging
// group once. Also restore a cached group if rollback follows scene detachment.
const hidden = [new WeakMap<Object3D, Object3D>(), new WeakMap<Object3D, Object3D>()];
export function setRingOpeningV408(legacy: Object3D, native: boolean, visible: boolean): void {
  const cache = hidden[Number(native)];
  const previous = cache.get(legacy);
  if (visible) {
    if (previous) previous.visible = true;
    cache.delete(legacy);
    return;
  }
  if (previous) {
    previous.visible = false;
    return;
  }
  const group = legacy.getObjectByName(ringOpeningNameV408(native));
  if (group) {
    group.visible = false;
    cache.set(legacy, group);
  }
}
