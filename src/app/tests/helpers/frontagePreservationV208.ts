import { expect } from "bun:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import type { Group } from "three";
import ts from "typescript";
import type { createIsometricCityCore } from "../../src/IsometricCityWorld";
import * as colours from "../../src/cityColourV184";
import colourAudit from "../fixtures/frontage-preservation-v218-colour-audit.json";
import { sourceHistoryV411 } from "./sourceHistoryV411";
import { disposeStaticAudit, staticGeometryAudit } from "./staticGeometryAudit";

const file = (name: string) => new URL(`../../src/${name}.ts`, import.meta.url);

// Compile in a private module scope. Never replace a live module or mutate the
// viewer's shared Color instances while checking an earlier paint assignment.
function load<T>(name: string, bytes: Uint8Array, palette?: object): T {
  const local = createRequire(fileURLToPath(file(name)));
  const { outputText } = ts.transpileModule(new TextDecoder().decode(bytes), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  });
  const result = {};
  new Function("exports", "require", outputText)(result, (id: string) =>
    palette && id === "./cityColourV184" ? palette : local(id));
  return result as T;
}

const art = "BerlinerEnsembleMemorials";
const prior = sourceHistoryV411.restore("src/app/src/BerlinerEnsembleMemorials.ts", readFileSync(file(art)));
const previousArt = load<{createBerlinerEnsemblePublicArt(): Group}>(art, prior);

// v411 changed both memorials. Audit the entire live group before substituting
// only its pinned predecessor at the same sibling position for the v107 hash.
export function withArtBeforeV411<T>(root: Group, inspect: () => T): T {
  const live = root.children.filter(child => child.name === "Berliner Ensemble public-art details");
  expect(live).toHaveLength(1);
  expect(staticGeometryAudit(live[0])).toEqual({
    hash: "e79066f53ea3c3680f1c3794b50351932fe8a2620d0397b20f8d3ebdaa41eac6",
    budget: { bytes: 701572, draws: 17, instances: 190, vertices: 45569 },
  });
  const index = root.children.indexOf(live[0]);
  const before = previousArt.createBerlinerEnsemblePublicArt();
  before.parent = root;
  root.children[index] = before;
  try { return inspect(); }
  finally {
    root.children[index] = live[0];
    before.parent = null;
    disposeStaticAudit(before);
  }
}

// The v337 predecessor contains the exact v217 module captured in the v218
// receipt. Supply just this palette to today's core, keeping the v362 exports.
export function coreWithReleasedPalette(): typeof createIsometricCityCore {
  const name = "cityColourV184";
  const bytes = execFileSync("git", ["show", "3d621f17f7f1eaf5fff27ad8ef3872e00c25bfbd:src/app/src/cityColourV184.ts"],
    { cwd: import.meta.dir });
  expect(createHash("sha256").update(bytes).digest("hex")).toBe(colourAudit.sourceSha256.releasedPalette);
  const old = load<{
    GENERIC_FACADE_SWATCHES: readonly number[];
    genericFacadeTone: typeof colours.genericFacadeTone;
    genericFacadeIndex: typeof colours.genericFacadeIndex;
  }>(name, bytes);
  expect(old.GENERIC_FACADE_SWATCHES).toEqual(colours.OFFICE_FACADE_SWATCHES_V362);
  return load<{createIsometricCityCore: typeof createIsometricCityCore}>(
    "IsometricCityWorld", readFileSync(file("IsometricCityWorld")), { ...colours, ...old },
  ).createIsometricCityCore;
}
