import { expect, test } from 'bun:test';
import { prepareExclusiveNativeColumns } from '../src/exclusiveNativeColumns';

test('broad phase keeps enclosed cells and edge crossings and consults exact owners only once', () => {
  const x = -10, z = -3;
  const columns = [
    { row: [x, z, 5, 95, 3], exclusiveFullCell: true },
    { row: [x, z, 100, 200, 3], exclusiveFullCell: true },
    { row: [x + 1, z, 5, 95, 3], exclusiveFullCell: false },
  ];
  const prism = (id: string, x0: number, x1: number, z0: number, z1: number) => ({
    id, y0_dm: 5, h_dm: 90, ring: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]],
  });
  const neighbourhood = [
    prism('city', 1200, 1210, -120, -80),
    prism('verified owner', -450, -310, -150, -60),
    prism('enclosing courtyard', -450, -310, -150, -60),
    prism('thin crossing', -500, -300, -119, -118),
  ];
  const inspected: string[] = [];
  const admitted = prepareExclusiveNativeColumns(neighbourhood, columns, new Set(['verified owner']), p => {
    inspected.push(p.id);
    return p.id === 'thin crossing';
  });
  expect(admitted(x, z, 5, 95, 3)).toBe(false);
  expect(admitted(x, z, 100, 200, 3)).toBe(true);
  expect(admitted(x, z, 100, 200, 4)).toBe(false);
  expect(admitted(x + 1, z, 5, 95, 3)).toBe(false);
  expect(admitted(x, z, 5, 95, 3)).toBe(false);
  expect(inspected).toEqual(['enclosing courtyard', 'thin crossing']);
});
