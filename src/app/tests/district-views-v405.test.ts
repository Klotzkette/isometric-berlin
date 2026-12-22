import { estateViewsV416 } from "../src/estateViewsV416";
import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { PerspectiveCamera } from "three";
import { civicViewsV405, districtViewsV405 } from "../src/districtViewsV405";
import { berlinPlaceViewsV378 } from "../src/berlinPlaceViewsV378";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import { isSurveyedOpeningV378, loadBerlinPlaceViewsV378 } from "../src/startupView";
import { createSurroundingCity, type SurroundingCityManifest } from "../src/SurroundingCity";
import { outlineNavigationEnvelopeBounds } from "../src/outlineNavigationEnvelope";
import profile from "../src/data/townhallV227Profile.json";

test("each required town hall has a local camera without waiting on a district", async () => {
  await loadBerlinPlaceViewsV378();
  expect(Object.keys(civicViewsV405)).toHaveLength(23);
  for (const { name, anchor } of profile.sites) {
    const { target } = civicViewsV405[name];
    expect(Math.hypot(anchor[0]-target[0], anchor[2]-target[2])).toBeLessThan(1);
    expect(isSurveyedOpeningV378(name)).toBeFalse();
  }
});

const source = new URL("../public/mesh/surrounding-berlin-v159/", import.meta.url);
const manifest: SurroundingCityManifest = JSON.parse(await readFile(new URL("manifest.json", source), "utf8"));
const bounds = outlineNavigationEnvelopeBounds();
const destinations = [...Object.keys(districtViewsV405), ...Object.keys(estateViewsV416),
  ...Object.keys(berlinPlaceViewsV378).filter(name => name.startsWith("Schulfarm"))];
for (const name of destinations) for (const native of [false, true]) {
  test("linked view admits a visible packet first, " + name + " native=" + native, async () => {
    await loadBerlinPlaceViewsV378();
    expect(isSurveyedOpeningV378(name)).toBeTrue();
    const { position, target, fov } = berlinPlaceViewsV378[name];
    const [x, , z] = target;
    expect(x >= bounds.minX && x <= bounds.maxX && z >= bounds.minZ && z <= bounds.maxZ).toBeTrue();
    const { required } = openingSiteOwnerV379(name, x, z);
    expect(required).toHaveLength(1);
    const camera = new PerspectiveCamera(fov, native ? .48 : 1.54, .1, 36000);
    camera.position.set(...position);
    camera.lookAt(...target);
    const seen: string[] = [], issues: string[] = [];
    const city = createSurroundingCity({
      camera, mode: native ? "minecraft" : "day", berlinDetailsV378: true,
      manifestUrl: new URL("https://example.test/manifest.json"),
      fetch: (async input => {
        const path = new URL(String(input)).pathname.slice(1);
        return path === "manifest.json"
          ? Response.json({ ...manifest, footprint: [], gardenFootprintStartV330: undefined, chunks: manifest.chunks.filter(c => required.includes(c.id)) })
          : new Response(await readFile(new URL(path, source)));
      }) as typeof fetch,
      openingPlaceV378: { x, z, required, beforeFirstFrame: () => true,
        pending: () => true, onGeometry: id => seen.push(id) },
      onError: message => issues.push(message),
    });
    try {
      await city.ready;
      for (let i=0; i<500 && !issues.length && !seen.length && city.pending; i++)
        await new Promise(resolve => setTimeout(resolve, 5));
      expect(issues).toEqual([]);
      expect(seen).toEqual(required);
      expect(city.residentGeometryBytes).toBeGreaterThan(0);
    } finally { city.dispose(); }
  }, 20_000);
}
