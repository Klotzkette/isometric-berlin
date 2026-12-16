import { expect, test } from "bun:test";
import { createViewerContextRecovery } from "../src/viewerContextRecovery";

function harness(initiallyActive = true) {
  const calls: string[] = [];
  const recovery = createViewerContextRecovery({
    initiallyActive, pause: () => calls.push("pause"), resume: () => calls.push("resume"),
  });
  const lose = () => {
    const event = new Event("webglcontextlost", { cancelable: true });
    recovery.lost(event);
    return event;
  };
  return { recovery, calls, lose };
}

test("repeated GPU resets preserve the viewer and resume exactly once per loss", () => {
  const h = harness();
  for (let i = 0; i < 3; i++) {
    expect(h.lose().defaultPrevented).toBe(true);
    h.lose();
    h.recovery.restored();
    h.recovery.restored();
  }
  expect(h.calls).toEqual(["pause", "resume", "pause", "resume", "pause", "resume"]);
});

test("a prolonged foreground GPU loss waits for the browser without polling or a failure deadline", () => {
  const h = harness();
  const saved = globalThis.setTimeout;
  globalThis.setTimeout = (() => { throw Error("Unexpected timer while waiting for WebGL"); }) as typeof setTimeout;
  try {
    h.lose();
    for (let i = 0; i < 10; i++) { h.recovery.setActive(false); h.recovery.setActive(true); h.lose(); }
    expect(h.calls).toEqual(["pause"]);
    h.recovery.restored();
    expect(h.calls).toEqual(["pause", "resume"]);
  } finally { globalThis.setTimeout = saved; }
});

test("an unmounted viewer ignores late GPU and visibility events", () => {
  const h = harness(); h.lose();
  h.recovery.dispose(); h.recovery.restored(); h.lose(); h.recovery.setActive(true);
  expect(h.calls).toEqual(["pause"]);
});

test("restoring a desktop startup retries deferred details even when visibility only resumes mobile work", async () => {
  const source = await Bun.file(new URL("../src/ThreeViewer.tsx", import.meta.url)).text();
  const start = source.indexOf("        resume: () => {", source.indexOf("contextRecovery = createViewerContextRecovery"));
  const body = source.slice(start + "        resume: () => {".length, source.indexOf("\n        },\n      });", start));
  const calls: string[] = [];
  const runtime = { worldFailureReported: false, contextLost: true, renderInvalidated: false,
    shadowInvalidated: false, startDeferredDetails: () => calls.push("details"),
    surroundingCity: { refresh: () => calls.push("city") } };
  const renderer = { shadowMap: { needsUpdate: false } };
  // Execute the shipped restoration callback, with an already-visible desktop
  // tab. Visibility resumption itself deliberately does not start park details.
  const cityFrames = { reset: () => calls.push("reset GPU fence") };
  new Function("runtime", "renderer", "cityFrames", "resize", "onVisibilityChange", "notifyPresentationReadyWhenPossible", "setWaitingForGraphics", "window", "animate",
    `let frame=null,disposed=false,lastAnimateAt=1,lastRenderedAt=1,lastEvaluationAt=1,lastOrdinaryEnvironmentFrameAt=1;${body}`
  )(runtime, renderer, cityFrames, () => calls.push("resize"), () => calls.push("visible"), () => calls.push("ready"),
    (waiting: boolean) => calls.push("waiting " + waiting),
    { requestAnimationFrame: (cb: () => void) => { cb(); return 1; } }, () => calls.push("frame"));
  expect(runtime.contextLost).toBe(false);
  expect(runtime.renderInvalidated).toBe(true);
  expect(renderer.shadowMap.needsUpdate).toBe(true);
  expect(calls).toEqual(["waiting false", "reset GPU fence", "resize", "visible", "details", "city", "ready", "frame"]);
});

test("restoring in a hidden page waits until foreground before drawing", () => {
  const h = harness(false); h.lose(); h.recovery.restored();
  expect(h.calls).toEqual(["pause"]);
  expect(h.recovery.setActive(true)).toBe(true);
  expect(h.recovery.setActive(true)).toBe(false);
  expect(h.calls).toEqual(["pause", "resume"]);
});

test("another loss supersedes a hidden restoration", () => {
  const h = harness(false); h.lose(); h.recovery.restored(); h.lose();
  expect(h.recovery.setActive(true)).toBe(false);
  expect(h.calls).toEqual(["pause"]);
  h.recovery.restored();
  expect(h.calls).toEqual(["pause", "resume"]);
});

test("discarding a hidden restored page never resumes the old viewer", () => {
  const h = harness(false); h.lose(); h.recovery.restored(); h.recovery.dispose();
  expect(h.recovery.setActive(true)).toBe(false);
  expect(h.calls).toEqual(["pause"]);
});

test("mobile page suspension releases the full-size frame targets once and restores their exact size", async () => {
  const source = await Bun.file(new URL("../src/ThreeViewer.tsx", import.meta.url)).text();
  const start = source.indexOf("const onVisibilityChange = () => {");
  const handlers = source.slice(start, source.indexOf("const onDoubleClick", start));
  const pause = source.indexOf("        pause: () => {", source.indexOf("contextRecovery = createViewerContextRecovery"));
  const contextPause = source.slice(pause + "        pause: () => {".length, source.indexOf("\n        },\n        resume:", pause));
  const calls: boolean[] = [], construction: boolean[] = [], sizes: number[][] = [];
  let workerRetireChecks = 0, arrivalsSuspended = 0, gpuFenceResets = 0;
  const browser = { hidden: false };
  const runtime = { contextLost: false, renderInvalidated: false, progressiveWorldState: "complete",
    arrivalRoadViewV376: { suspend: () => { arrivalsSuspended++; } },
    mobileConstruction: { setActive: (value: boolean) => construction.push(value) } };
  const input = { current: { set() {} } };
  const unload: string[] = [];
  const bindings = {
    terminateProgressiveWorker: () => unload.push("worker"),
    loadController: { abort() { unload.push("load"); } },
    renderer: { forceContextLoss() { unload.push("gl"); } },
    document: browser, runtime, coarsePointer: true, appliedWidth: 390, appliedHeight: 844, appliedPixelRatio: 1.35,
    setWaitingForGraphics() {}, cancelProgressiveRetry() {}, onProgressiveRecovery() {},
    resetTouchGesture() {}, cancelScheduledProgressiveWorld() {}, progressiveWorldVisibilityTransition: () => "none",
    retireSettledMobileWorker: () => { workerRetireChecks++; },
    orbitInputRef: input, panInputRef: input, flightInputRef: input,
    pedestrianInputRef: { current: {} }, PEDESTRIAN_IDLE_INPUT: {},
    contextRecovery: { dispose() { unload.push("recovery"); }, setActive: (active: boolean) => { calls.push(active); return false; } },
    cityFrames: { reset: () => { gpuFenceResets++; } },
    composer: { setSize: (w: number, h: number) => sizes.push([w, h]) },
    resize: () => {},
  };
  const compiled = new Bun.Transpiler({loader: "ts"}).transformSync(handlers);
  const mount = new Function(...Object.keys(bindings), `
    let recoveryPageHidden=false, mobileFrameTargetsSuspended=false, gpuWarmupTimer=null, disposed=false;
    ${compiled}
    return { onVisibilityChange, onPageHide, onPageShow, onContextPause: () => { ${contextPause} } };
  `);
  const events = mount(...Object.values(bindings));
  events.onPageHide(); events.onVisibilityChange();
  browser.hidden = true;
  events.onPageShow({persisted:true});
  expect(sizes).toEqual([[1, 1]]);
  browser.hidden = false;
  events.onVisibilityChange(); events.onVisibilityChange();
  expect(calls).toEqual([false, false, false, true, true]);
  expect(construction).toEqual(calls);
  expect(sizes).toEqual([[1, 1], [390 * 1.35, 844 * 1.35]]);
  expect(workerRetireChecks).toBe(3);
  expect(arrivalsSuspended).toBe(3);
  expect(gpuFenceResets).toBe(3);
  expect(runtime.renderInvalidated).toBe(true);
  events.onContextPause();
  expect(runtime.contextLost).toBe(true);
  expect(calls.at(-1)).toBe(true);
  expect(construction.at(-1)).toBe(false);
  expect(workerRetireChecks).toBe(4);
  expect(arrivalsSuspended).toBe(4);
  expect(gpuFenceResets).toBe(4);
  runtime.contextLost = false;
  events.onPageHide({isTrusted: true, persisted: true});
  events.onPageHide({isTrusted: false, persisted: false});
  expect(unload).toEqual([]);
  events.onPageHide({isTrusted: true, persisted: false});
  events.onPageHide({isTrusted: true, persisted: false});
  expect(unload).toEqual(["recovery", "load", "worker", "gl"]);
});
