import { expect, spyOn, test } from "bun:test";
import { readFileSync } from "node:fs";
import { createDistrictFrameV410 } from "../src/districtFrameV410";
import * as detailSources from "../src/primaryColourBankV362";
import { BufferGeometry, Material, InterleavedBufferAttribute, LineSegments, Mesh, OrthographicCamera, Scene, Vector3 } from "three";
import {
  createSurroundingCityChunk, createSurroundingCityChunkCooperatively, surroundingBuildingSolidAt,
  type SurroundingCityChunk, type SurroundingNavigation,
} from "../src/SurroundingCityGeometry";
import {
  createSurroundingCity, disposeSurroundingCityRoot, validateSurroundingManifest,
  SURROUNDING_CITY_PREFETCH_BYTES, SURROUNDING_CITY_SCAN_MS,
  type SurroundingCityManifest,
} from "../src/SurroundingCity";

const encode = (array: Uint8Array | Uint16Array | Uint32Array): string =>
  Buffer.from(array.buffer, array.byteOffset, array.byteLength).toString("base64");
const rectangle = (x0: number, z0: number, x1: number, z1: number) => ({
  ring: [[x0, z0], [x1, z0], [x1, z1], [x0, z1], [x0, z0]], holes: [] as number[][][],
});
function sample(x = 0): SurroundingCityChunk {
  return {
    schemaVersion: 1, origin: [x, -10, 0],
    meshes: [{ kind: "ground", positionType: "u16cm",
      positions: encode(new Uint16Array([0, 1300, 0, 51200, 1300, 0, 0, 1300, 51200])),
      colors: encode(new Uint8Array([128, 64, 32, 128, 64, 32, 128, 64, 32])),
      indices: encode(new Uint32Array([0, 1, 2])) }],
    lines: { positions: encode(new Uint16Array([0, 1300, 0, 51200, 1300, 0])) },
    nav: { groundY: 3, ground: [rectangle(0, 0, 512, 512)],
      buildings: [{ ...rectangle(50, 50, 100, 100), height: 20, minHeight: 0, sourceId: "way/1" }],
      water: [rectangle(300, 300, 400, 400)], roads: [rectangle(100, 0, 115, 512)] },
  };
}
function manifest(): SurroundingCityManifest {
  return {
    schemaVersion: 1, groundY: 3,
    footprint: [rectangle(0, 0, 512, 512), rectangle(2048, 0, 2560, 512)],
    chunks: [0, 2048].map(x => ({
      id: `tile-${x}`, bounds: [x, 0, x + 512, 512] as [number, number, number, number],
      drawn: { url: `drawn/${x}.json`, bytes: JSON.stringify(sample(x)).length },
      minecraft: { url: `minecraft/${x}.json`, bytes: JSON.stringify(sample(x)).length },
    })),
  };
}
function camera(x = 256, width = 550) {
  const value = new OrthographicCamera(-width / 2, width / 2, 300, -300, 1, 3000);
  value.position.set(x, 500, 256); value.up.set(0, 0, -1); value.lookAt(x, 0, 256);
  value.updateMatrixWorld(); return value;
}
async function until(predicate: () => boolean): Promise<void> {
  for (let i = 0; i < 400; i++) {
    if (predicate()) return;
    await new Promise(resolve => setTimeout(resolve, 2));
  }
  throw new Error("Timed out waiting for bounded outline loader");
}
const response = (data: unknown): Response => new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
function sourceFetch(calls: string[] = []): typeof fetch {
  return (async (input: URL | RequestInfo) => {
    const path = new URL(String(input)).pathname; calls.push(path);
    return response(path.endsWith("manifest.json") ? manifest() : sample(path.endsWith("2048.json") ? 2048 : 0));
  }) as typeof fetch;
}

test("disjoint additive scopes sharing one tile rectangle retain both ground and water ownership", async () => {
  const left = sample(), right = sample();
  left.nav.ground = [rectangle(0, 0, 256, 512)];
  left.nav.water = []; left.nav.roads = [];
  right.nav.ground = [rectangle(256, 0, 512, 512)];
  right.nav.roads = [rectangle(280, 0, 290, 512)];
  const source: SurroundingCityManifest = {
    schemaVersion: 1, groundY: 3, footprint: [rectangle(0, 0, 512, 512)],
    chunks: [left, right].map((payload, index) => ({
      id: `scope-${index}`, bounds: [0, 0, 512, 512],
      drawn: { url: `${index}.json`, bytes: JSON.stringify(payload).length },
      minecraft: { url: `${index}.json`, bytes: JSON.stringify(payload).length },
    })),
  };
  const city = createSurroundingCity({
    manifestUrl: new URL("https://example.test/manifest.json"), camera: camera(),
    fetch: (async (input: URL | RequestInfo) => {
      const path = new URL(String(input)).pathname;
      return response(path.endsWith("manifest.json") ? source : path.endsWith("0.json") ? left : right);
    }) as typeof fetch,
  });
  try {
    await city.ready;
    await until(() => city.residentChunkCount === 2 && !city.pending);
    expect(city.groundAt(100, 200)).toBe(3);
    expect(city.groundAt(285, 200)).toBeCloseTo(3.09, 10);
    expect(city.waterAt(350, 350)).toBe(true);
    expect(city.waterAt(100, 350)).toBe(false);
  } finally { city.dispose(); }
});

test("updated terrain revalidates the manifest and separates cached packet revisions", async () => {
  const calls: {url: URL; cache?: RequestCache}[] = [];
  const source = manifest(), digest = "a".repeat(64);
  source.chunks.forEach(chunk => { chunk.drawn.sha256 = digest; });
  const city = createSurroundingCity({
    manifestUrl: new URL("https://example.test/manifest.json"), camera: camera(),
    fetch: (async (input: URL | RequestInfo, init?: RequestInit) => {
      const url = new URL(String(input)); calls.push({url, cache:init?.cache});
      return response(url.pathname.endsWith("manifest.json") ? source : sample());
    }) as typeof fetch,
  });
  try {
    await city.ready;
    await until(() => city.residentChunkCount > 0 && !city.pending);
    expect(calls[0].cache).toBe("no-cache");
    expect(calls.slice(1).every(call => call.url.searchParams.get("v") === digest)).toBe(true);
    expect(calls.slice(1).every(call => call.cache === "force-cache")).toBe(true);
  } finally { city.dispose(); }
});

test("streamed city leaves unchanged world transforms cached across rendered frames", async () => {
  const city = createSurroundingCity({
    manifestUrl: new URL("https://example.test/manifest.json"),
    camera: camera(), fetch: sourceFetch(),
  });
  try {
    await city.ready;
    await until(() => city.residentChunkCount > 0 && !city.pending);
    const scene = new Scene();
    scene.matrixAutoUpdate = false;
    scene.add(city.root);
    scene.updateMatrixWorld();
    const child = city.root.children[0].children[0];
    const expected = child.matrixWorld.clone();
    const multiply = spyOn(child.matrixWorld, "multiplyMatrices");
    try {
      for (let frame = 0; frame < 120; frame++) scene.updateMatrixWorld();
      expect(multiply).not.toHaveBeenCalled();
      expect(child.matrixWorld.equals(expected)).toBeTrue();
    } finally { multiply.mockRestore(); }
  } finally { city.dispose(); }
});

test("centimetre geometry preserves exact topology, colour, world coordinates and at most three GL buffers", () => {
  const result = createSurroundingCityChunk(sample(2048), "first");
  const mesh = result.root.children[0] as Mesh;
  const position = mesh.geometry.getAttribute("position") as InterleavedBufferAttribute;
  const color = mesh.geometry.getAttribute("color") as InterleavedBufferAttribute;
  expect(position.data).toBe(color.data);
  expect(position.data.array).toBeInstanceOf(Uint16Array);
  expect(position.normalized).toBeFalse(); expect(color.normalized).toBeTrue();
  expect(position.getX(1)).toBe(51200);
  expect(color.getX(0)).toBeCloseTo(128 / 255, 14);
  expect(color.getY(0)).toBeCloseTo(64 / 255, 14);
  expect(Array.from(mesh.geometry.index!.array)).toEqual([0, 1, 2]);
  result.root.updateMatrixWorld(true);
  const world = new Vector3().fromBufferAttribute(position, 1).applyMatrix4(mesh.matrixWorld);
  expect(world.toArray()).toEqual([2560, 3, 0]);
  expect(mesh.geometry.getAttribute("normal")).toBeUndefined();
  expect(mesh.matrixAutoUpdate).toBeFalse();
  expect(result.root.children[1]).toBeInstanceOf(LineSegments);
  expect(result.bufferCount).toBe(3);
  expect(result.geometryBytes).toBe(3 * 12 + 3 * 2 + 2 * 6);
  disposeSurroundingCityRoot(result.root);
});

test("several source kinds merge into one mesh without rewriting any source triangle", () => {
  const chunk = sample(); chunk.meshes.push({ ...chunk.meshes[0], kind: "building" });
  const result = createSurroundingCityChunk(chunk, "merged");
  const mesh = result.root.children[0] as Mesh;
  expect(result.root.children.filter(child => child instanceof Mesh)).toHaveLength(1);
  expect(Array.from(mesh.geometry.index!.array)).toEqual([0, 1, 2, 3, 4, 5]);
  expect(mesh.geometry.getAttribute("position").count).toBe(6);
  expect(result.bufferCount).toBe(3);
  disposeSurroundingCityRoot(result.root);
});

test("WebGL2 primitive-restart index 65535 keeps Uint32 topology instead of losing triangles", () => {
  const chunk = sample();
  const positions = new Uint16Array(65_536 * 3);
  const colors = new Uint8Array(65_536 * 3);
  positions.set([10, 10, 10], positions.length - 3);
  chunk.meshes[0] = { kind: "building", positionType: "u16cm", positions: encode(positions),
    colors: encode(colors), indices: encode(new Uint32Array([0, 1, 65_535])) };
  const result = createSurroundingCityChunk(chunk, "index-boundary");
  const index = (result.root.children[0] as Mesh).geometry.index!;
  expect(index.array).toBeInstanceOf(Uint32Array);
  expect(Array.from(index.array)).toEqual([0, 1, 65_535]);
  disposeSurroundingCityRoot(result.root);
});

test("light kerbs and dark roof contours retain their separate source colours in one ink buffer", () => {
  const chunk = sample();
  chunk.lines!.colors = encode(new Uint8Array([64, 32, 16, 200, 210, 220]));
  const result = createSurroundingCityChunk(chunk, "ink");
  const ink = result.root.children[1] as LineSegments;
  const position = ink.geometry.getAttribute("position") as InterleavedBufferAttribute;
  const color = ink.geometry.getAttribute("color") as InterleavedBufferAttribute;
  expect(position.data).toBe(color.data);
  expect(color.getX(0)).toBeCloseTo(64 / 255, 14);
  expect(color.getZ(1)).toBeCloseTo(220 / 255, 14);
  expect(result.bufferCount).toBe(3);
  expect(result.geometryBytes).toBe(66);
  disposeSurroundingCityRoot(result.root);
});

test("native Minecraft uses its separate payload and no smooth ink duplicate", () => {
  const result = createSurroundingCityChunk(sample(), "native", true);
  expect(result.root.userData.nativeMinecraft).toBeTrue();
  expect(result.root.children).toHaveLength(1);
  expect(result.bufferCount).toBe(2);
  expect(result.root.children.some(child => child instanceof LineSegments)).toBeFalse();
  disposeSurroundingCityRoot(result.root);
});

test("corrupt indices and mismatched attribute counts cannot publish partial geometry", () => {
  const chunk = sample(); chunk.meshes[0].indices = encode(new Uint32Array([0, 1, 50]));
  expect(() => createSurroundingCityChunk(chunk, "invalid")).toThrow("index exceeds");
  chunk.meshes[0].colors = encode(new Uint8Array([1, 2, 3]));
  expect(() => createSurroundingCityChunk(chunk, "invalid")).toThrow("colour count");
  const malformed = manifest(); malformed.chunks[0].drawn.url = "../../another.json";
  expect(() => validateSurroundingManifest(malformed)).toThrow("descriptor");
});

test("building collision preserves courtyard holes, height clearance and a bounded wall radius", () => {
  const nav: SurroundingNavigation = {
    groundY: 3, ground: [], water: [], buildings: [{
      ...rectangle(0, 0, 20, 20), holes: [rectangle(5, 5, 15, 15).ring], height: 20, minHeight: 2, sourceId: "way/2",
    }],
  };
  expect(surroundingBuildingSolidAt(nav, 3, 6, 3)).toBeTrue();
  expect(surroundingBuildingSolidAt(nav, 10, 6, 10, .3)).toBeFalse();
  expect(surroundingBuildingSolidAt(nav, 5.1, 6, 10, .3)).toBeTrue();
  expect(surroundingBuildingSolidAt(nav, 3, 4, 3)).toBeFalse();
  expect(surroundingBuildingSolidAt(nav, 3, 24, 3)).toBeFalse();
});

test("resident bridge paving, curb and side barriers share geometry lifetime without blocking approaches", async () => {
  const bridge = sample();
  bridge.nav.spreeBridgesV242 = {
    floors: [
      { ...rectangle(295, 340, 405, 360), y: 3.14 },
      { ...rectangle(295, 340, 405, 341.4), y: 3.3 },
    ],
    solids: [{ ...rectangle(295, 339.8, 405, 340), low: 3.3, high: 4.43 }],
  };
  const view = camera();
  let clock = 0;
  const source = manifest();
  source.chunks[0].drawn.bytes = JSON.stringify(bridge).length;
  source.chunks[0].minecraft.bytes = JSON.stringify(bridge).length;
  const city = createSurroundingCity({ camera: view, manifestUrl: new URL("https://example.test/manifest.json"),
    now: () => clock, retireMs: 0,
    fetch: (async (input: URL | RequestInfo) => {
      const path = new URL(String(input)).pathname;
      return response(path.endsWith("manifest.json") ? source : path.endsWith("2048.json") ? sample(2048) : bridge);
    }) as typeof fetch });
  try {
    await city.ready; await until(() => !city.pending);
    expect(city.groundAt(350, 350)).toBe(3.14);
    expect(city.groundAt(350, 340.5)).toBe(3.3);
    expect(city.waterAt(350, 350)).toBeFalse();
    expect(city.waterAt(350, 330)).toBeTrue();
    expect(city.solidAt(350, 3.9, 339.9)).toBeTrue();
    expect(city.solidAt(350, 5, 339.9)).toBeFalse();
    expect(city.solidAt(295.2, 3.9, 350, .42)).toBeFalse();
    expect(city.solidAt(350, 3.9, 340.2, .3)).toBeTrue();
    clock = 1000; view.position.x = 2304; view.lookAt(2304, 0, 256); city.refresh(clock);
    await until(() => !city.pending);
    expect(city.solidAt(350, 3.9, 339.9)).toBeFalse();
    expect(city.navigationTiles.every(t => !t.nav.spreeBridgesV242)).toBeTrue();
  } finally { city.dispose(); }
});

test("malformed bridge navigation cannot publish geometry", () => {
  const chunk = sample();
  chunk.nav.spreeBridgesV242 = { floors: [{ ...rectangle(1, 1, 4, 4), y: NaN }], solids: [] };
  expect(() => createSurroundingCityChunk(chunk, "invalid-bridge")).toThrow("Invalid surrounding-city chunk");
  chunk.nav.spreeBridgesV242 = { floors: [], solids: [{ ...rectangle(1, 1, 4, 4), low: 5, high: 3 }] };
  expect(() => createSurroundingCityChunk(chunk, "invalid-bridge")).toThrow("Invalid surrounding-city chunk");
});

test("moving to a new district releases old geometry and navigation, then reloads on return", async () => {
  const view = camera(), calls: string[] = [], released: string[] = [];
  let clock = 0;
  const city = createSurroundingCity({ camera: view, manifestUrl: new URL("https://example.test/mesh/manifest.json"),
    fetch: sourceFetch(calls), now: () => clock, retireMs: 0,
    onRelease(root) { released.push(root.name); disposeSurroundingCityRoot(root); } });
  await city.ready; await until(() => !city.pending);
  expect(city.residentChunkCount).toBe(1);
  expect(city.groundAt(5, 5)).toBe(3);
  expect(city.groundAt(1000, 5)).toBeNull();
  expect(city.waterAt(350, 350)).toBeTrue();
  expect(city.solidAt(75, 8, 75)).toBeTrue();
  expect(city.navigationTiles).toHaveLength(1);
  const oldNav = city.navigationTiles[0].nav;
  clock = 1000; view.position.x = 2304; view.lookAt(2304, 0, 256); city.refresh(clock);
  await until(() => !city.pending);
  expect(city.residentChunkCount).toBe(1);
  expect(released).toHaveLength(1);
  expect(city.navigationTiles[0].nav).not.toBe(oldNav);
  expect(city.solidAt(75, 8, 75)).toBeFalse();
  clock = 2000; view.position.x = 256; view.lookAt(256, 0, 256); city.refresh(clock);
  await until(() => !city.pending);
  expect(calls.filter(path => path.endsWith("drawn/0.json"))).toHaveLength(2);
  city.dispose();
  expect(city.residentGeometryBytes).toBe(0); expect(city.residentBufferCount).toBe(0);
  expect(city.residentChunkCount).toBe(0); expect(city.navigationTiles).toHaveLength(0);
});

test("bounded overlapping transfers discard the former family on mode changes", async () => {
  const view = camera(1280, 4000);
  let releaseFetch: (() => void) | undefined, active = 0, peak = 0;
  const calls: string[] = [];
  const fetcher = (async (input: URL | RequestInfo, init?: RequestInit) => {
    const path = new URL(String(input)).pathname;
    if (path.endsWith("manifest.json")) return response(manifest());
    calls.push(path); active++; peak = Math.max(peak, active);
    try {
      if (calls.length === 1) await new Promise<void>((resolve, reject) => {
        releaseFetch = resolve;
        init?.signal?.addEventListener("abort", () => reject(new Error("cancelled")), { once: true });
      });
      return response(sample(path.endsWith("2048.json") ? 2048 : 0));
    } finally { active--; }
  }) as typeof fetch;
  const city = createSurroundingCity({ camera: view, manifestUrl: new URL("https://example.test/manifest.json"), fetch: fetcher });
  await city.ready; await until(() => calls.length === 2);
  expect(city.residentChunkCount).toBe(0); expect(peak).toBe(2);
  city.setMode("minecraft"); releaseFetch?.();
  await until(() => !city.pending);
  expect(peak).toBeLessThanOrEqual(3);
  expect(city.residentChunkCount).toBe(2);
  expect(city.root.children.every(child => child.userData.nativeMinecraft === true)).toBeTrue();
  expect(calls.filter(path => path.includes("minecraft"))).toHaveLength(2);
  city.dispose();
});

test("a Day to Schwellenraum change retains the exact same geometry and source request", async () => {
  const calls: string[] = [];
  const city = createSurroundingCity({ camera: camera(), manifestUrl: new URL("https://example.test/manifest.json"), fetch: sourceFetch(calls) });
  await city.ready; await until(() => !city.pending);
  const first = city.root.children[0];
  city.setMode("schwellenraum"); city.setMode("night"); city.setMode("snowstorm");
  expect(city.root.children[0]).toBe(first);
  expect(calls).toHaveLength(2);
  city.dispose();
});

test("an aborted pending load cannot resurrect a disposed viewer", async () => {
  let finish: (() => void) | undefined;
  const city = createSurroundingCity({ camera: camera(), manifestUrl: new URL("https://example.test/manifest.json"),
    fetch: (async () => { await new Promise<void>(resolve => { finish = resolve; }); return response(manifest()); }) as typeof fetch });
  city.dispose(); finish?.(); await city.ready;
  expect(city.manifest).toBeNull(); expect(city.root.children).toHaveLength(0);
  expect(city.residentBufferCount).toBe(0);
});

test("retirement budgets never remove a tile that is still in the wide visible view", async () => {
  const city = createSurroundingCity({ camera: camera(1280, 4000), manifestUrl: new URL("https://example.test/manifest.json"),
    fetch: sourceFetch(), residentBudgetBytes: 1, retireMs: 0 });
  await city.ready; await until(() => !city.pending);
  city.refresh(performance.now() + 1000);
  expect(city.residentChunkCount).toBe(2);
  expect(city.residentBufferCount).toBe(6);
  city.dispose();
});

async function compressedCity(options: { fallback?: boolean; decodedHeader?: boolean; declaredDelta?: number; prefetch?: boolean } = {}) {
  const payload = JSON.stringify(sample());
  const packed = Bun.gzipSync(payload);
  const data = manifest();
  data.chunks = [data.chunks[0]];
  data.chunks[0].drawn = { url: "0.drawn.json.gz", bytes: packed.byteLength,
    encoding: "gzip", decodedBytes: new TextEncoder().encode(payload).byteLength + (options.declaredDelta ?? 0) };
  if (options.prefetch) data.chunks.push({ ...data.chunks[0], id: "prefetched-gzip",
    drawn: { ...data.chunks[0].drawn, url: "prefetched.drawn.json.gz" } });
  const errors: string[] = [];
  const original = globalThis.DecompressionStream;
  if (options.fallback) Object.defineProperty(globalThis, "DecompressionStream", { value: undefined, configurable: true });
  const city = createSurroundingCity({ camera: camera(), manifestUrl: new URL("https://example.test/manifest.json"),
    onError(message) { errors.push(message); },
    fetch: (async (input: RequestInfo | URL) => {
      if (String(input).endsWith("manifest.json")) return response(data);
      return options.decodedHeader
        ? new Response(payload, { headers: { "Content-Encoding": "gzip" } })
        : new Response(packed);
    }) as typeof fetch });
  try { await city.ready; await until(() => !city.pending); }
  finally { if (options.fallback) Object.defineProperty(globalThis, "DecompressionStream", { value: original, configurable: true }); }
  return { city, errors };
}

test("lossless gzip chunks decode through the browser stream with identical geometry", async () => {
  const { city, errors } = await compressedCity();
  expect(errors).toHaveLength(0);
  expect(city.residentChunkCount).toBe(1);
  expect(city.residentBufferCount).toBe(3);
  expect(city.groundAt(5, 5)).toBe(3);
  city.dispose();
});

test("older browsers use the bounded bundled inflater without retaining compressed source", async () => {
  const { city, errors } = await compressedCity({ fallback: true });
  expect(errors).toHaveLength(0);
  expect(city.residentChunkCount).toBe(1);
  expect(city.residentGeometryBytes).toBe(54);
  city.dispose(); expect(city.residentGeometryBytes).toBe(0);
});

test("HTTP gzip decoded by Fetch is not decoded a second time", async () => {
  const { city, errors } = await compressedCity({ decodedHeader: true });
  expect(errors).toHaveLength(0);
  expect(city.residentChunkCount).toBe(1);
  city.dispose();
});

test("gzip size violations publish no partial geometry in either browser path", async () => {
  for (const fallback of [false, true]) {
    const { city, errors } = await compressedCity({ fallback, declaredDelta: -5 });
    expect(errors).toHaveLength(1);
    expect(city.residentChunkCount).toBe(0);
    expect(city.residentGeometryBytes).toBe(0);
    city.dispose();
  }
});

test("mapped bridge courses remain walkable over water without opening the entire river", async () => {
  const tile = sample();
  tile.nav.bridges = [rectangle(330, 290, 345, 410)];
  const data = manifest(); data.chunks = [data.chunks[0]];
  data.chunks[0].drawn.bytes = JSON.stringify(tile).length;
  const city = createSurroundingCity({ camera: camera(), manifestUrl: new URL("https://example.test/manifest.json"),
    fetch: (async (input: RequestInfo | URL) => response(String(input).endsWith("manifest.json") ? data : tile)) as typeof fetch });
  await city.ready; await until(() => !city.pending);
  expect(city.waterAt(340, 350)).toBeFalse();
  expect(city.waterAt(360, 350)).toBeTrue();
  expect(city.groundAt(110, 100)).toBe(3.09);
  city.dispose();
});

test("a transient manifest error retries before giving up on surrounding coverage", async () => {
  let attempts = 0;
  const errors: string[] = [];
  const normal = sourceFetch();
  const city = createSurroundingCity({ camera: camera(), manifestUrl: new URL("https://example.test/manifest.json"),
    onError: message => errors.push(message), fetch: (async (input: RequestInfo | URL, init?: RequestInit) => {
      if (String(input).endsWith("manifest.json") && ++attempts === 1) return new Response("try again", { status: 503 });
      return normal(input, init);
    }) as typeof fetch });
  await city.ready; await until(() => !city.pending);
  expect(attempts).toBe(2); expect(errors).toHaveLength(0);
  expect(city.residentChunkCount).toBe(1); city.dispose();
});

test("disposing during a manifest retry clears the timer and settles ready", async () => {
  let attempts = 0;
  const city = createSurroundingCity({ camera: camera(), manifestUrl: new URL("https://example.test/manifest.json"),
    fetch: (async () => { attempts++; return new Response("busy", { status: 503 }); }) as typeof fetch });
  await until(() => attempts === 1);
  await new Promise(resolve => setTimeout(resolve, 2));
  city.dispose(); await city.ready;
  expect(attempts).toBe(1); expect(city.manifest).toBeNull();
});


test("cooperative chunk loading preserves exact buffers, source navigation and THREE bounds", async () => {
  const chunk = sample();
  const positions = new Uint16Array(24_576 * 3), colors = new Uint8Array(positions.length);
  for (let i = 0; i < positions.length; i++) { positions[i] = i * 37 % 60_001; colors[i] = i % 256; }
  chunk.meshes.push({ kind: "building", positionType: "u16cm", positions: encode(positions),
    colors: encode(colors), indices: encode(Uint32Array.from({ length: 24_576 }, (_, i) => i)) });
  chunk.lines = { positions: encode(positions), colors: encode(colors) };
  for (const minecraft of [false, true]) {
    const synchronous = createSurroundingCityChunk(chunk, "exact", minecraft);
    let yields = 0;
    const cooperative = await createSurroundingCityChunkCooperatively(chunk, "exact", minecraft,
      { budgetMs: 0, yield: async () => { yields++; } });
    expect(yields).toBeGreaterThan(20);
    expect(cooperative.nav).toBe(chunk.nav);
    expect(cooperative.geometryBytes).toBe(synchronous.geometryBytes);
    expect(cooperative.bufferCount).toBe(synchronous.bufferCount);
    expect(cooperative.root.children).toHaveLength(synchronous.root.children.length);
    for (let i = 0; i < cooperative.root.children.length; i++) {
      const mesh = cooperative.root.children[i] as Mesh;
      const expected = synchronous.root.children[i] as Mesh;
      const position = mesh.geometry.getAttribute("position") as InterleavedBufferAttribute;
      const reference = expected.geometry.getAttribute("position") as InterleavedBufferAttribute;
      expect(position.data.array).toEqual(reference.data.array);
      expect(mesh.geometry.index?.array).toEqual(expected.geometry.index?.array);
      expect(mesh.geometry.boundingBox).toEqual(expected.geometry.boundingBox);
      expect(mesh.geometry.boundingSphere).toEqual(expected.geometry.boundingSphere);
      // Independently compare the cooperative bounds to THREE's original full scans.
      expected.geometry.computeBoundingBox(); expected.geometry.computeBoundingSphere();
      expect(mesh.geometry.boundingBox).toEqual(expected.geometry.boundingBox);
      expect(mesh.geometry.boundingSphere).toEqual(expected.geometry.boundingSphere);
      expect(mesh.matrixAutoUpdate).toBeFalse();
      expect(mesh.matrix).toEqual(expected.matrix);
    }
    disposeSurroundingCityRoot(synchronous.root); disposeSurroundingCityRoot(cooperative.root);
  }
});

test("cooperative work yields by elapsed budget instead of a timer for every stream", async () => {
  let yields = 0, clock = 0;
  const result = await createSurroundingCityChunkCooperatively(sample(), "budget", false,
    { budgetMs: 3, now: () => ++clock, yield: async () => { yields++; } });
  expect(yields).toBe(2);
  disposeSurroundingCityRoot(result.root);
  yields = 0;
  const fast = await createSurroundingCityChunkCooperatively(sample(), "fast", false,
    { budgetMs: 3, now: () => 0, yield: async () => { yields++; } });
  expect(yields).toBe(0);
  disposeSurroundingCityRoot(fast.root);
});

test("cancelling during cooperative decode rejects before any chunk can be published", async () => {
  const controller = new AbortController(); let yields = 0;
  await expect(createSurroundingCityChunkCooperatively(sample(), "cancelled", false,
    { signal: controller.signal, budgetMs: 0, yield: async () => { yields++; controller.abort(); } }))
    .rejects.toMatchObject({ name: "AbortError" });
  expect(yields).toBe(1);
  await expect(createSurroundingCityChunkCooperatively(sample(), "already cancelled", false,
    { signal: controller.signal, yield: async () => { throw new Error("must not yield"); } }))
    .rejects.toMatchObject({ name: "AbortError" });
});


test("cancellation disposes meshes and both lighting materials already prepared before publication", async () => {
  for (const stopAt of [5, 7]) {
    const controller = new AbortController(); let yields = 0;
    const geometryDisposal = spyOn(BufferGeometry.prototype, "dispose");
    const materialDisposal = spyOn(Material.prototype, "dispose");
    try {
      await expect(createSurroundingCityChunkCooperatively(sample(), "cancel prepared bounds", false,
        { signal: controller.signal, budgetMs: 0, yield: async () => { if (++yields === stopAt) controller.abort(); } }))
        .rejects.toMatchObject({ name: "AbortError" });
      expect(geometryDisposal).toHaveBeenCalledTimes(stopAt === 5 ? 1 : 2);
      expect(materialDisposal).toHaveBeenCalledTimes(stopAt === 5 ? 2 : 3);
    } finally { geometryDisposal.mockRestore(); materialDisposal.mockRestore(); }
  }
});


function broadManifest(count = 6): SurroundingCityManifest {
  const base = manifest();
  base.chunks = Array.from({ length: count }, (_, index) => ({
    ...base.chunks[0], id: `wide-${index}`, bounds: [index * 512, 0, (index + 1) * 512, 512],
    drawn: { url: `${index}.json`, bytes: JSON.stringify(sample(index * 512)).length },
    minecraft: { url: `${index}.json`, bytes: JSON.stringify(sample(index * 512)).length },
  }));
  return base;
}

test("three requests overlap while publication keeps exact focused-first geometry", async () => {
  const source = broadManifest(), requested: number[] = [], published: string[] = [];
  const gates = new Map<number, () => void>();
  const city = createSurroundingCity({ camera: camera(256, 8000),
    manifestUrl: new URL("https://example.test/manifest.json"),
    onAttach: root => published.push(root.name),
    fetch: (async (input: URL | RequestInfo) => {
      const path = new URL(String(input)).pathname;
      if (path.endsWith("manifest.json")) return response(source);
      const id = Number(path.slice(1).split(".")[0]); requested.push(id);
      if (id < 3) await new Promise<void>(resolve => gates.set(id, resolve));
      return response(sample(id * 512));
    }) as typeof fetch,
  });
  try {
    await city.ready; await until(() => gates.size === 3);
    expect(requested).toEqual([0, 1, 2]);
    gates.get(2)!(); gates.get(1)!();
    await new Promise(resolve => setTimeout(resolve, 12));
    expect(published).toHaveLength(0); expect(requested).toHaveLength(3);
    gates.get(0)!(); await until(() => !city.pending);
    expect(city.residentChunkCount).toBe(6);
    for (let i = 0; i < 6; i++) {
      const actual = city.root.children[i];
      const exact = createSurroundingCityChunk(sample(i * 512), `wide-${i}`);
      expect(actual.name).toBe(exact.root.name);
      for (let child = 0; child < actual.children.length; child++) {
        const a = (actual.children[child] as Mesh).geometry;
        const b = (exact.root.children[child] as Mesh).geometry;
        const av = a.getAttribute("position"), bv = b.getAttribute("position");
        expect(av instanceof InterleavedBufferAttribute ? av.data.array : av.array)
          .toEqual(bv instanceof InterleavedBufferAttribute ? bv.data.array : bv.array);
        expect(a.index?.array).toEqual(b.index?.array);
      }
      disposeSurroundingCityRoot(exact.root);
    }
  } finally { for (const release of gates.values()) release(); city.dispose(); }
});

test("new camera regions load immediately but prefetch only after continuing visibility", async () => {
  const source = broadManifest(), view = camera(-10000, 8000), calls: number[] = [];
  const gates = new Map<number, () => void>();
  let clock = 0;
  const city = createSurroundingCity({ camera: view, now: () => clock,
    manifestUrl: new URL("https://example.test/manifest.json"),
    fetch: (async (input: URL | RequestInfo) => {
      const path = new URL(String(input)).pathname;
      if (path.endsWith("manifest.json")) return response(source);
      const id = Number(path.slice(1).split(".")[0]); calls.push(id);
      if (id < 3) await new Promise<void>(resolve => gates.set(id, resolve));
      return response(sample(id * 512));
    }) as typeof fetch,
  });
  try {
    await city.ready;
    expect(calls).toEqual([]);
    view.position.set(256, 500, 256); view.lookAt(256, 0, 256);
    clock = 300; city.refresh(clock);
    await until(() => calls.length > 0);
    expect(calls).toEqual([0]);
    clock = 600; city.refresh(clock);
    await until(() => gates.size === 3);
    expect(calls).toEqual([0, 1, 2]);
    for (const release of gates.values()) release();
    await until(() => !city.pending);
    expect(city.residentChunkCount).toBe(6);
  } finally { city.dispose(); for (const release of gates.values()) release(); }
});

test("a named touch jump keeps foreground ownership and resumes speculation without dropping distant detail", async () => {
  for (const mobile of [true, false]) {
    const view = camera(-10000, 8000), calls: number[] = [], published: string[] = [];
    let clock = 0, release!: () => void;
    const first = new Promise<void>(resolve => { release = resolve; });
    const city = createSurroundingCity({
      camera: view, now: () => clock, retireAfterJumpM: mobile ? 128 : undefined,
      manifestUrl: new URL("https://example.test/manifest.json"),
      onAttach: group => published.push(group.name),
      fetch: (async (input: URL | RequestInfo) => {
        const path = new URL(String(input)).pathname;
        if (path.endsWith("manifest.json")) return response(broadManifest());
        const id = Number(path.slice(1).split(".")[0]); calls.push(id);
        if (id === 2) await first;
        return response(sample(id * 512));
      }) as typeof fetch,
    });
    try {
      await city.ready;
      expect(calls).toEqual([]);
      view.position.set(256, 500, 256); view.lookAt(256, 0, 256);
      const destination = { x: 256, z: 256, required: ["wide-2", "wide-3", "wide-4"] };
      clock = 300;
      city.setPlaceFocusV383(destination);
      await until(() => calls.length >= (mobile ? 1 : 3));
      expect(calls).toEqual(mobile ? [2] : [2,3,4]);
      clock += 2 * SURROUNDING_CITY_SCAN_MS;
      city.setPlaceFocusV383(destination);
      city.refresh(clock);
      expect(calls).toEqual(mobile ? [2] : [2,3,4]);
      clock += SURROUNDING_CITY_SCAN_MS;
      city.refresh(clock);
      await until(() => calls.length === 3);
      release();
      await until(() => !city.pending);
      expect(published.slice(0,3)).toEqual([2,3,4].map(i => "Surrounding Berlin outline wide-" + i));
      expect(calls.slice().sort()).toEqual([0,1,2,3,4,5]);
      expect(city.residentChunkCount).toBe(6);
    } finally { release(); city.dispose(); }
  }
});

test("prefetch reserves worst-case bytes and ignores extraneous uncompressed decodedBytes", async () => {
  const source = broadManifest(5), calls: number[] = [], releases: (() => void)[] = [];
  const declared = Math.floor(SURROUNDING_CITY_PREFETCH_BYTES * .6);
  for (const d of source.chunks) Object.assign(d.drawn, { bytes: declared, decodedBytes: "not-used" });
  const city = createSurroundingCity({ camera: camera(256, 8000),
    manifestUrl: new URL("https://example.test/manifest.json"),
    fetch: (async (input: URL | RequestInfo, init?: RequestInit) => {
      const path = new URL(String(input)).pathname;
      if (path.endsWith("manifest.json")) return response(source);
      calls.push(Number(path.slice(1).split(".")[0]));
      await new Promise<void>(resolve => {
        releases.push(resolve); init?.signal?.addEventListener("abort", resolve, { once: true });
      });
      return response(sample());
    }) as typeof fetch,
  });
  try {
    await city.ready; await until(() => calls.length === 2);
    await new Promise(resolve => setTimeout(resolve, 12));
    // Foreground is separate; two 2.4 MiB reservations cannot enter the 4 MiB pool.
    expect(calls).toEqual([0, 1]);
  } finally { city.dispose(); for (const release of releases) release(); }
  await until(() => !city.pending);
  expect(city.residentChunkCount).toBe(0);
});

test("oversized gzip candidates stay serial even when compressed bytes are small", async () => {
  const source = broadManifest(2), calls: string[] = [], releases: (() => void)[] = [];
  source.chunks[1].drawn = { url: "1.json.gz", bytes: 100,
    encoding: "gzip", decodedBytes: SURROUNDING_CITY_PREFETCH_BYTES + 1 };
  const city = createSurroundingCity({ camera: camera(256, 8000),
    manifestUrl: new URL("https://example.test/manifest.json"),
    fetch: (async (input: URL | RequestInfo, init?: RequestInit) => {
      const path = new URL(String(input)).pathname;
      if (path.endsWith("manifest.json")) return response(source);
      calls.push(path);
      await new Promise<void>(resolve => {
        releases.push(resolve); init?.signal?.addEventListener("abort", resolve, { once: true });
      });
      return response(sample());
    }) as typeof fetch,
  });
  try {
    await city.ready;
    await new Promise(resolve => setTimeout(resolve, 12));
    expect(calls).toEqual(["/0.json"]);
  } finally { city.dispose(); for (const release of releases) release(); }
  await until(() => !city.pending);
});

test("a camera turn aborts all old prefetched responses and ignores their late arrival", async () => {
  const view = camera(256, 8000), source = broadManifest(), stale: AbortSignal[] = [];
  const releases: (() => void)[] = [], errors: string[] = [];
  let clock = 0;
  const city = createSurroundingCity({ camera: view, now: () => clock,
    manifestUrl: new URL("https://example.test/manifest.json"), onError: message => errors.push(message),
    fetch: (async (input: URL | RequestInfo, init?: RequestInit) => {
      if (String(input).endsWith("manifest.json")) return response(source);
      stale.push(init!.signal!);
      // Deliberately emulate a source which finishes despite cancellation.
      await new Promise<void>(resolve => releases.push(resolve));
      return response(sample());
    }) as typeof fetch,
  });
  await city.ready; await until(() => stale.length === 3);
  view.position.x = 50_000; view.lookAt(50_000, 0, 256); clock = 1000;
  city.refresh(clock);
  expect(stale.every(signal => signal.aborted)).toBeTrue();
  for (const release of releases) release();
  await until(() => !city.pending);
  expect(city.residentChunkCount).toBe(0); expect(city.residentGeometryBytes).toBe(0);
  expect(errors).toEqual([]); city.dispose();
});


test("prefetched gzip keeps identical geometry in streaming, fallback and HTTP-decoded paths", async () => {
  for (const flags of [{}, { fallback: true }, { decodedHeader: true }]) {
    const { city, errors } = await compressedCity({ ...flags, prefetch: true });
    try {
      expect(errors).toEqual([]);
      expect(city.residentChunkCount).toBe(2);
      expect(city.residentGeometryBytes).toBe(108);
      expect(city.residentBufferCount).toBe(6);
    } finally { city.dispose(); }
  }
});

test("malformed prefetched gzip never publishes incomplete geometry", async () => {
  for (const flags of [{}, { fallback: true }, { decodedHeader: true }]) {
    const { city, errors } = await compressedCity({ ...flags, prefetch: true, declaredDelta: -5 });
    try {
      expect(errors).toHaveLength(2);
      expect(city.residentChunkCount).toBe(0);
      expect(city.residentGeometryBytes).toBe(0);
    } finally { city.dispose(); }
  }
});

test("renderer suspension retains resident packets and resumes requests with unchanged geometry", async () => {
  let active = true;
  let clock = 0;
  const view = camera(), calls: string[] = [];
  const city = createSurroundingCity({ manifestUrl: new URL("https://example.test/manifest.json"),
    camera: view, fetch: sourceFetch(calls), isActive: () => active, now: () => clock });
  try {
    await city.ready;
    await until(() => city.residentChunkCount > 0 && !city.pending);
    const first = city.root.children[0], bytes = city.residentGeometryBytes;
    const count = calls.length;
    active = false;
    view.position.x += 2048; view.updateMatrixWorld(); clock = 5000; city.refresh(clock);
    await new Promise(resolve => setTimeout(resolve, 30));
    expect(calls.length).toBe(count);
    expect(city.root.children[0]).toBe(first);
    expect(city.residentGeometryBytes).toBe(bytes);
    active = true; clock = 6000; city.refresh(clock);
    await until(() => calls.length > count && !city.pending);
    expect(city.groundAt(2200, 200)).toBe(3);
  } finally { city.dispose(); }
});

test("a linked opening streams its named owner and both sides of its parcel before the first frame", async () => {
  const source = broadManifest(), focus = { x: 510, z: 256 };
  const requests: number[] = [];
  let firstFrame = false;
  const city = createSurroundingCity({
    camera: camera(focus.x, 8000), now: () => 0,
    manifestUrl: new URL("https://example.test/manifest.json"),
    openingPlaceV378: { ...focus, required: ["wide-4"], beforeFirstFrame: () => !firstFrame,
      pending: () => true, onGeometry() {} },
    fetch: (async (input: URL | RequestInfo) => {
      const path = new URL(String(input)).pathname;
      if (path.endsWith("manifest.json")) return response(source);
      const id = Number(path.slice(1).split(".")[0]);
      requests.push(id);
      return response(sample(id * 512));
    }) as typeof fetch,
  });
  try {
    await city.ready;
    await until(() => city.residentChunkCount === 3 && !city.pending);
    expect(requests).toEqual([4, 0, 1]);
    // A stationary lens releases the ordinary stream immediately, even if the
    // scan deadline is unchanged or the place-specific completion was delayed.
    firstFrame = true;
    city.refresh(0, focus, "idle");
    await until(() => city.residentChunkCount === source.chunks.length && !city.pending);
    expect(requests.toSorted((a,b) => a-b)).toEqual([0,1,2,3,4,5]);
  } finally { city.dispose(); }
});

test("changing landmarks replaces a still-visible opening request, including speculative transfers", async () => {
  const source = broadManifest(6), requests: { id: number; signal: AbortSignal; finish: () => void }[] = [];
  const attached: string[] = [], errors: string[] = [];
  const city = createSurroundingCity({
    camera: camera(256, 8000), now: () => 0,
    manifestUrl: new URL("https://example.test/manifest.json"),
    openingPlaceV378: { x: 256, z: 256, required: ["wide-0"], pending: () => true, onGeometry() {} },
    onAttach: group => attached.push(group.name), onError: message => errors.push(message),
    fetch: (async (input, init) => {
      const path = new URL(String(input)).pathname;
      if (path.endsWith("manifest.json")) return response(source);
      const id = Number(path.slice(1).split(".")[0]);
      await new Promise<void>(finish => requests.push({id, signal: init!.signal!, finish}));
      return response(sample(id * 512));
    }) as typeof fetch,
  });
  try {
    await city.ready;
    await until(() => requests.length === 1);
    city.setPlaceFocusV383({x: 800, z: 256, required: ["wide-2","wide-3"]});
    await until(() => requests.some(r => r.id === 3));
    expect(requests[0].signal.aborted).toBe(true);
    const destination = {x: 1600, z: 256, required: ["wide-5","wide-4"]};
    city.setPlaceFocusV383(destination);
    city.setPlaceFocusV383(destination); // The selection effect can repeat an imperative jump.
    await until(() => requests.some(r => r.id === 5) && requests.some(r => r.id === 4));
    expect(requests.filter(r => r.id <= 3).every(r => r.signal.aborted)).toBe(true);
    expect(requests.filter(r => r.id >= 4)).toHaveLength(2);
    for (const request of requests) request.finish();
    await until(() => attached.length === 2);
    expect(attached).toEqual(["Surrounding Berlin outline wide-5", "Surrounding Berlin outline wide-4"]);
    expect(errors).toEqual([]);
  } finally { city.dispose(); for (const request of requests) request.finish(); }
});

test("a selected tile overlaps its source banks with transport and a stalled bank releases the stream on departure", async () => {
  const view = camera();
  let releasePacket!: () => void, releaseBank!: () => void;
  const packetGate = new Promise<void>(resolve => { releasePacket = resolve; });
  const bankGate = new Promise<void>(resolve => { releaseBank = resolve; });
  const loadSources = detailSources.loadSurroundingDetailSourcesV362;
  let awaitingBank = false, awaitingPacket = false;
  const loader = spyOn(detailSources, "loadSurroundingDetailSourcesV362").mockImplementation(async (id, native, ownership) => {
    if (id === "tile-0") { awaitingBank = true; await bankGate; }
    return loadSources(id, native, ownership);
  });
  const published: string[] = [];
  const city = createSurroundingCity({
    camera: view, manifestUrl: new URL("https://example.test/manifest.json"),
    fetch: (async (input, init) => {
      if (String(input).endsWith("/drawn/0.json")) { awaitingPacket = true; await packetGate; }
      return sourceFetch()(input, init);
    }) as typeof fetch,
    onAttach: root => published.push(root.name),
  });
  try {
    await city.ready;
    await until(() => awaitingBank && awaitingPacket);
    releasePacket();
    view.position.set(2304, 500, 256); view.lookAt(2304, 0, 256);
    city.setPlaceFocusV383({ x: 2304, z: 256, required: ["tile-2048"] });
    await until(() => !city.pending && city.residentChunkCount === 1);
    expect(city.groundAt(2304, 256)).toBe(3);
    releaseBank();
    await Bun.sleep(1);
    expect(published).toEqual(["Surrounding Berlin outline tile-2048"]);
  } finally { city.dispose(); releaseBank(); releasePacket(); loader.mockRestore(); }
});

test("a new landmark cancels the previous source recipe and publishes while that recipe is still pending", async () => {
  const view = camera();
  let first: AbortSignal | undefined, settle!: () => void;
  const hold = new Promise<void>(resolve => { settle = resolve; });
  const published: string[] = [], warnings: string[] = [];
  const city = createSurroundingCity({
    camera: view, manifestUrl: new URL("https://example.test/manifest.json"), fetch: sourceFetch(),
    sourceQuartersV303: true,
    loadSourceQuarterSourcesV309: async (id, _native, signal) => {
      if (id === "tile-0") { first = signal; await hold; }
      return [];
    },
    onAttach: root => published.push(root.name),
    onError: warning => warnings.push(warning),
  });
  try {
    await city.ready;
    await until(() => first !== undefined);
    view.position.set(2304, 500, 256);
    view.lookAt(2304, 0, 256);
    city.setPlaceFocusV383({ x: 2304, z: 256, required: ["tile-2048"] });
    expect(first!.aborted).toBeTrue();
    await until(() => !city.pending && city.residentChunkCount === 1);
    expect(city.groundAt(2304, 256)).toBe(3);
    settle();
    await Bun.sleep(1);
    expect(published).toEqual(["Surrounding Berlin outline tile-2048"]);
    expect(warnings).toEqual([]);
  } finally { settle(); city.dispose(); }
});

test("mobile jumps retire only departed districts before the next fetch; desktop keeps its normal grace period", async () => {
  for (const mobile of [false, true]) {
    const view = camera(), events: string[] = [];
    const city = createSurroundingCity({
      camera: view, now: () => 0, retireAfterJumpM: mobile ? 128 : undefined,
      manifestUrl: new URL("https://example.test/manifest.json"),
      fetch: (async (input, init) => {
        events.push(new URL(String(input)).pathname);
        return sourceFetch()(input, init);
      }) as typeof fetch,
      onRelease: root => { events.push(root.name); disposeSurroundingCityRoot(root); },
    });
    try {
      city.setPlaceFocusV383({x:256,z:256,required:["tile-0","tile-2048"]});
      await city.ready;
      await until(() => !city.pending && city.residentChunkCount===2);
      const retained = city.root.getObjectByName("Surrounding Berlin outline tile-2048");
      expect(retained).toBeDefined();

      view.position.set(2304,500,256); view.lookAt(2304,0,256);
      city.setPlaceFocusV383({x:2304,z:256,required:["tile-2048"]});
      expect(retained!.parent).toBe(city.root);
      expect(city.residentChunkCount).toBe(mobile ? 1 : 2);
      if (!mobile) continue;

      events.length=0;
      view.position.set(256,500,256); view.lookAt(256,0,256);
      city.setPlaceFocusV383({x:256,z:256,required:["tile-0"]});
      await until(() => !city.pending && city.residentChunkCount===1);
      expect(events).toEqual(["Surrounding Berlin outline tile-2048","/drawn/0.json"]);
      expect(city.groundAt(256,256)).toBe(3);
    } finally { city.dispose(); }
  }
});

test("an off-screen owner straddling the selected place follows its style and retires after a pan", async () => {
  const source = manifest(), view = camera(), calls: string[] = [], warnings: string[] = [];
  let clock = 0, retry = false;
  const city = createSurroundingCity({
    camera: view, now: () => clock, retireMs: 0, manifestUrl: new URL("https://example.test/manifest.json"),
    onError: message => warnings.push(message),
    fetch: (async (input, init) => {
      const path = new URL(String(input)).pathname;
      if (path.endsWith("manifest.json")) return response(source);
      if (path.includes("2048") && !retry) { calls.push(path); return new Response("",{status:404}); }
      return sourceFetch(calls)(input,init);
    }) as typeof fetch,
  });
  try {
    city.setPlaceFocusV383({x: 256, z: 256, required: ["tile-2048","tile-0"]});
    await city.ready;
    await until(() => !city.pending);
    expect(calls.slice(0,2)).toEqual(["/drawn/2048.json", "/drawn/0.json"]);
    expect(warnings).toHaveLength(1);
    expect(city.residentChunkCount).toBe(1);
    retry = true;
    city.setMode("minecraft");
    await until(() => !city.pending);
    expect(calls.slice(-2)).toEqual(["/minecraft/2048.json", "/minecraft/0.json"]);
    expect(city.residentChunkCount).toBe(2);
    view.position.set(1280,500,256); view.lookAt(1280,0,256);
    city.refresh(clock += 300, {x:1280, z:256});
    expect(city.residentChunkCount).toBe(0);
  } finally { city.dispose(); }
});

test("paused GPU holds the same queue, prioritises a changed destination and resumes after a draw", async () => {
  const layer = manifest();
  const first = layer.chunks[0];
  layer.chunks = Array.from({length: 48}, (_, i) => ({
    ...first, id: "batch-"+i,
    drawn: {...first.drawn, url:i+".json"}, minecraft: {...first.minecraft, url:"m"+i+".json"},
  }));
  let frame = 710;
  const attached = new Set<string>();
  const city = createSurroundingCity({
    manifestUrl: new URL("https://example.test/manifest.json"), camera: camera(),
    presentedFrame: () => frame,
    onSurfaceResident: (id, yes) => { if (yes) attached.add(id); },
    fetch: (async (input: URL | RequestInfo) =>
      response(String(input).endsWith("manifest.json") ? layer : sample())) as typeof fetch,
  });
  try {
    await city.ready;
    await until(() => city.residentChunkCount === 32);
    await new Promise(resolve => setTimeout(resolve, 125));
    expect(city.residentChunkCount).toBe(32);
    expect(city.pending).toBeTrue();
    const next = layer.chunks.find(({id}) => !attached.has(id))!;
    city.setPlaceFocusV383({ x:256, z:256, required:[next.id] });
    await until(() => attached.has(next.id));
    expect(city.residentChunkCount).toBe(33);
    frame++;
    await until(() => !city.pending);
    expect(city.residentChunkCount).toBe(48);
  } finally { city.dispose(); }
});

test("frame and destination notifications interrupt a parked queue without resetting its budget", async () => {
  let draw = 12;
  const budget = createDistrictFrameV410(() => draw);
  budget.add(6 * 1024 * 1024);
  expect(budget.delay(false)).toBe(16);
  let resumed = false;
  const parked = budget.wait(30_000).then(() => { resumed = true; });
  try {
    budget.onFramePresented();
    await new Promise(resolve => setTimeout(resolve, 12));
    expect(resumed).toBeFalse();
    budget.interrupt();
    await until(() => resumed);
    expect(budget.delay(false)).toBe(80);
    expect(budget.delay(true)).toBe(0);
    resumed = false;
    const next = budget.wait(30_000).then(() => { resumed = true; });
    draw++;
    budget.onFramePresented();
    budget.onFramePresented();
    await until(() => resumed);
    expect(budget.delay(false)).toBe(0);
    await next;
  } finally { budget.interrupt(); await parked; }
});

test("a stationary pending view keeps the tail untouched while transport is full", async () => {
  const source = broadManifest(128), view = camera(256, 150000);
  let clock = 0;
  const calls: AbortSignal[] = [];
  const city = createSurroundingCity({
    camera: view, now: () => clock, manifestUrl: new URL("https://example.test/manifest.json"),
    fetch: (async (input, init) => {
      if (String(input).endsWith("manifest.json")) return response(source);
      const signal = init!.signal!;
      calls.push(signal);
      await new Promise<void>(resolve => signal.addEventListener("abort", () => resolve(), { once: true }));
      return response(sample());
    }) as typeof fetch,
  });
  try {
    await city.ready;
    await until(() => calls.length === 3);
    const tail = city.manifest!.chunks.at(-1)!;
    const id = tail.id;
    let reads = 0;
    Object.defineProperty(tail, "id", { get() { reads++; return id; } });
    for (let i = 0; i < 10; i++) city.refresh(clock += SURROUNDING_CITY_SCAN_MS);
    expect(reads).toBe(0);
    expect(calls).toHaveLength(3);
    // A changed lens invalidates even a busy plan with the same focus.
    view.zoom = 1.1;
    view.updateProjectionMatrix();
    city.refresh(clock += SURROUNDING_CITY_SCAN_MS);
    expect(reads).toBeGreaterThan(0);
  } finally { city.dispose(); }
  expect(calls.every(signal => signal.aborted)).toBeTrue();
});

test("real regional members share bounded transfers and publish once in the requested order", async () => {
  const required = ["orbit409--38912_12288", "pots409--33280_4608_512",
    "horizon409--24576_-24576", "orbit409--38912_14336"];
  const original = globalThis.fetch;
  const calls: AbortSignal[] = [], published: string[] = [], errors: string[] = [];
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  let early = true;
  globalThis.fetch = (async (input, init) => {
    calls.push(init!.signal!);
    if (calls.length === 2) await gate;
    const url = new URL(String(input));
    const bytes = readFileSync(new URL(url.pathname, url));
    const range = new Headers(init?.headers).get("Range");
    if (!range) return new Response(bytes);
    const [, from, to] = /^bytes=(\d+)-(\d+)$/.exec(range)!;
    return new Response(bytes.subarray(+from,+to+1), { status: 206,
      headers: { "Content-Range": "bytes " + from + "-" + to + "/" + bytes.length } });
  }) as typeof fetch;
  const city = createSurroundingCity({
    camera: camera(64000), manifestUrl: new URL("https://example.test/manifest.json"),
    berlinDetailsV378: true, earlyMobileCamera: () => early,
    openingPlaceV378: { x: 64000, z: 256, required, pending: () => false, onGeometry() {} },
    fetch: (async () => response({ ...manifest(), chunks: [] })) as typeof fetch,
    onError: message => errors.push(message),
    onSurfaceResident: (id, yes) => { if (yes) published.push(id); },
  });
  try {
    await city.ready;
    await until(() => calls.length === 2);
    expect(published).toEqual(required.slice(0, 1));
    early = false;
    city.refresh();
    await until(() => calls.length === 4);
    expect(published).toEqual(required.slice(0, 1));
    release();
    await until(() => !city.pending);
    expect(errors).toEqual([]);
    expect(calls).toHaveLength(required.length);
    expect(published).toEqual(required);
    expect(city.residentGeometryBytes).toBeGreaterThan(0);
  } finally {
    release();
    city.dispose();
    globalThis.fetch = original;
  }
});

test("a turn cancels mixed regional and district speculation within the common byte cap", async () => {
  const source = broadManifest(3);
  source.chunks[2].drawn.bytes = 2_800_000;
  const required = ["wide-0", "wide-1", "wide-2", "orbit409--38912_12288", "horizon409--24576_-24576"];
  const original = globalThis.fetch;
  const calls: { path: string; signal: AbortSignal }[] = [];
  globalThis.fetch = (async (input, init) => {
    const path = new URL(String(input)).pathname;
    if (path.endsWith("manifest.json")) return response(source);
    if (path === "/0.json") return response(sample());
    const signal = init!.signal!;
    calls.push({ path, signal });
    await new Promise<void>(resolve => signal.addEventListener("abort", () => resolve(), { once: true }));
    return new Response("");
  }) as typeof fetch;
  const city = createSurroundingCity({
    camera: camera(64000), manifestUrl: new URL("https://example.test/manifest.json"),
    berlinDetailsV378: true, retireMs: 0,
    openingPlaceV378: { x: 64000, z: 256, required, pending: () => false, onGeometry() {} },
  });
  try {
    await city.ready;
    await until(() => calls.length >= 3);
    expect(calls.map(x => x.path.split("/").at(-1))).toEqual(["1.json", "2.json", "h--24576_-24576.bin"]);
    expect(calls.every(({ signal }) => !signal.aborted)).toBeTrue();
    city.setPlaceFocusV383({ x: 64000, z: 256, required: [] });
    expect(calls.every(({ signal }) => signal.aborted)).toBeTrue();
    await until(() => !city.pending);
    expect(city.residentChunkCount).toBe(0);
  } finally { city.dispose(); globalThis.fetch = original; }
});

test("failed digest-addressed packets bypass the cache after cooldown, unversioned ones remain ordinary", async () => {
  for (const versioned of [true,false]) {
    const source = manifest(), requests: (RequestCache|undefined)[] = [];
    let clock = 0;
    source.chunks.length = 1;
    if (versioned) source.chunks[0].drawn.sha256 = "9".repeat(64);
    const city = createSurroundingCity({
      camera: camera(), now: () => clock, manifestUrl: new URL("https://example.test/manifest.json"),
      fetch: (async (input,init) => {
        if (String(input).endsWith("manifest.json")) return response(source);
        requests.push(init?.cache);
        return requests.length === 1 ? new Response("{") : response(sample());
      }) as typeof fetch,
    });
    try {
      await city.ready;
      await until(() => !city.pending);
      expect(city.residentChunkCount).toBe(0);
      expect(requests).toEqual([versioned ? "force-cache" : undefined]);
      city.refresh(clock = 30001);
      await until(() => !city.pending);
      expect(requests[1]).toBe("reload");
      expect(city.residentChunkCount).toBe(1);
    } finally { city.dispose(); }
  }
});
