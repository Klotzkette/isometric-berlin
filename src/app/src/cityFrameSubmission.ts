/** Keep at most one desktop city presentation in flight. The complete next
 * frame uses the latest camera and normal renderer once the GPU is ready. */
export function createCityFrameSubmission(gl: WebGL2RenderingContext, now = () => performance.now()) {
  const supported = typeof gl.fenceSync === "function" && typeof gl.clientWaitSync === "function" &&
    typeof gl.deleteSync === "function" && typeof gl.flush === "function";
  let enabled = supported, queued = false;
  let sync: WebGLSync | null = null, submittedAt = 0;

  function release() {
    const previous = sync;
    sync = null;
    if (previous) {
      try { gl.deleteSync(previous); } catch { /* A lost context already released its fence. */ }
    }
  }

  function busy(): boolean {
    if (!sync) return false;
    try {
      const state = gl.clientWaitSync(sync, 0, 0);
      if (state === gl.TIMEOUT_EXPIRED && now() - submittedAt < 16_000) return true;
      // A lost or unresponsive driver must never strand the last camera change.
      if (state !== gl.ALREADY_SIGNALED && state !== gl.CONDITION_SATISFIED) enabled = false;
    } catch { enabled = false; }
    release();
    return false;
  }

  return {
    deferPresentation(): boolean { return queued = busy(); },
    // A speculative upload may not take the slot reserved for a waiting view.
    deferWarmup(): boolean { return queued || busy(); },
    submitted(): void {
      queued = false;
      if (!enabled || sync) return;
      try {
        sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!sync) { enabled = false; return; }
        submittedAt = now();
        gl.flush();
      } catch { enabled = false; release(); }
    },
    reset(): void { release(); queued = false; enabled = supported; },
  };
}
