import { expect, test } from "bun:test";
import { createMobileProgressiveWorker, type MobileRoadSnapshot } from "../src/mobileProgressiveWorker";
import { setWorkerMessageErrorHandler } from "../src/resumedBuildingWorker";

const entry = (id: string) => [id, "asphalt", 8, 12, 26] as const;
const frame = (id: string) => ({entry:entry(id),bytes:new Uint8Array([1,2,3])});
const source = {prisms:{},packets:new Map(),defaultWanted:["buildings-1"]} as any;
const input = () => ({type:"build",detailProfile:"mobile",initialBuildingCount:1,surfaceTerrain:{},prismUrl:"prisms",groundUrl:"ground",surfacesUrl:"surfaces"}) as any;
const tick = async () => { for(let i=0;i<6;i++) await Promise.resolve(); };

function fixture() {
  const physical: Array<ReturnType<typeof makeWorker>> = [];
  const received:any[] = [], retained = new Set<string>(), committed:string[] = [];
  const claims: string[][] = [];
  let ready = 0, closes = 0, rejectRoadWorker = false, demand: ReadonlySet<string> | undefined;
  let next: () => Promise<any> = async () => frame("r1");
  const snapshot:MobileRoadSnapshot = {owner:input()};
  const reader = {hasDeferred:false, next:()=>next(), setWanted:(_wanted?:ReadonlySet<string>)=>{},
    commit:(id:string)=>committed.push(id),close:()=>{closes++;}};
  function makeWorker(kind:string) {
    if (kind === "roads" && rejectRoadWorker) throw Error("road constructor failed");
    const sent:any[] = [];
    const w = Object.assign(new EventTarget(), {kind,sent,dead:false,onmessage:null as any,onerror:null as any,
      terminate(){this.dead=true;},postMessage(m:any){sent.push(m);},send(data:any){this.onmessage?.({data});}});
    physical.push(w); return w;
  }
  function mount() {
    const adapter=createMobileProgressiveWorker(snapshot,()=>makeWorker("full") as any,()=>makeWorker("roads") as any,
      ()=>reader as any,()=>[...retained],()=>{ const ids=[...retained]; claims.push(ids); return ids; },()=>demand,()=>ready++);
    adapter.onmessage=e=>received.push(e.data);
    adapter.postMessage({...snapshot.owner,completedBatchIds:[...retained],requestedBatchIds:["buildings-1"],viewRevision:1});
    return adapter;
  }
  return {physical,received,retained,committed,claims,snapshot,reader,mount, setNext(n:()=>Promise<any>){next=n;},
    setDemand(d:ReadonlySet<string>|undefined){demand=d;}, rejectRoad(){rejectRoadWorker=true;},get ready(){return ready;},get closes(){return closes;},
    settleBuilding(){retained.add("buildings-1");physical[0].send({type:"buildings-settled",viewRevision:1,mobileSource:source});},
    roadReady(w=physical.at(-1)!){w.send({type:"road-ready",url:"/roads.bin"});},
  };
}

test("replacing and clearing a native Worker event listener releases its previous handler", () => {
  const raw = new EventTarget() as Worker;
  const received: string[] = [];
  setWorkerMessageErrorHandler(raw, () => received.push("first"));
  raw.dispatchEvent(new MessageEvent("messageerror"));
  setWorkerMessageErrorHandler(raw, () => received.push("second"));
  raw.dispatchEvent(new MessageEvent("messageerror"));
  setWorkerMessageErrorHandler(raw, null);
  raw.dispatchEvent(new MessageEvent("messageerror"));
  expect(received).toEqual(["first", "second"]);
});

test("either physical realm reports an unreadable transfer to the viewer without waiting for a lost ACK", () => {
  for (const kind of ["full", "roads"]) {
    const h = fixture(), port = h.mount();
    if (kind === "roads") { h.settleBuilding(); h.roadReady(); }
    const physical = h.physical.at(-1)!;
    expect(physical.kind).toBe(kind);
    physical.send({type:"batch", kind:"surfaces", id:"unacknowledged"});
    let errors = 0;
    port.onmessageerror = () => { errors++; port.terminate(); };
    expect("onmessageerror" in physical).toBeFalse();
    physical.dispatchEvent(new MessageEvent("messageerror"));
    expect(errors).toBe(1);
    expect(h.physical.every(w => w.dead)).toBeTrue();
    expect(h.snapshot.fallback).toBeUndefined();
    physical.dispatchEvent(new MessageEvent("messageerror"));
    expect(errors).toBe(1);
  }
});

test("the two exact producers switch only at ACK boundaries and camera travel restores the building lane once", async () => {
  const h=fixture(), port=h.mount(), initial=h.physical[0];
  h.roadReady(initial); await tick();
  expect(initial.sent.at(-1).entry[0]).toBe("r1");
  h.settleBuilding();
  expect(initial.dead).toBeFalse(); // sent frame still belongs to this realm
  initial.send({type:"batch",id:"r1",kind:"surfaces"});
  h.retained.add("r1"); port.postMessage({type:"batch-attached",id:"r1"});
  expect(h.committed).toEqual(["r1"]);
  h.roadReady(initial);
  const roads=h.physical.at(-1)!;
  expect(initial.dead).toBeTrue();expect(roads.kind).toBe("roads");
  expect(roads.sent[0].terrain).toBe(h.snapshot.owner.surfaceTerrain);
  h.setNext(async()=>frame("r2"));h.roadReady(roads);await tick();
  port.postMessage({type:"detail-view",viewRevision:2,requestedBatchIds:["buildings-7"],retainedBatchIds:[...h.retained]});
  expect(roads.dead).toBeFalse();
  roads.send({type:"batch",id:"r2",kind:"surfaces"});
  h.retained.add("r2");port.postMessage({type:"batch-attached",id:"r2"});h.roadReady(roads);
  const resumed=h.physical.at(-1)!;
  expect(roads.dead).toBeTrue();expect(resumed.kind).toBe("full");
  expect(resumed.sent[0]).toMatchObject({surfacePreludeComplete:true,externalRoadFrames:true,mobileSource:source,
    requestedBatchIds:["buildings-7"],completedBatchIds:["buildings-1","r1","r2"],viewRevision:2});
  h.retained.add("buildings-7");resumed.send({type:"buildings-settled",viewRevision:2});
  h.roadReady(resumed);await tick();
  expect(h.physical).toHaveLength(3);
  expect(h.physical.filter(w=>!w.dead)).toHaveLength(1);
});

test("parking removes the optional road realm and wakes for newly visible full bytes without claiming global settlement", async () => {
  const h=fixture(), port=h.mount();
  h.reader.hasDeferred=true;h.setNext(async()=>undefined); h.settleBuilding();h.roadReady();h.roadReady();await tick();
  expect(h.physical.every(w=>w.dead)).toBeTrue();expect(h.ready).toBe(1);
  expect(h.snapshot.viewReady).toBeTrue();expect(h.snapshot.owner.surfacesComplete).toBeUndefined();
  expect(h.received).toEqual([]);
  h.setNext(async()=>frame("west"));h.setDemand(new Set(["west"]));port.roadViewChanged?.();await tick();
  const roads=h.physical.at(-1)!;expect(roads.kind).toBe("roads");expect(roads.dead).toBeFalse();
  h.roadReady(roads);await tick();
  expect(roads.sent.at(-1).entry[0]).toBe("west");
  roads.send({type:"batch",kind:"surfaces",id:"west"});h.retained.add("west");port.postMessage({type:"batch-attached",id:"west"});
  h.reader.hasDeferred=false;h.setNext(async()=>undefined);h.roadReady();await tick();
  expect(roads.sent.at(-1).type).toBe("road-end");
  roads.send({type:"roads-complete"});
  expect(h.received.at(-1)).toEqual({type:"settled",viewRevision:1,mobileSource:source});
  expect(h.snapshot.owner.surfacesComplete).toBeTrue();
});

test("a replaced physical reader cannot post after pausing and the packed source resumes without a new full realm", async () => {
  const h=fixture(), port=h.mount();h.settleBuilding();h.roadReady();
  const old=h.physical.at(-1)!;let resolve!:(value:any)=>void;
  h.setNext(()=>new Promise(r=>{resolve=r;}));h.roadReady(old);port.terminate();
  resolve(frame("obsolete"));await tick();expect(old.sent.map(m=>m.type)).toEqual(["road-start"]);
  const resumed=h.mount(), road=h.physical.at(-1)!;
  expect(road.kind).toBe("roads");expect(road).not.toBe(old);expect(h.closes).toBe(0);
  h.setNext(async()=>frame("resume"));h.roadReady(road);await tick();
  expect(road.sent.at(-1).entry[0]).toBe("resume");resumed.terminate();
});

test("a rejected optional constructor resumes the direct original producer with every retained tile and compact source", () => {
  const h=fixture(),port=h.mount();h.rejectRoad();h.settleBuilding();h.retained.add("retained-road");h.roadReady();
  const direct=h.physical.at(-1)!;
  expect(direct.kind).toBe("full");expect(h.snapshot.fallback).toBeTrue();expect(h.closes).toBe(1);
  expect(direct.sent[0]).toMatchObject({externalRoadFrames:false,surfacePreludeComplete:true,mobileSource:source,
    completedBatchIds:["buildings-1","retained-road"]});
  expect(h.received).toEqual([]);port.terminate();
});

test("a dormant hidden world restores its ready view without another realm and changing to an unsupported view expands all roads", async () => {
  const h = fixture();
  h.setDemand(new Set(["already-retained"]));
  h.reader.hasDeferred = true;
  h.setNext(async () => undefined);
  const first = h.mount();
  h.settleBuilding();
  h.roadReady();
  h.roadReady();
  await tick();
  expect(h.ready).toBe(1);
  first.terminate();
  const parkedRealmCount = h.physical.length;
  const resumed = h.mount();
  await tick();
  expect(h.ready).toBe(2);
  expect(h.physical).toHaveLength(parkedRealmCount);
  expect(h.closes).toBe(0);
  expect(h.snapshot.owner.surfacesComplete).toBeUndefined();
  h.setDemand(undefined);
  h.setNext(async () => frame("previously-outside-view"));
  resumed.roadViewChanged?.();
  await tick();
  const roads = h.physical.at(-1)!;
  expect(roads.kind).toBe("roads");
  h.roadReady(roads);
  await tick();
  expect(roads.sent.at(-1).entry[0]).toBe("previously-outside-view");
  resumed.terminate();
});

test("a failed reader waits for both outstanding attachments before taking the direct fallback snapshot", async () => {
  const h = fixture();
  const port = h.mount();
  const full = h.physical[0];
  h.roadReady(full);
  await tick();
  full.send({type:"batch",id:"r1",kind:"surfaces"});
  full.send({type:"batch",id:"buildings-1",kind:"buildings"});
  full.send({type:"error",message:"partial worker failure"});
  expect(full.dead).toBeTrue();
  expect(h.physical).toHaveLength(1);
  h.retained.add("r1");
  port.postMessage({type:"batch-attached",id:"r1"});
  expect(h.physical).toHaveLength(1);
  h.retained.add("buildings-1");
  port.postMessage({type:"batch-attached",id:"buildings-1"});
  const direct = h.physical.at(-1)!;
  expect(direct).not.toBe(full);
  expect(direct.sent[0]).toMatchObject({externalRoadFrames:false,surfacePreludeComplete:true,
    completedBatchIds:["r1","buildings-1"]});
  expect(h.claims.at(-1)).toEqual(["r1","buildings-1"]);
  expect(h.closes).toBe(1);
  port.terminate();
});

test("only a producer that consumes the completion snapshot claims foreground court geometry", async () => {
  const h = fixture();
  const port = h.mount();
  const court = "restored-asphalt--3--2";
  h.retained.add(court);
  h.settleBuilding();
  h.roadReady(); // The new road-only role checks which buildings are resident.
  expect(h.physical.at(-1)!.kind).toBe("roads");
  expect(h.claims).toBeEmpty();
  h.reader.hasDeferred = true;
  h.setNext(async () => undefined);
  h.roadReady(); // The real cursor may now discard originals for completed IDs.
  await tick();
  expect(h.claims).toEqual([[court, "buildings-1"]]);
  expect(h.ready).toBe(1);
  port.roadViewChanged?.();
  expect(h.claims).toHaveLength(1);
  h.setDemand(new Set(["berlin-east"]));
  port.roadViewChanged?.();
  await tick();
  expect(h.claims).toEqual([[court, "buildings-1"], [court, "buildings-1"]]);
  port.terminate();
});
