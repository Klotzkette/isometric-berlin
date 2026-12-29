import { defineConfig, type Plugin, type ResolveModulePreloadDependenciesFn } from "vite";
import react from "@vitejs/plugin-react";
import { drawnRoofCoordinates } from "./drawnRoofCoordinates";
import { districtRecipeAssets } from "./districtRecipeAssets";
import { nativeRoofRows } from "./nativeRoofRows";
import { networkPacketAssets } from "./networkPacketAssets";
import { losslessJsonData, STREAMED_TILE_DATA_V362 } from "./losslessJsonData";
import { losslessRestoredRoadSurfacesV346 } from "./losslessRestoredRoadSurfacesV346";

// Bound the complete six-mode chooser, including shared React and all static imports.
export const STARTUP_JS_BUDGET_BYTES = 300 * 1024;
// The worker used to import 27 MB of unrelated model/navigation source data.
// Catch that dependency regression before publishing another mobile build.
export const PROGRESSIVE_WORKER_JS_BUDGET_BYTES = 16 * 1024 * 1024;

function progressiveWorkerBudget(): Plugin {
  return {
    name: "isometric-berlin-progressive-worker-budget",
    generateBundle(_options, bundle) {
      const bytes = Object.values(bundle).reduce(
        (sum, item) => sum + (item.type === "chunk" ? item.code.length : 0),
        0,
      );
      if (bytes > PROGRESSIVE_WORKER_JS_BUDGET_BYTES) {
        this.error(
          `Progressive worker JavaScript is ${bytes} bytes; ` +
            `budget is ${PROGRESSIVE_WORKER_JS_BUDGET_BYTES} bytes`,
        );
      }
    },
  };
}

/** Each offline-bounded packet remains one output asset; grouping the complete
 * mode would recreate a tens-of-megabytes JavaScript payload. */
export function altMitteV169ManualChunk(moduleId: string): string | undefined {
  const match = moduleId
    .replaceAll("\\", "/")
    .match(
      /\/data\/altMitteV169(Drawn|Native|Navigation)\/(packet-\d+)\.json(?:\?.*)?$/,
    );
  return match
    ? `alt-mitte-v169-${match[1].toLowerCase()}-${match[2]}`
    : undefined;
}

/** Shared decoders must not be absorbed into a manually partitioned packet.
 * Otherwise a metadata/Day decoder import evaluates that packet's ordinary
 * eager fields before its mode is requested. The packet itself stays eager. */
export function losslessCodecManualChunk(moduleId: string): string | undefined {
  const normalized = moduleId.replaceAll("\\", "/").split("?", 1)[0];
  return /\/src\/app\/src\/(?:losslessGzipJson|losslessGzipBase85|losslessSurveyFieldV383|decodeBase64Bytes|releaseScratchBuffer|packedStreetSurfaces|inflateBoundedGzip|losslessWordStreamV309)\.ts$/.test(normalized) ||
    normalized.endsWith("/node_modules/three/examples/jsm/libs/fflate.module.js")
    ? "lossless-source-codecs"
    : undefined;
}

/** Existing packet/vendor partition, independent of the strict codec group. */
export function viewerManualChunk(moduleId: string): string | undefined {
  const altMittePacket = altMitteV169ManualChunk(moduleId);
  if (altMittePacket) return altMittePacket;
  const normalizedModuleId = moduleId.replaceAll("\\", "/");
  if (
    normalizedModuleId.includes("/node_modules/react/") ||
    normalizedModuleId.includes("/node_modules/react-dom/")
  ) return "react-vendor";
  if (normalizedModuleId.includes("/node_modules/three/")) return "three-engine";
  return undefined;
}

/**
 * Guard the synchronous app shell, including all of its static JS imports.
 * Three.js stays deliberately dynamic and is therefore excluded from this
 * graph until the isometric viewer is requested.
 */
function startupBudget(): Plugin {
  return {
    name: "isometric-berlin-startup-budget",
    generateBundle(_options, bundle) {
      const entry = Object.values(bundle).find(
        (item) => item.type === "chunk" && item.isEntry,
      );
      if (!entry || entry.type !== "chunk") {
        this.error("Could not find the viewer entry chunk");
      }
      const visited = new Set<string>();
      const visit = (fileName: string): number => {
        if (visited.has(fileName)) {
          return 0;
        }
        visited.add(fileName);
        const item = bundle[fileName];
        if (!item || item.type !== "chunk") {
          return 0;
        }
        return (
          Buffer.byteLength(item.code, "utf8") +
          item.imports.reduce(
            (total, dependency) => total + visit(dependency),
            0,
          )
        );
      };
      const initialBytes = visit(entry.fileName);
      if (initialBytes > STARTUP_JS_BUDGET_BYTES) {
        this.error(
          `Initial JavaScript graph is ${initialBytes} bytes; ` +
            `budget is ${STARTUP_JS_BUDGET_BYTES} bytes`,
        );
      }
      // The 3D viewer starts one dynamic import after the shell. Count its
      // static dependencies as well when checking for accidentally eager tiles.
      for (const chunk of Object.values(bundle)) {
        if (chunk.type === "chunk" && Object.keys(chunk.modules).some(id => id.endsWith("/src/ThreeViewer.tsx"))) {
          visit(chunk.fileName);
        }
      }
      for (const file of visited) {
        const chunk = bundle[file];
        if (chunk?.type !== "chunk") continue;
        const eagerTile = Object.keys(chunk.modules).find(id => STREAMED_TILE_DATA_V362.test(id));
        if (eagerTile) this.error("Regional detail is in the startup graph: " + eagerTile);
        const modePacket = Object.keys(chunk.modules).find(id =>
          /[/\\]data[/\\]altMitteV169(?:Drawn|Native)[/\\]packet-\d+\.json(?:\?.*)?$/.test(id),
        );
        if (modePacket) this.error("Mode-specific Alt-Mitte geometry is in the shared startup graph: " + modePacket);
      }
    },
  };
}

/**
 * Vite walks each dynamic import's dependencies in isolation. By the time a
 * viewer chunk can call import(), its own static import graph is already in
 * the browser module map. Avoid scanning the DOM and allocating promises
 * again for those files. Do not infer residency from another dynamic import.
 */
export function viewerPreloads() {
  const graph = new Map<string, readonly string[]>();
  const scriptOnly = new Set<string>();
  const loadedByHost = new Map<string, Set<string>>();
  const plugin: Plugin = {
    name: "isometric-berlin-viewer-preloads",
    apply: "build",
    // Vite writes preload tables after assigning filenames. Invalidate the
    // cached dynamic import hosts when changing the table generation rule.
    augmentChunkHash(chunk) {
      if (chunk.dynamicImports.length) return "viewer-preloads-v412";
    },
    generateBundle: {
      order: "pre",
      handler(_options, bundle) {
        graph.clear();
        scriptOnly.clear();
        loadedByHost.clear();
        for (const chunk of Object.values(bundle)) {
          if (chunk.type !== "chunk") continue;
          graph.set(chunk.fileName, chunk.imports);
          if (chunk.viteMetadata?.importedCss.size === 0) scriptOnly.add(chunk.fileName);
        }
      },
    },
  };
  const resolveDependencies: ResolveModulePreloadDependenciesFn = (file, deps, { hostId, hostType }) => {
    if (hostType !== "js" || !graph.has(hostId) || !graph.has(file) || deps[0] !== file) return deps;
    let loaded = loadedByHost.get(hostId);
    if (!loaded) {
      loaded = new Set([hostId]);
      for (const name of loaded) {
        for (const dependency of graph.get(name) ?? []) {
          if (graph.has(dependency)) loaded.add(dependency);
        }
      }
      loadedByHost.set(hostId, loaded);
    }
    const remaining = deps.filter(name => !loaded.has(name));
    // With no new dependencies, let import() request its own script directly,
    // as Vite does for standalone modules. Keep it parallel with CSS if any.
    if (remaining.length === 1 && remaining[0] === file && deps.every(name => scriptOnly.has(name))) {
      return [];
    }
    return remaining;
  };
  return { plugin, resolveDependencies };
}

const preloads = viewerPreloads();
// The quick build uses the same lossless gzip path as fields without Zopfli receipts.
const compressionFields = process.env.BERLIN_FAST_BUILD === "1" ? [] : undefined;

export default defineConfig({
  base: "./",
  plugins: [drawnRoofCoordinates(), nativeRoofRows(), districtRecipeAssets(), networkPacketAssets(), losslessRestoredRoadSurfacesV346(), losslessJsonData(compressionFields), react(), startupBudget(), preloads.plugin],
  worker: { plugins: () => [losslessRestoredRoadSurfacesV346(), losslessJsonData(compressionFields), progressiveWorkerBudget()] },
  build: {
    sourcemap: false,
    modulePreload: { resolveDependencies: preloads.resolveDependencies },
    rollupOptions: {
      treeshake: {
        // These compatibility wrappers export synchronous constructors only.
        // Browser runtime imports the shared city operations without loading
        // the Drawn packet factory until the chosen mode actually needs it.
        moduleSideEffects: [{ test: /[/\\]standaloneIsometricCity\.ts$/, sideEffects: false }],
      },
      output: {
        codeSplitting: {
          groups: [
            {
              name: "lossless-source-codecs",
              test: (moduleId: string) => losslessCodecManualChunk(moduleId) !== undefined,
              priority: 100,
              includeDependenciesRecursively: false,
            },
            { name: viewerManualChunk },
          ],
        },
      },
    },
  },
});
