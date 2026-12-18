import { expect, test } from "bun:test";
import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Matrix4, Mesh, MeshBasicMaterial, Raycaster, Vector3 } from "three";
import { createDzBankSouthV413 } from "../src/DzBankSouthV413";
import { MINECRAFT_PALETTE } from "../src/visual-modes/minecraft/palette";

// At x=512 this house crosses two resident Alt-Mitte packets. Probe the
// delivered surfaces rather than approximating the host with a bounding box.
async function residentWalls(native: boolean) {
  const family = native ? "Native" : "Drawn";
  const triangles: number[] = [];
  for (const id of native ? ["017", "041"] : ["014", "030"]) {
    const path = "../src/data/altMitteV169" + family + "/packet-" + id + ".json";
    const { origin, meshes } = await Bun.file(new URL(path, import.meta.url)).json();
    for (const mesh of meshes) {
      expect(mesh.positionType).toBe("u16cm");
      const pts = Buffer.from(mesh.positions, "base64");
      const indexes = Buffer.from(mesh.indices, "base64");
      const read = (offset: number) => {
        const i = indexes.readUInt32LE(offset) * 6;
        return [0, 1, 2].map(a => origin[a] + pts.readUInt16LE(i + a * 2) / 100);
      };
      for (let k = 0; k < indexes.length; k += 12) {
        const a = read(k), b = read(k + 4), c = read(k + 8);
        if (Math.max(a[0], b[0], c[0]) < 490 || Math.min(a[0], b[0], c[0]) > 533) continue;
        if (Math.max(a[2], b[2], c[2]) < 449 || Math.min(a[2], b[2], c[2]) > 459) continue;
        triangles.push(...a, ...b, ...c);
      }
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(triangles, 3));
  return new Mesh(geo, new MeshBasicMaterial({ side: DoubleSide }));
}
function fromStreet(x: number, y: number) {
  return new Raycaster(new Vector3(x, y, 466), new Vector3(0, 0, -1), 0, 18);
}

test("all 117 drawn lights face Behrenstraße above the retained folds and stepped crest", async () => {
  const host = await residentWalls(false);
  const mesh = createDzBankSouthV413();
  const color = new Color(), m = new Matrix4(), rows = new Map<number, number>();
  for (let i = 0; i < mesh.count; i++) {
    mesh.getMatrixAt(i, m);
    if (Math.abs(Math.hypot(m.elements[8], m.elements[10]) - .06) > .001) continue;
    rows.set(m.elements[13], (rows.get(m.elements[13]) ?? 0) + 1);
    // Sample both sides of the mullion above the guard glass.
    for (const u of [-.25, .25]) {
      const { x, y, z } = new Vector3(u, .18, .5).applyMatrix4(m);
      const ray = fromStreet(x, y);
      const [front] = ray.intersectObject(mesh);
      const [wall] = ray.intersectObject(host);
      mesh.getColorAt(front.instanceId!, color);
      expect([0x78999f, 0x93aeb3, 0x658692], "glass " + x + "/" + y).toContain(color.getHex());
      expect(front.point.z).toBeCloseTo(z, 3);
      expect(front.point.z).toBeGreaterThan(wall.point.z);
      expect(front.point.z - wall.point.z).toBeLessThan(3.8);
    }
  }
  expect([...rows.values()]).toEqual(Array(9).fill(13));
});

test("native limestone touches every actual 2 m wall step, including the packet seam", async () => {
  const host = await residentWalls(true);
  const mesh = createDzBankSouthV413(true);
  const stone = [];
  for (let i = 0; i < mesh.count; i++) {
    const m = new Matrix4();
    mesh.getMatrixAt(i, m);
    if (Math.abs(m.elements[10] - .24) < .001) stone.push(m.elements);
  }
  for (let x = 491; x < 532; x += 2) {
    for (const y of [6, 14, 20, 22, 24, 26, 28, 30, 32, 34, 36]) {
      const [hostFace] = fromStreet(x, y).intersectObject(host);
      const support = stone.filter(m => Math.abs(m[12] - x) < m[0] / 2 && Math.abs(m[13] - y) < m[5] / 2);
      expect(support).toHaveLength(1);
      expect(support[0][14] + .12).toBeCloseTo(hostFace.point.z + .18, 3);
    }
  }
});

test("one static, touch-visible batch per family, no duplicate boxes or texture coordinates", () => {
  for (const native of [false, true]) {
    const mesh = createDzBankSouthV413(native);
    expect(mesh.matrixAutoUpdate).toBe(false);
    expect(mesh.userData.fullStaticDetailOnTouch).toBe(true);
    expect(mesh.userData.keepInMinecraft).toBe(native);
    expect(mesh.userData.nightMaterial.isMeshStandardMaterial).toBe(true);
    expect(mesh.material).toBe(mesh.userData.dayMaterial);
    expect(mesh.geometry.getAttribute("uv")).toBeUndefined();
    const bytes = mesh.instanceMatrix.array.byteLength + mesh.instanceColor!.array.byteLength +
      Object.values(mesh.geometry.attributes).reduce((sum, a) => sum + a.array.byteLength, 0) +
      mesh.geometry.index!.array.byteLength;
    expect(bytes).toBeLessThan((native ? 64 : 80) * 1024);
    expect(mesh.count).toBe(native ? 829 : 1044);
    const color = new Color(), m = new Matrix4(), keys = new Set<string>();
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, m);
      expect(m.determinant()).toBeGreaterThan(0);
      keys.add(m.elements.join(","));
      if (native) {
        mesh.getColorAt(i, color);
        expect<readonly number[]>(MINECRAFT_PALETTE).toContain(color.getHex());
        for (const j of [1, 2, 4, 6, 8, 9]) expect(m.elements[j]).toBe(0);
      }
    }
    expect(keys.size).toBe(mesh.count);
  }
});
