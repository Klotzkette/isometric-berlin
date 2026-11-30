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

test("an unusually slow frame admits one new view and keeps subsequent work bounded", () => {
  const d = driver();
  d.gate.submitted();
  d.advance(15_999);
  expect(d.gate.deferPresentation()).toBe(true);
  d.advance(1);
  expect(d.gate.deferPresentation()).toBe(false);
  expect(d.deleted).toHaveLength(1);
  d.gate.submitted();
  expect(d.totals()).toEqual([2, 2]);
  expect(d.gate.deferPresentation()).toBe(true);
  d.setResult(d.gl.CONDITION_SATISFIED);
  expect(d.gate.deferPresentation()).toBe(false);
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
