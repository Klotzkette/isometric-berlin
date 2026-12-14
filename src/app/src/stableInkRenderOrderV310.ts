/** Exact renderer-authored ink order with a private source-identity witness. */
import type {BufferGeometry,LineBasicMaterial,LineSegments} from "three";
type InkLine = LineSegments<BufferGeometry, LineBasicMaterial>;
type Assignment = { id: number; authored: number; base: number; assigned: number };
const assignments = new WeakMap<LineSegments, Assignment>();
// These receipts contain numbers, so a previous layout cannot retain detached lines.
const lastLayout = new WeakMap<readonly InkLine[], Assignment[]>();
/**
 * Lock transparent ink to a deterministic order inside its authored layer.
 *
 * Three.js otherwise falls back to camera-space depth for objects sharing a
 * renderOrder. Nearly co-planar facade and roof lines can exchange places
 * while orbiting, changing blended pixels even though their geometry is
 * static. The tiny rank stays inside the original layer and is independent of
 * the camera; object ids are stable for the lifetime of the scene.
 */
export const STABLE_INK_RENDER_ORDER_SPAN = 1e-4;

export function assignStableInkRenderOrder(
  lines: readonly InkLine[],
): void {
  const previousLayout = lastLayout.get(lines);
  // Ordinary surface and building arrivals can leave all ink untouched. A
  // different list may have reranked a shared line since the last call.
  if (previousLayout?.length === lines.length) {
    let i = 0;
    for (; i < lines.length; i++) {
      const line = lines[i], proof = previousLayout[i];
      if (assignments.get(line) !== proof || line.id !== proof.id ||
          line.userData.stableInkBaseRenderOrder !== proof.base || line.renderOrder !== proof.assigned) break;
    }
    if (i === lines.length) return;
  }
  const layout = new Array<Assignment>(lines.length);
  const layers = new Map<number, InkLine[]>();
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const storedOrder = line.userData.stableInkBaseRenderOrder;
    const baseOrder =
      typeof storedOrder === "number" && Number.isFinite(storedOrder)
        ? storedOrder
        : Number.isFinite(line.renderOrder)
          ? line.renderOrder
          : 0;
    const previous = assignments.get(line);
    const proof = {
      id: line.id,
      authored: previous?.authored ?? (Number.isFinite(line.renderOrder) ? line.renderOrder : 0),
      base: baseOrder,
      assigned: line.renderOrder,
    };
    assignments.set(line, proof);
    layout[i] = proof;
    line.userData.stableInkBaseRenderOrder = baseOrder;
    const layer = layers.get(baseOrder) ?? [];
    layer.push(line);
    layers.set(baseOrder, layer);
  }
  for (const [baseOrder, layer] of layers) {
    layer.sort((left, right) => left.id - right.id);
    const denominator = layer.length + 1;
    layer.forEach((line, index) => {
      line.renderOrder =
        baseOrder + (STABLE_INK_RENDER_ORDER_SPAN * (index + 1)) / denominator;
      assignments.get(line)!.assigned = line.renderOrder;
    });
  }
  lastLayout.set(lines, layout);
}


/** A source's exact authored order or this real renderer's latest assignment.
 * Public userData and cloned labels never create a private rank witness. */
export function hasAuthoredOrStableInkRenderOrderV310(line:LineSegments,authored:number):boolean{
 const proof=assignments.get(line);
 if(proof)return proof.authored===authored&&proof.base===authored&&line.renderOrder===proof.assigned;
 return line.renderOrder===authored&&!Object.hasOwn(line.userData,"stableInkBaseRenderOrder");
}
