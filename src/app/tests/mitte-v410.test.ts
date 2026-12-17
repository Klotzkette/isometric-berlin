import { expect, test } from "bun:test";
import { Box3, Group, InstancedMesh } from "three";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import { attachMitteV410, mitteHostsV410 } from "../src/mitteIndexV410";
import { mitteViewsV410 } from "../src/mitteViewsV410";
import { regionalPlaceOwnersV380, placesRequiringAllOwners } from "../src/openingSiteOwnerV379";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function empty(): SurroundingChunkGeometry {
  return {
    root: new Group(), origin: [18, 1, -12], geometryBytes: 0, bufferCount: 0,
    nav: { buildings: [], water: [], ground: [], groundY: 3 },
  };
}

test("all seven views require district geometry and their own finish before reveal", () => {
  expect(Object.keys(mitteViewsV410)).toHaveLength(7);
  const owners = new Set<string>();
  for (const [name, { target: [x,,z] }] of Object.entries(mitteViewsV410)) {
    const ids = regionalPlaceOwnersV380.get(name)!;
    expect(ids).toHaveLength(2);
    expect(placesRequiringAllOwners.has(name)).toBeTrue();
    expect(ids[0]).toBe(Math.floor(x / 512) + "_" + Math.floor(z / 512));
    const [west, north, east, south] = mitteHostsV410.find(h => h.id === ids[1])!.bounds;
    expect(west < x && x < east && north < z && z < south).toBeTrue();
    owners.add(ids[1]);
  }
  expect(owners.size).toBe(5);
});

test("cancelled and unrelated requests leave the world intact", async () => {
  const entry = empty(), ctrl = new AbortController();
  const task = attachMitteV410(entry, mitteHostsV410[0].id, false, ctrl.signal);
  ctrl.abort();
  await expect(task).rejects.toThrow();
  await attachMitteV410(entry, "constructor", false, ctrl.signal);
  expect(entry.geometryBytes).toBe(0);
  expect(entry.root.children).toHaveLength(0);
});

for (const native of [false, true]) test("V410 Mitte geometry, offsets and disposal " + (native ? "native" : "drawn"), async () => {
  let peak = 0, total = 0, boxes = 0;
  const counts = Array(16).fill(0);
  const { signal } = new AbortController();
  for (const { id, bounds: [x0, z0, x1, z1] } of mitteHostsV410) {
    const entry = empty();
    await attachMitteV410(entry, id, native, signal);
    const bytes = entry.geometryBytes;
    await attachMitteV410(entry, id, native, signal);
    expect(entry.geometryBytes).toBe(bytes);
    entry.root.position.set(...entry.origin);
    entry.root.updateMatrixWorld(true);
    const bounds = new Box3().setFromObject(entry.root);
    expect(bounds.min.x >= x0 && bounds.max.x <= x1 && bounds.min.z >= z0 && bounds.max.z <= z1).toBeTrue();
    expect(bytes).toBeGreaterThan(0);
    peak = Math.max(peak, bytes);
    total += bytes;
    const group = entry.root.getObjectByName("Spandauer Vorstadt · " + id)!;
    group.userData.roles.forEach((value: number, i: number) => counts[i] += value);
    expect(entry.nav.buildings).toHaveLength(0);
    expect(group.children).toHaveLength(1);
    const mesh = group.children[0] as InstancedMesh;
    boxes += mesh.count;
    expect(mesh.isInstancedMesh).toBeTrue();
    expect(mesh.userData.dayMaterial.vertexColors && mesh.userData.nightMaterial.vertexColors).toBeTrue();
    const matrices = mesh.instanceMatrix.array;
    expect(matrices.every(Number.isFinite)).toBeTrue();
    if (native) expect(matrices.every((n, i) => i % 16 !== 2 && i % 16 !== 8 || n === 0)).toBeTrue();
    let disposed = 0;
    mesh.geometry.addEventListener("dispose", () => disposed++);
    disposeSurroundingCityRoot(entry.root);
    expect(disposed).toBe(1);
  }
  expect(counts).toEqual([0,179,16,2,1,1,207,24,262,439,5,8,5,37,20,184]);
  expect(peak).toBeLessThan(800_000);
  console.log({ native, boxes, peak, total });
});
