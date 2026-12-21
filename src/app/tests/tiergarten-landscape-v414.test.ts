import { expect, test } from "bun:test";
import { Group, InstancedMesh, Vector3 } from "three";
import rows from "../src/data/tiergartenLandscapeV414.json";
import { createTiergartenLandscapeV414 } from "../src/TiergartenLandscapeV414";
import { createTiergartenTreeArrivalV379 } from "../src/TiergartenTreeArrivalV379";

const focus = new Vector3(-488.2, 6, 889.2);
const eye = new Vector3(-470, 21, 860);

test("Tiergarten source clip and exact monument ground anchors", () => {
  const totals = Array.from({length:12},(_,k)=>rows.filter(r=>r[0]===k).length);
  expect(totals).toEqual([587,107,57,112,44,45,25,658,237,1,1,1]);
  expect(rows.slice(-3)).toEqual([
    [9,-48820,3800,88920,0,0],
    [10,-49050,4800,80410,0,0],
    [11,-43680,3500,93070,0,0],
  ]);
  expect(rows.every(r=>r.length===6 && r.every(Number.isSafeInteger))).toBe(true);
  expect(new Bun.CryptoHasher("sha256").update(JSON.stringify(rows)+"\n").digest("hex"))
    .toBe("b03a3ad7cae6c751b56a115aeb72285c459bab97c8db87aeca28144966353eca");
});

test("bounded static draws, mode transitions and release", () => {
  const scene=new Group(), owner=createTiergartenLandscapeV414(scene);
  for (let i=0;i<32;i++) {
    const n=owner.root.children.length;
    if (!owner.update(focus,true,false)) break;
    expect(owner.root.children.length-n).toBeLessThanOrEqual(2);
  }
  expect(owner.update(focus,true,false)).toBe(false);
  const draws=owner.root.children as InstancedMesh[];
  expect(draws.length).toBe(17);
  expect(draws.reduce((n,m)=>n+m.count,0)).toBeLessThan(11000);
  let disposed=0;
  for(const draw of draws){
    expect(draw.instanceMatrix.array.every(Number.isFinite)).toBe(true);
    expect(draw.instanceColor!.array.every(Number.isFinite)).toBe(true);
    draw.addEventListener("dispose",()=>disposed++);
  }
  expect(owner.update(focus,false,false)).toBe(true);
  expect(owner.root.visible).toBe(false);
  expect(owner.update(focus,true,true)).toBe(true);
  expect(owner.update(focus,true,true)).toBe(false);
  owner.dispose();
  expect(disposed).toBe(17);
  expect(scene.children.length).toBe(0);
});

test("V379 still-camera tick mounts only after park completion, and frees on departure", async () => {
  const scene=new Group(), owner=createTiergartenTreeArrivalV379(scene,false,async()=>[]);
  const state={native:false,hidden:false,nativeComplete:false,drawnComplete:false,
    legacyDrawn:false,snow:false};
  const tick=()=>owner.update(focus,eye,state,1000);
  tick();
  await Bun.sleep(0);
  expect(scene.children.length).toBe(1);
  state.drawnComplete=true;
  tick();
  for(let i=0;i<15&&scene.children.length===1;i++)await Bun.sleep(1);
  expect(tick()).toBe(true);
  expect(scene.children.length).toBe(2);
  state.hidden=true;
  tick();
  expect(scene.children[1].visible).toBe(false);
  state.hidden=false;
  owner.update(new Vector3(4500,4,0),new Vector3(4510,46,-8),state,1100);
  expect(scene.children.length).toBe(1);
  owner.dispose();
  expect(scene.children.length).toBe(0);
});
