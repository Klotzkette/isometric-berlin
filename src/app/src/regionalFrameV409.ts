import { fetchSurroundingTransport } from "./surroundingTransport";
import { inflateBoundedGzip } from "./inflateBoundedGzip";
import { releaseScratchBuffer } from "./releaseScratchBuffer";
import { takeRegionalPrefetchV409 } from "./regionalPrefetchV409";
import { horizonHostsV409 } from "./horizonIndexV409";
import { orbitalHostsV409 } from "./orbitalIndexV409";
import { potsdamBaseHostsV409 } from "./potsdamBaseIndexV409";
import horizonRows from "./data/horizonHostsV409.json";
import orbitalRows from "./data/orbitalTilesV409.json";
import potsdamRows from "./data/potsdamBaseTilesV409.json";

type Family = "Potsdam" | "Orbital" | "Horizon";
export type RegionalFrameV409 = {
  href: string; family: Family; offset: number; expanded: number;
  packed: Uint8Array<ArrayBuffer>;
};

/** Reuse the renderer's own member directories. A speculative request must
 * not load any bank URLs until the existing transport queue grants a slot. */
export async function bufferRegionalPacketV409(id: string, signal: AbortSignal) {
  signal.throwIfAborted();
  if (id.startsWith("horizon409-")) {
    const [x,z,length,expanded] = horizonRows[horizonHostsV409.findIndex(tile => tile.id === id)];
    const { horizonUrlV409 } = await import("./RegionalHorizonV409");
    return transfer(horizonUrlV409(x,z), signal, 0, length, expanded, "Horizon");
  }
  if (id.startsWith("orbit409-")) {
    const [,,,length,expanded,bank,offset] = orbitalRows[orbitalHostsV409.findIndex(tile => tile.id === id)];
    const { orbitalBanksV409 } = await import("./orbitalBanksV409");
    return transfer(orbitalBanksV409[bank], signal, offset, length, expanded, "Orbital");
  }
  const [,,,expanded,length,bank,offset] = potsdamRows[potsdamBaseHostsV409.findIndex(tile => tile.id === id)];
  const { banks } = await import("./potsdamBaseBanksV409");
  return transfer(banks[bank], signal, offset, length, expanded, "Potsdam");
}

/** Each map tile is one complete gzip member. Request only that member from
 * Pages or the offline launcher. On a static host ignoring Range, stream past
 * neighbouring members without holding the bank or decoding them. */
export async function readRegionalFrameV409(
  url: URL, signal: AbortSignal, offset: number, length: number, expanded: number,
  family: Family,
) {
  const pending = takeRegionalPrefetchV409(signal);
  const result = pending ? await pending : undefined;
  if (result && "error" in result) throw result.error;
  const frame = result?.frame ?? await transfer(url,signal,offset,length,expanded,family);
  try {
    signal.throwIfAborted();
    if (frame.href !== url.href || frame.family !== family || frame.offset !== offset ||
        frame.expanded !== expanded || frame.packed.length !== length)
      throw Error("Wrong regional map member");
    return inflateBoundedGzip(frame.packed,expanded);
  } finally {
    releaseScratchBuffer(frame.packed.buffer);
  }
}

async function transfer(url: URL, signal: AbortSignal, offset: number, length: number,
    expanded: number, family: Family): Promise<RegionalFrameV409> {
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
    return {href:url.href, family, offset, expanded, packed};
  } catch (error) {
    releaseScratchBuffer(packed.buffer);
    void reader.cancel().catch(()=>undefined);
    throw error;
  } finally {
    reader.releaseLock();
  }
}
