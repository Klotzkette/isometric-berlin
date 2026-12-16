import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { losslessJsonData } from "../losslessJsonData";

const root = fileURLToPath(new URL("../", import.meta.url));
const data = fileURLToPath(new URL("../src/data/", import.meta.url));
const digest = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const source = (name: string) => JSON.parse(readFileSync(`${data}${name}`, "utf8"));

// The two worker inventory checks share the same production compilation in
// progressive-worker-terrain-boundary.test.ts. This build exercises the wrappers.
test("used drawn and native wrappers preserve every original packet and metadata value", async () => {
  const entry = "virtual:alt-mitte-v255-source-equality";
  const result = await build({
    configFile: false, root, publicDir: false, logLevel: "silent",
    plugins: [losslessJsonData(), {
      name: "alt-mitte-v255-source-equality",
      resolveId(id) { if (id === entry) return entry; },
      load(id) {
        if (id === entry) return `
          import drawn from ${JSON.stringify(`${data}altMitteDrawnV169Data.ts`)};
          import native from ${JSON.stringify(`${data}altMitteNativeV169Data.ts`)};
          globalThis.sources = [drawn, native];
        `;
      },
    }],
    build: { write: false, minify: true, rolldownOptions: { input: entry } },
  });
  if (Array.isArray(result) || !("output" in result)) throw new Error("Expected one source build");
  const chunks = result.output.filter(item => item.type === "chunk");
  expect(chunks).toHaveLength(1);
  const scope = { sources: [] as Record<string, unknown>[] };
  new Function("globalThis", chunks[0].code)(scope);
  for (const [index, [label, mode]] of [["Drawn", "drawn"], ["Native", "minecraft"]].entries()) {
    const manifest = source(`altMitte${label}V169Source.json`);
    const expected = {
      ...manifest,
      [`${mode}Chunks`]: manifest.chunkFiles.map((entry: { id: string; file: string }) =>
        ({ id: entry.id, packet: source(entry.file) })),
    };
    expect(digest(scope.sources[index])).toBe(digest(expected));
  }
}, 60_000);
