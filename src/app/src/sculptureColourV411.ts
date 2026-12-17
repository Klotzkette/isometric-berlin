import type { BufferGeometry } from "three";
import { paintGeometry } from "./drawnKit";

// In the unlit daytime presentation two intersecting pieces of the same
// marble would otherwise read as one flat patch. Use the existing normals
// once, before the kit discards them. No runtime light, texture or new buffer.
export function paintCarvingV411(geometry:BufferGeometry, color:number) {
  const n = geometry.getAttribute("normal");
  paintGeometry(geometry,color);
  if (!n) return;
  const c = geometry.getAttribute("color").array;
  for (let i=0;i<n.count;i++) {
    const light = .81 + .31 * (.41*n.getX(i) + .87*n.getY(i) + .27*n.getZ(i));
    for (let k=i*3;k<i*3+3;k++) c[k] = Math.min(255,Math.round(c[k]*light));
  }
}
