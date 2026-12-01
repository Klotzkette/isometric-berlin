import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { packStreetSurfaces } from "../packStreetSurfaces";
import { decodeLosslessGzipJson, encodeLosslessBase85 } from "../src/losslessGzipBase85";
import { inflateBoundedGzip } from "../src/inflateBoundedGzip";

test("bounded gzip checks all CRC block sizes and trailing bytes", () => {
  for (let length = 0; length < 33; length++) {
    const raw = Uint8Array.from({ length }, (_, i) => (i * 193 + length) & 255);
    const frame = gzipSync(raw);
    expect(inflateBoundedGzip(frame, length)).toEqual(raw);
    frame[frame.length - 8] ^= 0x80;
    expect(() => inflateBoundedGzip(frame, length)).toThrow("checksum");
  }
});

for (const [name, expected] of [
  ["districtStreets", "dc5a8f3f30fe539185b59544f2a6dac4c6c6ee6c6d778783599445c7feb47ae8"],
  ["schlossEastStreets", "af9356e7d1ec706232b7e1b83ddc3d3dc444ff647c5b913f6ae565990f9069a8"],
] as const) {
  test(name + " reproduces every coordinate, index, field and property order", async () => {
    const { surfaces } = await Bun.file(new URL(`../src/data/${name}.json`, import.meta.url)).json();
    const before = JSON.stringify(surfaces);
    const packed = packStreetSurfaces(surfaces);
    const after = JSON.stringify(decodeLosslessGzipJson(packed));
    expect(createHash("sha256").update(after).digest("hex")).toBe(expected);
    expect(after === before).toBeTrue();
    const previous = encodeLosslessBase85(gzipSync(before, { level: 9 }));
    expect(Buffer.byteLength(JSON.stringify(packed))).toBeLessThan(previous.length * 0.56);
    expect(gzipSync(JSON.stringify(packed)).length).toBeLessThan(gzipSync(previous).length * 0.55);
  });
}

test("invalid field lengths, truncated frames and altered checksums fail before returning a street", () => {
  const base64 = Buffer.alloc(24).toString("base64");
  const [row] = packStreetSurfaces([{ positions_cm_b64: base64, indices_b64: base64 }]);
  const [encoded, size] = row.indices_b64;
  for (const invalid of [size + 4, size - 1, 0, 2 * 1024 * 1024 + 4]) {
    expect(() => decodeLosslessGzipJson([{ ...row, indices_b64: [encoded, invalid] }])).toThrow();
  }
  const corrupted = Buffer.from(encoded, "base64");
  corrupted[corrupted.length - 8] ^= 0xff;
  expect(() => decodeLosslessGzipJson([{ ...row, indices_b64: [corrupted.toString("base64"), size] }])).toThrow("checksum");
  expect(() => decodeLosslessGzipJson([{ ...row, indices_b64: [encoded.slice(0, -8), size] }])).toThrow();
});
