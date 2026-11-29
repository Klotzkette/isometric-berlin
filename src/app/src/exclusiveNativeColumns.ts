type SourcePrism = {
  id: string;
  ring: readonly (readonly number[])[];
  y0_dm: number;
  h_dm: number;
};

type ColumnReceipt = { row: readonly number[]; exclusiveFullCell: boolean };

/** Prepare the exact four-metre column receipts once per unpublished world.
 * The footprint bounds only reject impossible overlaps. Each site's original
 * intersection rule decides every remaining candidate, including edge crossings. */
export function prepareExclusiveNativeColumns<P extends SourcePrism>(
  prisms: readonly P[],
  receipts: readonly ColumnReceipt[],
  ownerIds: ReadonlySet<string>,
  touchesCell: (prism: P, x: number, z: number) => boolean,
) {
  const columns = receipts.filter(receipt => receipt.exclusiveFullCell);
  const minX = Math.min(...columns.map(c => c.row[0]));
  const maxX = Math.max(...columns.map(c => c.row[0]));
  const minZ = Math.min(...columns.map(c => c.row[1]));
  const maxZ = Math.max(...columns.map(c => c.row[1]));
  const neighbours: { prism: P; left: number; right: number; near: number; far: number }[] = [];
  for (const prism of prisms) {
    if (ownerIds.has(prism.id)) continue;
    let left = Infinity, right = -Infinity, near = Infinity, far = -Infinity;
    for (const [x, z] of prism.ring) {
      left = Math.min(left, x);
      right = Math.max(right, x);
      near = Math.min(near, z);
      far = Math.max(far, z);
    }
    // Source rings are in decimetres. Keep the entire closed cell here,
    // including a touching edge; the narrow phase retains its own tolerances.
    if (right < minX * 40 || left > (maxX + 1) * 40 || far < minZ * 40 || near > (maxZ + 1) * 40) continue;
    neighbours.push({ prism, left, right, near, far });
  }
  const admitted = new Set<string>();
  for (const { row } of columns) {
    const [x, z, bottom, top] = row;
    const blocked = neighbours.some(({ prism, left, right, near, far }) =>
      !(right < x * 40 || left > (x + 1) * 40 || far < z * 40 || near > (z + 1) * 40) &&
      prism.y0_dm < top && prism.y0_dm + prism.h_dm > bottom && touchesCell(prism, x, z));
    if (!blocked) admitted.add(row.join(','));
  }
  return (x: number, z: number, bottom: number, top: number, kind: number): boolean =>
    x >= minX && x <= maxX && z >= minZ && z <= maxZ && admitted.has(`${x},${z},${bottom},${top},${kind}`);
}
