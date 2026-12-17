import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { horizonUrlV409 } from "../src/RegionalHorizonV409";
import { horizonHostsV409 } from "../src/horizonIndexV409";
import { potsdamBaseHostsV409 } from "../src/potsdamBaseIndexV409";
import { orbitalHostsV409 } from "../src/orbitalIndexV409";
import { banks } from "../src/potsdamBaseBanksV409";
import { orbitalBanksV409 } from "../src/orbitalBanksV409";
import terrain from "../src/data/horizonHostsV409.json";
import potsdam from "../src/data/potsdamBaseTilesV409.json";
import orbital from "../src/data/orbitalTilesV409.json";
import { readRegionalFrameV409 } from "../src/regionalFrameV409";
import { regionalPrefetchV409, takeRegionalPrefetchV409 } from "../src/regionalPrefetchV409";

const h = terrain.findIndex(tile => tile[2] > 42000);
const [x,z,len,size] = terrain[h];
const p = potsdam.findIndex(tile => tile[6] > 500);
const [,,,pSize,pLen,pBank,pOffset] = potsdam[p];
const o = orbital.findIndex(tile => tile[6] > 500);
const [,,,oLen,oSize,oBank,oOffset] = orbital[o];
const samples = [
  [horizonHostsV409[h].id, horizonUrlV409(x,z), 0, len, size, "Horizon"],
  [potsdamBaseHostsV409[p].id, banks[pBank], pOffset, pLen, pSize, "Potsdam"],
  [orbitalHostsV409[o].id, orbitalBanksV409[oBank], oOffset, oLen, oSize, "Orbital"],
] as const;

test("regional jobs reuse exact transport bytes on 206 and full-bank hosts, only once", async () => {
  expect(regionalPrefetchV409("4_-2")).toBeUndefined();
  const original = globalThis.fetch;
  try {
    for (const [id,url,offset,length,expanded,kind] of samples) {
      const file = readFileSync(new URL(url.pathname,url));
      const slice = file.subarray(offset, offset+length);
      const job = regionalPrefetchV409(id)!;
      expect(job.reservedBytes).toBeGreaterThanOrEqual(Math.max(file.length,expanded));
      expect(job.reservedBytes).toBeLessThanOrEqual(2*1024*1024);
      for (const full of [true,false]) {
        let calls = 0;
        const task = new AbortController();
        const started = Promise.withResolvers<void>();
        globalThis.fetch = (async (request: URL, init: RequestInit) => {
          started.resolve();
          calls++;
          expect(request.href).toBe(url.href);
          if (kind === "Horizon") expect(new Headers(init.headers).get("Range")).toBeNull();
          else expect(new Headers(init.headers).get("Range")).toBe("bytes="+offset+"-"+(offset+length-1));
          return full || kind === "Horizon" ? new Response(file) : new Response(slice,{status:206,
            headers:{"Content-Range":"bytes "+offset+"-"+(offset+length-1)+"/"+file.length}});
        }) as typeof fetch;
        job.start(task.signal);
        job.start(task.signal);
        await started.promise;
        const data = await readRegionalFrameV409(url,task.signal,offset,length,expanded,kind);
        expect(Buffer.from(data)).toEqual(gunzipSync(slice));
        expect(calls).toBe(1);
        expect(takeRegionalPrefetchV409(task.signal)).toBeUndefined();
        task.abort();
      }
    }
  } finally { globalThis.fetch = original; }
});

test("cancelled jobs release completed and outstanding packets, stale data and damaged bytes cannot attach", async () => {
  const [id,url,offset,length,expanded,kind] = samples[0];
  const file = readFileSync(new URL(url.pathname,url));
  const original = globalThis.fetch;
  try {
    for (const mode of ["before","in-flight","completed","damaged","wrong","failed"]) {
      const task = new AbortController(), {signal} = task;
      const started = Promise.withResolvers<void>();
      let cancelled = false;
      globalThis.fetch = (async (_request: URL, init: RequestInit) => {
        started.resolve();
        if (mode === "in-flight") return new Response(new ReadableStream({
          cancel() { cancelled = true; }
        }));
        if (mode === "failed") throw Error("not available");
        const copy = new Uint8Array(file);
        if (mode === "damaged") copy[length-8] ^= 1;
        return new Response(copy);
      }) as typeof fetch;
      if (mode === "before") task.abort();
      regionalPrefetchV409(id)!.start(signal);
      if (mode !== "before") await started.promise;
      // Let the response settle before aborting or consuming it. In particular
      // a failed speculation must not generate an unhandled rejection.
      await Bun.sleep(5);
      if (mode === "before" || mode === "in-flight" || mode === "completed") {
        task.abort();
        await Bun.sleep(1);
        expect(takeRegionalPrefetchV409(signal)).toBeUndefined();
        if (mode === "in-flight") expect(cancelled).toBeTrue();
      } else {
        const request = mode === "wrong" ? new URL("./other",url) : url;
        await expect(readRegionalFrameV409(request,signal,offset,length,expanded,kind)).rejects.toThrow(
          mode === "wrong" ? "Wrong regional map member" : mode === "damaged" ? "checksum" : "not available");
      }
    }
  } finally { globalThis.fetch=original; }
});
