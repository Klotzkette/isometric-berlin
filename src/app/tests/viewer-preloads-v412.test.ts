import { expect, test } from "bun:test";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { build } from "vite";
import { viewerPreloads } from "../vite.config";

test("the browser preload filter preserves cold dependencies, CSS, markup and real dynamic imports", async () => {
  const root = await mkdtemp(join(tmpdir(), "viewer-preloads-"));
  const fixture = {
    "index.html": '<script type="module" src="./start.js"></script>',
    "start.js": 'import {shared} from "./shared.js"; window.load = [shared, () => import("./host.js")];',
    "host.js": 'import {common} from "./common.js"; export const routes = [common, () => import("./page.js"), () => import("./park.js"), () => import("./styled.js")];',
    "common.js": 'import {shared} from "./shared.js"; export const common = shared + 2;',
    "shared.js": 'export const shared = window.x;',
    "page.js": 'import {shared} from "./shared.js"; export const value = shared + 3;',
    "park.js": 'import {common} from "./common.js"; import {path} from "./path.js"; export const value = path + common;',
    "path.js": 'export const path = window.secret;',
    "styled.js": 'import "./style.css"; import {shared} from "./shared.js"; export const value = shared + 6;',
    "style.css": "html{background:red}",
  };
  const compile = async (enabled: boolean) => {
    const { plugin, resolveDependencies } = viewerPreloads();
    const hints = new Map<string, string[]>();
    const result = await build({
      root, base: "./", configFile: false, publicDir: false, logLevel: "silent",
      plugins: enabled ? [plugin] : [],
      build: {
        write: false,
        modulePreload: {
          resolveDependencies(file, deps, context) {
            const kept = enabled ? resolveDependencies(file, deps, context) : deps;
            if (context.hostType === "html") expect(kept).toEqual(deps);
            hints.set(basename(file).split("-")[0], kept);
            return kept;
          },
        },
        rollupOptions: {
          output: {
            codeSplitting: { groups: [{
              name: id => id.startsWith(root.replaceAll("\\", "/")) && id.endsWith(".js") ? basename(id, ".js") : undefined,
              includeDependenciesRecursively: false,
            }] },
          },
        },
      },
    });
    const output = Array.isArray(result) ? result[0] : result;
    if (!("output" in output)) throw Error("No build output");
    const chunks = output.output.filter(c => c.type === "chunk");
    const host = chunks.find(c => c.name === "host")!;
    const shared = chunks.find(c => c.name === "shared")!;
    const parkPath = chunks.find(c => c.name === "path")!;
    const css = output.output.find(c => c.fileName.endsWith(".css"))!;
    expect(hints.get("park")).toContain(parkPath.fileName);
    expect(host.code).toContain(basename(css.fileName));
    expect(host.code).toContain(basename(parkPath.fileName));
    expect(host.dynamicImports).toHaveLength(3);
    return { hints, host, shared };
  };

  try {
    for (const [file, text] of Object.entries(fixture)) await writeFile(join(root, file), text);
    const before = await compile(false);
    const after = await compile(true);
    expect(after.shared.fileName).toBe(before.shared.fileName);
    expect(after.host.fileName).not.toBe(before.host.fileName);
    expect(after.host.dynamicImports).toEqual(before.host.dynamicImports);
    expect(after.host.code.length).toBeLessThan(before.host.code.length);
    expect(before.hints.get("page")).toContain(before.shared.fileName);
    expect(after.hints.get("page")).toEqual([]);
    expect(after.hints.get("park")).not.toContain(after.shared.fileName);
    expect(after.hints.get("styled")).not.toContain(after.shared.fileName);
    expect(after.hints.get("styled")!.some(file => file.startsWith("assets/styled-"))).toBe(true);
    expect(after.hints.get("index")).toContain(after.shared.fileName);
    expect(after.hints.get("host")!.some(file => file.startsWith("assets/common-"))).toBe(true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
