import { expect, test } from 'bun:test';
import { zooHabitatActorsV414 } from '../src/zooHabitatsV414';
import { zooAnimalShapeV282, type ZooAnimalBoxV282 } from '../src/zooAnimalShapesV282';

// Coincident outward faces of differently coloured, overlapping boxes can
// shimmer. Shared edges and adjoining opposite-facing surfaces are fine.
function conflicts(shape: readonly ZooAnimalBoxV282[]) {
  const issues: string[] = [];
  const xyz = ['x', 'y', 'z'] as const, size = ['w', 'h', 'd'] as const;
  shape.forEach((a, i) => {
    for (let j = 0; j < i; j++) {
      const b = shape[j];
      if (a.color === b.color) continue;
      xyz.forEach((axis, k) => {
        const extent = size[k];
        if (xyz.some((other, n) => n !== k &&
          Math.abs(a[other] - b[other]) >= (a[size[n]] + b[size[n]]) / 2 - .0001)) return;
        for (const sign of [-1, 1]) {
          const plane = a[axis] + sign * a[extent] / 2;
          const other = b[axis] + sign * b[extent] / 2;
          if (Math.abs(plane - other) < .0005) issues.push(`${a.part}[${i}] / ${b.part}[${j}] ${axis} ${sign}`);
        }
      });
    }
  });
  return issues;
}

test('the anteater plume has no competing side faces at its broadest point', () => {
  const actor = zooHabitatActorsV414('zoo-west379--4_2').find(a => a.id.includes('anteater'))!;
  const plume = actor.shape.filter(v => v.part === 'tail');
  expect(plume.length).toBeGreaterThan(4);
  expect(conflicts(plume)).toEqual([]);
});

test('the four new silhouettes have no overlapping, differently coloured rest-pose faces', () => {
  for (const tile of ['zoo-west379--4_2', 'outer187-20_3']) {
    for (const actor of zooHabitatActorsV414(tile)) expect(conflicts(actor.shape)).toEqual([]);
  }
  expect(conflicts(zooAnimalShapeV282('chimpanzee'))).toEqual([]);
});
