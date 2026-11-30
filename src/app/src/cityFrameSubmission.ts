/** Keep one city presentation in flight while the GPU is responding. The next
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
      if (state === gl.TIMEOUT_EXPIRED) {
        if (now() - submittedAt < 16_000) return true;
        // Let the latest view through once. A slow panorama on an otherwise
        // working driver still needs backpressure on every subsequent frame.
      } else if (state !== gl.ALREADY_SIGNALED && state !== gl.CONDITION_SATISFIED) {
        enabled = false;
      }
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
