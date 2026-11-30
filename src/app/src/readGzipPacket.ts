import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { fetchSurroundingTransport, readSurroundingJson } from "./surroundingTransport";

export type GzipPacketLocation = readonly [url: string, rawBytes: number, packedBytes: number];

/** Read exactly one selected asset, including cancellation and bounded older-WebKit fallback. */
export async function readGzipPacket<T>(
  entry: GzipPacketLocation, signal: AbortSignal, parse: (text: string) => T,
): Promise<T> {
  const [url, rawBytes, packedBytes] = entry;
  // The published URL is absolute at module evaluation, including for a
  // portable localhost viewer mounted below a custom path.
  const { body } = await fetchSurroundingTransport(fetch, new URL(url), signal);
  if (typeof DecompressionStream === "function") {
    const inflated = body.pipeThrough(new DecompressionStream("gzip") as ReadableWritablePair<Uint8Array, Uint8Array>);
    return await readSurroundingJson(inflated, signal, rawBytes, true, parse) as T;
  }
  const packed = new Uint8Array(packedBytes), reader = body.getReader();
  let offset = 0;
  let raw: Uint8Array<ArrayBuffer> | undefined;
  try {
    for (;;) {
      signal.throwIfAborted();
      const next = await reader.read();
      if (next.done) break;
      packed.set(next.value, offset);
      offset += next.value.byteLength;
    }
    if (offset !== packedBytes) throw new Error("Incomplete compressed district packet");
    const { inflateBoundedGzip } = await import("./inflateBoundedGzip");
    signal.throwIfAborted();
    raw = inflateBoundedGzip(packed, rawBytes);
    return parse(new TextDecoder("utf-8", { fatal: true }).decode(raw));
  } finally {
    void reader.cancel().catch(() => {});
    reader.releaseLock();
    releaseScratchBuffer(packed.buffer);
    releaseScratchBuffer(raw?.buffer);
  }
}
