import { expect, test } from "bun:test";
import { Group, InstancedMesh, Mesh } from "three";
import { attachTegelNatureV406, tegelNatureHostsV406 } from "../src/tegelNatureIndexV406";
import { disposeSurroundingCityRoot } from "../src/disposeSurroundingCityRootV323";
import type { SurroundingChunkGeometry } from "../src/SurroundingCityGeometry";
import { createWestLakesV194, westLakesV194SolidAt } from "../src/WestLakesV194";
import survey from "../src/data/tegelVillaV406.json";

function entry():SurroundingChunkGeometry {
  const root=new Group();
  root.position.set(-3800,2,-6500);
  return {root,origin:[-3800,2,-6500],geometryBytes:0,bufferCount:0,nav:{ground:[],buildings:[],water:[],groundY:3}};
}

test("no partial floor, trees or wetland on aborted attachment",async()=>{
  const e=entry(), cancel=new AbortController();
  cancel.abort();
  await expect(attachTegelNatureV406(e,tegelNatureHostsV406[0].id,false,cancel.signal)).rejects.toThrow();
  expect(e.root.children).toHaveLength(0);
  expect(e.root.userData.tegelLandscapeFloorV378).toBeUndefined();
  expect(e.geometryBytes).toBe(0);
});

for (const native of [false,true]) test("Tegel nature hosts, surfaces and vegetation "+native,async()=>{
  expect(new Set(tegelNatureHostsV406.map(h=>h.id)).size).toBe(68);
  let forest=0,wetland=0,trees=0,grass=0,peak=0,missing=0;
  const signal=new AbortController().signal;
  for (const host of tegelNatureHostsV406) {
    const e=entry();
    await attachTegelNatureV406(e,host.id,native,signal);
    e.root.updateMatrixWorld(true);
    expect(e.geometryBytes).toBeGreaterThan(0);
    expect(e.geometryBytes).toBeLessThan(800000);
    const floor=e.root.userData.tegelLandscapeFloorV378;
    let draws=0;
    e.root.traverse(o=>{
      if (!(o instanceof Mesh)) return;
      draws++;
      const x=o.matrixWorld.elements[12],z=o.matrixWorld.elements[14];
      expect(Number.isFinite(x+z)).toBeTrue();
      if (o instanceof InstancedMesh) {
        expect(o.instanceMatrix.array.every(Number.isFinite)).toBeTrue();
        if (o.name.endsWith("Seggen und Röhricht")) grass+=o.count;
        if (o.name.includes("Stämme")) {
          trees+=o.count;
          if (!host.marsh) {
            for(let i=0;i<o.count;i++) {
              const m=o.instanceMatrix.array;
              if (floor?.(x+m[i*16+12],z+m[i*16+14])==null) missing++;
            }
          }
        }
        return;
      }
      const g=o.geometry, pos=g.getAttribute("position"), ix=g.index!;
      expect(ix.array.every((i:number)=>i<pos.count)).toBeTrue();
      const [a,b,c]=ix.array;
      const at=(k:"getX"|"getY"|"getZ")=>(pos[k](a)+pos[k](b)+pos[k](c))/3;
      expect(floor(x+at("getX"),z+at("getZ"))).toBeCloseTo(at("getY"),2);
      expect(floor(0,0)).toBeNull();
      for (let i=0;i<pos.count;i++) peak=Math.max(peak,pos.getY(i));
      for (let i=0;i<ix.count;i+=3) {
        const a=ix.getX(i),b=ix.getX(i+1),c=ix.getX(i+2);
        const area=.5*Math.abs((pos.getX(a)-pos.getX(b))*(pos.getZ(c)-pos.getZ(b))-
          (pos.getX(c)-pos.getX(b))*(pos.getZ(a)-pos.getZ(b)));
        if(host.marsh) wetland+=area;
        else forest+=area;
      }
    });
    expect(draws).toBeLessThanOrEqual(4);
    disposeSurroundingCityRoot(e.root);
  }
  expect(trees).toBe(34253);
  expect(grass).toBe(9084);
  expect(missing).toBe(0);
  expect(forest).toBeGreaterThan(6810000);
  expect(wetland).toBeGreaterThan(1160000);
  // Highest sampled terrain vertex is 57.89 m NHN with the viewer's 30 m datum.
  expect(peak).toBeCloseTo(27.89,2);
},30000);

test("Villa Borsig has a shared measured roof and a separate cardinal shell",()=>{
  expect(survey.roof).toHaveLength(73);
  const tri=survey.roof.find(t=>Math.min(t[1],t[4],t[7])>18)!;
  const avg=(i:number)=>(tri[i]+tri[i+3]+tri[i+6])/3;
  expect(westLakesV194SolidAt(avg(0),avg(1)-.02,avg(2))).toBeTrue();
  expect(westLakesV194SolidAt(avg(0),25,avg(2))).toBeFalse();
  for (const native of [false,true]) {
    const root=createWestLakesV194(native);
    const villa=root.children.find(c=>c.userData.siteKey==="villa-borsig")!;
    expect(villa.userData.surveyedVillaV406).toBe("DEBE12YYJ0001vVI");
    expect(villa.children).toHaveLength(native?1:2);
    disposeSurroundingCityRoot(root);
  }
});
