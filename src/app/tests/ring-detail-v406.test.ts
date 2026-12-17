import { expect, test } from "bun:test";
import { InstancedMesh, Mesh, type Object3D } from "three";
import { createRingDetailV406, createGradedRingDetailV406 } from "../src/RingDetailV406";
import { createRailStationsV190 } from "../src/RailStationsV190";
import { createRingStationsV232 } from "../src/RingStationsV232";
import { attachTransportRingStationsV378 } from "../src/transportV378Ring";
import { ringViewsV406 } from "../src/ringViewsV406";
import { isSurveyedOpeningV378, loadBerlinPlaceViewsV378, startupViewSelection, startupFlightView } from "../src/startupView";
import { sightSlug } from "../src/viewNavigation";
import source from "../src/data/ringDetailV406.json";
import rail from "../src/data/railStationsV190.json";

function dispose(root: Object3D) {
  const values = new Set<{dispose():void}>();
  root.traverse(node => {
    if (!(node instanceof Mesh)) return;
    if (node instanceof InstancedMesh) node.dispose();
    for (const item of [node.geometry, node.material, node.userData.dayMaterial, node.userData.nightMaterial]) {
      if (item?.dispose) values.add(item);
    }
  });
  values.forEach(item => item.dispose());
}

test("all Ring platforms open through permanent, linkable views at the local grade", async () => {
  await loadBerlinPlaceViewsV378();
  expect(Object.keys(ringViewsV406)).toHaveLength(27);
  for (const station of source.stations) {
    const name = "S-Bahnhof "+station.name;
    const { target, position } = ringViewsV406[name];
    expect(startupViewSelection([], "#landmark="+sightSlug(name))).toEqual({ name, automatic:false });
    expect(startupFlightView(name).pose).toEqual({position,target});
    expect(isSurveyedOpeningV378(name)).toBe(["Gesundbrunnen","Landsberger Allee"].includes(station.name));
    for (const id of station.platforms) {
      const p = rail.platforms.find(v => v.id === "relation/"+id)!;
      expect(p.station).toBe(station.name);
      expect(Math.hypot(target[0]-p.frame.x, target[2]-p.frame.z)).toBeLessThan(50);
      expect(target[1]).toBeGreaterThan(p.y);
    }
  }
  expect(ringViewsV406["S-Bahnhof Gesundbrunnen"].target[1]).toBeGreaterThan(13);
});

for (const native of [false,true]) {
  test(`bounded station-local geometry, v307 ownership and finite transforms, native=${native}`, () => {
    const ordinary = createRingDetailV406(native);
    const graded = createGradedRingDetailV406(native);
    expect(ordinary.children).toHaveLength(25);
    expect(graded.children.map(m=>m.userData.stationName)).toEqual(["Gesundbrunnen","Landsberger Allee"]);
    const all = [...ordinary.children,...graded.children];
    expect(new Set(all.map(m=>m.userData.stationName)).size).toBe(27);
    let bytes = 0;
    for (const mesh of all) {
      if (!(mesh instanceof InstancedMesh)) throw Error(mesh.name);
      expect(mesh.matrixAutoUpdate).toBe(false);
      expect(mesh.frustumCulled).toBe(true);
      expect(mesh.count).toBeGreaterThan(0);
      expect(mesh.boundingSphere!.radius).toBeLessThan(198);
      expect(mesh.geometry.getAttribute("uv")).toBeUndefined();
      expect(mesh.userData.blockNative).toBe(native);
      expect(mesh.userData.nightMaterial).toBeDefined();
      const m = mesh.instanceMatrix.array;
      expect(m.every(Number.isFinite)).toBe(true);
      if (native) {
        expect(m.every((v,i)=>![1,2,4,6,8,9].includes(i%16) || v===0)).toBe(true);
      }
      bytes += m.byteLength + mesh.instanceColor!.array.byteLength;
    }
    expect(bytes).toBeLessThan(native ? 610000 : 280000);
    dispose(ordinary); dispose(graded);
  });

  test(`Schöneberg puts Ring, signs and tactile strips above S1, roofs stay fixed, native=${native}`, () => {
    const old = createRailStationsV190(native);
    const signs = createRingStationsV232(native);
    const host = old.children.find(c=>c.userData.stationName==="Schöneberg")!;
    const reverse = signs.children.find(c=>c.userData.stationName==="Schöneberg")!;
    const mesh = host.children.find(c=>c instanceof InstancedMesh) as InstancedMesh;
    const rows = mesh.instanceMatrix.array;
    expect(reverse.position.y).toBeCloseTo(6.5);
    expect(host.position.y).toBeCloseTo(6.5);
    const deckHeights = new Set<number>();
    const roofHeights = new Set<number>();
    for (let i=0;i<mesh.count;i++) {
      const y = rows[i*16+13] + host.position.y;
      const h = rows[i*16+5];
      if (Math.abs(h-.36)<1e-5) deckHeights.add(Math.round((y+.18)*100));
      if (Math.abs(h-.20)<1e-5) roofHeights.add(Math.round((y-.08)*100));
      if (Math.abs(h-.67)<1e-5) expect(y).toBeCloseTo(10.46+2.66);
    }
    expect(deckHeights).toEqual(new Set([396,1046]));
    expect(roofHeights).toEqual(new Set(rail.roofs.filter(r=>r.station==="Schöneberg").map(r=>Math.round(r.y*100))));
    expect(rows[(mesh.count-1)*16+13]+host.position.y).toBeCloseTo(10.5,1);
    const before = rows.slice();
    attachTransportRingStationsV378(old,native);
    expect(mesh.instanceMatrix.array).toEqual(before);
    dispose(old); dispose(signs);
  });
}
