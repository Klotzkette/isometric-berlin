import { describe, expect, test } from "bun:test";
import { Box3, Color, InstancedMesh, Mesh, Raycaster, Vector3 } from "three";
import { createHotelAdlonWingsV412 } from "../src/HotelAdlonWingsV412";
import { setIsoNightPresentation } from "../src/IsometricCityWorld";

describe("Adlon wings and Behrenstraße", () => {
  test("anchors the rear in the unsuppressed decimetre prism", async () => {
    const { buildings } = await Bun.file(new URL(
      "../public/mesh/regierungsviertel/lod2-prisms.json", import.meta.url,
    )).json();
    const hotel = buildings.find((b: {id:string}) => b.id === "K00006ot");
    expect(hotel).toMatchObject({ y0_dm:48, h_dm:115, roof:9999, holes:[] });
    expect(hotel.ring.slice(5,7)).toEqual([[6051,4408],[5680,4516]]);
    for (const [file,call] of [
      ["IsometricCityWorld", "group.add(createHotelAdlonWingsV412())"],
      ["MinecraftVoxelWorld", "group.add(createHotelAdlonWingsV412(true))"],
    ]) {
      const source = await Bun.file(new URL(`../src/${file}.ts`, import.meta.url)).text();
      expect(source).toContain(call);
    }
  });

  for (const native of [false,true]) test(native ? "stepped wings" : "drawn wings", () => {
    const group = createHotelAdlonWingsV412(native);
    expect(group.userData).toMatchObject({
      lod2BuildingId:"K00006ot", sourcePrismSuppressed:false,
      blockNative:native, dormers:15, entrance:"Behrenstraße",
      courtyardWayIds:[420445400,420449359,420449360],
    });
    expect(group.userData.openings).toBeGreaterThan(440);
    expect(group.children).toHaveLength(native ? 1 : 2);
    const bounds = new Box3().setFromObject(group);
    expect(bounds.min.x).toBeGreaterThan(555);
    expect(bounds.max.x).toBeLessThan(637);
    expect(bounds.min.z).toBeGreaterThan(313);
    expect(bounds.max.z).toBeLessThan(454);
    const boxes = group.children.find(o=>o instanceof InstancedMesh) as InstancedMesh;
    expect(boxes.count).toBeLessThan(4100);
    expect(boxes.instanceMatrix.count).toBe(boxes.count);
    const m=boxes.instanceMatrix.array, c=new Color();
    let hood=0, letters=0;
    for (let i=0;i<boxes.count;i++) {
      if(native && (m[16*i+2]!==0 || m[16*i+8]!==0)) throw new Error("Rotated voxel");
      boxes.getColorAt(i,c);
      const x=m[16*i+12], y=m[16*i+13], z=m[16*i+14];
      if(x<590 || x>600 || z<441) continue;
      if(c.getHex()===0x782633 && y>8 && y<9.5) hood++;
      if(c.getHex()===0xe7be78 && y>10 && y<11) letters++;
    }
    expect(hood).toBeGreaterThanOrEqual(4);
    expect(letters).toBeGreaterThan(70);

    // Shoot through the upper roof rather than accepting a painted court.
    const top=(x:number,z:number)=>new Raycaster(
      new Vector3(x,53,z),new Vector3(0,-1,0),
    ).intersectObject(group)[0]?.point.y;
    for(const [x,z] of [[588,345],[592,377],[595,414]]) expect(top(x,z)).toBeUndefined();
    expect(top(574,442)).toBeGreaterThan(31);
    expect(top(585,396)).toBeCloseTo(native?27.39:27.2,2);
    for(const night of [true,false]){
      setIsoNightPresentation(group,night,true,night?"night":"day");
      for(const child of group.children as Mesh[]){
        const material = child.userData[night?"nightMaterial":"dayMaterial"];
        expect(child.material).toBe(material);
        expect(material.map).toBeNull();
        expect(material.vertexColors).toBeTrue();
      }
    }
  });
});
