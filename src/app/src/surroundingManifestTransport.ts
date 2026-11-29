import { fetchSurroundingTransport, readSurroundingJson } from "./surroundingTransport";

export const SURROUNDING_CITY_MAX_MANIFEST_BYTES = 4047 * 1024;
// Hosted delta packets add one bounded length to each changed descriptor.
const MAX_HOSTED_MANIFEST_BYTES = SURROUNDING_CITY_MAX_MANIFEST_BYTES + 64 * 1024;

export async function fetchSurroundingManifest(
  fetcher: typeof fetch, url: URL, signal: AbortSignal, idleMs?: number,
): Promise<unknown> {
  const response = await fetchSurroundingTransport(fetcher, url, signal, { cache: "no-cache" }, idleMs);
  return readSurroundingJson(response.body, signal, MAX_HOSTED_MANIFEST_BYTES);
}

/** Start the bounded manifest transfer while the renderer module loads. The
 * controller claims it once and still owns validation, visibility and retry. */
export function preloadSurroundingManifest(url: URL, session: AbortSignal, fetcher: typeof fetch = fetch) {
  if (session.aborted || (typeof document !== "undefined" && document.hidden)) return undefined;
  const transfer = new AbortController();
  let pending: Promise<{ value: unknown } | { error: unknown }> | undefined =
    fetchSurroundingManifest(fetcher, url, transfer.signal)
      .then(value => ({ value }), error => ({ error }));

  const abort = () => transfer.abort();
  const unlink = () => {
    session.removeEventListener("abort", discard);
    if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisibility);
    if (typeof window !== "undefined") window.removeEventListener("pagehide", discard);
  };
  const discard = () => {
    if (!pending) return;
    pending = undefined;
    abort();
    unlink();
  };
  const onVisibility = () => { if (document.hidden) discard(); };
  session.addEventListener("abort", discard, { once: true });
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisibility);
  if (typeof window !== "undefined") window.addEventListener("pagehide", discard, { once: true });
  return {
    discard,
    take(signal: AbortSignal): Promise<unknown> | undefined {
      const request = pending;
      if (!request) return undefined;
      pending = undefined;
      unlink();
      signal.addEventListener("abort", abort, { once: true });
      if (signal.aborted) abort();
      return request.then(result => {
        signal.throwIfAborted();
        if ("error" in result) throw result.error;
        return result.value;
      }).finally(() => signal.removeEventListener("abort", abort));
    },
  };
}

export type SurroundingManifestPreload = ReturnType<typeof preloadSurroundingManifest>;
