import { expect, test } from "bun:test";
import { createCityFrameSubmission } from "../src/cityFrameSubmission";

function driver() {
  let now = 0, result = 0x911b, created = 0, flushed = 0;
  const deleted: WebGLSync[] = [], waits: number[][] = [];
  const gl = {
    ALREADY_SIGNALED: 0x911a, TIMEOUT_EXPIRED: 0x911b, CONDITION_SATISFIED: 0x911c,
    WAIT_FAILED: 0x911d, SYNC_GPU_COMMANDS_COMPLETE: 0x9117,
    fenceSync(condition: number, flags: number): WebGLSync | null {
      expect([condition, flags]).toEqual([0x9117, 0]);
      return { id: ++created } as WebGLSync;
    },
    clientWaitSync(_fence: WebGLSync, flags: number, timeout: number) {
      waits.push([flags, timeout]);
      return result;
    },
    deleteSync(fence: WebGLSync) { deleted.push(fence); },
    flush() { flushed++; },
  };
  const gate = createCityFrameSubmission(gl as unknown as WebGL2RenderingContext, () => now);
  return { gl, gate, deleted, waits, setResult(value: number) { result = value; },
    advance(ms: number) { now += ms; }, totals: () => [created, flushed] };
}

test("one city frame reserves the GPU while the newest camera waits, ahead of speculative uploads", () => {
  const d = driver(), {gate, gl} = d;
  expect(gate.deferPresentation()).toBe(false);
  gate.submitted();
  gate.submitted();
  expect(d.totals()).toEqual([1, 1]);
  expect(gate.deferWarmup()).toBe(true);
  expect(gate.deferPresentation()).toBe(true);
  d.setResult(gl.CONDITION_SATISFIED);
  expect(gate.deferWarmup()).toBe(true);
  expect(gate.deferPresentation()).toBe(false);
  expect(d.deleted).toHaveLength(1);
  gate.submitted();
  d.setResult(gl.ALREADY_SIGNALED);
  expect(gate.deferWarmup()).toBe(false);
  expect(d.deleted).toHaveLength(2);
  expect(d.waits.every(([flags,timeout]) => flags === 0 && timeout === 0)).toBe(true);
});

test("loss, hidden tabs and disposal release queued work once; a restored context accepts the next full view", () => {
  const d = driver(); d.gate.submitted();
  expect(d.gate.deferPresentation()).toBe(true);
  d.gate.reset(); d.gate.reset();
  expect(d.deleted).toHaveLength(1);
  expect(d.gate.deferWarmup()).toBe(false);
  expect(d.gate.deferPresentation()).toBe(false);
  d.gate.submitted();
  expect(d.totals()).toEqual([2, 2]);
});

test("a real camera change may use one reserve while the original slow fence stays owned", () => {
  const d = driver();
  d.gate.submitted();
  d.advance(249);
  expect(d.gate.deferPresentation(true)).toBe(true);
  d.advance(1);
  expect(d.gate.deferPresentation(true)).toBe(false);
  d.gate.submitted();
  d.gate.submitted();
  expect(d.totals()).toEqual([2, 2]);
  d.advance(16_000);
  expect(d.gate.deferWarmup()).toBe(true);
  expect(d.gate.deferPresentation(true)).toBe(true);
  expect(d.gate.deferPresentation(false)).toBe(true);
  expect(d.deleted).toHaveLength(0);
  d.setResult(d.gl.CONDITION_SATISFIED);
  expect(d.gate.deferPresentation(true)).toBe(false);
  expect(d.deleted).toHaveLength(2);
});

test("unavailable fences and driver errors allow ordinary rendering", () => {
  const missing = createCityFrameSubmission({} as WebGL2RenderingContext);
  missing.submitted(); expect(missing.deferPresentation()).toBe(false); missing.reset();
  for (const mode of ["null", "insert", "wait", "failed", "unknown", "flush"]) {
    const d = driver();
    if (mode === "null") d.gl.fenceSync = () => null;
    if (mode === "insert") d.gl.fenceSync = () => { throw new Error(); };
    if (mode === "flush") d.gl.flush = () => { throw new Error(); };
    if (mode === "wait") d.gl.clientWaitSync = () => { throw new Error(); };
    if (mode === "failed") d.setResult(d.gl.WAIT_FAILED);
    if (mode === "unknown") d.setResult(-1);
    d.gate.submitted();
    expect(d.gate.deferPresentation()).toBe(false);
    const released = d.deleted.length, totals = d.totals();
    d.gate.submitted();
    expect(d.totals()).toEqual(totals);
    expect(d.gate.deferWarmup()).toBe(false);
    d.gate.reset(); expect(d.deleted).toHaveLength(released);
  }
});

test("a 45-second GPU coalesces passive changes and presents the newest pending detail", () => {
  const d = driver();
  const shown: number[][] = [];
  let nextCompletion = 45_000;
  for (let t = 0; t <= 120_000; t += 100) {
    if (t) d.advance(100);
    d.setResult(t === nextCompletion ? d.gl.CONDITION_SATISFIED : d.gl.TIMEOUT_EXPIRED);
    if (d.gate.deferPresentation()) continue;
    shown.push([t, Math.floor(t / 12_000)]);
    d.gate.submitted();
    nextCompletion = t + 45_000;
  }
  expect(shown).toEqual([[0, 0], [45_000, 3], [90_000, 7]]);
  expect(d.deleted).toHaveLength(2);
});

test("after overlapping navigation, an acknowledged oldest fence lets the newest requested pose through", () => {
  const d = driver();
  d.gate.submitted();
  d.advance(300);
  expect(d.gate.deferPresentation(true)).toBe(false);
  d.gate.submitted();
  const shownPoses = [1, 2];
  function request(pose: number) {
    if (!d.gate.deferPresentation(true)) {
      shownPoses.push(pose);
      d.gate.submitted();
    }
  }
  for (let t = 400; t < 45_000; t += 100) {
    d.advance(100);
    request(t);
  }
  const original = d.gl.clientWaitSync;
  d.gl.clientWaitSync = (fence, flags, timeout) =>
    (fence as unknown as {id: number}).id === 1
      ? d.gl.CONDITION_SATISFIED : original(fence, flags, timeout);
  d.advance(100);
  request(45_000);
  expect(shownPoses).toEqual([1, 2, 45_000]);
  expect(d.totals()).toEqual([3, 3]);
  expect(d.deleted).toHaveLength(1);
  expect(d.gate.deferWarmup()).toBe(true);
  d.gate.reset();
  expect(d.deleted).toHaveLength(3);
});

test("drivers that report timeout indefinitely permit progressively spaced presentation attempts", () => {
  const d = driver();
  const shown: number[] = [];
  for (let t = 0; t <= 400_000; t += 1000) {
    if (t) d.advance(1000);
    if (!d.gate.deferPresentation()) {
      shown.push(t);
      d.gate.submitted();
    }
    if (!d.gate.deferWarmup()) throw Error("Speculation overtook a pending presentation");
  }
  expect(shown).toEqual([0, 120_000, 360_000]);
  expect(d.totals()).toEqual([3, 3]);
  d.gate.reset();
  expect(d.deleted).toHaveLength(3);
  expect(d.gate.deferPresentation(true)).toBe(false);
});

test("progressive upload credit follows the city frame containing the new batch", () => {
  const d = driver(), first = d.gate.nextFrame;
  expect(d.gate.frameComplete(first)).toBeFalse();
  d.gate.submitted();
  const second = d.gate.nextFrame;
  expect(second).toBe(first + 1);
  d.setResult(d.gl.CONDITION_SATISFIED);
  expect(d.gate.frameComplete(second)).toBeFalse();
  expect(d.gate.frameComplete(first)).toBeTrue();
  expect(d.gate.frameComplete(second)).toBeFalse();
  d.gate.submitted();
  expect(d.gate.frameComplete(second)).toBeTrue();
  expect(d.totals()).toEqual([2, 2]);
  expect(d.deleted).toHaveLength(2);
});

test("a driver that cannot acknowledge a frame immediately returns control to the ordinary worker", () => {
  const d = driver(), frame = d.gate.nextFrame;
  d.gl.fenceSync = () => null;
  d.gate.submitted();
  expect(d.gate.frameComplete(frame)).toBeTrue();
});
