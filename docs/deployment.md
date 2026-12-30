# Deployment and release package

The complete viewer is static after `bun run build`: React/Three.js assets,
eight compact source-derived world JSON files, walking minimap and startup
backdrop live below `src/app/dist/`. The viewer always uses the isometric 3D
scene; retired flat-map tiles and the separate 2D renderer are excluded. No GLB
or source photograph ships in the current release. v1.0.41 adds a hashed,
streamed NDJSON asset containing exact asphalt, paving and kerb batches,
prepared offline from the retained source polygons. It also prepares precise
land/water boundaries in the viewer bundle. The retired whole-city `.plate.gz`
format remains excluded; the new worker decodes one bounded road batch at a
time and waits for attachment before continuing.
Runtime needs no AI service, API key or backend. Vite uses relative paths, so the directory can be served from a
subpath or static host.

v1.0.59 additionally ships 260 external 512 m tiles of source-bound outer-city
outlines, with separate drawn and Minecraft gzip packets. These load only for
the current camera and remain inside the expanded versioned polygon. They are
part of both the hosted viewer and the downloadable package; do not omit the
`mesh/surrounding-berlin-v159/` directory when publishing. See
[surrounding-city-v159.md](surrounding-city-v159.md) for provenance and QA.

The same build is public at
[klotzkette.github.io/isometric-berlin](https://klotzkette.github.io/isometric-berlin/).
The GitHub release ZIP linked at the top of `README.md` is the supported
offline deliverable for macOS, Windows and Linux. Build both outputs from a
clean tree with:

```bash
cd src/app
bun install
bun run build
cd ../..
uv run python scripts/package_static_site.py
uv run python scripts/check_release_readiness.py
uv run python scripts/smoke_local_package.py
```

## Stadtlicht web deployment

The production source is `main`. Build once, package the complete city and publish that tree to `gh-pages` with `.nojekyll`. The two addresses use the same release.

- [GitHub Pages](https://klotzkette.github.io/isometric-berlin/) serves the static release under `/isometric-berlin/`.
- [ChatGPT Sites](https://berlin-stadtlicht-3d.tom-braegelm-2788.chatgpt.site/) serves the same files at the root. The Site worker reads the published Pages tree, preserving byte ranges and serving hashed modules with long cache lifetimes. It keeps visitor credentials and location parameters off the upstream request.

For the 1.0.300 web build, run `BERLIN_FAST_BUILD=1 bun ./node_modules/vite/bin/vite.js build` with Bun 1.3.5 in `src/app`. This uses lossless gzip for the small set of fields normally compressed with Zopfli. The default build still uses Zopfli. Both paths use the same data and browser decoder. The compact surrounding-city tree is unchanged from 1.0.296.

When verifying a release, compare the entry HTML, its hashed scripts, the progressive worker, `package-manifest.json` and sample geometry bytes at both roots. Test direct links with a theme and language on each host. GitHub Pages and browser caches can briefly retain the previous entry HTML. A change to `main` becomes visible when its build reaches `gh-pages`. Offline release archives are versioned separately.

## Browser startup gate

Asset hashes and HTTP checks do not execute the scene. Before publishing, serve
the freshly unpacked release and run the browser gate from a fresh context:

```bash
uv run --with playwright python scripts/smoke_browser_startup.py http://127.0.0.1:8766/ --channel chrome
uv run --with playwright python scripts/smoke_browser_startup.py http://127.0.0.1:8766/ --channel chrome --touch
```

For a WebKit check, install its test browser with
`uv run --with playwright playwright install webkit`, then use `--engine webkit`
instead of `--channel chrome`. Repeat against the public URL after deployment.
The script selects Day only when needed and presses the actual start button
(with a real tap in the touch profile). It then checks the active canvas's
presentation-ready state and absence of the startup curtain, and observes three
further seconds. Caught runtime errors
logged through `console.error` are failures, as are Chrome's blocked
AudioContext warning, page errors, critical network failures and the visible
recovery panel. Error and network listeners are active before navigation,
including the start selection. After the required start gesture, a page timer
observes the scene without further automation user activation; Chromium runs
with strict autoplay enforcement. Touch
emulation does not establish physical iPhone GPU compatibility.

The mobile interaction gate must also run against a production package, with
fresh storage: development StrictMode can conceal first-visit state bugs.

```bash
uv run --with playwright python scripts/smoke_mobile_menu.py http://127.0.0.1:8766/
uv run --with playwright python scripts/smoke_mobile_menu.py http://127.0.0.1:8766/ --engine webkit
```

It passes the startup selection with real taps on first visit and after reload,
then exercises the bottom-left mode opener and all six modes, including
Versunken / Flooded Berlin, across narrow,
portrait, landscape and tablet viewports. Its real-tap transition cycle also
checks Minecraft → Versunken → Tag and the selected state after each change.
Versunken intentionally keeps the sheet open for its 3, 6 and 21 m depth
controls. The gate checks their visible, unobstructed touch targets and exclusive
pressed state, taps 6 m → 21 m → 3 m, then closes the sheet explicitly. The other
five modes must still close the sheet themselves.
The streaming regressions additionally
exercise changing routes, bounded district residency, transfer acknowledgements,
pause/resume and restoring source envelopes before eviction. Browser travel
checks must stay within the delivered source area: the outer paper margin
intentionally contains no invented city geometry.

v1.0.19 fixes a deterministic crash in the entrance signs `GEMÄLDEGALERIE` and
`KUNSTBIBLIOTHEK · KUPFERSTICHKABINETT`. The former canvas-only validation skipped
unsupported letters during headless tests. Letter layout now validates before
checking for a DOM, and the full/mobile catalogue tests construct these real
signs. The browser gate also reproduces the failure on the earlier public build.

`package_static_site.py` writes both
`isometric-berlin-regierungsviertel-local.zip` and the independently deployable
`isometric-berlin-viewer-v<version>.tar.gz`. Do not recreate the tarball with
the macOS system `tar`: it can inject AppleDouble `._…` metadata files. The
Python packager normalizes timestamps and ownership, excludes source maps and
produces byte-identical output for identical builds and compressor versions.

The package has one viewer and a launch guide:

- `index.html` is the complete isometric viewer and requires local HTTP. Windows
  users run `OPEN-3D-WINDOWS.bat` or `start-windows.bat`; macOS users can run
  `OPEN-3D-MAC.command`; Linux users run `sh start-linux.sh`. Every platform can
  also run `python3 serve-local.py` in the extracted folder. Python 3 is required.
- `START-HERE.html` shows bilingual launch instructions when double-clicked from
  disk. Over HTTP it redirects to `index.html`, retaining the query and hash.
  It contains no separate renderer and never sends a file URL to the 3D app.

The generated server verifies the declared inventory, size and SHA-256 of every
world JSON file before opening the browser and rejects retired GLB/plate assets.
Release readiness performs the same check against the source tree, extracted
package and final ZIP, preserves the walking minimap and startup backdrop,
and rejects retired flat-map output, hidden, duplicate or stale 3D assets. The
same gate parses the static tarball, rejects links, special files and path
traversal, and verifies all scene payloads and retained support assets before
tagging.

## Hashed lazy assets and already-open tabs

The public host must retain the complete dependency closure of the current
release: every hashed JavaScript, CSS, Worker, construction-text and gzip asset
reachable from its entry point. The owner's explicit instruction to close or
disregard older viewer tabs supersedes the previous-two-live-release retention
rule, as recorded in `AGENTS.md`, Step 10 v290. Older sessions may reload the
current viewer; their obsolete hashed assets need not remain hosted.

Before pruning, audit the complete current package and its asset references,
then compare every prospective hosted path, mode, blob and size with the full
Pages tree. Delete only exact old hashed assets proved absent from the new
current dependency closure. Preserve every baseline nonasset path; replace
current package metadata normally, and retain unrelated nonasset bytes. Keep
original sources, Git history and all public releases with their usable
downloads. A blanket directory deletion or an asset's apparent age is not a
closure audit. The extracted package, ZIP and static tarball must each contain
the complete current build without duplicate or stale assets.

The v0.72.3 runtime adds a second line of defence. Its early
`vite:preloadError` listener performs at most one version-scoped reload so the
tab can acquire the current HTML manifest, and the successful Three.js import
clears that guard. If loading or rendering still fails, a visible boundary
offers Reload rather than leaving the 3D surface blank. This recovery supports
the permitted reload of older sessions; it does not replace the complete
current-release dependency audit.

v0.72.9 separately bounds failures after the 3D runtime is already active.
Recovery is not gated by touch capability: every profile releases the failed
canvas and active world and performs exactly one clean remount for that world
family. A second failure presents an explicit Reload action; it does not start
another renderer or retain a second world. Separately, a mobile-like touch
session—primary or any coarse pointer, or `navigator.maxTouchPoints > 0`—keeps only one heavy world family
resident across family changes. Non-touch desktop's complete warm-scene
behavior remains available while switching among live 3D modes. Disposing the
viewer releases WebGL. These are source, production-profile and automated-browser release contracts, not a claim of
physical iOS-device validation.

## Complete GitHub Pages build

The full v1.0.216 Pages tree serves both visual families and every tile from
the viewer's own path. The Pages build stores selected surrounding tiles
outside the central 3 km in a smaller lossless gzip representation.

The standard offline ZIP and TAR use ordinary gzip for fast local decoding.
When Bun and the system libdeflate shared library are available on the build
machine, selected outer-city tiles use stronger gzip compression if it saves
bytes. Packaging checks every decompressed byte before updating the descriptor.
Without these build tools, the packager copies the original packets. The
downloaded viewer runs with the same local Python launcher in either case.

To create the smaller delta archives, run
`uv run python scripts/package_static_site.py --compact-tiles --out-dir releases-compact`.
This uses Bun to rebuild the audited outer-city tiles in the Pages delta format.
When available, libdeflate can further reduce the same delta gzip files.
Both package variants also use ordinary gzip for 2,291 additional files from
the published v1.0.255 tile inventory. Each has the same decompressed bytes
and decoder as before. Both the full input manifest and the file selection
are pinned in the selection receipt. It excludes tiles within 3 km of the
origin and encoded hashes referenced by the viewer sources.
The viewer spends extra CPU time restoring those tiles when exploring the
outskirts. Packaging checks the complete original JSON bytes and parsed objects with the
production decoder and records the new wire sizes and hashes in the manifest.

The small selection receipt in `src/app/scripts/offline-delta-selection.json`
comes from the pinned Pages manifest. Each bit is set exactly when the
descriptor has `deltaDecodedBytes`, in chunk order, drawn then Minecraft.
The SHA-256 pins the selected source identities, bounds, paths, original sizes
and hashes. A changed selection retains the original local representations
until the new inventory is audited. For a delta package, release readiness also restores each staged delta tile
and compares it with the source copy.

A delta packet's descriptor retains its relative URL and carries the packed
gzip size, decompressed JSON size and gzip SHA-256 for that representation.
`deltaDecodedBytes` records the original decompressed JSON size. Only the
positions and indices of selected meshes are rewritten. The viewer restores
their exact original Base64 strings before ownership, navigation and geometry
validation. The same decoded tile and prefetch limits apply. The startup area
and packets pinned by a source admission check keep their original gzip bytes.

Before deploying, verify the inverse for each transformed packet against the
original JSON bytes. Audit the full manifest and Pages tree, including every
local tile path and the hosted manifest checksum, against the release
inventory. Keep the site below the
[GitHub Pages size limit](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
Check a previously mirrored view in Day and Minecraft on the public URL.
