import { addBox, type Builder } from "./drawnKit";
import { RitzSurfacesV385 } from "./RitzSurfacesV385";
import {
  panoramaCamber, panoramaGlassColour, POTSDAMER_PANORAMA_ROOFS, potsdamerPanoramaRoofBoxes,
} from "./potsdamerPanoramaRoofs";

// Visible glass between the thin metal caps. End sections follow the same
// camber as the roof sheets. All surfaces join the existing static city batch.
function panelEdges(span: number, panels: number): number[] {
  const edges = [-span / 2];
  for (let i = 1; i < panels; i++) {
    const centre = span * (i / panels - .5);
    edges.push(centre - .06, centre + .06);
  }
  edges.push(span / 2);
  return edges;
}

export function appendPotsdamerAtriums(builder: Builder): void {
  const surface = new RitzSurfacesV385();
  const cap = 0xb7c4c6;
  for (const roof of POTSDAMER_PANORAMA_ROOFS) {
    const across = panelEdges(roof.width, 6), along = panelEdges(roof.depth, 8);
    const top = (u: number, v: number) => roof.point(u, v, panoramaCamber(u, roof.width) + .06);
    const front = along[0], back = along[along.length - 1];
    for (let i = 0; i + 1 < across.length; i++) {
      const left = across[i], right = across[i+1];
      const tone = panoramaGlassColour(Math.floor(i/2), 6);
      for (let j = 0; j + 1 < along.length; j++) {
        const a = along[j], b = along[j+1];
        surface.quad(top(left,a), top(left,b), top(right,b), top(right,a),
          i % 2 || j % 2 ? cap : tone);
      }
      const low = (u: number,v: number) => roof.point(u,v,panoramaCamber(u,roof.width) - .06);
      surface.quad(low(left,front),low(right,front),low(right,back),low(left,back),i % 2 ? cap : tone);
      surface.quad(top(left,front),top(right,front),roof.point(right,front,-.06),roof.point(left,front,-.06),
        i % 2 ? cap : tone);
      surface.quad(top(right,back),top(left,back),roof.point(left,back,-.06),roof.point(right,back,-.06),
        i % 2 ? cap : tone);
    }
  }
  builder.parts.push(surface.geometry());
  for (const part of potsdamerPanoramaRoofBoxes(false, false)) {
    addBox(builder, part.color, ...part.position, ...part.size, part.rotationY, false);
  }
}
