// Small paving strips can share a frame. Large district meshes consume the
// whole allowance until the renderer finishes a frame containing the batch.
const unconfirmedBytes = 512 * 1024;
const maxWaitMs = 6000;
const maxLaneSpacingMs = 250;

type FrameProgress = { readonly nextFrame: number; frameComplete(frame: number): boolean };

export function createProgressiveUploadPacer(
  frames: FrameProgress, now = () => performance.now(), desktopBusy?: () => boolean,
) {
  let creditUsed = 0, creditFrame = 0, nextPermitAt = 0;
  const waiting: {frame: number; since: number; acknowledge: () => void}[] = [];

  function advance() {
    const first = waiting[0];
    if (!first) return;
    const time = now();
    if (time < nextPermitAt) return;
    const waited = time - first.since;
    // A fully enclosed interior or a faulty sync may not produce a city
    // receipt. Keep the exact producer moving in bounded, separate turns.
    if (first.frame !== 0 && waited < maxWaitMs && !frames.frameComplete(first.frame)) return;
    waiting.shift();
    nextPermitAt = time + Math.min(maxLaneSpacingMs, waited / 2);
    first.acknowledge();
  }

  return {
    get nextFrame() { return frames.nextFrame; },
    afterParking(frame: number, bytes: number | undefined, acknowledge: () => void) {
      if (desktopBusy && !waiting.length && !desktopBusy()) {
        acknowledge();
        return;
      }
      // Normally the full frame completed during CPU compression and neither
      // producer waits. No per-packet timer, fence, GPU upload or extra draw.
      const time = now();
      if (!waiting.length && time >= nextPermitAt) {
        if (frames.frameComplete(frame)) {
          acknowledge();
          return;
        }
        if (bytes !== undefined && bytes >= 0 && bytes <= unconfirmedBytes) {
          if (creditUsed && creditFrame < frame && frames.frameComplete(creditFrame)) creditUsed = 0;
          if (creditUsed + bytes <= unconfirmedBytes) {
            creditUsed += bytes;
            creditFrame = Math.max(creditFrame, frame);
            acknowledge();
            return;
          }
        }
      }
      // The transport already admits only one unacknowledged transfer per
      // producer. No message, transferred arrays or scene graph is retained.
      waiting.push({ frame, since: time, acknowledge });
    },
    afterOffscreenParking(acknowledge: () => void) {
      // The callback rechecks both view matrices and re-enters afterParking
      // when a road has become visible since the previous draw.
      if (desktopBusy && !waiting.length) {
        acknowledge();
        return;
      }
      // Admission remains one producer per animation opportunity. Offscreen
      // work requires no artificial city render to produce a GPU receipt.
      waiting.push({frame: 0, since: now(), acknowledge});
    },
    advance,
    clear() {
      waiting.length = 0;
      creditUsed = creditFrame = nextPermitAt = 0;
    },
  };
}
