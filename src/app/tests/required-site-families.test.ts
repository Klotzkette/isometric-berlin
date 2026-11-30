import { expect, test } from "bun:test";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build, createServer } from "vite";
import { losslessJsonData } from "../losslessJsonData";

test("Vite serves each required-site family independently and retains both for ordinary synchronous callers", async () => {
  const path = await mkdtemp(join(tmpdir(), "berlin-required-site-families-"));
  const src = join(path, "src/app/src");
  const owners = [
    ["AEGCampusV241", "aegCampusV241"], ["RequiredMitteV239", "requiredMitteV239"],
    ["IHZV241", "ihzV241"], ["Quartier207V241", "quartier207V241"],
    ["StaatsbibliothekV241", "staatsbibliothekV241"], ["StaatsoperV240", "staatsoperV240"],
  ];
  const families = ["drawn", "minecraft", "both"];
  const modulePath = (family: string) => "/src/app/src/RequiredSiteEnvelopesV209.ts" +
    (family === "both" ? "" : "?required-family=" + family);
  const rows = Array.from({length: 24000}, (_, i) => i);
  const reversed = [...rows].reverse();
  const check = (values: Record<string, unknown>[], family: string) => {
    expect(values).toHaveLength(owners.length);
    for (const [i, value] of values.entries()) {
      const keys = ["revision", ...["drawn", "minecraft"].filter(key => key === family || family === "both")];
      expect(Object.keys(value)).toEqual(keys);
      expect(value.revision).toBe(i);
      for (const key of keys.slice(1)) {
        expect(typeof Object.getOwnPropertyDescriptor(value,key)?.get).toBe("function");
        expect(value[key]).toEqual(key === "drawn" ? rows : reversed);
        expect(value[key]).toBe(value[key]);
      }
    }
  };
  try {
    await mkdir(join(src, "data"), {recursive: true});
    const imports: string[] = [], declarations: string[] = [];
    for (const [i, [owner, packet]] of owners.entries()) {
      await writeFile(join(src, "data", packet + ".json"), JSON.stringify({ revision: i, drawn: rows, minecraft: reversed }));
      await writeFile(join(src, owner + ".ts"), `import source from "./data/${packet}.json"; export default source;`);
      imports.push(`import s${i} from "./${owner}";`);
      declarations.push("s" + i);
    }
    await writeFile(join(src, "RequiredSiteEnvelopesV209.ts"), imports.join("\n") + "\nexport default [" + declarations.join(",") + "];");
    await writeFile(join(path,"entry.js"), families.map(f => `export const ${f} = () => import(".${modulePath(f)}");`).join("\n"));
    const config = { root: path, publicDir: false as const, configFile: false as const, logLevel: "silent" as const,
      plugins: [losslessJsonData([])] };
    const server = await createServer({ ...config, server: { middlewareMode: true, hmr: false, watch: null },
      optimizeDeps: {noDiscovery: true} });
    try {
      for (const f of families) check((await server.ssrLoadModule(modulePath(f))).default, f);
    } finally { await server.close(); }
    const result = await build({ ...config, plugins: [losslessJsonData([])], build: {
      lib: { entry: join(path,"entry.js"), formats: ["es"], fileName: () => "index.mjs" },
      modulePreload: false,
    } });
    const output = (Array.isArray(result) ? result[0] : result);
    if (!("output" in output)) throw Error("Expected bundled family modules");
    const chunks = new Map(output.output.filter(c => c.type === "chunk").map(c => [c.fileName, c]));
    const api = await import(pathToFileURL(join(path, "dist/index.mjs")).href);
    for (const f of families) {
      check((await api[f]()).default, f);
      const suffix = modulePath(f);
      const start = Array.from(chunks.values()).find(c => Object.keys(c.modules).some(m => m.endsWith(suffix)));
      expect(start).toBeDefined();
      const visited = new Set<string>();
      function visit(file: string) {
        if (visited.has(file)) return;
        visited.add(file);
        chunks.get(file)?.imports.forEach(visit);
      }
      visit(start!.fileName);
      const sources = [...visited].flatMap(k => Object.keys(chunks.get(k)?.modules ?? {})).filter(k => k.includes("/data/"));
      expect(sources.sort()).toEqual(owners.map(([, name]) =>
        join(src, "data", name + ".json") + (f === "both" ? "" : "?required-family=" + f)).sort());
    }
  } finally { await rm(path, {recursive: true, force: true}); }
}, 30_000);
