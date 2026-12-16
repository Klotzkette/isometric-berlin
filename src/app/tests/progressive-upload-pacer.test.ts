import { expect, test } from "bun:test";
import { createProgressiveUploadPacer } from "../src/progressiveUploadPacer";

function host() {
  let now = 0, completed = 0;
  const acknowledgements: string[] = [];
  const pacer = createProgressiveUploadPacer({
    get nextFrame() { return completed + 1; },
    frameComplete: frame => frame <= completed,
  }, () => now);
  return {
    acknowledgements, pacer,
    park(id: string, bytes?: number, frame = pacer.nextFrame) {
      pacer.afterParking(frame, bytes, () => acknowledgements.push(id));
    },
    complete(frame: number) { completed = frame; },
    at(time: number) { now = time; pacer.advance(); },
  };
}

test("the city frame can finish while CPU parking is still busy", () => {
  const h = host(), frame = h.pacer.nextFrame;
  h.complete(frame);
  h.park("large", 8_000_000, frame);
  expect(h.acknowledgements).toEqual(["large"]);
});

test("two large parked batches wait for the scene and restart separately when it was slow", () => {
  const h = host(), frame = h.pacer.nextFrame;
  h.park("district", 4_000_000);
  h.park("park", 2_000_000);
  h.at(1600);
  expect(h.acknowledgements).toEqual([]);
  h.complete(frame);
  h.at(1601);
  expect(h.acknowledgements).toEqual(["district"]);
  h.at(1851);
  expect(h.acknowledgements).toEqual(["district", "park"]);
});

test("small street packets share bounded credit, reset only by a completed scene frame", () => {
  const h = host();
  for (let i = 0; i < 8; i++) h.park(String(i), 65536);
  h.park("bound", 1);
  expect(h.acknowledgements).toHaveLength(8);
  h.complete(1);
  h.at(16);
  expect(h.acknowledgements.at(-1)).toBe("bound");
  h.at(24);
  for (let i = 0; i < 8; i++) h.park(String(i), 65536);
  expect(h.acknowledgements).toHaveLength(17);
});

test("a missing size and an offscreen city make bounded progress, cancellation drops the previous worker", () => {
  const h = host();
  h.park("stale");
  h.pacer.clear();
  h.park("resumed");
  h.park("second");
  h.at(5999);
  expect(h.acknowledgements).toEqual([]);
  h.at(6000);
  h.at(6001);
  expect(h.acknowledgements).toEqual(["resumed"]);
  h.at(6250);
  expect(h.acknowledgements).toEqual(["resumed", "second"]);
  h.pacer.clear();
  h.park("road", 256);
  expect(h.acknowledgements.at(-1)).toBe("road");
});

test("offscreen ACKs restart at most one producer per animation opportunity and never demand a city frame", () => {
  const receipts: string[] = [];
  const pacer = createProgressiveUploadPacer({nextFrame: 1, frameComplete: () => { throw Error("unexpected GPU poll"); }}, () => 0);
  pacer.afterOffscreenParking(() => receipts.push("first"));
  pacer.afterOffscreenParking(() => receipts.push("second"));
  expect(receipts).toEqual([]);
  pacer.advance();
  expect(receipts).toEqual(["first"]);
  pacer.advance();
  expect(receipts).toEqual(["first", "second"]);
  pacer.afterOffscreenParking(() => receipts.push("obsolete"));
  pacer.clear();
  pacer.advance();
  expect(receipts).toEqual(["first", "second"]);
});

test("desktop producers run freely when idle and bound unconfirmed large uploads when busy", () => {
  let complete = 0, busy = false, time = 0;
  const pacer = createProgressiveUploadPacer({
    get nextFrame() { return complete + 1; }, frameComplete: n => n <= complete,
  }, () => time, () => busy);
  const acks: string[] = [];
  pacer.afterParking(1, 2000000, () => acks.push("idle"));
  busy = true;
  pacer.afterOffscreenParking(() => acks.push("outside"));
  pacer.afterParking(1, 2000000, () => acks.push("first"));
  pacer.afterParking(1, 2000000, () => acks.push("second"));
  time += 150; pacer.advance();
  expect(acks).toEqual(["idle", "outside"]);
  complete = 1; pacer.advance();
  expect(acks).toEqual(["idle", "outside", "first"]);
  time += 100; pacer.advance();
  expect(acks).toEqual(["idle", "outside", "first", "second"]);
});
