import measured from "./data/marzahnFacadesV405.json";
import { createSurveyedBuildingFacadesV377, type FacadeCatalogV377 } from "./surveyedBuildingFacadesV377";
import type { SurroundingChunkGeometry } from "./SurroundingCityGeometry";

const walls: Record<string,Record<string,number[][]>> = measured;

/** In the two older clusters, add bands only on confirmed exposed wall pairs
 * with no existing panes. Positions and heights are measured, details inferred. */
export function attachMarzahnFacadesV405(entry: SurroundingChunkGeometry, id: string, native: boolean) {
  const key = (native ? "minecraft:" : "drawn:") + id;
  if (!Object.hasOwn(walls,key)) return;
  const profiles: FacadeCatalogV377["profiles"] = [];
  const plans = Object.entries(walls[key]).map(([owner,fronts]) => ({
    id: owner, owner,
    faces: fronts.map(([ax,az,bx,bz,low,high]) => {
      const rows = Math.max(1,Math.round((high-low-1.1)/2.8));
      const columns = Math.max(1,Math.round(Math.hypot(ax-bx,az-bz)/3.15));
      const loggia = columns>=4 && (high-low)>14;
      const profile = profiles.length;
      profiles.push([
        {kind:"window", x:[.015,.985], y:[.035,.986], columns, rows, fillX:loggia ? .72 : .6,
          fillY:.61, color:loggia ? 0x68828a : 0x748f98},
        {kind:"spandrel", x:[0,1], y:[0,.03], columns:1, rows:1, fillY:1, color:0x9c9887},
        {kind:"spandrel", x:[0,1], y:[.985,1], columns:1, rows:1, fillY:1, color:0xe9e1d2},
      ]);
      if (loggia) profiles[profile].push({
        kind:"spandrel", x:[.015,.985], y:[.035+.68*.951/rows,.986-.32*.951/rows],
        columns, rows:rows-1, fillX:.8, fillY:.17, color:owner.charCodeAt(15)%2 ? 0xc6a183 : 0x98b2ac,
      });
      return [ax,az,bx,bz,low,high,0,1,0,1,profile];
    }),
  }));
  const mesh = createSurveyedBuildingFacadesV377(id,native,entry.origin,
    new Set(entry.nav.buildings.map(b=>b.sourceId)), {profiles,tiles:{[key]:plans}});
  if (!mesh) return;
  mesh.name = "Marzahner Promenade und Helene-Weigel-Platz · Fenster und Brüstungen";
  entry.root.add(mesh);
  for (const attr of [...Object.values(mesh.geometry.attributes), mesh.geometry.index]) {
    if (!attr) continue;
    entry.geometryBytes += attr.array.byteLength;
    entry.bufferCount++;
  }
}
