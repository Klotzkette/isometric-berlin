import { expect, test } from "bun:test";
import { prepareOutlineSourcesV408 } from "../src/outlinePreparationV408";

async function simulate(mobile: boolean, native: boolean, cancel?: string) {
  const events: string[] = [];
  let active = true;
  const step = async (label: string) => {
    events.push(label);
    if (label === cancel) active = false;
  };
  const complete = await prepareOutlineSourcesV408(
    mobile, native, () => active, () => step("yield"),
    n => step(n ? "park-block" : "park-drawn"),
    () => step("native"),
    n => step(n ? "theatre-block" : "theatre-drawn"),
  );
  return { complete, events };
}

test("touch: prepare only the resident park and theatre family across real tasks", async () => {
  expect(await simulate(true, false)).toEqual({ complete: true, events: ["park-drawn", "yield", "theatre-drawn"] });
  expect(await simulate(true, true)).toEqual({ complete: true, events: ["park-block", "yield", "native", "theatre-block"] });
});

test("persistent renderer preserves both sets of proof records regardless of first mode", async () => {
  for (const native of [true, false]) {
    expect(await simulate(false, native)).toEqual({
      complete: true,
      events: ["park-drawn", "park-block", "native", "theatre-drawn", "theatre-block"],
    });
  }
});

test("disposal during preparation stops the next allocation", async () => {
  expect(await simulate(true, true, "yield")).toEqual({ complete: false, events: ["park-block", "yield"] });
  expect(await simulate(true, false, "park-drawn")).toEqual({ complete: false, events: ["park-drawn"] });
  expect(await simulate(false, true, "native")).toEqual({ complete: false, events: ["park-drawn", "park-block", "native"] });
});
