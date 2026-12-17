/** Reversible live-buffer projection through independently captured Git worlds. */
import {expect} from "bun:test";
import {createHash} from "node:crypto";
import {gunzipSync} from "node:zlib";
import {BufferAttribute,BufferGeometry,Group,InstancedBufferAttribute,InstancedMesh,InterleavedBuffer,InterleavedBufferAttribute} from "three";
import proof from "../fixtures/native-history-v299-replay.json";
import {coreRecordsV281,hashCoreV281} from "./coreMaterialV281";
import {snapshotV211} from "./coreMaterialV211";
import {restoreLegacyInstances,type InstanceBufferDelta} from "./instanceBufferReplay";
import {assertNativeHistorySourcesV299} from "./sourceHistoryV299";

type PackedAttribute={type:string;itemSize:number;normalized:boolean;bytes:number;sha256:string;gzip:string};
const unpack=(p:PackedAttribute):BufferAttribute=>{
  const raw=gunzipSync(Buffer.from(p.gzip,"base64"));expect(raw.byteLength).toBe(p.bytes);expect(createHash("sha256").update(raw).digest("hex")).toBe(p.sha256);
  const Types={Float32Array,Uint8Array,Uint16Array,Uint32Array};const Type=Types[p.type as keyof typeof Types];expect(Type).toBeDefined();
  const buffer=new ArrayBuffer(raw.byteLength);new Uint8Array(buffer).set(raw);return new BufferAttribute(new Type(buffer),p.itemSize,p.normalized);
};
export const nativeInstanceDeltaV299=(p:{bytes:number;sha256:string;gzip:string}):InstanceBufferDelta=>{
  const raw=gunzipSync(Buffer.from(p.gzip,"base64"));expect(raw.byteLength).toBe(p.bytes);expect(createHash("sha256").update(raw).digest("hex")).toBe(p.sha256);return JSON.parse(raw.toString("utf8"));
};

// GitHub Actions run 50120305317, Ubuntu 24.04 x64, Bun 1.3.10. Using
// captureNativeHistoryV299.ts from ac0e16fb, build both profiles with its
// own src/ and then those of 0f617436 and 4adfbf74, in separate processes.
// For each capture hash the ordered records, snapshot geometry and retained
// records (at v281, retained key/hash pairs). These independently captured
// geometry bytes differ on Linux. All reviewed objects, byte counts, colours
// and per-stage inverses must still match the original immutable fixture.
// Select this entire chain only from its exact first full-scene fingerprint.
const linuxX64ControlsV299 = {
  full: {
    current: {
      records: "8435c456519ea1bc09e972c0dcf7e34b1dbbdde45ac9ae1118929dcf86d85ffc",
      geometry: "e2a54a3e8e0284f6ecf2bf2636dfe562d86a1a1625a41604fc710d632c4ff261",
      unchanged: "0a667361fe86c942c2be53d0abdcce61c3396c1a67b9968b2358dc4b4accc658",
    },
    "0f": {
      records: "6a7a9bea7c480076fe799214948b369603108eaef0b850b75138ca25c30a8566",
      geometry: "e5f6f120693cd63f843dd03dd1f5cc295228b57a0e63e73f3c85a6e887934544",
      unchanged: "bc286ad12420033f0a5d271530b26e810ec4ae403dcd43a5b8d701a8deb0aada",
    },
    v281: {
      records: "8f22a19513d13debc7e22f001556f33c2ebc48b908b4e44eefa255c9cbc5d305",
      geometry: "6313472707196bf6c6c3f2207f979732e3bdc428bd067156ccc8d756b135a068",
      unchanged: "3a1eae2442300ac6246b6348bc4cb4e87937805fba248cd5aea00e985e6253c6",
    },
  },
  mobile: {
    current: {
      records: "155512e68c39d04da7f81247d2b25071ecbbf71588c84bc405317f167c2e4880",
      geometry: "7bf7e3f086a65ed84a560a4827390b025b72aac8894442bd98fcb4988f374f32",
      unchanged: "ce723032b4fad656e13560821f9a8bd07cedc1d94efc45078d68ae3760679c30",
    },
    "0f": {
      records: "491fda356ce66451fffac1a45eb3e48fc91e19c52c98b925e395d901788093c6",
      geometry: "45fb33c5b0fc454f4532dd737da265510f321f9a1411a1dcf49b866aa6fae386",
      unchanged: "5e6cd41b6087afd658afc58e22c6832d76584e9079ec3d492cc673c5c54b9d1a",
    },
    v281: {
      records: "0e31da65610566e35b9d42a4aad8d22e28ef09810364ebd02c598274bedf14ad",
      geometry: "1a0e4b2b32f0289dc20b5f810eaa87995df1e4bcde1bd91eb51e34efaa4f5aeb",
      unchanged: "279409928b225e720d9d46c956c421cf0281e80d5ddfcec6e4590b5f9577e5a7",
    },
  },
} as const;
type LinuxControlsV299 = (typeof linuxX64ControlsV299)["full" | "mobile"];

/** New owners are fully counted and hashed before their exact temporary
 * exclusion. All changed old instance rows and merged attributes are restored,
 * then the entire historical world must reproduce its immutable old snapshot. */
export function withNativeHistoryBeforeV281<T>(root:Group,profile:"full"|"mobile",inspect:(linux?:LinuxControlsV299["v281"])=>T):T{
  assertNativeHistorySourcesV299();const undo:(()=>void)[]=[],made:BufferGeometry[]=[];
  let linux: LinuxControlsV299 | undefined;
  try{
    for(const stage of proof.profiles[profile]){
      const records=coreRecordsV281(root),objects:any[]=[];root.traverse((o:any)=>{if(o.isMesh||o.isLineSegments)objects.push(o)});
      const current = hashCoreV281(records);
      if (stage.after === "current" && process.platform === "linux" && process.arch === "x64"
          && current === linuxX64ControlsV299[profile].current.records) {
        linux = linuxX64ControlsV299[profile];
      }
      const after = linux?.[stage.after as "current" | "0f"];
      const before = linux?.[stage.before as "0f" | "v281"];
      expect(current).toBe(after?.records ?? stage.afterRecordsSha256);
      expect(snapshotV211(root)).toEqual(after ? { ...stage.afterSnapshot, geometry: after.geometry } : stage.afterSnapshot);
      const byKey=new Map(records.map((r,i)=>[r.key,{record:r,node:objects[i]}]));
      const excluded=new Set([...stage.added.map(r=>r.key),...stage.changes.map(r=>r.after.key)]);
      const retained=records.filter(r=>!excluded.has(r.key));expect(retained).toHaveLength(stage.unchangedCount);
      expect(hashCoreV281(retained)).toBe(after?.unchanged ?? stage.unchangedSha256);
      for(const change of stage.changes){
        const item=byKey.get(change.after.key)!;expect(item.record).toEqual(change.after);const mesh=item.node;
        if("instances"in change){
          expect(mesh).toBeInstanceOf(InstancedMesh);const prior=restoreLegacyInstances(mesh,nativeInstanceDeltaV299(change.instances));
          const m=mesh.instanceMatrix,c=mesh.instanceColor,count=mesh.count;undo.push(()=>{mesh.instanceMatrix=m;mesh.instanceColor=c;mesh.count=count});
          mesh.instanceMatrix=new InstancedBufferAttribute(prior.instanceMatrix.array,16,m.normalized).setUsage(m.usage);
          mesh.instanceColor=new InstancedBufferAttribute(prior.instanceColor!.array,3,c.normalized).setUsage(c.usage);mesh.count=prior.count;
        }else{
          const original=mesh.geometry,next=new BufferGeometry();next.groups=original.groups.map((g:any)=>({...g}));next.drawRange={...original.drawRange};
          for(const[name,attr]of Object.entries(change.attributes)){
            const restored=unpack(attr as PackedAttribute),live=original.getAttribute(name);
            next.setAttribute(name,live.isInterleavedBufferAttribute?new InterleavedBufferAttribute(new InterleavedBuffer(restored.array,live.data.stride),restored.itemSize,live.offset,restored.normalized):restored);
          }
          if(change.index)next.setIndex(unpack(change.index as PackedAttribute));mesh.geometry=next;made.push(next);undo.push(()=>{mesh.geometry=original});
        }
      }
      for(const addition of stage.added){const item=byKey.get(addition.key)!;expect(item.record).toEqual(addition);const parent=item.node.parent,children=parent.children;undo.push(()=>{parent.children=children});parent.children=children.filter((c:any)=>c!==item.node);}
      const children=root.children;undo.push(()=>{root.children=children});
      const used=new Set<object>();root.children=stage.beforeRootChildren.map(name=>{const node=children.find(c=>c.name===name&&!used.has(c));expect(node).toBeDefined();used.add(node!);return node!;});
      const replayed=coreRecordsV281(root);
      expect(hashCoreV281(replayed)).toBe(before?.records ?? stage.beforeRecordsSha256);
      expect(snapshotV211(root)).toEqual(before ? { ...stage.beforeSnapshot, geometry: before.geometry } : stage.beforeSnapshot);
    }
    return inspect(linux?.v281);
  }finally{for(const restore of undo.reverse())restore();for(const geometry of made)geometry.dispose();}
}

/** Standalone seven-batch control: four owner-photo transoms and the exact
 * later HBF source-opening/compaction delta account for every changed row. */
export function withNativeArchitectureBeforeV281<T>(root:Group,inspect:()=>T):T{
  assertNativeHistorySourcesV299();const stage=proof.architecture,undo:(()=>void)[]=[];
  try{
    const records=coreRecordsV281(root);expect(hashCoreV281(records)).toBe(stage.afterRecordsSha256);
    const excluded=new Set(stage.changes.map(c=>c.after.key));expect(hashCoreV281(records.filter(r=>!excluded.has(r.key)))).toBe(stage.unchangedSha256);
    const nodes:any[]=[];root.traverse((o:any)=>{if(o.isMesh||o.isLineSegments)nodes.push(o)});
    const byKey=new Map(records.map((r,i)=>[r.key,{record:r,node:nodes[i]}]));
    for(const change of stage.changes){const item=byKey.get(change.after.key)!;expect(item.record).toEqual(change.after);const mesh=item.node as InstancedMesh,delta=nativeInstanceDeltaV299(change.instances),prior=restoreLegacyInstances(mesh,delta);
      if(mesh.userData.landmarkId==="berlin-hauptbahnhof")expect(delta.beforeCount-delta.afterCount).toBe(261);
      if(mesh.userData.landmarkId==="reichstag"){expect(delta.removed).toHaveLength(0);expect(delta.added).toHaveLength(4);}
      const m=mesh.instanceMatrix,c=mesh.instanceColor!,count=mesh.count;undo.push(()=>{mesh.instanceMatrix=m;mesh.instanceColor=c;mesh.count=count});mesh.instanceMatrix=new InstancedBufferAttribute(prior.instanceMatrix.array,16,m.normalized);mesh.instanceColor=new InstancedBufferAttribute(prior.instanceColor!.array,3,c.normalized);mesh.count=prior.count;
    }
    expect(hashCoreV281(coreRecordsV281(root))).toBe(stage.beforeRecordsSha256);expect(snapshotV211(root)).toEqual(stage.beforeSnapshot);return inspect();
  }finally{for(const restore of undo.reverse())restore();}
}

/** Later full-height HBF terrain ownership replaced its earlier short boundary.
 * Validate all unchanged live rows and both full buffers before the old audits. */
export function nativeGroundBeforeV281(mesh:InstancedMesh):InstancedMesh{
  assertNativeHistorySourcesV299();const stage=proof.ground;
  const hash=(m:InstancedMesh)=>createHash("sha256").update(m.instanceMatrix.array).update(m.instanceColor!.array).digest("hex");
  if(mesh.count===185228){expect(hash(mesh)).toBe(stage.beforeSha256);return mesh;}
  expect(hash(mesh)).toBe(stage.afterSha256);const delta=nativeInstanceDeltaV299(stage.instances);expect(delta.beforeCount).toBe(185228);expect(delta.afterCount).toBe(185274);
  const prior=restoreLegacyInstances(mesh,delta);expect(hash(prior)).toBe(stage.beforeSha256);return prior;
}
