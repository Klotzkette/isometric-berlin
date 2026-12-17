type Point = readonly [u:number,y:number];
type Cue = { ring: readonly Point[]; depth: number; color: number };

export function facadeCues(): Cue[] {
  const cues: Cue[] = [];
  const glass = 0x394a51, door = 0x293e3b, reveal = 0x74695e;
  const stone = 0xa99d89, edge = 0xc0b5a1, shade = 0x575047;
  const panel = (ring: readonly Point[], depth: number, color: number) => cues.push({ ring, depth, color });
  const rect = (left: number, bottom: number, right: number, top: number, depth: number, color: number) =>
    panel([[left, bottom], [right, bottom], [right, top], [left, top]], depth, color);
  const trace = (path: readonly Point[], width: number, depth: number, color: number) => {
    for (let i = 1; i < path.length; i++) {
      const [x, y] = path[i - 1], [u, v] = path[i];
      const l = Math.hypot(u - x, v - y);
      const a = -(v - y) * width / (2 * l), b = (u - x) * width / (2 * l);
      panel([[x + a, y + b], [x - a, y - b], [u - a, v - b], [u + a, v + b]], depth, color);
    }
  };
  const arch = (cx: number, spring: number, width: number, rise: number): Point[] => [
    [-1, 0], [-.94, .29], [-.83, .57], [-.60, .72], [-.31, .82], [0, 1],
    [.31, .82], [.60, .72], [.83, .57], [.94, .29], [1, 0],
  ].map(([u, y]) => [cx + u * width / 2, spring + y * rise]);
  const fill = (head: readonly Point[], bottom: number, depth: number, color: number) =>
    panel([[head[0][0], bottom], [head[head.length - 1][0], bottom], ...[...head].reverse()], depth, color);

  const greatHead = arch(0, 19.1, 9.10, 3.28);
  const glazedHead = arch(0, 18.85, 7.38, 2.86);
  fill(greatHead, 5.3, .12, reveal);
  fill(glazedHead, 10.95, .18, glass);
  trace([[-4.55, 5.4], ...greatHead, [4.55, 5.4]], .31, .48, stone);
  trace([[-3.69, 10.95], ...glazedHead, [3.69, 10.95]], .17, .37, edge);
  for (const u of [-2.46, -1.23, 0, 1.23, 2.46]) {
    const top = Math.abs(u) > 2 ? 21.02 : Math.abs(u) > 1 ? 21.28 : 21.67;
    rect(u - .10, 11.0, u + .10, top, .34, edge);
  }
  for (const y of [12.25, 13.55, 14.85, 16.15, 17.45])
    rect(-3.64, y, 3.64, y + .105, .30, 0x8d9188);
  for (const u of [-2.46, 0, 2.46]) {
    trace([[u - 1.16, 18.92], [u - .77, 18.02], [u, 17.57], [u + .77, 18.02],
      [u + 1.16, 18.92]], .18, .39, edge);
    trace([[u - 1.02, 17.34], [u - .40, 17.75], [u, 18.45], [u + .40, 17.75],
      [u + 1.02, 17.34]], .145, .38, stone);
  }

  // The projecting double portal has its own two smaller curtain arches.
  for (const u of [-1.80, 1.80]) {
    const portalHead = arch(u, 8.13, 3.22, 2.19);
    fill(portalHead, 5.29, .49, shade);
    rect(u - 1.02, 5.35, u + 1.02, 8.10, .53, door);
    rect(u - .055, 5.44, u + .055, 8.02, .61, 0x495754);
    trace([[u - 1.61, 5.35], ...portalHead, [u + 1.61, 5.35]], .22, .65, stone);
    trace(arch(u, 8.32, 2.60, 1.59), .11, .68, edge);
  }
  rect(-.26, 5.29, .26, 11.56, .76, stone);
  rect(-3.58, 10.73, 3.58, 11.11, .71, shade);
  for (let i = -3; i <= 3; i++)
    trace(arch(i * .97, 11.07, .90, .59), .12, .76, stone);

  // A separate low, multi-light window sits above the main curtain arch.
  const smallHead: Point[] = [[-2.47, 24.12], [-2.1, 24.23], [-1.51, 24.69], [-.87, 24.37],
    [0, 24.29], [.87, 24.37], [1.51, 24.69], [2.1, 24.23], [2.47, 24.12]];
  fill(smallHead, 22.97, .15, glass);
  trace([[-2.47, 22.97], ...smallHead, [2.47, 22.97]], .14, .31, stone);
  for (const u of [-1.54, -.78, 0, .78, 1.54])
    rect(u - .062, 23.0, u + .062, Math.abs(u) > 1 ? 24.53 : 24.28, .27, edge);
  rect(-2.56, 22.83, 2.56, 23.0, .38, shade);
  for (const u of [-3.75, 3.75]) {
    rect(u - .61, 23.03, u + .61, 25.67, .11, 0x958875);
    trace([[u - .61, 23.03], ...arch(u, 24.56, 1.22, .70), [u + .61, 23.03]], .16, .29, stone);
    rect(u - .69, 25.59, u + .69, 25.78, .42, shade);
  }

  // The photograph shows a small upright plaque beside the entrance.
  rect(4.88, 6.83, 5.26, 7.53, .19, 0xd2cbc0);
  trace([[4.99, 7.32], [5.08, 7.41], [5.08, 6.98]], .065, .22, shade);
  return cues;
}
