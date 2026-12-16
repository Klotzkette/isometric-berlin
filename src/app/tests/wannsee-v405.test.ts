import { expect, test } from "bun:test";
import { Group, InstancedMesh, Mesh } from "three";
import { attachWannseeV405, wannseeHostsV405 } from "../src/wannseeV405";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";

function entry(): SurroundingChunkGeometry {
  return {root:new Group(),origin:[0,0,0],geometryBytes:0,bufferCount:0,
    nav:{groundY:0,ground:[],buildings:[],water:[]}};
}

test("Wannsee leaves unrelated and aborted entries untouched", async () => {
  const tile = entry(), stop = new AbortController();
  await attachWannseeV405(tile,"unrelated",false,stop.signal);
  stop.abort();
  await expect(attachWannseeV405(tile,wannseeHostsV405[0].id,false,stop.signal)).rejects.toThrow();
  expect(tile.root.children.length).toBe(0);
  expect(tile.geometryBytes).toBe(0);
  expect(tile.bufferCount).toBe(0);
});

for (const native of [false,true]) test("Both shorelines and islands, "+(native ? "Native" : "Drawn"), async () => {
  const entries: SurroundingChunkGeometry[] = [];
  const owners = new Set<number>();
  const signal = new AbortController().signal;
  let foliage=0,bytes=0,peak=0;
  for (const host of wannseeHostsV405) {
    const tile = entry();
    await attachWannseeV405(tile,host.id,native,signal);
    entries.push(tile);
    expect(tile.geometryBytes).toBeGreaterThan(0);
    expect(tile.bufferCount).toBeGreaterThan(0);
    bytes+=tile.geometryBytes;
    peak=Math.max(tile.geometryBytes,peak);
    let meshes=0;
    tile.root.traverse(object => {
      expect(object === tile.root || object.matrixAutoUpdate === false).toBe(true);
      for (const id of object.userData.wannseeOwnersV405 ?? []) owners.add(id);
      if (!(object instanceof Mesh)) return;
      meshes++;
      expect(object.userData.keepInMinecraft || !native).toBe(true);
      if (object instanceof InstancedMesh) {
        expect(object.instanceMatrix.array.length).toBe(16*object.count);
        expect(object.instanceMatrix.array.every(Number.isFinite)).toBe(true);
        if (object.name.includes("Röhricht")) foliage+=object.count;
        if (native) {
          expect(object.geometry.type).toBe("BoxGeometry");
          expect(object.instanceMatrix.array.every((value,n) => n%16>=12 || n%16===0 || n%16===5 || n%16===10 || value===0)).toBe(true);
        }
      } else {
        const pos = object.geometry.getAttribute("position");
        const indices = object.geometry.getIndex()!;
        expect(indices.array.every((i:number) => i<pos.count)).toBe(true);
        expect(pos.array.every(Number.isFinite)).toBe(true);
      }
    });
    expect(meshes).toBeLessThanOrEqual(3);
  }
  expect(foliage).toBe((2399+122+704)*3);
  expect(owners.size).toBe(619);
  for (const id of [-41687557,-41687559,-361104781,-937457519,-41684741,13727018458]) expect(owners.has(id)).toBe(true);
  const height = (x:number,z:number) => entries.map(tile=>tile.root.userData.tegelLandscapeFloorV378?.(x,z)).filter(v=>v!=null);
  for (const [x,z] of [[-13536.374,10430.603],[-13522.347,10406.082],[-13613.023,10525.445],
      [-13587.014,10489.609],[-13564.708,10452.414],[-13518.397,10379.381],[-17217.256,9585.754],
      [-17171.323,9536.494],[-15342.407,7157.907]]) {
    const y = height(x,z);
    expect(y.length).toBe(1);
    expect(y[0]).toBeGreaterThan(-1.15);
    expect(y[0]).toBeLessThanOrEqual(3.151);
  }
  expect(height(-13521.283,7836.361)).toEqual([]); // Schwanenwerder, private landing
  expect(height(-13700,9800)).toEqual([]); // open water
  expect(peak).toBeLessThan(270000);
  expect(bytes).toBeLessThan(2100000);
  for (const tile of entries) disposeSurroundingCityRoot(tile.root);
});
