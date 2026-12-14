import { expect, test } from 'bun:test';
import { BufferGeometry, LineBasicMaterial, LineSegments } from 'three';
import { assignStableInkRenderOrder, hasAuthoredOrStableInkRenderOrderV310, STABLE_INK_RENDER_ORDER_SPAN as span } from '../src/stableInkRenderOrderV310';

test('an unchanged layout can be reused only while its membership, private assignments and public ranks match', () => {
  const geometry = new BufferGeometry(), material = new LineBasicMaterial();
  const make = () => new LineSegments(geometry, material);
  const a = make(), b = make(), c = make();
  const lines = [b, a];
  const rank = (base: number, position: number, count: number) => base + span * position / (count + 1);
  try {
    assignStableInkRenderOrder(lines);
    assignStableInkRenderOrder(lines);
    expect([a.renderOrder, b.renderOrder]).toEqual([rank(0, 1, 2), rank(0, 2, 2)]);
    assignStableInkRenderOrder([a]);
    expect(a.renderOrder).toBe(rank(0, 1, 1));
    assignStableInkRenderOrder(lines);
    expect(a.renderOrder).toBe(rank(0, 1, 2));
    lines[1] = c;
    assignStableInkRenderOrder(lines);
    expect([b.renderOrder, c.renderOrder]).toEqual([rank(0, 1, 2), rank(0, 2, 2)]);
    b.renderOrder = 20;
    expect(hasAuthoredOrStableInkRenderOrderV310(b, 0)).toBeFalse();
    assignStableInkRenderOrder(lines);
    expect(hasAuthoredOrStableInkRenderOrderV310(b, 0)).toBeTrue();
    expect(b.renderOrder).toBe(rank(0, 1, 2));
    b.userData.stableInkBaseRenderOrder = 7;
    assignStableInkRenderOrder(lines);
    expect([b.renderOrder, c.renderOrder]).toEqual([rank(7, 1, 1), rank(0, 1, 1)]);
    expect(hasAuthoredOrStableInkRenderOrderV310(b, 7)).toBeFalse();
    lines.push(b);
    assignStableInkRenderOrder(lines);
    assignStableInkRenderOrder(lines);
    expect(b.renderOrder).toBe(rank(7, 2, 2));
    lines.pop();
    assignStableInkRenderOrder(lines);
    expect(b.renderOrder).toBe(rank(7, 1, 1));
  } finally { geometry.dispose(); material.dispose(); }
});
