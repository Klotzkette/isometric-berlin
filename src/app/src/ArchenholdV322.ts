/** Complete measured observatory and independently cardinal giant refractor. */
import {Group,Mesh,type Material}from"three";
import data from"./data/youthTheatresV322.json";
import{createPackedRootStepsV309,completePackedRootV307,type RequiredPackedV307}from"./requiredPackedRootV307";
import { isFetchedCityBuildingList } from "./corePrismChecksV383";
const OWNER=Symbol("complete Archenhold V322"),MODEL_CONTROL=805605763;
const receipts=new WeakMap<Group,{native:boolean;proof:()=>boolean}>();
function ownJSON(value:unknown):string|null{
 if(value===null||typeof value==="boolean"||typeof value==="string")return JSON.stringify(value);
 if(typeof value==="number")return Number.isFinite(value)?JSON.stringify(value):null;
 if(!value||typeof value!=="object"||Object.getOwnPropertySymbols(value).length)return null;
 const array=Array.isArray(value),keys=Object.keys(value);
 if(array){if(Object.getPrototypeOf(value)!==Array.prototype||keys.length!==value.length||keys.some((k,i)=>k!==String(i)))return null;}
 else if(Object.getPrototypeOf(value)!==Object.prototype&&Object.getPrototypeOf(value)!==null)return null;
 const fields:string[]=[];for(const key of keys){const d=Object.getOwnPropertyDescriptor(value,key);if(!d||!("value"in d))return null;const text=ownJSON(d.value);if(text===null)return null;fields.push(array?text:JSON.stringify(key)+":"+text);}
 return array?"["+fields.join(",")+"]":"{"+fields.join(",")+"}";
}
function* ownJSONSteps(value:unknown,budget={nodes:0}):Generator<void,string|null>{
 if(++budget.nodes%2048===0)yield;
 if(value===null||typeof value!=="object")return ownJSON(value);
 // Survey coordinates dominate the complete source inventory. Validate both
 // own data properties directly, including descriptor and key restrictions.
 if(Array.isArray(value)&&value.length===2&&Object.getPrototypeOf(value)===Array.prototype){
   const x=Object.getOwnPropertyDescriptor(value,"0"),y=Object.getOwnPropertyDescriptor(value,"1");
   if(x?.enumerable&&y?.enumerable&&Number.isFinite(x.value)&&Number.isFinite(y.value)&&Reflect.ownKeys(value).length===3){
     budget.nodes+=2;if(budget.nodes%2048<2)yield;
     return `[${x.value},${y.value}]`;
   }
 }
 const array=Array.isArray(value),keys=Object.keys(value);
 if(Object.getOwnPropertySymbols(value).length||Object.getOwnPropertyNames(value).length!==keys.length+(array?1:0))return null;
 if(array?(Object.getPrototypeOf(value)!==Array.prototype||keys.length!==value.length||keys.some((k,i)=>k!==String(i))):(Object.getPrototypeOf(value)!==Object.prototype&&Object.getPrototypeOf(value)!==null))return null;
 const fields:string[]=[];
 for(const key of keys){
   const descriptor=Object.getOwnPropertyDescriptor(value,key);
   if(!descriptor||!("value"in descriptor))return null;
   const child=descriptor.value;
   let text:string|null;
   if(child!==null&&typeof child==="object"){
     text=yield*ownJSONSteps(child,budget);
   }else{
     if(++budget.nodes%2048===0)yield;
     text=ownJSON(child);
   }
   if(text===null)return null;
   fields.push(array?text:JSON.stringify(key)+":"+text);
 }
 return array?"["+fields.join(",")+"]":"{"+fields.join(",")+"}";
}
const fetchedInventoryControls = new WeakMap<readonly unknown[], number>();
function* control(value:unknown,expected:number|readonly number[],trustedData=false):Generator<void,boolean>{
 let hash=2166136261;
 const accepted = (result:number) => typeof expected==="number" ? result===expected : expected.includes(result);
 const inventory = !trustedData && Array.isArray(value) && isFetchedCityBuildingList(value) ? value : null;
 if (inventory) {
   const cached = fetchedInventoryControls.get(inventory);
   if (cached !== undefined) return accepted(cached);
 }
 function* append(text:string){
   for(let start=0;start<text.length;start+=32768){
     const end=Math.min(text.length,start+32768);
     for(let i=start;i<end;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619);
     if(end-start===32768)yield;
   }
 }
 if(!trustedData&&Array.isArray(value)){
   // Feed the same JSON punctuation and fields into FNV one row at a time.
   // This avoids building and flattening a second city-wide string.
   const keys=Object.keys(value);
   if(Object.getPrototypeOf(value)!==Array.prototype||Reflect.ownKeys(value).length!==keys.length+1||
      keys.length!==value.length||keys.some((k,i)=>k!==String(i)))return false;
   hash=Math.imul(hash^91,16777619);
   const budget={nodes:1};
   for(let i=0;i<keys.length;i++){
     const row=Object.getOwnPropertyDescriptor(value,keys[i]);
     if(!row||!("value" in row))return false;
     let text: string | null;
     if (inventory) {
       // The fetch privately parses and recursively freezes these rows. Native
       // JSON has the same field order, string escaping and finite number text.
       // JSON can parse an overflowing number; its printed null must still
       // pass the original finite-number validation before its bytes count.
       const serialized = JSON.stringify(row.value);
       text = serialized.includes("null") ? yield* ownJSONSteps(row.value,budget) : serialized;
       if (i % 64 === 63) yield;
     } else {
       text = yield* ownJSONSteps(row.value,budget);
     }
     if(text===null)return false;
     if(i)hash=Math.imul(hash^44,16777619);
     yield*append(text);
   }
   hash=Math.imul(hash^93,16777619);
 }else{
   const text=trustedData?JSON.stringify(value):yield*ownJSONSteps(value);
   if(text===null)return false;
   yield*append(text);
 }
 const result=hash>>>0;
 if (inventory) fetchedInventoryControls.set(inventory,result);
 return accepted(result);
}
/** Entire exact old authored owner, including every roof run, centre and ring. */
export function archenholdPreviousBuildingV322(value:unknown):boolean{const s=ownJSON(value);return s!==null&&data.oldArchenholdBuildings.some(expected=>s===ownJSON(expected));}
function completeSources(values:readonly unknown[]|undefined):values is readonly unknown[]{if(!Array.isArray(values))return false;return data.oldArchenholdBuildings.every(expected=>{const rows=values.filter(v=>v&&typeof v==="object"&&Object.getOwnPropertyDescriptor(v,"id")?.value===expected.id);return rows.length===1&&archenholdPreviousBuildingV322(rows[0]);});}
/** One exact source binding; hot checks read private descriptors, never serialize. */
export function bindArchenholdSourcesV322(values:readonly unknown[]|undefined):(()=>boolean)|null{
 if(!completeSources(values))return null;
 const rows=values.slice(),selected=rows.filter(archenholdPreviousBuildingV322),pins:{o:object;k:PropertyKey;d:PropertyDescriptor}[]=[];
 const walk=(o:object)=>{for(const k of Reflect.ownKeys(o)){const d=Object.getOwnPropertyDescriptor(o,k)!;if(!("value"in d))throw Error("Unexpected source accessor");pins.push({o,k,d});if(d.value&&typeof d.value==="object")walk(d.value);}};
 try{for(const row of selected)walk(row as object);}catch{return null;}
 return()=>values.length===rows.length&&rows.every((v,i)=>{const d=Object.getOwnPropertyDescriptor(values,String(i));return !!d&&"value"in d&&d.value===v;})&&pins.every(({o,k,d})=>{const q=Object.getOwnPropertyDescriptor(o,k);return !!q&&"value"in q&&Object.is(q.value,d.value)&&q.enumerable===d.enumerable&&q.configurable===d.configurable&&q.writable===d.writable;});
}
export function* createArchenholdV322Steps(native=false,options:{sourceBuildings?:readonly unknown[];mobileLike?:boolean}={},onCreate?:(root:Group)=>void):Generator<void,Group|null>{
 const proof=bindArchenholdSourcesV322(options.sourceBuildings);if(!proof||!(yield*control(data,MODEL_CONTROL,true)))return null;
 const models=data.models.filter(q=>q.native===native&&q.key.startsWith("archenhold-"))as RequiredPackedV307[];if(models.length!==2)return null;
 const root=yield*createPackedRootStepsV309(OWNER,"Archenhold complete source and giant refractor V322",native,models,{archenholdV322:true,opticalLengthM:21,objectiveDiameterM:.68,staticPoseEstimated:true},onCreate);
 if(!proof()){disposeArchenholdV322(root);return null;}receipts.set(root,{native,proof});return root;
}
export function createArchenholdV322(native=false,options:{sourceBuildings?:readonly unknown[];mobileLike?:boolean}={}):Group|null{const g=createArchenholdV322Steps(native,options);for(;;){const n=g.next();if(n.done)return n.value;}}
export function hasCompleteArchenholdV322(root:Group,native?:boolean):boolean{const p=receipts.get(root);return !!p&&(native===undefined||native===p.native)&&p.proof()&&completePackedRootV307(root,OWNER,native);}
export function disposeArchenholdV322(root:Group):void{const resources=new Set<{dispose():void}>();root.traverse(o=>{if(o instanceof Mesh){resources.add(o.geometry);for(const m of[o.material,o.userData.dayMaterial,o.userData.nightMaterial,o.userData.schwellenraumMaterial].flat())if(m)resources.add(m as Material);}});for(const r of resources)r.dispose();root.clear();receipts.delete(root);}
export {ownJSON as youthTheatreOwnJSONV322,control as youthTheatreControlStepsV322};
