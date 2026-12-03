/** Keep the existing scene paused until the browser restores its WebGL context. */
export function createViewerContextRecovery(options: {
  pause: () => void;
  resume: () => void;
  initiallyActive?: boolean;
}) {
  let state: "ready" | "lost" | "restored-hidden" | "disposed" = "ready";
  let active = options.initiallyActive ?? true;
  return {
    /** Return true when this transition already resumed the viewer. */
    setActive(value: boolean): boolean {
      active = value;
      if (!active || state !== "restored-hidden") return false;
      state = "ready";
      options.resume();
      return true;
    },
    lost(event: Event): void {
      // Opt in even on repeated notifications. Reconstructing the city while
      // the GPU is unavailable would double memory pressure without a frame.
      event.preventDefault();
      if (state !== "ready" && state !== "restored-hidden") return;
      const needsPause = state === "ready";
      state = "lost";
      if (needsPause) options.pause();
    },
    restored(): void {
      if (state !== "lost") return;
      // WebKit can restore GL while the page is in the back-forward cache.
      state = active ? "ready" : "restored-hidden";
      if (active) options.resume();
    },
    dispose(): void { state = "disposed"; },
  };
}
