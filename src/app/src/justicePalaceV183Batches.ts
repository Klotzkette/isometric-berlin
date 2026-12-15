import { setUnitBoxInstanceBounds } from "./unitBoxInstanceBounds";
import { BoxGeometry, Color, InstancedBufferAttribute, InstancedMesh, MeshBasicMaterial, MeshStandardMaterial } from "three";

/** Compact final-count buffers; no maximum-capacity instance allocation. */
export function justicePalaceV183Boxes(rows: readonly number[][], native = false): InstancedMesh {
  const geometry = new BoxGeometry(1, 1, 1);
  geometry.deleteAttribute("uv");
  const day = new MeshBasicMaterial({ color: 0xffffff });
  const night = new MeshStandardMaterial({ color: 0xffffff, flatShading: true, roughness: .88 });
  const mesh = new InstancedMesh(geometry, day, 0);
  const color = new Color();
  const matrices = new Float32Array(rows.length * 16), colors = new Float32Array(rows.length * 3);
  let previousHex: number | undefined;
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i], offset = i * 16;
    const sx = row[3], sy = row[4], sz = row[5];
    if (native) {
      matrices[offset] = sx;
      matrices[offset + 10] = sz;
    } else {
      // Three.js column-major rotation about Y, followed by local-axis scaling.
      // Multiplying the zero entries also preserves the signs of reflected axes.
      const c = Math.cos(row[6]), s = Math.sin(row[6]);
      matrices[offset] = c * sx;
      matrices[offset + 1] = matrices[offset + 3] = 0 * sx;
      matrices[offset + 2] = -s * sx;
      matrices[offset + 4] = matrices[offset + 6] = matrices[offset + 7] = 0 * sy;
      matrices[offset + 8] = s * sz;
      matrices[offset + 9] = matrices[offset + 11] = 0 * sz;
      matrices[offset + 10] = c * sz;
    }
    matrices[offset + 5] = sy;
    matrices[offset + 12] = row[0];
    matrices[offset + 13] = row[1];
    matrices[offset + 14] = row[2];
    matrices[offset + 15] = 1;

    const hex = row[native ? 6 : 7];
    if (i === 0 || hex !== previousHex) {
      color.setHex(hex);
      previousHex = hex;
    }
    color.toArray(colors, i * 3);
  }
  mesh.count = rows.length;
  mesh.instanceMatrix = new InstancedBufferAttribute(matrices, 16);
  mesh.instanceColor = new InstancedBufferAttribute(colors, 3);
  mesh.userData = { dayMaterial: day, nightMaterial: night, textureFree: true, blockNative: native, keepInMinecraft: native };
  setUnitBoxInstanceBounds(mesh);
  return mesh;
}
