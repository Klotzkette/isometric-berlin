import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { Group, InstancedMesh, Mesh } from "three";
import { createMemorialsV378 } from "../src/memorialsV378";
import { memorialViewsV378 } from "../src/memorialsV378Stops";
import { createTiergartenMonuments } from "../src/TiergartenMonuments";
import { virchowGeometryV406, virchowV406 } from "../src/VirchowV406";
import { wallTowerMeshV406, wallTowersV406 } from "../src/WallTowersV406";
import { litfinWatchtowerBoxes } from "../src/LitfinWatchtower";
import { addHumboldthainV406 } from "../src/ParkRuinsV406";
import { createMemorialPlotMeshV378 } from "../src/memorialsV378Plots";
import { northParksV198TerrainAt } from "../src/northParksV198Navigation";

const path="../public/mesh/regierungsviertel/";
const support={ground:()=>3,water:()=>false,blocked:()=>false,hasHost:()=>false};
const data=(name:string)=>Bun.file(new URL(path+name+".json",import.meta.url)).json();
describe("V406 Berlin monuments",()=>{
  test("one protected Karlplatz source draws the catalogue monument, a stale point keeps its predecessor",async()=>{
    const ground=await data("minecraft-voxels"),street=await data("street-details");
    const entry=street.monuments.find((m:any)=>m.osm_key===virchowV406.id);
    expect([entry.x_dm/10,entry.z_dm/10]).toEqual([virchowV406.x,virchowV406.z]);
    const counts=[];
    for(const offset of [0,1]){
      const root=createTiergartenMonuments({...street,monuments:[{...entry,x_dm:entry.x_dm+offset}]},ground)!;
      expect(root.userData.protectedRenderedSourceKeys).toEqual([virchowV406.id]);
      const body=root.getObjectByName("monument bodies") as Mesh;
      body.geometry.computeBoundingBox();
      counts.push(body.geometry.boundingBox!.max.y);
    }
    expect(counts[0]).toBeGreaterThan(10);
    expect(counts[1]).toBeLessThan(8);
    const model=createMemorialsV378(),scene=new Group();
    scene.add(model.root);
    expect(model.refresh(546,-412,false,support,scene)).toBeFalse();
    expect(model.refresh(546,-412,true,support,scene)).toBeTrue();
    expect(model.root.children).toHaveLength(1);
    expect(model.solidAt(546.5,4,-412.3,.01,true)).toBeTrue();
    expect(model.solidAt(550,4,-412.3,.01,true)).toBeFalse();
    expect(model.refresh(546,-412,true,{...support,ground:()=>null},scene)).toBeTrue();
    expect(model.root.children).toHaveLength(0);
    model.dispose();
  });
  test("the historic exterior and the Bernauer reconstruction fit each retained prism",async()=>{
    const core=await data("lod2-prisms"),voxel=await data("minecraft-voxels");
    for(const tower of wallTowersV406.slice(0,2)){
      const owner=core.buildings.find((b:any)=>b.id===tower.id);
      expect(owner.ring.map(([x,z]:number[])=>[x/10,z/10])).toEqual(tower.surface);
      expect((owner.h_dm+owner.y0_dm)/10).toBe(tower.roof);
      const [x,z,width,top]=tower.block;
      const run=voxel.building_rows[Math.floor(z/4)-voxel.grid.min_z_idx]
        .find(([i,w]:number[])=>x/4>=i+voxel.grid.min_x_idx&&x/4<i+w+voxel.grid.min_x_idx);
      if(tower.id==="58945354")expect(run.slice(1,4)).toEqual([width/4,tower.floor*10,top*10]);
      else expect(run).toBeUndefined();
    }
    expect(litfinWatchtowerBoxes().filter(b=>b.cue==="folded-sill")).toHaveLength(4);
    expect(litfinWatchtowerBoxes().filter(b=>b.cue==="glass-sky")).toHaveLength(16);
    const names=Object.keys(memorialViewsV378);
    for(const key of ["Karlplatz","Kieler Eck","Schlesischen Busch","Erna-Berger","Bernauer","Humboldthain",
      "Großer Bunkerberg","Kleiner Bunkerberg","Trauernde Mutter"])expect(names.filter(n=>n.includes(key))).toHaveLength(1);
  });
  for(const native of [false,true]){
    test("Schlesischer Busch requires the matching visible district and releases its buffer "+native,async()=>{
      const site=wallTowersV406[2];
      const bytes=await Bun.file(new URL("../public/mesh/surrounding-berlin-v159/10_5."+(native?"minecraft":"drawn")+".json.gz",import.meta.url)).arrayBuffer();
      const sha=createHash("sha256").update(Buffer.from(bytes)).digest("hex");
      expect(sha).toBe(site.sha![native?1:0]);
      const source=JSON.parse(gunzipSync(Buffer.from(bytes)).toString());
      const owner=source.nav.buildings.find((b:any)=>b.sourceId===site.id);
      expect(owner.height+source.nav.groundY).toBe(native?site.block[3]:site.roof);
      if(!native)expect(owner.ring.slice(0,-1).map(([x,z]:number[])=>[x+5120,z+2560])).toEqual(site.surface);
      const model=createMemorialsV378(),scene=new Group();
      scene.add(model.root);
      expect(model.refresh(site.x,site.z,native,support,scene)).toBeFalse();
      const live={...support,hasHost:(tile:string,hash:string)=>tile==="10_5"&&hash===sha};
      expect(model.refresh(site.x,site.z,native,live,scene)).toBeTrue();
      const mesh=model.root.children[0] as InstancedMesh;
      let freed=0;
      mesh.addEventListener("dispose",()=>freed++);
      expect(model.refresh(site.x,site.z,native,live,scene)).toBeFalse();
      expect(model.refresh(site.x,site.z,native,support,scene)).toBeTrue();
      expect(freed).toBe(1);expect(model.root.children).toHaveLength(0);
      model.dispose();
    });
    test("bounded exact-count meshes, independent cardinal blocks and finite park trim "+native,()=>{
      const statue=virchowGeometryV406(native);
      expect(statue.index!.count/3).toBeLessThan(8500);
      expect(statue.boundingBox!.max.y).toBeGreaterThan(7.3);
      if(native)expect(statue.getAttribute("normal").array.every(v=>Math.abs(v)<.00001||Math.abs(v)>.99999)).toBeTrue();
      for(const site of wallTowersV406){
        const {mesh}=wallTowerMeshV406(site,native);
        expect(mesh.instanceMatrix.count).toBe(mesh.count);
        expect(mesh.count).toBeLessThan(380);
        expect(mesh.instanceMatrix.array.every(Number.isFinite)).toBeTrue();
        if(native)expect(mesh.instanceMatrix.array.every((v,i)=>[0,5,10,12,13,14,15].includes(i%16)||v===0)).toBeTrue();
      }
      const panels:number[][]=[];
      addHumboldthainV406(panels,(rows,...run)=>rows.push(run),native,()=>34);
      expect(panels.length).toBeGreaterThan(250);
      expect(panels.every(p=>p.every(Number.isFinite)&&p[1]+p[4]/2<=(native?57.401:55.401))).toBeTrue();
      const {mesh,solids}=createMemorialPlotMeshV378("schoenholz",native,(x,z)=>northParksV198TerrainAt(x,z,native));
      expect(solids.some(s=>s.x===258.46&&s.z===-6943.286&&s.high>4)).toBeTrue();
      expect(mesh instanceof InstancedMesh?mesh.count:mesh.geometry.getAttribute("position").count/3).toBeLessThan(12000);
    });
  }
});
