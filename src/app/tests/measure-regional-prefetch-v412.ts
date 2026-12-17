// Run from src/app with Bun. No server, network or GPU is used.
// Hold the view order, data, frame budget and decoder constant in both arms.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { OrthographicCamera, type InstancedMesh } from "three";
import { createSurroundingCity as parallel } from "../src/SurroundingCity";

type Mode = "day" | "minecraft";
const delay = 42, pairs = 8;
const savedFetch = globalThis.fetch;

async function measure(factory: typeof parallel, mode: Mode, latency: number) {
  const camera = new OrthographicCamera(-2800, 2800, 2800, -2800, 0.25, 10000);
  camera.position.set(-35700, 4000, 16100);
  camera.up.set(0, 0, -1);
  camera.lookAt(-35700, 3, 16100);
  camera.updateMatrixWorld(true);
  const started = performance.now(), order: string[] = [], times: number[] = [];
  let active = 0, peak = 0, bytes = 0, requests = 0;
  const errors: unknown[] = [];
  // Only service real file-URL reads from the regional data banks.
  globalThis.fetch = (async (input, init) => {
    assert(input instanceof URL && input.protocol === "file:" && input.pathname.endsWith(".bin"));
    peak = Math.max(peak, ++active);
    requests++;
    try {
      if (latency) await Bun.sleep(latency);
      const data = readFileSync(input);
      const range = new Headers(init?.headers).get("Range");
      if (!range) {
        bytes += data.length;
        return new Response(data);
      }
      const match = /^bytes=(\d+)-(\d+)$/.exec(range);
      assert(match && +match[1] <= +match[2] && +match[2] < data.length);
      const body = data.subarray(+match[1], +match[2] + 1);
      bytes += body.length;
      return new Response(body, {
        status: 206, headers: { "Content-Range": `bytes ${match[1]}-${match[2]}/${data.length}` },
      });
    } finally { active--; }
  }) as typeof fetch;
  const city = factory({
    camera, mode, berlinDetailsV378: true,
    manifestUrl: new URL("https://example.invalid/manifest.json"),
    fetch: (async () => Response.json({ chunks: [], footprint: [], groundY: 3, schemaVersion: 1 })) as typeof fetch,
    onError: error => errors.push(error),
    onSurfaceResident(id, present) {
      if (present) {
        order.push(id);
        times.push(performance.now() - started);
      }
    },
  });
  try {
    await city.ready;
    while (city.pending && !errors.length && performance.now() - started < 18000) await Bun.sleep(3);
    assert.deepEqual(errors, []);
    assert(!city.pending);
    assert.equal(requests, 22);
    assert.equal(order.length, requests);
    assert.equal(new Set(order).size, requests);
    // Compare all buffers outside the timed interval, including per-instance data.
    const hash = createHash("sha256");
    for (const id of order.toSorted()) hash.update(id);
    for (const owner of city.root.children.toSorted((a, b) => a.name.localeCompare(b.name))) {
      owner.traverse(object => {
        const { geometry, instanceMatrix, instanceColor } = object as InstancedMesh;
        if (!geometry) return;
        if (geometry.index) hash.update(geometry.index.array);
        for (const attribute of Object.values(geometry.attributes)) {
          hash.update("data" in attribute ? attribute.data.array : attribute.array);
        }
        if (instanceMatrix) hash.update(instanceMatrix.array);
        if (instanceColor) hash.update(instanceColor.array);
      });
    }
    const scene = { order, bytes, resident: city.residentGeometryBytes, hash: hash.digest("hex") };
    return { scene, peak, first: times[0], middle: times[11], total: times[21] };
  } finally {
    city.dispose();
    globalThis.fetch = savedFetch;
  }
}

async function compare(serial: typeof parallel, mode: Mode) {
  const arms = [serial, parallel];
  const { scene } = await measure(serial, mode, 0);
  assert.deepEqual((await measure(parallel, mode, 0)).scene, scene);
  type Timing = Omit<Awaited<ReturnType<typeof measure>>, "scene">;
  const samples: Timing[][] = [[], []];
  for (let pair = 0; pair < pairs; pair++) {
    for (const i of pair % 2 ? [1, 0] : [0, 1]) {
      const { scene: result, ...timing } = await measure(arms[i], mode, delay);
      assert.deepEqual(result, scene);
      assert(timing.peak <= (i ? 3 : 1));
      samples[i].push(timing);
    }
  }
  const median = samples.map(group => {
    const sorted = group.map(row => row.total).sort((a, b) => a - b);
    return (sorted[pairs / 2 - 1] + sorted[pairs / 2]) / 2;
  });
  console.log(JSON.stringify({ mode, delay, pairs, scene, samples, median, reduction: 1 - median[1] / median[0] }));
}

// Temporary module in the same package. Resolve every other import to the
// identical production file. Never write into the production source tree.
const file = new URL("../src/SurroundingCity.ts", import.meta.url);
const code = readFileSync(file, "utf8");
const call = "regionalPrefetchV409(descriptor.id)";
assert.equal(code.split(call).length, 2, "Recheck the selector before reusing this experiment");
const dir = mkdtempSync(join(import.meta.dir, ".replay-"));
try {
  const path = join(dir, "serial.ts");
  writeFileSync(path, code.replace(call, "undefined").replaceAll('"./', '"../../src/'));
  const { createSurroundingCity } = await import(pathToFileURL(path).href);
  for (const mode of ["day", "minecraft"] as const) await compare(createSurroundingCity, mode);
} finally {
  globalThis.fetch = savedFetch;
  rmSync(dir, { recursive: true, force: true });
}
