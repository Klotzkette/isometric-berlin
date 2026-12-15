import { createHash } from "node:crypto";
import { encodeSurveyFieldV383 } from "./losslessSurveyFieldsV383";
import type { PackedSurveyMeshes, SurveyMeshRows, SurveyRow } from "./src/losslessSurveyFieldV383";

// Only these exact packets have the surveyed six-byte positions, byte normals,
// and 16/32-bit indices. Other revisions use the existing general transform.
const sources = new Map([
  ["data/railTerrainContactApproachV309.json", "8d4193a32cb569a9c76a30e4185dbc90a1cb522a4d871d7a2723999e4264b103"],
  ["data/zooWestV379Tiles/drawn_-5_2.json", "8db2cf590f9a0e2c08d282304b1caf0ad7e2e2db70cc1cee408add66ac1dd687"],
  ["data/zooWestV379Tiles/drawn_-5_1.json", "d43b7a1c708483a17488e30b8c40084c2cbfdf0d62c3233ba8397cedc2512b65"],
  ["data/zooWestV379Tiles/drawn_-4_2.json", "e451066337c0407b75cb406e3a276b5f67f86ca1e1f268bc2902545f41a00f00"],
  ["data/zooWestV379Tiles/native_-5_2.json", "e6fc3e1955ce9fd2af235a634ce64f5e7003810f9917c7b8605c7cc4301c7d5c"],
  ["data/zooWestV379Tiles/native_-5_1.json", "a652b6a8822441d86aa1ba44d2b5ee4c4aa931203f29c4192f135141473765ca"],
  ["data/zooWestV379Tiles/native_-4_2.json", "59d689966a379a75c59f990f39a65a808dd2428a602210ee8dcad722e1972f0e"],
]);

/** Byte lanes share the existing field decoder and its 4 MB temporary limit.
 * Keep the original attribute string whenever its packet would be larger. */
export function packSurveyMeshes(
  path: string, source: string, meshes: SurveyMeshRows,
): PackedSurveyMeshes | undefined {
  const digest = sources.get(path);
  if (!digest || createHash("sha256").update(source).digest("hex") !== digest) return;
  const rail = Array.isArray(meshes);
  function pack(row: SurveyRow) {
    const result: SurveyRow = { ...row };
    for (const key of ["positions", "normals", "colors", "indices"] as const) {
      const field = row[key];
      if (typeof field !== "string") continue;
      const width = key === "positions" || (key === "colors" && rail) ? 6 :
        key === "indices" ? 4 : 3;
      const encoded = encodeSurveyFieldV383(field, [width, key === "positions" || key === "indices"]);
      if (encoded) result[key] = encoded;
    }
    return result;
  }
  const meshRows = rail ? meshes.map(pack) :
    Object.fromEntries(Object.entries(meshes).map(([name, row]) => [name, pack(row)]));
  return { meshRows };
}
