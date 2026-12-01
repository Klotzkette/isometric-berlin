import { describe, expect, test } from "bun:test";
import { Color, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Raycaster, Vector3 } from "three";
import {
  createDistantBuildingShells, createIsometricCity, setIsoNightPresentation,
  ROOF_GABLED, ROOF_HIPPED, ROOF_SHED, ROOF_TENT,
  type PrismBuilding, type PrismPayload, PRISM_SUPPRESSED_IDS,
} from "../src/IsometricCityWorld";
import { deserializeTransferredObject3D, serializeObject3DForTransfer } from "../src/transferableObject3D";
import { resolveHumboldthafenPrism } from "../src/humboldthafenCourtyardProfile";
import { potsdamerPanoramaMaterialFor } from "../src/potsdamerPanoramaPalette";
import { HUMBOLDTHAFEN_BUILDING_IDS } from "../src/HumboldthafenBuildings";
import { ALT_MITTE_V169_PRISM_IDS } from "../src/altMitteV169Ownership";
import { NATIONALGALERIE_V183_IDS } from "../src/neueNationalgalerieV183Profile";
import stationDetailsV192 from "../src/data/stationDetailsV192.json";
import centralCorrection from "../src/data/centralSitesV200Correction.json";
import centralReplacement from "../src/data/centralSitesV200Replacement.json";
import bendlerblock from "../src/data/bendlerblockV202Evidence.json";
import panorama from "../src/pergamonPanoramaV202Source.json";
import uraniaV206 from "../../../geo_data/regierungsviertel/urania-arc-v206-source.json";
import { laterPrismOwnersV272 } from "./helpers/laterPrismOwnersV272";
import weltkugelV281 from "../src/data/weltkugelV281Ownership.json";
import { hasCityWestFrontV379 } from "../src/cityWestFrontsV379";
import { GATE_COLONNADE_PRISMS_V374 } from "../src/BrandenburgGatehouseSourceV374";
import { isMehringplatzPrismV383 } from "../src/mehringplatzOwnersV383";
import { replacesStelePrism } from "../src/stelenfeldSiteV385";
import { isFritzArenaPrismV390 } from "../src/fritzArenaOwnershipV390";
import { isRitzCanopyV385 } from "../src/ritzCanopyProfileV385";
import { isWeltkugelSourceV281 } from "../src/weltkugelV281Ownership";

const source = await Bun.file(new URL("../public/mesh/regierungsviertel/lod2-prisms.json", import.meta.url)).json() as PrismPayload;
const fixture = (changes: Partial<PrismBuilding> = {}): PrismBuilding => ({
  id: "envelope-fixture", class: 0, y0_dm: 37, h_dm: 200, roof: 1000,
  ring: [[20000, 20000], [20200, 20000], [20200, 20100], [20000, 20100]], ...changes,
});
function build(building: PrismBuilding): [Group, Mesh] {
  const group = createDistantBuildingShells(source, [building]);
  group.updateMatrixWorld(true);
  return [group, group.children[0] as Mesh];
}
function roofAt(mesh: Mesh, x: number, z: number): number | undefined {
  return new Raycaster(new Vector3(x, 500, z), new Vector3(0, -1, 0)).intersectObject(mesh, false)[0]?.point.y;
}
function bytes(mesh: Mesh): number {
  return Object.values(mesh.geometry.attributes).reduce((total, attribute) => total + attribute.array.byteLength, 0)
    + (mesh.geometry.index?.array.byteLength ?? 0);
}

describe("complete distant building source envelopes", () => {
  test("keeps concave outlines, open courtyards and exact height instead of enclosing boxes", () => {
    const [group, mesh] = build(fixture({
      ring: [[20000, 20000], [20200, 20000], [20200, 20050], [20060, 20050], [20060, 20150], [20000, 20150]],
      holes: [[[20010, 20070], [20040, 20070], [20040, 20110], [20010, 20110]]],
    }));
    expect(group.userData.openCourtyardCount).toBe(1);
    expect(roofAt(mesh, 2010, 2010)).toBeUndefined();
    expect(roofAt(mesh, 2002, 2009)).toBeUndefined();
    expect(roofAt(mesh, 2005, 2009)).toBeCloseTo(23.7, 5);
    expect(roofAt(mesh, 2015, 2002)).toBeCloseTo(23.7, 5);
    expect(mesh.geometry.boundingBox!.min.y).toBeCloseTo(3.7, 5);
    expect(mesh.geometry.boundingBox!.max.y).toBeCloseTo(23.7, 5);
  });

  test("colors roof separately and keeps isometric wall directions before detail arrives", () => {
    const [, mesh] = build(fixture({ id: "AOI6FuOL" }));
    const normals = mesh.geometry.getAttribute("normal"), colors = mesh.geometry.getAttribute("color");
    const directions = new Map<string, Color>();
    for (let i = 0; i < colors.count; i += 1) directions.set(
      [normals.getX(i), normals.getY(i), normals.getZ(i)].join(),
      new Color().setRGB(colors.getX(i), colors.getY(i), colors.getZ(i)));
    expect(directions.size).toBe(5);
    expect(directions.get("0,0,1")!.r).not.toBe(directions.get("0,0,-1")!.r);
    expect(directions.get("1,0,0")!.r).not.toBe(directions.get("-1,0,0")!.r);
    const wall = directions.get("1,0,0")!, roof = directions.get("0,1,0")!;
    expect(wall.r).toBeGreaterThan(wall.b * 2);
    const expectedRoof = new Color(potsdamerPanoramaMaterialFor("AOI6FuOL")!.roof);
    expect(roof.r).toBeCloseTo(expectedRoof.r, 2);
    expect(roof.g).toBeCloseTo(expectedRoof.g, 2);
    expect(roof.b).toBeCloseTo(expectedRoof.b, 2);
    expect((mesh.material as MeshBasicMaterial).vertexColors).toBeTrue();
    expect(normals.array).toBeInstanceOf(Int8Array);
  });

  for (const roof of [ROOF_GABLED, ROOF_HIPPED, ROOF_SHED, ROOF_TENT]) {
    test(`roof code ${roof} preserves the detailed pass ridge and eave silhouette`, () => {
      const building = fixture({ roof });
      const [group, mesh] = build(building);
      expect(group.userData.pitchedRoofCount).toBe(1);
      expect(mesh.geometry.boundingBox!.max.y).toBeCloseTo(23.7, 5);
      const full = createIsometricCity(source, null, null, null, { buildings: [building], includeContext: false });
      const body = full.getObjectByName("LoD2 prism buildings") as Mesh;
      full.updateMatrixWorld(true);
      for (const [x, z] of [[2002, 2002], [2010, 2005], [2018, 2008]]) {
        // Legacy source-code roofs contain mixed winding. Ray both sides here
        // to compare the geometric roof planes, not that old rasterisation flaw.
        (body.material as MeshBasicMaterial).side = 2;
        expect(roofAt(mesh, x, z)).toBeCloseTo(roofAt(body, x, z)!, 4);
      }
    });
  }

  test("does not cover a mapped courtyard with a fitted pitched rectangle", () => {
    const [group, mesh] = build(fixture({ roof: ROOF_GABLED,
      holes: [[[20080, 20030], [20120, 20030], [20120, 20070], [20080, 20070]]],
    }));
    expect(group.userData.pitchedRoofCount).toBe(0);
    expect(roofAt(mesh, 2010, 2005)).toBeUndefined();
  });

  test("real harbour courts and source footprint corners survive the initial envelope", () => {
    const courtyards = source.buildings.filter(b => HUMBOLDTHAFEN_BUILDING_IDS.has(b.id))
      .map(resolveHumboldthafenPrism).filter(b => b.holes?.length);
    expect(courtyards.length).toBeGreaterThan(0);
    for (const courtyard of courtyards) {
      const [group, mesh] = build(courtyard);
      expect(group.userData.openCourtyardCount).toBe(courtyard.holes!.length);
      const positions = mesh.geometry.getAttribute("position");
      for (const [x, z] of courtyard.ring) {
        let represented = false;
        for (let i = 0; i < positions.count; i += 1) {
          if (Math.abs(positions.getX(i) - x / 10) < .001 && Math.abs(positions.getZ(i) - z / 10) < .001) { represented = true; break; }
        }
        expect(represented).toBeTrue();
      }
    }
  });

  test("mode switches and worker transfer preserve nonwhite colored vertices", () => {
    const [group, mesh] = build(fixture({ id: "AOI6FuOL" }));
    const before = Array.from(mesh.geometry.getAttribute("color").array);
    for (const mode of ["night", "snowstorm", "schwellenraum", "day"] as const) {
      setIsoNightPresentation(group, mode === "night", true, mode);
      expect((mesh.material as MeshBasicMaterial).vertexColors).toBeTrue();
      expect(Array.from(mesh.geometry.getAttribute("color").array)).toEqual(before);
    }
    expect(mesh.userData.nightMaterial).toBeInstanceOf(MeshStandardMaterial);
    const packed = serializeObject3DForTransfer(group);
    const restored = deserializeTransferredObject3D(structuredClone(packed.object, { transfer: packed.transfers })) as Group;
    const restoredMesh = restored.children[0] as Mesh;
    expect(Array.from(restoredMesh.geometry.getAttribute("color").array)).toEqual(before);
    expect(restoredMesh.geometry.getAttribute("color").normalized).toBeTrue();
    expect(restoredMesh.geometry.getAttribute("normal").normalized).toBeTrue();
    expect((restoredMesh.material as MeshBasicMaterial).vertexColors).toBeTrue();
  });

  test("complete committed city stays in a bounded compact envelope budget", () => {
    let retained = 0, vertices = 0, triangles = 0, visible = 0, courtyards = 0;
    for (let start = 0; start < source.buildings.length; start += 240) {
      const buildings = source.buildings.slice(start, start + 240);
      const group = createDistantBuildingShells(source, buildings);
      const expected = group.userData.visibleBuildingCount ? ["LoD2 distant building shells"] : [];
      if (buildings.some(isRitzCanopyV385)) expected.push("The Ritz-Carlton · freitragendes Vordach (DEBE01YYK0003V2X)");
      const frontOwners = buildings.filter(building => hasCityWestFrontV379(building.id)).map(building => building.id);
      if (frontOwners.length) {
        expected.push("City West · fotografierte Fassaden");
        expect(group.getObjectByName("City West · fotografierte Fassaden")?.userData.cityWestFrontOwnersV379).toEqual(frontOwners);
      }
      expect(group.children.map(child => child.name).sort()).toEqual(expected.sort());
      visible += group.userData.visibleBuildingCount; courtyards += group.userData.openCourtyardCount;
      for (const mesh of group.children as Mesh[]) {
        retained += bytes(mesh); vertices += mesh.geometry.getAttribute("position").count;
        triangles += (mesh.geometry.index?.count ?? mesh.geometry.getAttribute("position").count) / 3;
        mesh.geometry.dispose();
      }
    }
    // Alt-Mitte's 5,427 prior generic owners now live in its complete source
    // packets. v183 additionally transfers exactly eight Nationalgalerie
    // envelopes to the open hall model. Neither transfer deletes source parts.
    expect(source.buildings).toHaveLength(29_818);
    const altMitteOwners = source.buildings.filter(b => ALT_MITTE_V169_PRISM_IDS.has(b.id));
    const galleryOwners = source.buildings.filter(b => NATIONALGALERIE_V183_IDS.has(b.id));
    expect(altMitteOwners).toHaveLength(5_427);
    expect(galleryOwners).toHaveLength(8);
    // Preserve the b8dfab9 baseline rather than accepting a lower city count:
    // one v192 Zoo canopy and exactly six documented v200 owners now have
    // complete source replacements (the station itself is underground).
    // v202 additionally transfers exactly nine Bendlerblock owners and the
    // Panorama owner; add them back to the same frozen baseline, not a lower count.
    // v206 transfers only the independently retained coarse Urania owner.
    const laterOwners = [stationDetailsV192.zoo.legacyPrism,
      centralCorrection.retainedPrism, ...centralReplacement.replacements.map(p => p.legacyPrism),
      ...bendlerblock.previousOwners, panorama.previous_display_prism, uraniaV206.legacyReplacement.prismRecord];
    expect(laterOwners.map(p => p.id).sort()).toEqual([
      stationDetailsV192.zoo.legacyPrism.id, "98956069", "-5759915", "80339718", "86993630", "86993613", "86993634",
      "-7903504", "velffOVN", "eTv6rMSm", "lSPuB8DI", "dT0GhZDa", "8ITOvSLQ", "mdWef52O", "OcEXDDwu", "w0KNc7fU", "35493631", "11687794",
    ].sort());
    expect(new Set(laterOwners.map(p => p.id)).size).toBe(18);
    // v237/v238/v246/v260 and v272 now own these exact source envelopes.
    // Add their receipts, preserving the historical city total below.
    const allLaterOwners = [...laterOwners, ...laterPrismOwnersV272(source)];
    for (const owner of allLaterOwners) {
      expect(source.buildings.filter(p => p.id === owner.id)).toEqual([owner]);
      expect(ALT_MITTE_V169_PRISM_IDS.has(owner.id)).toBe(false);
      expect(NATIONALGALERIE_V183_IDS.has(owner.id)).toBe(false);
      expect(PRISM_SUPPRESSED_IDS.has(owner.id)).toBe(true);
      expect(createDistantBuildingShells(source, [owner]).userData.visibleBuildingCount).toBe(0);
      // Geometry-equivalent foreign IDs still render: no area-wide suppression.
      const control = createDistantBuildingShells(source, [{ ...owner, id: `control-${owner.id}` }]);
      expect(control.userData.visibleBuildingCount).toBe(1);
      for (const child of control.children) if (child instanceof Mesh) child.geometry.dispose();
    }
    // v281 owns exactly the old mapped fountain prism. Its complete source
    // record remains retained; a changed record or foreign ID still renders.
    const fountainOwners = source.buildings.filter(isWeltkugelSourceV281);
    expect(fountainOwners).toEqual(weltkugelV281.previousPrisms);
    expect(fountainOwners.map(p => p.id)).toEqual(["20866116"]);
    expect(fountainOwners[0].holes ?? []).toHaveLength(0);
    for (const owner of fountainOwners) {
      const owned = createDistantBuildingShells(source, [owner]);
      expect(owned.userData.visibleBuildingCount).toBe(0);
      for (const candidate of [{ ...owner, id: `control-${owner.id}` },
        { ...owner, ring: owner.ring.map((p, i) => i ? p : [p[0] + 1, p[1]] as [number, number]) }]) {
        expect(isWeltkugelSourceV281(candidate)).toBe(false);
        const control = createDistantBuildingShells(source, [candidate]);
        expect(control.userData.visibleBuildingCount).toBe(1);
        for (const child of control.children) if (child instanceof Mesh) child.geometry.dispose();
      }
    }
    // These surveyed replacements now own the same source footprints as the
    // earlier distant envelopes. Two stelae already belonged to Alt-Mitte.
    const colonnades = new Set<string>(GATE_COLONNADE_PRISMS_V374);
    const colonnadeOwners = source.buildings.filter(b => colonnades.has(b.id));
    const arenaOwners = source.buildings.filter(isFritzArenaPrismV390);
    const mehringplatzOwners = source.buildings.filter(isMehringplatzPrismV383);
    const steleOwners = source.buildings.filter(replacesStelePrism);
    expect([colonnadeOwners.length, arenaOwners.length, mehringplatzOwners.length, steleOwners.length]).toEqual([9, 2, 5, 2601]);
    expect(steleOwners.filter(b => ALT_MITTE_V169_PRISM_IDS.has(b.id)).map(b => b.id).sort()).toEqual(["gOS1LQeK", "xMIcRZKx"]);
    const transferred = [...colonnadeOwners, ...arenaOwners, ...mehringplatzOwners, ...steleOwners.filter(b => !ALT_MITTE_V169_PRISM_IDS.has(b.id))];
    expect(new Set(transferred.map(b => b.id)).size).toBe(2615);
    expect(createDistantBuildingShells(source, transferred).userData.visibleBuildingCount).toBe(0);
    expect(visible + transferred.length + galleryOwners.length + allLaterOwners.length + fountainOwners.length).toBe(23_576);
    expect(visible + transferred.length + altMitteOwners.length + galleryOwners.length).toBeGreaterThan(28_000);
    // Other individually tested complete models also own source courtyards
    // (e.g. the parliament, Ministry and Moabit families).
    const dedicatedCourts = source.buildings.filter(b => PRISM_SUPPRESSED_IDS.has(b.id))
      .reduce((sum, b) => sum + (b.holes?.length ?? 0), 0);
    expect(courtyards + allLaterOwners.reduce((sum, owner) => sum + (owner.holes?.length ?? 0), 0)).toBe(496);
    expect(courtyards + dedicatedCourts).toBeGreaterThan(600);
    expect(retained).toBeLessThan(30 * 1024 * 1024);
    expect(vertices).toBeLessThan(1_300_000);
    expect(triangles).toBeLessThan(800_000);
  });
});

test("closed source rings keep the roof and courtyard indices of their open equivalents", () => {
  const ring = fixture().ring;
  const court = [[20030, 20020], [20080, 20020], [20080, 20060], [20030, 20060]];
  const [, open] = build(fixture({ring, holes: [court]}));
  const [, closed] = build(fixture({ring: [...ring, ring[0]], holes: [[...court, court[0]]]}));
  for (const name of ["position", "normal", "color"]) {
    expect(closed.geometry.getAttribute(name).array).toEqual(open.geometry.getAttribute(name).array);
  }
  expect(closed.geometry.index!.array).toEqual(open.geometry.index!.array);
  expect(closed.geometry.index!.array).toBeInstanceOf(Uint16Array);
});

test("district meshes widen before a drawn index reaches the WebGL restart value", () => {
  const building = fixture();
  const [, single] = build(building);
  const step = single.geometry.getAttribute("position").count;
  const smallCount = Math.floor(65535 / step);
  for (const count of [smallCount, smallCount + 1]) {
    const group = createDistantBuildingShells(source, Array(count).fill(building));
    const mesh = group.children[0] as Mesh;
    const words = mesh.geometry.index!.array;
    expect(words).toBeInstanceOf(count === smallCount ? Uint16Array : Uint32Array);
    const singleIndices = Array.from(single.geometry.index!.array);
    expect(words.length).toBe(singleIndices.length * count);
    expect(Array.from(words.slice(-singleIndices.length))).toEqual(singleIndices.map(i => i + (count - 1) * step));
    mesh.geometry.dispose();
  }
});
