const reserveAfterMs = 250;
const firstRecoveryMs = 120_000;
const lastRecoveryMs = 600_000;

/** Keep a slow city presentation in flight and coalesce pending changes. One
 * more, genuinely different view may start while the first is still drawing. */
export function createCityFrameSubmission(gl: WebGL2RenderingContext, now = () => performance.now()) {
  const supported = typeof gl.fenceSync === "function" && typeof gl.clientWaitSync === "function" &&
    typeof gl.deleteSync === "function" && typeof gl.flush === "function";
  let enabled = supported, queued = false, reserved = false, recoveryDelay = firstRecoveryMs;
  let submittedFrame = 0, completedFrame = 0;
  const pending: {sync: WebGLSync; at: number; frame: number}[] = [];

  function releaseFirst() {
    const prior = pending.shift();
    if (prior) {
      try { gl.deleteSync(prior.sync); } catch { /* Context loss already released it. */ }
    }
  }

  function disable() {
    enabled = false;
    while (pending.length) releaseFirst();
  }

  function poll() {
    while (pending.length) {
      try {
        const state = gl.clientWaitSync(pending[0].sync, 0, 0);
        if (state === gl.TIMEOUT_EXPIRED) return;
        if (state !== gl.ALREADY_SIGNALED && state !== gl.CONDITION_SATISFIED) {
          disable();
          return;
        }
      } catch {
        disable();
        return;
      }
      completedFrame = pending[0].frame;
      releaseFirst();
      recoveryDelay = firstRecoveryMs;
    }
  }

  return {
    get nextFrame() { return submittedFrame + 1; },
    frameComplete(frame: number): boolean {
      if (!enabled || completedFrame >= frame) return true;
      if (submittedFrame >= frame) poll();
      return !enabled || completedFrame >= frame;
    },
    deferPresentation(changedView = false): boolean {
      reserved = false;
      poll();
      if (!pending.length) return queued = false;
      const waiting = now() - pending[0].at;
      if (changedView && pending.length === 1 && waiting >= reserveAfterMs) {
        // Keep the first fence. Repeated input cannot allocate more slots.
        reserved = true;
        return queued = false;
      }
      // A faulty driver may report TIMEOUT forever after finishing the actual
      // frame. Retry a requested presentation with increasingly long gaps.
      if (waiting >= recoveryDelay) {
        while (pending.length) releaseFirst();
        recoveryDelay = Math.min(lastRecoveryMs, recoveryDelay * 2);
        return queued = false;
      }
      return queued = true;
    },
    deferWarmup(): boolean {
      if (queued) return true;
      poll();
      return pending.length > 0;
    },
    submitted(): void {
      queued = false;
      if (!enabled || (pending.length > 0 && !reserved) || pending.length >= 2) return;
      reserved = false;
      try {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!sync) {
          disable();
          return;
        }
        pending.push({sync, at: now(), frame: ++submittedFrame});
        gl.flush();
      } catch {
        disable();
      }
    },
    reset(): void {
      while (pending.length) releaseFirst();
      queued = false;
      reserved = false;
      enabled = supported;
      recoveryDelay = firstRecoveryMs;
    },
  };
}
