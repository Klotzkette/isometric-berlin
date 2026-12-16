import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { transformLosslessJsonData } from "../losslessJsonData";
import { restoreNavigationRings } from "../src/packedNavigationRings";

for (const packet of ["000", "001", "002"]) {
  test(`all navigation rings and holes in packet ${packet} keep every source value and property order`, () => {
    const path = `altMitteV169Navigation/packet-${packet}.json`;
    const source = readFileSync(new URL(`../src/data/${path}`, import.meta.url), "utf8");
    const result = transformLosslessJsonData(source, `/project/src/app/src/data/${path}`)!;
    expect(result.code).toContain("restoreNavigationRings");
    const run = new Function("restoreNavigationRings",
      result.code.replace(/^import[^\n]*\n/, "").replace("export default", "return"));
    const rows = run(restoreNavigationRings);
    const original = JSON.parse(source);
    expect(rows).toEqual(original);
    expect(JSON.stringify(rows)).toBe(JSON.stringify(original));
    rows[0].ring[0][0] += 1;
    expect(rows[0].ring[0][0]).toBe(original[0].ring[0][0] + 1);
  });
}
