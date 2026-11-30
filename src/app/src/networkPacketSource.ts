import type { SourceQuarterSourceV303 } from "./SourceQuarterPacketV303";
import { parseNetworkSource } from "./networkPlanSnapshot";
import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { fetchSurroundingTransport, readSurroundingJson } from "./surroundingTransport";

export type NetworkPacketDirectory = { urls: Record<string, [string, number, number]> };

/** A private response owns only the selected mode and district. Its compressed
 * bytes can still be reused from the HTTP cache after the scene lets go. */
export async function readNetworkPacket(
  bank: NetworkPacketDirectory | SourceQuarterSourceV303,
  key: string,
  signal = new AbortController().signal,
): Promise<SourceQuarterSourceV303> {
  signal.throwIfAborted();
  if (!("urls" in bank)) {
    // Bun and the development server read the same original source.
    if (bank.schemaVersion !== 1 || !bank.keys.includes(key) || !Object.hasOwn(bank.packets, key)) {
      throw new Error("Incomplete network packet source: " + key);
    }
    return { schemaVersion: 1, keys: [key], packets: { [key]: bank.packets[key] } };
  }
  const entry = bank.urls[key];
  if (!entry) throw new Error("Missing network packet: " + key);
  const [url, rawBytes, packedBytes] = entry;
  // The published URL is absolute at module evaluation, including for a
  // portable localhost viewer mounted below a custom path.
  const { body } = await fetchSurroundingTransport(fetch, new URL(url), signal);
  if (typeof DecompressionStream === "function") {
    const inflated = body.pipeThrough(new DecompressionStream("gzip") as ReadableWritablePair<Uint8Array, Uint8Array>);
    return await readSurroundingJson(inflated, signal, rawBytes, true, text => parseNetworkSource(text, key)) as SourceQuarterSourceV303;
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
    if (offset !== packedBytes) throw new Error("Incomplete compressed network packet: " + key);
    const { inflateBoundedGzip } = await import("./inflateBoundedGzip");
    signal.throwIfAborted();
    raw = inflateBoundedGzip(packed, rawBytes);
    return parseNetworkSource(new TextDecoder("utf-8", { fatal: true }).decode(raw), key);
  } finally {
    void reader.cancel().catch(() => {});
    reader.releaseLock();
    releaseScratchBuffer(packed.buffer);
    releaseScratchBuffer(raw?.buffer);
  }
}
