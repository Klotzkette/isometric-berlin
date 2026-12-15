import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { transformLosslessJsonData } from "../losslessJsonData";
import { packStreetKerbs } from "../packStreetSurfaces";
import { packSurveyMeshes } from "../packSurveyMeshes";
import { decodeLosslessGzipJson as decodeSurvey } from "../src/losslessSurveyFieldV383";
import { decodeLosslessGzipJson as decode85 } from "../src/losslessGzipBase85";
import { restoreStreetKerbs } from "../src/packedStreetSurfaces";

const source = (path: string) => readFileSync(new URL("../src/" + path, import.meta.url), "utf8");

function transformed(path: string) {
  const raw = source(path);
  const { code } = transformLosslessJsonData(raw, "/project/src/app/src/" + path)!;
  // Simulate the default-only tile import. Named getters are tree-shaken.
  const body = code.replace(/^import[^\n]*\n/, "").replace(/export \{[^\n]*\};/, "")
    .replace(/const __field\d+ = \/\* @__PURE__ \*\/ __read\d+\(\);/g, "")
    .replace("export default", "return");
  const decoder = code.includes("losslessGzipBase85") ? decode85 : decodeSurvey;
  return { data: new Function("__decodeLosslessGzip", body)(decoder), raw, code };
}

test("all six West Zoo packets reconstruct exact mutable source strings, aliases and navigation", () => {
  let saved = 0;
  for (const mode of ["drawn", "native"]) {
    for (const id of ["-4_2", "-5_1", "-5_2"]) {
      const path = "data/zooWestV379Tiles/" + mode + "_" + id + ".json";
      const { data, raw, code } = transformed(path);
      expect(JSON.stringify(data)).toBe(JSON.stringify(JSON.parse(raw)));
      expect(Object.getOwnPropertyDescriptor(data, "meshes")!.value).toBe(data.meshes);
      expect(Object.getOwnPropertyDescriptor(data.meshes.solid, "positions")!.writable).toBeTrue();
      expect(packSurveyMeshes(path, raw + " ", data.meshes)).toBeUndefined();
      saved += raw.length - code.length;
    }
  }
  expect(saved).toBeGreaterThan(5_000_000);
}, 60000);

test("district kerbs preserve every path, negative coordinate and weak source lifetime", () => {
  const { data, raw, code } = transformed("data/districtStreets.json");
  expect(code).toContain("xyCm");
  expect(Object.getOwnPropertyDescriptor(data, "curbs_m")!.get).toBeFunction();
  const kerbs = data.curbs_m;
  expect(data.curbs_m).toBe(kerbs);
  expect(kerbs).toEqual(JSON.parse(raw).curbs_m);
}, 60000);

test("the centimetre encoder declines non-exact inputs and rejects damaged path tables", () => {
  for (const x of [-0, 0.0001, -21474836.49, 21474836.48]) {
    expect(packStreetKerbs([[[x, 0]]])).toBeUndefined();
  }
  const rings = [[], [[-21474836.48, 21474836.47], [-1.23, 0]]];
  const packed = packStreetKerbs(rings)!;
  expect(restoreStreetKerbs(packed)).toEqual(rings);
  for (const lengths of [[1], [3], [-1, 3], [1.5, 0.5]]) {
    expect(() => restoreStreetKerbs({ ...packed, lengths })).toThrow();
  }
});
