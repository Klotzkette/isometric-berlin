import { expect, test } from "bun:test";
import { Group, InstancedMesh, Mesh, type Object3D } from "three";
import { createRingOpeningV408 } from "../src/RingOpeningV408";
import { createGradedRingDetailV406 } from "../src/RingDetailV406";
import { setRingOpeningV408 } from "../src/ringOpeningStateV408";
import { openingSiteOwnerV379 } from "../src/openingSiteOwnerV379";
import { ringViewsV406 } from "../src/ringViewsV406";
import { isSurveyedOpeningV378, loadBerlinPlaceViewsV378 } from "../src/startupView";
import catalogue from "../src/data/ringOpeningV408.json";

function dispose(root: Object3D) {
  const values = new Set<{dispose():void}>();
  root.traverse(member => {
    if (!(member instanceof Mesh)) return;
    if (member instanceof InstancedMesh) member.dispose();
    for (const resource of [member.geometry,member.material,member.userData.dayMaterial,member.userData.nightMaterial]) {
      if (resource?.dispose) values.add(resource);
    }
  });
  values.forEach(resource => resource.dispose());
}

test("all ordinary district tiles touched by the early surfaces are nominated on shared links", async () => {
  await loadBerlinPlaceViewsV378();
  for (const [i,name] of ["S-Bahnhof Gesundbrunnen","S-Bahnhof Landsberger Allee"].entries()) {
    const { target } = ringViewsV406[name];
    expect(isSurveyedOpeningV378(name)).toBe(true);
    const opening = openingSiteOwnerV379(name,target[0],target[2]);
    const touched = new Set(catalogue.drawn[i].points.map(([x,,z]) => Math.floor(x/512)+"_"+Math.floor(z/512)));
    expect(opening.waitForAll).toBe(true);
    expect(opening.required.length).toBe(i===0 ? 2 : 3);
    expect(new Set(opening.required)).toEqual(touched);
  }
  expect(isSurveyedOpeningV378("S-Bahnhof Storkower Straße")).toBe(false);
});

for (const native of [false,true]) test(`early roofs, deck, stairs and platforms are bounded static geometry, native=${native}`, () => {
  const early = createRingOpeningV408(native);
  const family = native ? catalogue.native : catalogue.drawn;
  try {
    expect(early.children.length).toBe(native ? 2 : 4);
    let bytes = 0, treads = 0;
    for (const [i,site] of family.entries()) {
      const mesh = early.children[native ? i : 2*i] as InstancedMesh;
      expect(mesh.isInstancedMesh).toBe(true);
      expect(mesh.matrixAutoUpdate).toBe(false);
      // The five full Gesundbrunnen platforms span 482.575 m. Native
      // platforms are in this batch; drawn platforms use their own mesh.
      expect(mesh.boundingSphere!.radius).toBeLessThan(native && i===0 ? 300 : 130);
      if (native && i===0) {
        expect(mesh.boundingBox!.min.x).toBeCloseTo(1064.177,3);
        expect(mesh.boundingBox!.max.x).toBeCloseTo(1546.752,3);
      }
      const m = mesh.instanceMatrix.array;
      expect(m.every(Number.isFinite)).toBe(true);
      if (native) expect(m.every((v,k) => ![1,2,4,6,8,9].includes(k%16) || v===0)).toBe(true);
      let slot = site.boxes.length;
      for (const [n,x,y,z,ex,ey,ez] of site.runs) {
        const last = slot+n-1;
        for (const [index,sx,sy,sz] of [[slot,x,y,z],[last,ex,ey,ez]]) {
          expect(m[index*16+12]).toBeCloseTo(sx,3);
          expect(m[index*16+13]).toBeCloseTo(sy,3);
          expect(m[index*16+14]).toBeCloseTo(sz,3);
        }
        treads += n;
        slot += n;
      }
      expect(mesh.count).toBe(slot);
      bytes += m.byteLength+mesh.instanceColor!.array.byteLength;
      if (!native) {
        const geometry = (early.children[2*i+1] as Mesh).geometry;
        const positions = geometry.getAttribute("position");
        expect(positions.count).toBe(site.points.length);
        expect(geometry.index!.array.every(v => v<positions.count)).toBe(true);
        expect(positions.array.every(Number.isFinite)).toBe(true);
        bytes += Object.values(geometry.attributes).reduce((sum,a) => sum + a.array.byteLength, geometry.index!.array.byteLength);
      }
    }
    expect(treads).toBe(native ? 916 : 930);
    expect(bytes).toBeLessThan(native ? 140000 : 220000);
  } finally { dispose(early); }
});

test("committing either complete northern owner retires just its early surfaces, rollback restores even after detachment", () => {
  const scene = new Group();
  const worlds = [false,true].map(native => {
    const world = new Group(), early=createRingOpeningV408(native), detail=createGradedRingDetailV406(native);
    world.add(early,detail);
    scene.add(world);
    return {world,early,detail};
  });
  try {
    for (const native of [false,true]) {
      const {world,early,detail} = worlds[Number(native)];
      expect(early.visible).toBe(true);
      setRingOpeningV408(scene,native,false);
      setRingOpeningV408(scene,native,false);
      expect(early.visible).toBe(false);
      expect(detail.visible).toBe(true);
      expect(worlds[Number(!native)].early.visible).toBe(true);
      world.removeFromParent();
      setRingOpeningV408(scene,native,true);
      expect(early.visible).toBe(true);
      scene.add(world);
    }
  } finally { dispose(scene); }
});
