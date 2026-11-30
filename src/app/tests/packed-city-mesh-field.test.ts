import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { transformLosslessJsonData } from "../losslessJsonData";
import { decodeLosslessGzipJson as decodeBase85 } from "../src/losslessGzipBase85";
import { decodeLosslessGzipJson as decodeSurvey } from "../src/losslessSurveyFieldV383";

const digest = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");

test("both bridge inventories and the six selectable core models retain every source string and navigation record", () => {
  for (const name of ["spreeBridgesV242", "museumBridgesV243", "aegCampusV241",
    "staatsoperV240", "ihzV241", "quartier207V241", "staatsbibliothekV241", "requiredMitteV239"]) {
    const file = new URL("../src/data/" + name + ".json", import.meta.url);
    const raw = readFileSync(file, "utf8");
    const compiled = transformLosslessJsonData(raw, file.pathname)!;
    expect(compiled.code).toContain("__decodeLosslessGzip([");
    // Evaluate the generated default object without its unused named exports.
    const evaluate = new Function("__decodeLosslessGzip", compiled.code
      .replace(/^import[^\n]*\n/, "").replace(/export \{[^\n]*\};/, "")
      .replace(/const __field\d+ = \/\* @__PURE__ \*\/ __read\d+\(\);/g, "")
      .replace("export default", "return"));
    const restored = evaluate(compiled.code.includes("losslessGzipBase85") ? decodeBase85 : decodeSurvey);
    expect(digest(restored)).toBe(digest(JSON.parse(raw)));
    for (const key of ["core", "drawn", "minecraft"].filter(k => k in restored)) {
      expect(Object.getOwnPropertyDescriptor(restored, key)?.get).toBeFunction();
      const first = restored[key];
      expect(restored[key]).toBe(first);
    }
  }
}, 60000);
