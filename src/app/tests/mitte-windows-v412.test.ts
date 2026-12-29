import { expect,test } from "bun:test";
import { Mesh, ShaderLib } from "three";
import { createDistantBuildingShells,createProgressiveCityBuildings,facadeWallsOf,setIsoNightPresentation,type PrismPayload } from "../src/IsometricCityWorld";
import { mitteWallMaskV412,exposedMitteWallV412 } from "../src/mitteWindowsV412";
import { serializeObject3DForTransfer,deserializeTransferredObject3D } from "../src/transferableObject3D";
import data from "../public/mesh/regierungsviertel/lod2-prisms.json";
import receipt from "../src/data/mitteWindowsV412.json";
const src = data as unknown as PrismPayload;

test("every exposed Mitte wall is bound to the exact source contour and height",()=>{
  let parts=0, faces=0;
  for (const b of src.buildings) {
    const mask=mitteWallMaskV412(b);
    if (!mask) continue;
    parts++;
    const walls=facadeWallsOf(b).filter(w=>exposedMitteWallV412(mask,w.index));
    faces+=walls.length;
    expect(walls.length).toBeGreaterThan(0);
    expect(walls.every(w=>w.length>=2.5999)).toBe(true);
    expect(mitteWallMaskV412({...b,h_dm:b.h_dm+1})).toBe(0);
    expect(mitteWallMaskV412({...b,ring:[[b.ring[0][0]+1,b.ring[0][1]],...b.ring.slice(1)]})).toBe(0);
  }
  expect(parts).toBe(receipt.parts);
  expect([parts,faces]).toEqual([6107,29919]);
  for(const id of ["Hq6phC2X","PNUhJerP","K00006ot","K0001x9j"]) {
    expect(mitteWallMaskV412(src.buildings.find(b=>b.id===id)!)).toBe(0);
  }
});

test("preview and worker preserve the same exposed faces, without adding roof or court lids",()=>{
  const buildings=src.buildings.filter(b=>["K0002QKJ","K0002RWO","K0002OfM"].includes(b.id));
  const preview=createDistantBuildingShells(src,buildings);
  const detailed=createProgressiveCityBuildings(src,{buildings,includeContext:false});
  const transfer=serializeObject3DForTransfer(detailed);
  const copy=deserializeTransferredObject3D(structuredClone(transfer.object,{transfer:transfer.transfers})) as typeof detailed;
  for (const root of [preview,copy]) {
    const mesh=root.children.find(c=>c instanceof Mesh&&c.geometry.hasAttribute("mitteBay")) as Mesh;
    const g=mesh.geometry, p=g.getAttribute("position"), a=g.getAttribute("mitteBay");
    expect(a.count).toBe(p.count);
    expect(a.array.byteLength).toBe(p.count);
    let tris=0;
    for(let i=0;i<(g.index?.count??p.count);i+=3){
      const ids=[i,i+1,i+2].map(n=>g.index?.getX(n)??n);
      if(!ids.some(n=>a.getX(n)))continue;
      tris++;
      expect(new Set(ids.map(n=>p.getY(n))).size).toBe(2);
      expect(new Set(ids.map(n=>a.getX(n)&15)).size).toBe(2);
      expect(new Set(ids.map(n=>a.getX(n)>>>4)).size).toBe(2);
    }
    expect(tris).toBe(24);
    for(const mode of ["day","night","snowstorm","schwellenraum","day"] as const) {
      setIsoNightPresentation(root,mode==="night",true,mode);
      const lib=mode==="night"?ShaderLib.standard:ShaderLib.basic;
      const shader={vertexShader:lib.vertexShader,fragmentShader:lib.fragmentShader,uniforms:{}};
      mesh.material.onBeforeCompile(shader,{});
      expect(shader.vertexShader.match(/attribute float mitteBay/g)).toHaveLength(1);
      expect(shader.fragmentShader.match(/fwidth\(vMitteBay\)/g)).toHaveLength(1);
      expect(shader.fragmentShader.match(/float headShadow/g)).toHaveLength(1);
    }
  }
});
