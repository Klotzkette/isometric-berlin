import type { RegionalFrameV409 } from "./regionalFrameV409";
import { releaseScratchBuffer } from "./releaseScratchBuffer";

type Transfer = {
  result: Promise<{ frame: RegionalFrameV409 } | { error: unknown }>;
  cancel: () => void;
};

// A surrounding-city task owns a unique signal. Reuse that identity across
// the lazy region renderer without introducing a cache of visited tiles.
const pending = new WeakMap<AbortSignal, Transfer>();

export function takeRegionalPrefetchV409(signal: AbortSignal) {
  const job = pending.get(signal);
  if (!job) return;
  pending.delete(signal);
  signal.removeEventListener("abort", job.cancel);
  return job.result;
}

/** Occupies one of the ordinary two transport slots. Reserve the entire
 * maximum HTTP fallback response, or the maximum expanded size if larger.
 * Inflation and mesh construction stay in the serial foreground. */
export function regionalPrefetchV409(id: string) {
  const reservedBytes = id.startsWith("horizon409-") ? 1024 * 1024 :
    id.startsWith("orbit409-") ? 2 * 1024 * 1024 : id.startsWith("pots409-") ? 1_500_000 : 0;
  if (!reservedBytes) return;
  return {
    reservedBytes,
    start(signal: AbortSignal) {
      if (signal.aborted || pending.has(signal)) return;
      const result = import("./regionalFrameV409")
        .then(module => module.bufferRegionalPacketV409(id, signal))
        .then(frame => ({ frame }), error => ({ error }));
      const cancel = () => {
        pending.delete(signal);
        void result.then(value => {
          if ("frame" in value) releaseScratchBuffer(value.frame.packed.buffer);
        });
      };
      pending.set(signal, { result, cancel });
      signal.addEventListener("abort", cancel, { once: true });
    },
  };
}
