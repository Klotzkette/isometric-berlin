import { describe, expect, test } from "bun:test";
import { Box3, LineSegments, Mesh, Object3D, Raycaster, Vector3 } from "three";

import {
  createPotsdamerPlatzPublicRealm,
  POTSDAMER_PUBLIC_REALM_PROFILE,
  POTSDAMER_PUBLIC_REALM_RENDER_BUDGET,
} from "../src/PotsdamerPlatzPublicRealm";

function renderStats(root: Object3D): {
  drawables: number;
  vertices: number;
} {
  let drawables = 0;
  let vertices = 0;
  root.traverse((object) => {
    if (object instanceof Mesh || object instanceof LineSegments) {
      drawables += 1;
      vertices += object.geometry.getAttribute("position")?.count ?? 0;
    }
  });
  return { drawables, vertices };
}

describe("Potsdamer Platz public realm", () => {
  test("anchors the rebuilt pedestrian corridor to official Berlin lights", () => {
    expect(POTSDAMER_PUBLIC_REALM_PROFILE.officialLightIds).toHaveLength(28);
    expect(POTSDAMER_PUBLIC_REALM_PROFILE.officialLightIds[0]).toBe(92334);
    expect(POTSDAMER_PUBLIC_REALM_PROFILE.officialLightIds.at(-1)).toBe(92361);
    expect(POTSDAMER_PUBLIC_REALM_PROFILE.corridorCentreWorldM).toHaveLength(
      14,
    );
    expect(POTSDAMER_PUBLIC_REALM_PROFILE.corridorSegmentCount).toBe(13);
    expect(POTSDAMER_PUBLIC_REALM_PROFILE.geometryStatus).toContain(
      "not duplicated",
    );
    expect(POTSDAMER_PUBLIC_REALM_PROFILE.sourceUrls).toContain(
      "https://gdi.berlin.de/services/wfs/beleuchtung",
    );
  });

  test("paving follows the street grade through every joint and the surveyed crossfall", () => {
    const group = createPotsdamerPlatzPublicRealm("full");
    const mesh = group.getObjectByName("Potsdamer Platz public realm bodies") as Mesh;
    const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
    const surfaceAt = (x: number, z: number, y: number) => {
      ray.ray.origin.set(x, y + .3, z);
      const hit = ray.intersectObject(mesh)[0];
      expect(hit).toBeDefined();
      expect(hit.face!.normal.y).toBeGreaterThan(.98);
      return hit.point.y;
    };
    const centres = POTSDAMER_PUBLIC_REALM_PROFILE.corridorCentreWorldM;
    for (let i = 1; i < centres.length; i++) {
      const a = centres[i - 1], b = centres[i];
      for (const t of [.001, .5, .999]) {
        const [x, y, z] = a.map((coord, axis) => coord + t * (b[axis] - coord));
        expect(Math.abs(surfaceAt(x, z, y) - y - .1)).toBeLessThan(.007);
      }
    }
    // Both lamp bases in pair five differ by 149 mm in elevation.
    const [x, y, z] = centres[4];
    for (const factor of [-.25, .25]) {
      expect(surfaceAt(x + (213.92 - 223.17) * factor, z + (1128.04 - 1138.06) * factor, y))
        .toBeCloseTo(y + .1 + (4.812 - 4.961) * factor, 2);
    }
  });

  test("retains every street-furniture triangle, vertex colour and ink line from v1.0.283", () => {
    const group = createPotsdamerPlatzPublicRealm("full");
    const bodies = (group.getObjectByName("Potsdamer Platz public realm bodies") as Mesh).geometry;
    const ink = (group.getObjectByName("Potsdamer Platz public realm ink lines") as LineSegments).geometry;
    // The street-furniture batch follows the paving in both versions.
    const vertexOffset = bodies.getAttribute("position").count - 2248;
    const hash = new Bun.CryptoHasher("sha256");
    for (const key of ["position", "color"]) {
      const attr = bodies.getAttribute(key);
      hash.update(attr.array.subarray(vertexOffset * attr.itemSize));
    }
    const localIndices = bodies.index!.array.slice(-3552).map(index => index - vertexOffset);
    hash.update(localIndices);
    hash.update(ink.getAttribute("position").array);
    expect(hash.digest("hex")).toBe("fe40a623c5736a58bf96d55cfd4c4b130646e800462d95c286778bae2b139ebf");
  });

  test("draws a bounded, texture-free corridor in full and mobile detail", () => {
    const full = createPotsdamerPlatzPublicRealm("full");
    const mobile = createPotsdamerPlatzPublicRealm("mobile");
    expect(full.userData.keepInMinecraft).toBe(true);
    expect(full.userData.detailProfile).toBe("full");
    expect(mobile.userData.detailProfile).toBe("full");
    expect(
      full.getObjectByName("Potsdamer Platz public realm bodies"),
    ).toBeInstanceOf(Mesh);
    expect(
      full.getObjectByName("Potsdamer Platz public realm ink lines"),
    ).toBeInstanceOf(LineSegments);

    const bounds = new Box3().setFromObject(full);
    expect(bounds.min.x).toBeGreaterThan(60);
    expect(bounds.max.x).toBeLessThan(315);
    expect(bounds.min.z).toBeGreaterThan(1_065);
    expect(bounds.max.z).toBeLessThan(1_250);
    expect(bounds.max.y - bounds.min.y).toBeLessThan(2);

    const fullStats = renderStats(full);
    const mobileStats = renderStats(mobile);
    expect(fullStats.drawables).toBeLessThanOrEqual(
      POTSDAMER_PUBLIC_REALM_RENDER_BUDGET.maximumDrawables,
    );
    expect(fullStats.vertices).toBeGreaterThan(2_000);
    expect(fullStats.vertices).toBeLessThanOrEqual(
      POTSDAMER_PUBLIC_REALM_RENDER_BUDGET.maximumVertices,
    );
    expect(mobileStats).toEqual(fullStats);
  });
});
