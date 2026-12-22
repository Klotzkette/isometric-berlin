import { expect, test } from "bun:test";
import { Group, InstancedMesh } from "three";
import { attachSchlangeV416 } from "../src/SchlangeV416";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";

function empty(): SurroundingChunkGeometry {
  return {
    origin: [-4580,0,4700], root: new Group(), geometryBytes: 0, bufferCount: 0,
    nav: { groundY: 3, ground: [], buildings: [], water: [] },
  };
}

for (const native of [false,true]) test("Schlange " + (native ? "cardinal" : "drawn"), async () => {
  const tile = empty();
  await attachSchlangeV416(tile,native,new AbortController().signal);
  const mesh = tile.root.children[0].children[0] as InstancedMesh;
  expect(mesh.isInstancedMesh).toBe(true);
  expect(tile.root.children[0].children.length).toBe(1);
  expect(tile.geometryBytes).toBeLessThan(560_000);
  expect(tile.bufferCount).toBe(6);
  const bounds = mesh.boundingBox!;
  expect(bounds.min.x).toBeGreaterThan(-4580);
  expect(bounds.max.x).toBeLessThan(-4469);
  expect(bounds.min.z).toBeGreaterThan(4700);
  expect(bounds.max.z).toBeLessThan(5345);
  expect(bounds.max.y-tile.nav.groundY).toBeCloseTo(46);
  const m = mesh.instanceMatrix.array;
  let angled = false;
  for (let i=0;i<m.length;i+=16) if (m[i+2] || m[i+8]) angled = true;
  expect(angled).toBe(!native);

  // The seven roof spines stand over two distinct terraces of four and three bays.
  const buildings = tile.nav.buildings;
  for (const [id,count] of [["35141584",4],["223390882",3]] as const) {
    const body = buildings.filter(b=>b.sourceId==="OSM-way-"+id);
    const roofs = body.filter(b=>Math.abs(b.height-42.51)<.001);
    expect(roofs.length).toBe(count);
    expect(body.filter(b=>b.height===46).length).toBe(count+1);
    expect(body.filter(b=>b.minHeight===0).length).toBeGreaterThanOrEqual(2*count);
  }
  // Sample a column of air in each tunnel and the separate transverse crossing.
  function column(x:number,z:number) {
    return buildings.filter(b => b.ring.slice(1).every(([u,v],k)=>{
      const [a,c] = b.ring[k];
      return (u-a)*(z-tile.origin[2]-c) >= (v-c)*(x-tile.origin[0]-a);
    }));
  }
  for (const [x,z] of [[-4526,4935],[-4509,4935],[-4551,5163],[-4534,5163]]) {
    const volumes = column(x,z);
    expect(volumes.some(b=>Math.abs(b.height-33.78)<.001)).toBe(true);
    expect(volumes.some(b=>b.height>8 && b.height<10)).toBe(true);
    expect(volumes.some(b=>b.minHeight<12 && b.height>12)).toBe(false);
  }
  const crossing = column(-4531,5049);
  expect(crossing.length).toBeGreaterThan(0);
  expect(crossing.every(b=>b.minHeight>7 && b.height<17)).toBe(true);
});

test("cancelled Schlange stream cannot publish buffers or navigation", async () => {
  const tile = empty();
  const controller = new AbortController();
  controller.abort();
  await expect(attachSchlangeV416(tile,false,controller.signal)).rejects.toThrow();
  expect(tile.root.children).toHaveLength(0);
  expect(tile.nav.buildings).toHaveLength(0);
  expect(tile.geometryBytes).toBe(0);
});
