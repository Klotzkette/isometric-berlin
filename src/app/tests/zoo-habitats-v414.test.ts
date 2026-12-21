import { expect, test } from 'bun:test';
import { Group, InstancedMesh, Mesh, type Material } from 'three';
import { attachZooHabitatsV414, zooHabitatActorsV414 } from '../src/zooHabitatsV414';
import { createZooAnimalRuntimeV282, type ZooAnimalHandleV282 } from '../src/ZooAnimalsV282';
import { zooAnimalShapeV282 } from '../src/zooAnimalShapesV282';
import { prepareZooAnimalRouteV282, sampleZooAnimalPoseV282 } from '../src/zooAnimalMotionV282';
import type { SurroundingChunkGeometry } from '../src/SurroundingCityGeometry';
import { animalConvexHullV282, animalHullsTouchV282 } from './helpers/animalConvexContactV282';
import { zooAnimalChamferedBoxV282 } from '../src/zooAnimalShapesV282';
import rings from './fixtures/zooEnclosuresV414.json';

const chimp = 'zoo-west379--5_2', west = 'zoo-west379--4_2', east = 'outer187-20_3';
const actors = [west, east].flatMap(zooHabitatActorsV414);
function entry(): SurroundingChunkGeometry {
  return { root: new Group(), origin: [0, 0, 0], geometryBytes: 0, bufferCount: 0,
    nav: { groundY: 0, buildings: [], ground: [], water: [] } };
}

test('five additional animals stay inside their measured enclosure margins at all turns', () => {
  expect(new Set(actors.map(a => a.id)).size).toBe(5);
  for (const actor of actors) {
    const way = actor.id.split('-')[2];
    const polygon = rings.ways[way as keyof typeof rings.ways];
    const route = prepareZooAnimalRouteV282({ ...actor, animalId: actor.id, routeXZ: actor.routeXZ as [number, number][] });
    const radius = Math.max(...actor.shape.map(v => Math.hypot(Math.abs(v.x) + v.w / 2, Math.abs(v.z) + v.d / 2)));
    for (let k = 0; k < 128; k++) {
      const { x, z } = sampleZooAnimalPoseV282(route, k / 128 * route.periodSeconds,
        { x: 0, y: 0, z: 0, gait: 0, quarterTurn: 0 });
      let inside = false, clearance = Infinity;
      for (let j = 1; j < polygon.length; j++) {
        const [ax, az] = polygon[j - 1], [bx, bz] = polygon[j], dx = bx - ax, dz = bz - az;
        if ((az > z) !== (bz > z) && x < ax + dx * (z - az) / dz) inside = !inside;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
        clearance = Math.min(clearance, Math.hypot(x - ax - t * dx, z - az - t * dz));
      }
      expect(inside).toBe(true);
      // Include half a sample gap, the maximum stride and extra clearance.
      expect(clearance).toBeGreaterThan(radius + route.length / 256 + .5);
    }
  }
  expect(zooAnimalShapeV282('chimpanzee').filter(p => p.part === 'head').length).toBeGreaterThan(10);
});

test('both families stream only into three local owners and retire all motion together', () => {
  for (const native of [true, false]) {
    const runtime = createZooAnimalRuntimeV282();
    const resources = new Set<Material>();
    let bytes = 0;
    for (const id of [chimp, west, east, 'outer187-21_3']) {
      const e = entry();
      attachZooHabitatsV414(e, id, native);
      attachZooHabitatsV414(e, id, native);
      bytes += e.geometryBytes;
      runtime.register(e.root);
      let batches = 0;
      e.root.traverse(m => {
        if (!(m instanceof Mesh)) return;
        batches++;
        const h = m.parent?.userData.zooAnimalsV282 as ZooAnimalHandleV282 | undefined;
        if (h) {
          expect(h.native).toBe(native);
          const live = m instanceof InstancedMesh ? m.instanceMatrix.array : m.geometry.attributes.position.array;
          const initial = live.slice();
          h.update(2.4);
          expect(live[12]).not.toBe(initial[12]);
          h.update(0);
          expect(live).toEqual(initial);
          if (!native) {
            let start = 0;
            for (const actor of zooHabitatActorsV414(id)) {
              const hulls = actor.shape.map(v => {
                const count = ['body', 'head'].includes(v.part) ? zooAnimalChamferedBoxV282().indices.length : 36;
                const hull = animalConvexHullV282(m.geometry, start, count);
                start += count;
                return hull;
              });
              const seen = new Set([0]);
              for (const index of seen) hulls.forEach((v, j) => {
                if (!seen.has(j) && animalHullsTouchV282(hulls[index], v)) seen.add(j);
              });
              expect(seen.size).toBe(hulls.length);
            }
          }
        }
        if (m instanceof InstancedMesh) m.dispose();
        resources.add(m.userData.dayMaterial);
        resources.add(m.userData.nightMaterial);
        m.geometry.dispose();
      });
      expect(batches).toBe(id === chimp ? 1 : id === west || id === east ? 2 : 0);
    }
    expect(bytes).toBeLessThan(160_000);
    expect(runtime.size).toBe(2);
    runtime.dispose();
    expect(runtime.size).toBe(0);
    for (const mat of resources) mat.dispose();
  }
});
