import { fetchSurroundingTransport } from "./surroundingTransport";
import { inflateBoundedGzip } from "./inflateBoundedGzip";
import { releaseScratchBuffer } from "./releaseScratchBuffer";

/** Each map tile is one complete gzip member. Request only that member from
 * Pages or the offline launcher. On a static host ignoring Range, stream past
 * neighbouring members without holding the bank or decoding them. */
export async function readRegionalFrameV409(
  url: URL, signal: AbortSignal, offset: number, length: number, expanded: number,
  family: "Potsdam" | "Orbital" | "Horizon",
) {
  const end = offset + length;
  const standalone = family === "Horizon";
  const limit = standalone ? length : family === "Potsdam" ? 1_500_000 : 2 * 1024 * 1024;
  if (![offset,length,expanded].every(Number.isSafeInteger) || offset < 0 ||
      length < 18 || length > 512*1024 || expanded < 1 || expanded > 1024*1024 || end > limit)
    throw Error("Invalid regional map dimensions");
  const {body,headers} = await fetchSurroundingTransport(fetch,url,signal,standalone ? {} : {
    headers:{Range:"bytes="+offset+"-"+(end-1)},
  });
  const reader = body.getReader(), packed = new Uint8Array(length);
  const range = headers.get("content-range");
  let read = 0;
  try {
    if (range) {
      const match = /^bytes (\d+)-(\d+)\/(\d+)$/i.exec(range);
      if (!match || +match[1] !== offset || +match[2] !== end-1 || +match[3] < end || +match[3] > limit)
        throw Error("Wrong regional map range");
    }
    const start = range ? 0 : offset;
    for (;;) {
      const {done,value} = await reader.read();
      if (done) break;
      const lo = Math.max(0,start-read), hi = Math.min(value.length,start+length-read);
      if (hi>lo) packed.set(value.subarray(lo,hi), read+lo-start);
      read += value.length;
      if (read > (range ? length : limit)) throw Error("Oversized regional map response");
    }
    signal.throwIfAborted();
    if (read < start+length) throw Error("Incomplete "+family+" packet");
    return inflateBoundedGzip(packed,expanded);
  } catch (error) {
    void reader.cancel().catch(()=>undefined);
    throw error;
  } finally {
    reader.releaseLock();
    releaseScratchBuffer(packed.buffer);
  }
}
