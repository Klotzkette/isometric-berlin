import { yieldSurroundingTask } from "./surroundingTaskYield";

// The packet pump runs as independent tasks. A renderer waiting on the GPU
// can stop presenting while these tasks continue to decode entire districts.
// Budget only the work between two draws. Never discard visible geometry.
export function createDistrictFrameV410(readFrame: () => number | undefined) {
  let last: number | undefined;
  let packets = 0, bytes = 0;
  let waiting = false;
  let wake: ((end?: boolean) => void) | undefined;
  function active() {
    const frame = readFrame();
    if (frame !== last) {
      last = frame;
      packets = bytes = 0;
      waiting = false;
    }
    return frame !== undefined;
  }
  return {
    add(size: number) {
      if (!active()) return;
      packets++;
      bytes += size;
    },
    delay(required: boolean) {
      if (!active() || required || (packets < 32 && bytes < 6 * 1024 * 1024)) return 0;
      // Try again in one frame, then back off. A changed queue is consulted
      // again on wake, so a new destination can go ahead of distant packets.
      const ms = waiting ? 80 : 16;
      waiting = true;
      return ms;
    },
    // The single packet pump can have only one outstanding wait. Keep a
    // fallback for renderers without a presentation hook. A real draw or
    // a new destination can end the wait without doing work during render.
    wait(ms: number) {
      return new Promise<void>(resolve => {
        const timer = setTimeout(() => { wake = undefined; resolve(); }, ms);
        wake = end => {
          clearTimeout(timer);
          wake = undefined;
          if (end) resolve();
          else void yieldSurroundingTask().then(resolve, resolve);
        };
      });
    },
    onFramePresented() {
      if (wake && readFrame() !== last) wake();
    },
    interrupt() { wake?.(); },
    cancel() { wake?.(true); },
  };
}
