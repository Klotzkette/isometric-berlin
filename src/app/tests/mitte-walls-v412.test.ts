import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import type { Mesh } from "three";
import { createStreamedSurroundingCityChunkV255 } from "../src/SurroundingCity";
import type { SurroundingCityChunk } from "../src/SurroundingCityGeometry";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import index from "../src/data/mitteWallsIndexV412.json";
import receipts from "../src/data/mitteWallsV412.json";
import { mitteWallsV412 } from "../src/mitteWallsV412";

function packet(id: string, family: string): SurroundingCityChunk {
  const url = new URL("../public/mesh/surrounding-berlin-v159/" + id + "." + family + ".json.gz", import.meta.url);
  return JSON.parse(gunzipSync(readFileSync(url)).toString());
}

test("both real packet families admit one bounded host batch with verified, outward-facing upper lights", async () => {
  expect([...new Set(Object.keys(receipts).map(key => key.split(":")[1]))].sort()).toEqual(index);
  expect(index).toHaveLength(27);
  for (const native of [false, true]) {
    const family = native ? "minecraft" : "drawn", seen = new Set<string>();
    let total = 0, max = 0, lights = 0;
    for (const id of index) {
      const host = packet(id, family);
      const entry = await createStreamedSurroundingCityChunkV255(host, id, native, { yield: async () => {} });
      try {
        const mesh = entry.root.getObjectByName("Mitte exposed upper walls v412") as Mesh;
        expect(mesh?.isMesh).toBe(true);
        const { geometry, userData } = mesh;
        const { position, normal, facadeUv } = geometry.attributes;
        const plans = Buffer.from(receipts[(family + ":" + id) as keyof typeof receipts][3] as string, "base64");
        const faces = plans.length / 4;
        expect(geometry.index?.count).toBe(6 * faces);
        expect(position.count).toBe(4 * faces);
        const bytes = Object.values(geometry.attributes).reduce((n, a) => n + a.array.byteLength, geometry.index!.array.byteLength);
        expect(bytes).toBe(208 * faces);
        expect(entry.geometryBytes).toBeGreaterThan(bytes);
        expect(entry.bufferCount).toBeGreaterThan(7);
        max = Math.max(max, faces);
        total += faces;
        const active = new Set<string>(userData.mitteWallOwnersV412.map((r: { id: string }) => r.id));
        const owners = new Set<string>();
        for (let i = 0; i < plans.length; i += 4) {
          const b = host.nav.buildings[plans.readUInt16LE(i)];
          owners.add(b.sourceId);
          seen.add(b.sourceId);
          const edge = plans.readInt16LE(i + 2), j = Math.abs(edge) - 1, k = (j + 1) % b.ring.length;
          const [ax, az] = b.ring[edge > 0 ? j : k], [bx, bz] = b.ring[edge > 0 ? k : j];
          const dx = bx - ax, dz = bz - az, width = Math.hypot(dx, dz);
          const x = position.getX(i), z = position.getZ(i);
          const low = host.nav.groundY + (b.groundOffset ?? 0) - host.origin[1];
          if ((native && dx * dz !== 0) || Math.abs(((z - az) * dx - (x - ax) * dz) / width - .035) > .0001 ||
              (normal.getZ(i) * dx - normal.getX(i) * dz) / width < .99 ||
              position.getY(i) < low + b.minHeight + 2.99 || position.getY(i + 2) > low + b.height - .34)
            throw new Error("Misaligned windows on " + b.sourceId);
          lights += facadeUv.getX(i + 2) * facadeUv.getY(i + 2);
        }
        expect(active).toEqual(owners);
      } finally {
        disposeSurroundingCityRoot(entry.root);
      }
    }
    expect(seen.size).toBe(native ? 1195 : 1383);
    expect(total).toBe(native ? 3071 : 3869);
    expect(max).toBeLessThanOrEqual(383);
    expect(lights).toBeGreaterThan(total);
  }
}, 60_000);

test("never move estimates onto changed source triangles, owners, heights, tile origins or retired owners", () => {
  const id = "-6_-3";
  const missing = (input: SurroundingCityChunk, retired = false) => {
    const build = mitteWallsV412(id, false, input, retired ? { ...input.nav, buildings: [] } : input.nav);
    let next = build.next();
    while (!next.done) next = build.next();
    expect(next.value).toBeUndefined();
  };
  missing(packet(id, "drawn"), true);
  const a = packet(id, "drawn");
  a.meshes[0].indices = "";
  missing(a);
  const b = packet(id, "drawn");
  b.nav.buildings[0].height += .1;
  missing(b);
  const c = packet(id, "drawn");
  c.nav.buildings[0].sourceId += "x";
  missing(c);
  const d = packet(id, "drawn");
  d.origin[0]++;
  missing(d);
  missing(packet(id, "minecraft"));
});
