import {expect,test} from "bun:test";
import {readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {InterleavedBufferAttribute,Mesh} from "three";
import index from "../src/data/networkFidelityV326Index.json";
import {buildSurroundingCityChunk,type SurroundingCityChunk,type SurroundingOwnershipOptions} from "../src/SurroundingCityGeometry";
import {disposeSurroundingCityRoot} from "../src/SurroundingCity";
import {loadSourceQuarterRecipesV309} from "../src/SourceQuarterCatalogueV309";
import {captureSourceQuarterPacketV303,type SourceQuarterSourceV303} from "../src/SourceQuarterPacketV303";
const KIND="network-fidelity-v326",root=new URL("../../../",import.meta.url),pub=new URL("src/app/public/mesh/surrounding-berlin-v159/",root);
const manifest=JSON.parse(gunzipSync(readFileSync(new URL("geo_data/regierungsviertel/public-fidelity-v326-published206-manifest.json.gz",root))).toString()),descriptors=new Map<string,any>(manifest.chunks.map((d:any)=>[d.id,d]));
const flags:SurroundingOwnershipOptions={schlossplatzV239:true,staatsoperV240:true,architectureV241:true,mitteEnsembleV281:true,prenzlbergV264:true,chariteBridgesV265:true,operaTheatresV274:true,northernSitesV266:true,golgathaV270:true,tachelesFrontsV270:true,southFidelityV294:true,littenStadthausV297:true,wallGalleryV298:true,stralauSisyphosV299:true,neighbourhoodV300:true,westKiezV302:true,sourceQuartersV303:true,neukoellnLandmarksV305:true,northFidelityV309:true,treptowWaterfrontV317:true,governmentOfficesV321:true,universitiesV322:true,wilhelmHousingV324:true,wilhelmStreetFrontsV325:true,southWestSitesV326:true};
const done=<T>(g:Generator<void,T>):T=>{for(;;){const n=g.next();if(n.done)return n.value;}};
function raw(key:string):SurroundingCityChunk{const [mode,id]=key.split(":"),url=descriptors.get(id)?.[mode]?.url;if(!url)throw Error("Foreign actual source");const p=new URL(url,pub),b=readFileSync(p);return JSON.parse((p.pathname.endsWith(".gz")?gunzipSync(b):b).toString());}
async function sourceFor(key:string):Promise<SourceQuarterSourceV303>{const entry=index.sources.find(e=>e.keys.includes(key));if(!entry)throw Error("Missing finite source key");return(await import("../src/data/"+entry.file)).default as SourceQuarterSourceV303;}
function words(root:Mesh){const a=root.geometry.getAttribute("position");if(!(a instanceof InterleavedBufferAttribute))throw Error("Changed actual compact decoder");return{v:a.data.array,i:root.geometry.index!.array};}
test("actual prepared network additions preserve every old vertex/index/nav word and fit the unchanged live caps",async()=>{
 const advertised=(index as unknown as {samples?:Record<string,string>}).samples;
 const samples=advertised?[...new Set(Object.values(advertised))]:index.sources.slice(0,2).flatMap(s=>s.keys.slice(0,2));expect(samples.length).toBeGreaterThan(0);
 for(const key of samples){const [mode,id]=key.split(":"),native=mode==="minecraft",source=await sourceFor(key),plan=source.packets[key];expect(plan.navGuard).toBeGreaterThan(0);expect(plan.preparedRecords.length).toBeGreaterThan(0);
  const input=raw(key),snapshot=JSON.stringify(input),catalogue=await loadSourceQuarterRecipesV309(id,native);
  const at=catalogue.findIndex(entry=>entry.kind===KIND);expect(at).toBeGreaterThanOrEqual(0);
  // Only the actual predecessors belong to the prefix whose bytes must survive
  // insertion. Later district recipes can also append vertices to this tile.
  const old=catalogue.slice(0,at),options={...flags,sourceQuarterSourcesV303:old};
  const before=done(buildSurroundingCityChunk(structuredClone(input),id,native,false,options)),after=done(buildSurroundingCityChunk(input,id,native,false,{...options,sourceQuarterSourcesV303:catalogue.slice(0,at+1)}));
  try{expect(after.root.userData.sourceKinds).toContain(KIND);expect(JSON.stringify(input)).toBe(snapshot);expect(after.nav).toEqual(before.nav);
   const a=words(before.root.children.find(o=>o instanceof Mesh) as Mesh),b=words(after.root.children.find(o=>o instanceof Mesh) as Mesh);
   // Later city-wide kerbs and surveyed pavements occupy the end of both
   // buffers. Locate the inserted source by its complete authored XYZ stream,
   // then compare every predecessor AND every later tail word around it.
   const append=plan.append!, xyz=Buffer.from(append.positions,"base64"), added=xyz.length/6;
   const positionAt=(i:number)=>xyz.readUInt16LE(i*2);
   let first=-1;
   for(let v=0;v+added<=b.v.length/6;v++){
     if(b.v[v*6]!==positionAt(0)||b.v[v*6+1]!==positionAt(1)||b.v[v*6+2]!==positionAt(2))continue;
     let j=3;
     for(;j<added*3;j++)if(b.v[(v+Math.floor(j/3))*6+j%3]!==positionAt(j))break;
     if(j===added*3){expect(first).toBe(-1);first=v;}
   }
   expect(first).toBeGreaterThanOrEqual(0);
   expect(b.v.length-a.v.length).toBe(added*6);
   expect(b.v.subarray(0,first*6)).toEqual(a.v.subarray(0,first*6));
   expect(b.v.subarray((first+added)*6)).toEqual(a.v.subarray(first*6));
   const ib=Buffer.from(append.indices,"base64"), n=ib.length/4;
   const atIndex=b.i.findIndex(v=>v>=first&&v<first+added);
   expect(atIndex).toBeGreaterThanOrEqual(0);
   expect(b.i.length-a.i.length).toBe(n);
   expect(b.i.subarray(0,atIndex).every((v,i)=>v===a.i[i])).toBeTrue();
   expect(b.i.subarray(atIndex,atIndex+n).every((v,i)=>v===first+ib.readUInt32LE(i*4))).toBeTrue();
   expect(b.i.subarray(atIndex+n).every((v,i)=>{const original=a.i[atIndex+i];return v===original+(original>=first?added:0);})).toBeTrue();
   expect(after.geometryBytes).toBeLessThanOrEqual(24*1024*1024);
  }finally{disposeSurroundingCityRoot(before.root);disposeSurroundingCityRoot(after.root);}
  // Also run the complete current catalogue. Substituting the original bank
  // at its actual production slot must preserve every emitted vertex/index,
  // including districts whose independent recipes follow the network layer.
  const originalOrder=catalogue.map((entry,i)=>i===at?{...entry,source}:entry);
  const original=done(buildSurroundingCityChunk(input,id,native,false,{...flags,sourceQuarterSourcesV303:originalOrder}));
  const current=done(buildSurroundingCityChunk(input,id,native,false,{...flags,sourceQuarterSourcesV303:catalogue}));
  try{
   expect(current.root.userData.sourceKinds).toEqual(original.root.userData.sourceKinds);
   expect(current.nav).toEqual(original.nav);
   const buffers=(group:typeof current.root)=>group.children.filter((o):o is Mesh=>o instanceof Mesh).map(words);
   expect(buffers(current.root)).toEqual(buffers(original.root));
   expect(current.geometryBytes).toBe(original.geometryBytes);
  }finally{disposeSurroundingCityRoot(original.root);disposeSurroundingCityRoot(current.root);}
 }
},60000);
test("closed default, a foreign source word/origin, corrupted append and cancellation preserve all originals",async()=>{
 const key=index.sources[0].keys[0],[mode,id]=key.split(":"),native=mode==="minecraft",source=await sourceFor(key),input=raw(key),snapshot=JSON.stringify(input);
 expect(done(captureSourceQuarterPacketV303(input,id,native,false,source,KIND))).toBeUndefined();
 for(const changed of [{...input,origin:[input.origin[0]+1,input.origin[1],input.origin[2]]},structuredClone(input)]){
  if(changed.origin[0]===input.origin[0])changed.meshes[0].positions="AAAA"+changed.meshes[0].positions.slice(4);
  expect(done(captureSourceQuarterPacketV303(changed,id,native,true,source,KIND))).toBeUndefined();
 }
 const altered=structuredClone(source),append=altered.packets[key].append!;append.colors="AAAA"+append.colors.slice(4);expect(done(captureSourceQuarterPacketV303(input,id,native,true,altered,KIND))).toBeUndefined();
 const pending=captureSourceQuarterPacketV303(input,id,native,true,source,KIND);expect(pending.next().done).toBeFalse();pending.return(undefined);expect(JSON.stringify(input)).toBe(snapshot);
});
