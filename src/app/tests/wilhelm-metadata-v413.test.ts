import { expect, test } from "bun:test";
import { metadata, metaPins, sameMetadata, sourcePin } from "../src/WilhelmMetadata";

function fixture() {
  const corner = [-0, 3];
  const runs = [{ corner }];
  const profile = {
    schemaVersion: 1, references: ["front"], families: [{ id: "A" }], runs, estimates: {},
    get native() { throw Error("metadata read the native model"); },
    get drawn() { throw Error("metadata read the drawn model"); },
  };
  const pins = metaPins(metadata(profile))!;
  pins.push(sourcePin(profile));
  return { pins, profile, runs, corner };
}

test("Wilhelm validation checks values, identities and all own properties on every pass", () => {
  const { pins, profile, runs, corner } = fixture();
  expect(sameMetadata(pins)).toBe(true);
  corner[0] = 0;
  expect(sameMetadata(pins)).toBe(false);
  corner[0] = -0;
  expect(sameMetadata(pins)).toBe(true);
  profile.runs = runs.slice();
  expect(sameMetadata(pins)).toBe(false);
  profile.runs = runs;
  expect(sameMetadata(pins)).toBe(true);
  const prototype = Object.getPrototypeOf(runs[0]);
  Object.setPrototypeOf(runs[0], null);
  expect(sameMetadata(pins)).toBe(false);
  Object.setPrototypeOf(runs[0], prototype);
  for (const extra of [Symbol("hidden"), "hidden"]) {
    Object.defineProperty(corner, extra, { configurable: true, value: 1 });
    expect(sameMetadata(pins)).toBe(false);
    Reflect.deleteProperty(corner, extra);
    expect(sameMetadata(pins)).toBe(true);
  }
  corner.pop();
  expect(sameMetadata(pins)).toBe(false);
});

test("Wilhelm validation rejects changed descriptors without invoking getters", () => {
  for (const edit of [{ writable: false }, { enumerable: false }, { configurable: false },
      { get() { throw Error("accessor executed"); } }]) {
    const { pins, corner } = fixture();
    Object.defineProperty(corner, "0", edit);
    expect(sameMetadata(pins)).toBe(false);
  }
  const { pins, profile } = fixture();
  Object.defineProperty(profile, "runs", { writable: false });
  expect(sameMetadata(pins)).toBe(false);
});

test("Wilhelm capture rejects sparse arrays, extra properties and repeated objects", () => {
  const point = [1, 2];
  expect(metaPins([point, point])).toBeNull();
  expect(metaPins([1, , 2])).toBeNull();
  expect(metaPins(Object.assign([1], { extra: 2 }))).toBeNull();
  expect(metaPins({ get x() { throw Error("getter executed"); } })).toBeNull();
  expect(metaPins({ [Symbol("extra")]: 2 })).toBeNull();
});
