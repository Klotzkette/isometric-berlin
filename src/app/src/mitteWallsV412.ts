import type { Mesh } from "three";
import { decodeBase64Bytes } from "./decodeBase64Bytes";
import { moabitHousesNavigationGuardV269 } from "./MoabitHousesV269";
import { surroundingPacketFingerprint } from "./surroundingPacketFingerprint";
import type { SurroundingCityChunk, SurroundingNavigation } from "./SurroundingCityGeometry";
import { createSurveyedBuildingFacadesV377, type FacadeCatalogV377 } from "./surveyedBuildingFacadesV377";
import receipts from "./data/mitteWallsV412.json";

type Receipt = [number, number, number[], string];
const plans = receipts as unknown as Record<string, Receipt>;
const glazing = [0x69818c, 0x7d9191, 0x657980, 0x728996];

/** Four bytes address a source building and one oriented edge of its own ring.
 * Both triangles were certified against the original city mesh, independently
 * for each family. Never use a smooth footprint to decorate a native staircase.
 * A mismatched receipt leaves the underlying packet as it was. */
export function* mitteWallsV412(
  id: string, native: boolean, chunk: SurroundingCityChunk, resident: SurroundingNavigation,
): Generator<void, Mesh | undefined> {
  const key = (native ? "minecraft:" : "drawn:") + id;
  const receipt = plans[key], part = chunk.meshes[0];
  if (!receipt || part?.kind !== "city" || part.colorType === "u16linear" ||
      chunk.origin.some((value, i) => value !== receipt[2][i]) ||
      (yield* surroundingPacketFingerprint(part)) !== receipt[0] ||
      (yield* moabitHousesNavigationGuardV269(chunk.nav)) !== receipt[1]) return;
  const bytes = decodeBase64Bytes(receipt[3]);
  if (!bytes.length || bytes.length % 4 || bytes.length > 384 * 4) return;
  const spans = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const owners = new Set(resident.buildings.map(building => building.sourceId));
  const profiles: FacadeCatalogV377["profiles"] = [];
  const rows: FacadeCatalogV377["tiles"][string] = [];
  const [ox, , oz] = chunk.origin;
  let previous = -1, tint = 0;
  for (let at = 0; at < spans.byteLength; at += 4) {
    if (at && at % 256 === 0) yield;
    const owner = spans.getUint16(at, true), edge = spans.getInt16(at + 2, true);
    const building = chunk.nav.buildings[owner];
    if (!building || !edge || Math.abs(edge) > building.ring.length || owner < previous) return;
    const { ring, sourceId } = building;
    if (!owners.has(sourceId)) continue;
    if (owner !== previous) {
      rows.push({ id: sourceId, owner: sourceId, faces: [] });
      previous = owner;
      // The glass tints and spacing are estimates. Keep a single treatment
      // per source, including where a house is split across packet seams.
      let seed = 0;
      for (let i = 0; i < sourceId.length; i++) seed = (seed * 31 + sourceId.charCodeAt(i)) | 0;
      tint = seed & 3;
    }
    const i = Math.abs(edge) - 1, j = (i + 1) % ring.length;
    const [ax, az] = ring[edge > 0 ? i : j], [bx, bz] = ring[edge > 0 ? j : i];
    const width = Math.hypot(bx - ax, bz - az);
    const low = chunk.nav.groundY + (building.groundOffset ?? 0) + building.minHeight;
    const height = building.height - building.minHeight;
    if (width < 4 || width > 85 || height < 6 || height > 42 || (native && ax !== bx && az !== bz)) return;
    // Leave the entrance level and roof edge free. One quad and the existing
    // distance-filtered jamb/recess/sill material cover the whole upper storey grid.
    const inset = .38 / width;
    const columns = Math.max(1, Math.round((width - .76) / (native ? 4 : 3.05 + tint * .18)));
    const floors = Math.max(1, Math.round((height - 3.35) / (native ? 4 : 3.35)));
    const profile = profiles.length;
    profiles.push([{ kind: "window", x: [inset, 1 - inset], y: [3 / height, 1 - .35 / height],
      columns, rows: floors, color: glazing[tint], fillX: native ? .46 : .47 + .025 * tint, fillY: .56 }]);
    rows[rows.length - 1].faces.push([ox + ax, oz + az, ox + bx, oz + bz, low, low + height, 0, 1, 0, 1, profile]);
  }
  const mesh = createSurveyedBuildingFacadesV377(id, native, chunk.origin, owners, { profiles, tiles: { [key]: rows } });
  if (mesh) {
    mesh.name = "Mitte exposed upper walls v412";
    mesh.userData.mitteWallOwnersV412 = mesh.userData.facadeOwnersV377;
    delete mesh.userData.facadeOwnersV377;
  }
  return mesh;
}
