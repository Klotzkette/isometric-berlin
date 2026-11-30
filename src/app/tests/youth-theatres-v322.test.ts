import{expect,test}from"bun:test";
import{readFileSync}from"node:fs";
import{Group,InstancedMesh,InterleavedBufferAttribute,Mesh,type Object3D}from"three";
import source from"../src/data/eastParksV198.json";
import data from"../src/data/youthTheatresV322.json";
import previous from"../src/data/archenholdPreviousV322.json";
import{createEastParksV198}from"../src/EastParksV198";
import{createArchenholdV322,hasCompleteArchenholdV322,archenholdPreviousBuildingV322,disposeArchenholdV322}from"../src/ArchenholdV322";
import{createYouthTheatresV322,hasCompleteYouthTheatresV322}from"../src/YouthTheatresV322";
import{prepareArchenholdPreviousV322Steps}from"../src/ArchenholdPreviousV322";
import{createYouthTheatresRuntimeV322Steps}from"../src/YouthTheatresRuntimeV322";
import{archenholdNavigationV322,youthTheatresNavigationV322}from"../src/youthTheatresV322Navigation";
import{interleaveStaticGeometry}from"../src/interleaveStaticGeometry";
import{parkStaticGeometrySteps,parkStaticInstancesSteps}from"../src/losslessStaticStorage";
import{retireSceneMaterialPrograms}from"../src/sceneMaterialPrograms";
import { fetchCityPrismsV383 } from "../src/corePrismChecksV383";
import { youthTheatreControlStepsV322 } from "../src/ArchenholdV322";
const drain=<T>(g:Generator<void,T>)=>{for(;;){const n=g.next();if(n.done)return n.value;}};
function dispose(root:Object3D){const resources=new Set<any>();root.traverse((o:any)=>{if(o.geometry)resources.add(o.geometry);if(o.isInstancedMesh)resources.add(o);for(const m of[o.material,o.userData.dayMaterial,o.userData.nightMaterial,o.userData.schwellenraumMaterial].flat())if(m?.dispose)resources.add(m);});for(const r of resources)r.dispose();root.clear();}
function host(root:Group,native:boolean){return root.children.find(o=>o.name===(native?"East parks v198 13:7 boxes":"East parks v198 13:7 mapped surfaces"))as Mesh;}
const fullPrisms=()=>JSON.parse(readFileSync(new URL("../public/mesh/regierungsviertel/lod2-prisms.json",import.meta.url),"utf8")).buildings;

test("fetched theatre inventory retains the full digest across cancellation and changed expected controls", async () => {
 const source = await fetchCityPrismsV383(new URL("../public/mesh/regierungsviertel/lod2-prisms.json",import.meta.url), {});
 const expected = 881372146;
 const interrupted = youthTheatreControlStepsV322(source.buildings,expected);
 expect(interrupted.next().done).toBeFalse();
 interrupted.return(false);
 const retry = youthTheatreControlStepsV322(source.buildings,[expected]);
 expect(retry.next().done).toBeFalse();
 expect(drain(retry)).toBeTrue();
 expect(youthTheatreControlStepsV322(source.buildings,0).next()).toEqual({done:true,value:false});
 const changed = structuredClone(source.buildings);
 changed[0].ring[0][0]++;
 expect(drain(youthTheatreControlStepsV322(Object.freeze(changed),expected))).toBeFalse();
});

test("privately fetched overflow still fails the canonical inventory proof", async () => {
 const load = (amount:string) => fetchCityPrismsV383(new URL("data:application/json,"+
   encodeURIComponent('{"buildings":[{"height":'+amount+'}]}')), {});
 let hash = 2166136261;
 for(const ch of '[{"height":null}]') hash = Math.imul(hash ^ ch.charCodeAt(0),16777619);
 expect(drain(youthTheatreControlStepsV322((await load("null")).buildings,hash>>>0))).toBeTrue();
 expect(drain(youthTheatreControlStepsV322((await load("1e400")).buildings,hash>>>0))).toBeFalse();
});

test("complete three-source admission, unchanged input and full touch parity",()=>{
 const original=JSON.stringify(source);expect(createArchenholdV322()).toBeNull();expect(createYouthTheatresV322()).toBeNull();expect(createArchenholdV322(false,{sourceBuildings:[source.buildings[0]]})).toBeNull();
 for(const native of[false,true]){const a=createArchenholdV322(native,{sourceBuildings:source.buildings})!,b=createArchenholdV322(native,{sourceBuildings:source.buildings,mobileLike:true})!;try{expect(hasCompleteArchenholdV322(a,native)).toBeTrue();expect(hasCompleteArchenholdV322(a,!native)).toBeFalse();expect(hasCompleteArchenholdV322(a.clone(),native)).toBeFalse();expect(a.children.map((o:any)=>o.geometry.index.count)).toEqual(b.children.map((o:any)=>o.geometry.index.count));expect(a.children).toHaveLength(2);const n=archenholdNavigationV322(a,native)!;expect(n).not.toBeNull();expect(n.solidAt(7037,4,3835)).toBeFalse();expect(n.solidAt(0,4,0)).toBeFalse();expect(n.groundAt(0,0)).toBeNull();(a.children[0]as Mesh).geometry.dispose();expect(hasCompleteArchenholdV322(a,native)).toBeFalse();expect(n.solidAt(7022,6,3840)).toBeFalse();}finally{dispose(a);dispose(b);}}
 const damaged=structuredClone(source.buildings[0]);damaged.nativeRoofRuns[0][0]+=.01;expect(archenholdPreviousBuildingV322(damaged)).toBeFalse();const sparse=structuredClone(source.buildings[0]);delete(sparse.rings[0][0]as any)[0];expect(archenholdPreviousBuildingV322(sparse)).toBeFalse();expect(JSON.stringify(source)).toBe(original);
});

test("both actual old complete hosts stage without mutation, retire only pinned components and restore exact references",()=>{
 for(const native of[false,true]){const old=createEastParksV198(native),model=createArchenholdV322(native,{sourceBuildings:source.buildings})!,m=host(old,native),geometry=m.geometry,index=geometry.index,matrix=m instanceof InstancedMesh?m.instanceMatrix:null,bytes=Buffer.from((matrix??index!).array.buffer).toString("base64");try{
  const tx=drain(prepareArchenholdPreviousV322Steps(old,native,model,source.buildings));expect(tx).not.toBeNull();expect(m.geometry).toBe(geometry);expect(m instanceof InstancedMesh?m.instanceMatrix:null).toBe(matrix);expect(Buffer.from((matrix??index!).array.buffer).toString("base64")).toBe(bytes);old.add(model);expect(tx!.commit(true)).toBeTrue();expect(tx!.complete()).toBeTrue();const p=previous.recipes.variants[native?"minecraft":"drawn-worker"].parts[0],retire=new Set(p.retire);
  if(m instanceof InstancedMesh){const before=matrix!.array,after=m.instanceMatrix.array;let outside=true,inside=true;for(let row=0;row<m.count;row++)for(let k=0;k<16;k++){if(retire.has(row))inside&&=after[row*16+k]===(k===15?1:0);else outside&&=Object.is(after[row*16+k],before[row*16+k]);}expect(inside).toBeTrue();expect(outside).toBeTrue();}
  else{const before=index!.array,after=m.geometry.index!.array;let outside=true,inside=true;for(let row=0;row<before.length/3;row++)for(let k=0;k<3;k++){if(retire.has(row))inside&&=after[row*3+k]===before[row*3];else outside&&=after[row*3+k]===before[row*3+k];}expect(inside).toBeTrue();expect(outside).toBeTrue();}
  tx!.rollback();expect(m.geometry).toBe(geometry);expect(m instanceof InstancedMesh?m.instanceMatrix:null).toBe(matrix);expect(Buffer.from((matrix??index!).array.buffer).toString("base64")).toBe(bytes);
 }finally{dispose(old);if(!model.parent)dispose(model);}}
});

test("real authored family lifetime supports native interleave, parking, shader retirement and disposed-model rollback",()=>{
 for(const native of[false,true]){const old=createEastParksV198(native),m=host(old,native),geometry=m.geometry,index=geometry.index,matrix=m instanceof InstancedMesh?m.instanceMatrix:null;try{if(native)interleaveStaticGeometry(old);const runtime=drain(createYouthTheatresRuntimeV322Steps(old,native,source.buildings));expect(runtime).not.toBeNull();expect(runtime!.complete()).toBeTrue();drain(parkStaticGeometrySteps(old,true));drain(parkStaticInstancesSteps(old));old.traverse(o=>{if(o instanceof Mesh){for(const a of Object.values(o.geometry.attributes))(a instanceof InterleavedBufferAttribute?a.data:a).onUploadCallback();o.geometry.index?.onUploadCallback();if(o instanceof InstancedMesh){o.instanceMatrix.onUploadCallback();o.instanceColor?.onUploadCallback();}}});expect(runtime!.complete()).toBeTrue();retireSceneMaterialPrograms(old);expect(runtime!.complete()).toBeTrue();(runtime!.root.children[0]as Mesh).userData.dayMaterial.dispose();expect(runtime!.complete()).toBeFalse();expect(m.geometry).toBe(geometry);expect(m.geometry.index).toBe(index);if(m instanceof InstancedMesh)expect(m.instanceMatrix).toBe(matrix);expect(runtime!.root.parent).toBeNull();}finally{dispose(old);}}
});

test("ATZE uses the real5.2m ground datum, complete measured body and source-inventory admission",()=>{
 const source=fullPrisms(),before=JSON.stringify(source);for(const native of[false,true]){const root=createYouthTheatresV322(native,{sourcePrisms:source})!;try{expect(root).not.toBeNull();expect(hasCompleteYouthTheatresV322(root,native)).toBeTrue();const n=youthTheatresNavigationV322(root,native,"atze")!;expect(n).not.toBeNull();expect(Math.min(...data.navigation.atze.drawn.map(p=>p.bottom))).toBe(5.2);const model=data.models.find(q=>q.key===(native?"atze-cardinal":"atze-measured"))!;expect((root.children[0]as Mesh).geometry.index!.count).toBe(model.triangles*3);retireSceneMaterialPrograms(root);expect(hasCompleteYouthTheatresV322(root,native)).toBeTrue();}finally{dispose(root);}}expect(JSON.stringify(source)).toBe(before);expect(createYouthTheatresV322(false,{sourcePrisms:source.slice(1)})).toBeNull();
});

test("one exact joint EastParks transaction preserves both outside complements and rolls both back together",async()=>{
 const {prepareYouthTheatresRuntimeV322}=await import("../src/YouthTheatresRuntimeV322"),{default:joint}=await import("../src/data/eastParksJointPreviousV322");
 for(const native of[false,true]){expect(await prepareYouthTheatresRuntimeV322(native,true)).toBeTrue();const old=createEastParksV198(native),refs=new Map<string,any>();for(const p of joint.recipes.variants[native?"minecraft":"drawn-worker"].parts){const m=old.children.find(o=>o.name===p.name)as Mesh;refs.set(p.name,{m,g:m.geometry,ix:m.geometry.index,mat:m instanceof InstancedMesh?m.instanceMatrix:null,words:Array.from((m instanceof InstancedMesh?m.instanceMatrix:m.geometry.index!).array)});}try{const runtime=drain(createYouthTheatresRuntimeV322Steps(old,native,source.buildings,{includeTreptow:true}));expect(runtime).not.toBeNull();expect(runtime!.root.children).toHaveLength(2);expect(runtime!.complete()).toBeTrue();let allOutside=true,allRetired=true;for(const p of joint.recipes.variants[native?"minecraft":"drawn-worker"].parts){const r=refs.get(p.name)!,now=(r.m instanceof InstancedMesh?r.m.instanceMatrix:r.m.geometry.index).array,retired=new Set(p.retire),size=r.m instanceof InstancedMesh?16:3;for(let i=0;i<r.words.length/size;i++)for(let k=0;k<size;k++){if(retired.has(i))allRetired&&=now[i*size+k]===(size===16?(k===15?1:0):r.words[i*size]);else allOutside&&=Object.is(now[i*size+k],r.words[i*size+k]);}}expect(allOutside).toBeTrue();expect(allRetired).toBeTrue();expect(runtime!.previousOwnerRetired("relation/2309788")).toBeTrue();expect(runtime!.previousOwnerRetired("way/321379819")).toBeFalse();(runtime!.root.children[1].children[0]as Mesh).geometry.dispose();expect(runtime!.complete()).toBeFalse();for(const r of refs.values()){expect(r.m.geometry).toBe(r.g);expect(r.m.geometry.index).toBe(r.ix);if(r.m instanceof InstancedMesh)expect(r.m.instanceMatrix).toBe(r.mat);}expect(runtime!.root.parent).toBeNull();runtime!.release();}finally{dispose(old);}}
});

test("both new named theatre sites retain court air and all independent native solids",async()=>{
 const{requiredYouthTheatresNavigationV322}=await import("../src/youthTheatresV322Navigation");for(const native of[false,true]){const r=createYouthTheatresV322(native,{sourcePrisms:fullPrisms(),mobileLike:true})!;try{expect(r.children).toHaveLength(3);const n=requiredYouthTheatresNavigationV322(r,native)!;expect(n.solidAt(7163.5323,4,413.86)).toBeTrue();expect(n.solidAt(6774.1882,4.199,1773.0325)).toBeTrue();expect(n.solidAt(7149.24864,4,397.3965)).toBeFalse();expect(n.solidAt(6787.881,4,1811.236)).toBeFalse();expect(n.solidAt(0,4,0)).toBeFalse();const old=r.children[1].position.x;r.children[1].position.x+=.01;expect(hasCompleteYouthTheatresV322(r,native)).toBeFalse();expect(n.solidAt(7163.5323,4,413.86)).toBeFalse();r.children[1].position.x=old;}finally{dispose(r);}}
});

test("exact Kulturhaus packet admission is closed and preserves every old source mesh, colour and navigation",async()=>{
 const{gunzipSync}=await import("node:zlib"),{captureNeighbourhoodPacketV300,prepareNeighbourhoodPacketV300}=await import("../src/NeighbourhoodPacketV300"),{prepareSurroundingQuarterPredecessorV303}=await import("../src/SurroundingCityGeometry"),{default:fronts}=await import("../src/data/youthTheatreFrontsV322Packets");
 for(const native of[false,true]){const suffix=native?"minecraft":"drawn",path=new URL(`../public/mesh/surrounding-berlin-v159/-3_5.${suffix}.json.gz`,import.meta.url),raw=JSON.parse(gunzipSync(readFileSync(path)).toString()),before=JSON.stringify(raw),source=fronts as any;expect(drain(captureNeighbourhoodPacketV300(raw,"-3_5",native,false,source,"youth-theatres-v322"))).toBeUndefined();const ticket=drain(captureNeighbourhoodPacketV300(raw,"-3_5",native,true,source,"youth-theatres-v322"));expect(ticket).toBeDefined();const prepared=drain(prepareSurroundingQuarterPredecessorV303(raw,"-3_5",native,{neighbourhoodV300:true,westKiezV302:true,sourceQuartersV303:true,stralauSisyphosV299:true})),nav=JSON.stringify(prepared.nav),lines=prepared.lines,prior=prepared.meshes.slice(),result=drain(prepareNeighbourhoodPacketV300(prepared,ticket));expect(result.meshes.length).toBe(prior.length+1);expect(result.meshes.slice(0,-1)).toEqual(prior);expect(JSON.stringify(result.nav)).toBe(nav);expect(result.lines).toBe(lines);expect(JSON.stringify(raw)).toBe(before);const damaged=structuredClone(raw);damaged.meshes[0].colors="A"+damaged.meshes[0].colors.slice(1);if(damaged.meshes[0].colors===raw.meshes[0].colors)damaged.meshes[0].colors="B"+damaged.meshes[0].colors.slice(1);expect(drain(captureNeighbourhoodPacketV300(damaged,"-3_5",native,true,source,"youth-theatres-v322"))).toBeUndefined();}
});
