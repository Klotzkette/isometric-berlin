# Data — Additive Source Fusion

The owner-approved [v1.0.289 extension](region-v409.md) follows the outer
A10 carriageway and the full Potsdam and Kleinmachnow municipal polygons.
The older Berlin polygons below retain their exact prior coverage. The
extension includes a separate mapped ground layer, district streets and
the Adlershof–BER corridor. Its [57 extra views](region-views-v409.md)
do not change the landmark catalogue.

The v1.0.90 [northern coverage](north-city-v190.md) adds the exact finite Pankow–
Prenzlauer Berg–Weißensee scope outside all older coverage. [Northern sites](north-sites-v190.md),
[park details](park-sites-v190.md), [rail refinements](rail-stations-v190.md) and
[Grunewald relief](grunewald-v190.md) use
separate complete-source and geometry-preservation receipts. See the
[release review](release-v1.0.90-review.md).

The v1.0.75 [four Zionskirchplatz frontages](zionskirchplatz-v175.md) add bounded
source-plane detail, with unchanged city geometry and equal mobile detail.


This project uses **additive data fusion**, per owner policy. Every
permitted source contributes; the best evidence from each source is
kept per feature / per tile. No source is treated as a replacement
for another. If sources disagree, the conflict is recorded; it is
**not** silently resolved by dropping a source.

## Surrounding city outlines (v1.0.59)

The owner's 1 October 2026 extension adds complete Moabit and Prenzlauer Berg,
the Alexanderplatz surroundings and Karl-Marx-Allee toward Frankfurter Tor,
western Charlottenburg/Wilmersdorf through Joachim-Friedrich-Straße, the
southward Schöneberg connection and the corridor to Schlesisches Tor. The
versioned 81.457 km² polygon is an explicit finite presentation scope; this is
not an unrestricted whole-Berlin download or an enlargement of the 93-place
tour. `bounds-v158.geojson` retains the complete prior 31.285 km² polygon.
The new runtime layer is the exact difference of these polygons. Every
existing inner-city source payload and detailed model retains its ownership.

The supplement combines these permitted sources:

- Official [ALKIS Ortsteile](https://gdi.berlin.de/services/wfs/alkis_ortsteile)
  provide the complete Moabit and Prenzlauer Berg district boundaries,
  licensed dl-de/zero-2-0. Other lobes are labelled owner-requested presentation
  bounds, not administrative boundaries.
- All 85 [Berlin LoD2 kilometre tiles](https://gdi.berlin.de/data/a_lod2/atom/)
  intersecting the new area were acquired. Their 325,347,648 raw ZIP bytes
  remain gitignored. The derived outer layer retains 37,556 official parent
  footprints, including courtyards, and their original vertical envelopes.
  The parent envelope is deliberately simple massing, not a claim to reproduce
  every roof plane or part. Every source tile URL and SHA-256 is in the chunk
  manifest. The licence is dl-de/zero-2-0.
- [Geofabrik's Berlin extract dated 29 September 2026](https://download.geofabrik.de/europe/germany/berlin-260929.osm.pbf)
  supplies exact mapped road courses, water/park polygons, rail and 3,217
  additional uncovered OSM building outlines. The raw 99,553,027-byte PBF
  remains gitignored. It contains OSM data through 2026-09-29T20:22:51Z,
  licensed ODbL 1.0. Complete OSM source identities, street names and width
  evidence are retained in `source-inventory.json.gz` beside the runtime chunks.

Official footprints take precedence where an OSM building's representative
point is already covered, matching the existing fallback policy; otherwise
OSM contributes the uncovered portion. OSM building heights rank explicit
metres before tagged floor counts and finally class-based display estimates.
The published height source distinguishes these cases. Mapped road courses
retain their vertices with rounded buffer joins. Explicit widths and lane
counts precede labelled class-width estimates. Tunnels are excluded from the
at-grade outline layer; mapped bridges retain their crossings, and elevated
building parts do not erase the street beneath them.

The new outer terrain is a deliberately flat display plane at viewer `y=3 m`;
water retains the inner city's `y=-1.15 m` datum, with simple bank side faces
only along mapped shores. Islands and the water beneath bridges remain open.
Roof and wall colours are neutral illustrative sRGB swatches, converted to
linear vertex colours; they are not facade surveys. Drawn geometry is stored
at centimetre precision. Minecraft has a separate two-metre block reading,
with open courtyards and no invisible solid voxel interiors. There are no
photographs, textures, generated facade details or reductions to the existing
central-city models.

Minecraft payloads omit the unused ink buffer: the native renderer consumes
only their block-face mesh. Every mesh, colour, index and navigation value is
unchanged by that lossless packaging reduction.

`scripts/build_surrounding_outlines.py` performs source clipping, polygon
unions, courtyard-aware triangulation and mode-specific preparation offline.
Near-coplanar land surfaces are partitioned in rail/path/road/park priority
instead of retaining overlapping plates that could flicker in a distant view.
Their original navigation and source footprints remain intact.
Independently loadable 512 m chunks contain indexed unsigned-16-bit centimetre
positions, byte colours, navigation footprints and source identities. Their
JSON envelopes are compressed losslessly using deterministic gzip (`mtime=0`).
Only the compressed assets are shipped, with both compressed and decoded byte
limits in the small manifest. The viewer fetches the current representation
serially and releases old chunks; it never imports the full new source JSON
or both mode families at startup. The complete mapped courses remain eligible
for display after eviction.

Reproduce the derived assets after placing the source PBF in the ignored raw
directory and the manifest-listed LoD2 ZIPs in `raw/lod2`:

```bash
uv run python scripts/build_surrounding_outlines.py \
  --bounds geo_data/regierungsviertel/bounds.geojson \
  --core geo_data/regierungsviertel/bounds-v158.geojson \
  --pbf geo_data/regierungsviertel/raw/outer-v159/berlin-260929.osm.pbf
```

The generator caches official parent outlines and resolved surface unions under
the ignored raw directory; the keys include the complete scope, source archive
hashes and source-ownership policy version. Repeated builds do not need to parse
the same CityGML or recompute whole-area road junctions again. The rare GEOS
triangulation fallback uses Three's already-installed Earcut through `bun`,
with an independent source-coverage area check. Output lives in
`src/app/public/mesh/surrounding-berlin-v159/` and remains portable under the
viewer’s relative base URL.

## Permitted sources

| ID | Source | Role | License |
|---|---|---|---|
| `lod2` | Berlin LoD2 buildings ([Geoportal Berlin](https://daten.berlin.de/datensaetze/3d-gebaeudemodelle-lod2-berlin)) | **Authoritative building geometry anchor** | [dl-de/zero-2-0](https://www.govdata.de/dl-de/zero-2-0) |
| `osm` | OpenStreetMap (Overpass / OSMnx) | Streets, water, parks, rail, POIs, semantic context | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) |
| `alkis` | ALKIS parcels (Geoportal Berlin) | Official alignment, parcel context | dl-de/zero-2-0 |
| `dop` | DOP digital orthophotos (Geoportal Berlin) | Orthophoto QA, texture reference | dl-de/zero-2-0 |
| `dgm` | DGM digital terrain model (Geoportal Berlin) | Terrain where useful (Spree bank, station forecourt) | dl-de/zero-2-0 |
| `berlinmesh` | [Berlin 3D Mesh Model 2025](https://www.businesslocationcenter.de/berlin3d-downloadportal/) | Optional archival surface QA; not packaged or rendered by the current viewer | Berlin 3D Downloadportal terms apply whenever fetched locally |
| `berlindetails` | [Berlin tree catalogues](https://daten.berlin.de/datensaetze/baumbestand-berlin-wfs-48ad3a23), public lighting and [1989 Wall route](https://daten.berlin.de/datensaetze/verlauf-der-berliner-mauer-1989-wfs-3dcda64c) | Individual tree positions/dimensions, lamp positions/types and the Vorderlandmauer trace | dl-de/zero-2-0 |
| `google3d` | Google Maps Platform Photorealistic 3D Tiles | **Opt-in.** Photorealistic geometry, texture, alignment, visual reference | Google Maps Platform Terms |
| `wikimedia` | Wikimedia Commons / Wikipedia media | Freely licensed landmark facade, roof, glass, stone, vegetation and colour references for visual QA / material cues | Per file: CC0, public domain, CC BY, CC BY-SA, etc.; see manifest |

## Google opt-in flags

Google content is fetched **only** when all three env vars are set:

```
GOOGLE_MAPS_API_KEY=<your-key>
GOOGLE_MAPS_3D_TILES_ENABLED=true
GOOGLE_MAPS_TERMS_ACCEPTED=true
```

If any of these is missing, the Google fetcher exits cleanly with a
no-op and the fusion step records `google3d` as `unavailable` in the
manifest (it does not fail the pipeline).

Strict hygiene rules:

- API keys never enter committed files. Manifest URLs are written
  with `?key={GOOGLE_MAPS_API_KEY}` placeholder syntax, **not** real
  keys.
- Raw Google responses, tile caches, screenshots, and any derived
  meshes/textures live under
  `geo_data/regierungsviertel/raw/google_3d_tiles/` (gitignored) and
  are **not** committed.
- Any artefact that uses or derives from Google content must show the
  appropriate Google attribution per their terms, in addition to the
  OSM/Geoportal Berlin attribution.

## Bode-Museum and Grill Royal source supplement

`scripts/build_spree_recognition_source.py` extracts only LoD2 parents
`DEBE01YYK00002jp` and `DEBE01YYK0000Ahf` from official tiles `391_5820` and
`390_5820`. Raw ZIPs stay ignored. The compact, 55 KB
`src/app/src/spreeRecognitionSource.json` retains the 2026-03-02 source dates,
download URLs, archive SHA-256 values, twelve parts, original planar surfaces,
five museum courts and both measured dome envelopes. Every footprint is checked
against the existing release polygon. No catalogue or bounds revision is needed.

The older Bode OSM context prism had a generic 9 m height, not a measured dome;
the Grill block combined an OSM prism with clipped LoD2 fragments. The fusion
manifest records those conflicts and selects the complete official parts for
runtime geometry, while keeping all older source records and OSM identities.
Curved dome subdivisions, facade orders, balcony rails, signs and terrace
furniture are labelled procedural approximations. Wikimedia references stay
external and their per-file notices are mirrored in the public manifest.

## Unter den Linden facade supplement

`src/app/src/unterDenLindenProfiles.ts` records the committed source contract
for five requested street fronts without introducing a parallel building
dataset. Berlin LoD2 parents `DEBE01YYK00001KP`, `DEBE01YYK00003En`,
`DEBE01YYK00001vY`, `DEBE01YYK0000A6r` and `DEBE01YYK00002Es` remain the
metric envelopes. OSM relation `24516`, node `514864739`, way `195071820` and
nodes `1412218896` and `1665158255` retain embassy, office, cafe and shop
identity. The source-fusion manifest records these runtime supplements; no
bounds or tour-catalogue change is involved.

Only exterior facade axes extracted from the committed LoD2/OSM data receive
procedural bay rhythms, porticoes, cornices, signs and colour fields. These
subdivisions are recognition geometry, not survey evidence. Smooth and
Minecraft presentations are instanced, texture-free and facade-only, so they
add neither photographic runtime assets nor hidden solid infill. Four freely
licensed Wikimedia files and the official Einstein/Dussmann pages are external
visual-QA references; no photograph, crop or texture is bundled or fetched.

## Berlin 3D Mesh terms and derived assets

The official Berlin mesh requires explicit acceptance of the portal terms,
but no API key or payment. Run either with
`BERLIN_3D_MESH_TERMS_ACCEPTED=true` or the explicit `--accept-terms` CLI
flag. Raw OBJ/MTL/JPEG ZIP archives stay under
`geo_data/regierungsviertel/raw/berlin_3d_mesh_2025/` and are gitignored.

The current release commits no derived Berlin-mesh GLB, photograph or texture.
The former 74-file interaction/detail/hero family was removed because no normal
mode displayed it and its transfer, decoding and GPU residency duplicated the
LoD2/procedural world. The fetch/conversion utilities remain available for
optional local archival QA, but their raw and derived outputs stay outside the
release package. LoD2 remains the metric building anchor.

## Wikimedia visual-reference rules

Wikimedia Commons / Wikipedia media is additive only. It is used to
improve visual reference quality for landmark materials and facade QA;
it does not replace LoD2 geometry, OSM semantics, ALKIS/DOP/DGM
official support data, or the Google opt-in source.

Strict hygiene rules:

- Fetch only files with explicit free-license metadata (`CC0`, public
  domain, `CC BY`, `CC BY-SA`). Do not import unclear, all-rights-
  reserved, non-commercial (`NC`), or no-derivatives (`ND`) media.
- Keep per-file title, URL, author/artist, credit, license, and
  license URL in `geo_data/regierungsviertel/wikimedia_references.json`.
- Commit only small thumbnails / atlas files under
  `references/wikimedia/`; do not commit arbitrary web-photo dumps.
- Any public artefact that directly uses or derives textures from
  Wikimedia references must preserve the relevant per-file attribution
  and share-alike obligations where applicable.

## Fused source-stack manifest

The fusion step (pipeline step 6, see `tasks/05-source-fusion-manifest.md`)
writes `geo_data/regierungsviertel/fused_sources.json` with this shape:

```jsonc
{
  "bounds_ref": "geo_data/regierungsviertel/bounds.geojson",
  "generated_at": "2026-06-14T20:49:00Z",
  "sources": {
    "lod2":    { "available": true,  "path": "geo_data/regierungsviertel/buildings.gpkg", "license": "dl-de/zero-2-0" },
    "osm":     { "available": true,  "path": "geo_data/regierungsviertel/osm.gpkg",       "license": "ODbL-1.0" },
    "alkis":   { "available": false, "reason": "not_downloaded" },
    "dop":     { "available": false, "reason": "not_downloaded" },
    "dgm":     { "available": false, "reason": "not_downloaded" },
    "berlinmesh": { "available": true, "path": "geo_data/regierungsviertel/berlin_3d_mesh_sources.json", "license": "Berlin 3D Downloadportal terms; provider attribution required" },
    "berlindetails": { "available": true, "path": "geo_data/regierungsviertel/official_details.gpkg", "license": "dl-de/zero-2-0" },
    "google3d":{ "available": false, "reason": "opt_in_env_missing" },
    "wikimedia": { "available": true, "path": "geo_data/regierungsviertel/wikimedia_references.json", "license": "Various Wikimedia Commons free licenses; see manifest per image" }
  },
  "features": [
    {
      "feature_id": "bld-12345",
      "kind": "building",
      "anchor_source": "lod2",
      "geometry_evidence": [
        { "source": "lod2",    "confidence": 1.0, "ref": "buildings.gpkg#fid=12345" },
        { "source": "google3d","confidence": 0.7, "ref": "raw/google_3d_tiles/tile_42_17.glb" }
      ],
      "semantic_evidence": [
        { "source": "osm", "tags": { "name": "Reichstagsgebäude", "amenity": "parliament" } }
      ],
      "conflicts": []
    }
  ],
  "conflict_log": []
}
```

## Per-feature evidence ranking

When multiple sources provide evidence for the same feature attribute,
use this default ranking unless the feature is explicitly marked as
hero/manual:

| Attribute | Primary | Secondary | Tertiary |
|---|---|---|---|
| Building footprint | `lod2` | `alkis` | `google3d` |
| Building height / roof | `lod2` | `berlinmesh` | `google3d`, `osm` (`building:levels`) |
| Building name / function | `osm` | `alkis` | — |
| Streets, paths, rails | `osm` | `alkis` | — |
| Water (Spree) | `osm` | `alkis` | `dop` |
| Parks (Tiergarten) | `osm` | `dop` | — |
| Individual trees | `berlindetails` | `osm` | `berlinmesh` (surface appearance) |
| Public lighting | `berlindetails` | `osm` | — |
| Berlin Wall ground trace | `berlindetails` | `osm` | `dop` |
| Terrain | `dgm` | `berlinmesh` | `lod2` (ground vertices) |
| Texture / colour reference | `berlinmesh` | `dop` | `wikimedia`, `google3d` |

Rationale: official Berlin data is the anchor for geometry; OSM is the
anchor for semantics; Google is additive — it earns weight where it
provides higher fidelity (e.g. recent textures, complex glass roofs)
but never overrides Berlin LoD2 for footprint or official ALKIS
boundaries.

## Conflict handling

If two sources disagree on a value that matters (e.g. building height
differs by > 2 m between `lod2` and `google3d`), the fusion step:

1. Writes both values into `geometry_evidence` / `semantic_evidence`.
2. Adds an entry to `conflict_log` with `feature_id`, `attribute`,
   `values` per source, and the chosen winner.
3. **Does not delete** the losing value. It remains available for
   downstream QA or for the bounds editor / hero tile workflow.

Step-10 v1.0.5 records three further conflicts in `fused_sources.json`:
the closed Soviet memorial source envelopes versus the open colonnade and
forecourt; the Chancellery's low model anchor versus its DGM courtyard
surface; and the old Lennéstraße 5 source name versus CMS's verified address
at number 7. Every original source record remains available. The museum's
sawtooth roof reuses its existing footprint and maximum height. Hbf steel
sections and facade subdivisions remain explicitly estimated display details.
See [entrance/station evidence](entrance-station-refinement.md) and
[museum/Lennéstraße evidence](museum-lenne-refinement.md).

## Raw download locations (all gitignored)

```
geo_data/regierungsviertel/raw/
├── lod2/              # Berlin LoD2 CityGML downloads
├── osm/               # Overpass query cache
├── alkis/             # ALKIS exports
├── dop/               # DOP orthophoto tiles
├── dgm/               # DGM terrain grids
├── berlin_3d_mesh_2025/ # Official OBJ/texture ZIPs after terms acceptance
├── official_details/  # Official bounded tree/light/Wall WFS responses
└── google_3d_tiles/   # Google manifest + (opt-in) downloaded tile content
```

Small Wikimedia thumbnails and the QA atlas are committed under:

```
references/wikimedia/
```

## CLI summary

```bash
# 2: LoD2
uv run python -m isometric_berlin.data.fetch_lod2 \
  --bounds geo_data/regierungsviertel/bounds.geojson \
  --out geo_data/regierungsviertel/buildings.gpkg

# 3: OSM
uv run python -m isometric_berlin.data.fetch_osm \
  --bounds geo_data/regierungsviertel/bounds.geojson \
  --pbf geo_data/regierungsviertel/raw/osm/berlin-latest.osm.pbf \
  --out geo_data/regierungsviertel/osm.gpkg

# 3b: OSM building sidecar only where official LoD2 has no footprint
uv run python -m isometric_berlin.data.fetch_osm_context_buildings \
  --pbf geo_data/regierungsviertel/raw/osm/berlin-latest.osm.pbf \
  --bounds geo_data/regierungsviertel/bounds.geojson \
  --official-buildings geo_data/regierungsviertel/buildings.gpkg \
  --out geo_data/regierungsviertel/osm_context_buildings.gpkg

# 4: ALKIS / DOP / DGM (optional)
uv run python -m isometric_berlin.data.fetch_official_support \
  --bounds geo_data/regierungsviertel/bounds.geojson \
  --layers alkis,dop,dgm \
  --out-dir geo_data/regierungsviertel/raw/

# 5: Google Photorealistic 3D Tiles (opt-in)
uv run python -m isometric_berlin.data.fetch_google_tiles \
  --bounds geo_data/regierungsviertel/bounds.geojson \
  --out geo_data/regierungsviertel/raw/google_3d_tiles/manifest.json
# add --download-content only when explicitly approved for the run

# 4a: official Berlin 3D Mesh 2025 (free; portal terms required)
uv run python -m isometric_berlin.data.fetch_berlin_mesh \
  --accept-terms --download-content
uv run python -m isometric_berlin.generation.prepare_webgl_mesh

# 4b: official trees, public lighting and 1989 Wall trace
uv run python -m isometric_berlin.data.fetch_official_details \
  --bounds geo_data/regierungsviertel/bounds.geojson \
  --out geo_data/regierungsviertel/official_details.gpkg

# The canonical file omits optional RTree indexes: its bounded layers are
# scanned once by the payload build, and all source rows remain present.

# Wikimedia visual references (additive, free-license filtered)
uv run python -m isometric_berlin.data.fetch_wikimedia \
  --out geo_data/regierungsviertel/wikimedia_references.json \
  --references-dir references/wikimedia

# 6: Source-fusion manifest
uv run python -m isometric_berlin.data.fuse_sources \
  --bounds geo_data/regierungsviertel/bounds.geojson \
  --out geo_data/regierungsviertel/fused_sources.json
```

## Current OSM extract and Overpass fallback

The committed task-13 refresh reads the local 2026-08-17 Geofabrik Berlin PBF and clips
it to `geo_data/regierungsviertel/bounds.geojson` in EPSG:25833. The same
command can still use OSMnx/Overpass when `--pbf` is omitted. Its effective tag
filter is:

```python
{
  "highway": True,
  "waterway": True,
  "water": True,
  "natural": ["water", "wood", "scrub", "grassland", "tree", "tree_row"],
  "leisure": ["park", "garden", "playground"],
  "playground": True,
  "landuse": ["grass", "forest", "meadow", "recreation_ground"],
  "railway": True,
  "amenity": True,
  "tourism": True,
  "historic": True,
  "memorial": True,
  "memorial:type": True,
  "office": ["diplomatic", "government"],
  "diplomatic": True,
  "government": True,
  "bridge": True,
  "tunnel": True,
  "covered": True,
  "layer": True,
  "service": True,
  "usage": True,
}
```

The Overpass fallback fetches the task-13 polygon in roughly kilometre-wide
tiles, clips them back to the polygon and deduplicates by element/id. The local
PBF path avoids transient Overpass failures and is the reproducible source used
for the current commit.

The normalized raw feature response is cached at
`geo_data/regierungsviertel/raw/osm_overpass.json` (gitignored), and
OSMnx's request cache lives under
`geo_data/regierungsviertel/raw/osmnx_cache/`.

The clipped GeoPackage exposes 41,886 roads, 257 water features, 4,222 parks,
27,312 vegetation features, 865 playground features, 1,906 rail features and
10,644 relevant POIs. It retains equipment type, surface, material, height,
leaf and accessibility attributes. The public viewer does not ship the raw
response: `build_park_details` simplifies this evidence into the compact
`park-details.json` display payload.

The fetch contract also retains `informal=yes` on road/path rows. This is
source evidence for mapped desire paths only; it never authorizes the renderer
to infer an unrecorded shortcut through the park.

The close-view material split follows the documented OSM `surface` semantics
([OSM surface key](https://wiki.openstreetmap.org/wiki/Key:surface),
[fine gravel](https://wiki.openstreetmap.org/wiki/Tag:surface%3Dfine_gravel)).
Berlin's Straßen- und Grünflächenamt describes water-bound path surfaces as
the normal treatment where use permits in large parks including the Großer
Tiergarten, while higher bicycle loads or gradients can require asphalt
([Berlin.de path-surface note](https://www.berlin.de/ba-mitte/politik-und-verwaltung/aemter/strassen-und-gruenflaechenamt/planung-entwurf-neubau/artikel.688979.php)).
The Senate's Bremer-Weg bridge record independently documents the local park
walk as an approximately 4.60 m-wide water-bound surface
([Berlin.de bridge record](https://www.berlin.de/sen/uvk/mobilitaet-und-verkehr/infrastruktur/brueckenbau/holzbruecke-bremer-weg-west/)).
These references inform presentation only; per-way OSM geometry, `surface` and
width tags remain the feature-level evidence.

The building sidecar contains 12,856 non-overlapping OSM footprints (12,443 ways
and 413 relations). LoD2 always wins where present. Of the sidecar heights, 261
are explicit, 9,086 come from mapped storeys and 3,509 are marked display
fallbacks; floating `min_height` volumes are excluded. The shared building
loader feeds the overview, drawn prisms and Minecraft without modifying the
canonical official `buildings.gpkg`.

Walking/cycling infrastructure is audited separately from motor traffic.
`surface-polygons.json` schema 10 contains 20,782 bounded above-ground line
parts across `footway`, `cycleway`, `path`, `pedestrian`, `steps` and `track`;
18,848 parts have an explicit OSM `surface` and 2,574 have `width` or
`est_width`. Explicit surface tags resolve to six drawn families (asphalt,
paving, sand/gravel, earth, wood and metal) before any park/class fallback is
considered. The payload's `path_inventory` preserves the source and resolution
counts so missing width evidence is documented rather than presented as a
surveyed kerb line.

Schema 10 keeps the 0.1 m water/road tolerance and separates four water roles:
Spree/canal/harbour polygons (`river`), natural still water (`pond`), built
fountains and reflecting pools (`basin`), and OSM-mapped Tiergarten streams or
ditches (`stream`). Linear streams are clipped to the OSM Großer-Tiergarten
polygon and buffered from mapped width; where width is absent, the payload
records a conservative 1.4 m stream or 0.8 m ditch display width. Existing
water polygons are subtracted so connecting lines cannot double or widen a
pond. The renderer keeps every mapped shoreline and island ring, derives a
robust local level from the official terrain-support samples, and labels its
0.35-1.55 m visible pond depth as unsurveyed presentation geometry.

Schema 10 also samples
road curves at 1.5 m and uses 16 round-buffer segments per quadrant. The viewer
inserts additional 2–2.5 m display points only between the retained exported
vertices. Natural bends can therefore flow continuously while engineered
basin/quay corners remain sharp; the display interpolation does not move a
retained centreline or shoreline vertex and stays inside the mapped extent.

`park-details.json` schema 7 repeats only compact material codes and resolved
centimetre widths for the 3,467 raised close-view ribbons. It preserves every
vertex of the committed 0.35 m OSM geometry and batches by nine close-view
materials: asphalt, paving, setts/cobble, fine gravel, compacted aggregate,
sand, earth, wood and metal. It omits null path names. The same payload
preserves 83 exact OSM Tiergarten scrub polygons with 3,535 deterministic
foliage clusters and 23
mapped hedge objects; the earlier coarse all-area scrub samples are omitted
only inside exact park relation `7643526`. This preserves both the source
distinction and the measured 6 MiB public-payload ceiling without double
drawing the Tiergarten understorey.

Floraplatz's animal inventory combines OSM monument positions with Berlin's
restoration record: two deer, two bison, two elk, one bear and one bull. A
generic Bison node coincident with the more specific `Liegender Bison II` is
treated as one duplicate plinth; no other monument is discarded. Hotel AMANO
Grand Central uses OSM way `237687062` for plan/axis and LoD2 part
`DEBE3DLXM9FjJbtp` for the 27.819 m shell. FUNBOX uses visitBerlin only for
the temporary event's official corner, dates, scale and programme; its local
playfield is a fitted display envelope. The former Moabit prison park uses OSM
way `498278335` for its current envelope, exact mapped walls and Panoptikum for
plan geometry, the retained LoD2 cell for its measured cell shell, and official
Berlin pages for historical and present-day interpretation facts. These
recognition details remain additive and do not override their source geometry.

## FUNBOX and Moabit prison-park evidence contracts

The 2026 FUNBOX event contract separates the published event from its display
fit:

- [visitBerlin's event listing](https://www.visitberlin.de/de/event/funbox)
  publishes the Wunderland-Festplatz at Heidestraße / Minna-Cauer-Straße,
  23 July–20 September 2026 dates, more than 4,000 m², ten connected areas and
  the five-metre slide. It does not provide a surveyed event polygon.
- The viewer therefore treats the local outline and object placement as a
  procedural composition. Its complete drawn and Minecraft envelopes are
  tested against the same delivered OSM-derived Heidestraße,
  Minna-Cauer-Straße and Döberitzer Straße surface polygons used by the viewer.
  The frozen minimum clearance is 2.553 m. This is a payload-to-payload
  contract, not a claim about a surveyed kerb or parcel boundary.
- No event photograph, page image or external texture is bundled, traced or
  projected into the model.

The Geschichtspark Ehemaliges Zellengefängnis Moabit keeps four source roles
separate:

- OSM park way [`498278335`](https://www.openstreetmap.org/way/498278335)
  fixes the current 22-point envelope. Wall ways
  [`53178124`](https://www.openstreetmap.org/way/53178124),
  [`105495351`](https://www.openstreetmap.org/way/105495351),
  [`498279237`](https://www.openstreetmap.org/way/498279237) and
  [`498279239`](https://www.openstreetmap.org/way/498279239) provide 19 exact
  wall plan segments. Exact Panoptikum way
  [`195086492`](https://www.openstreetmap.org/way/195086492), Klopfzeichen node
  [`2310445137`](https://www.openstreetmap.org/node/2310445137) and information
  node [`5772396362`](https://www.openstreetmap.org/node/5772396362) remain
  distinct current-park anchors.
- OSM way `105495351` explicitly records `wall=brick` and `height=4`, so its
  four polyline segments render at 4 m. The official
  [Berlin park account](https://www.berlin.de/tourismus/parks-und-gaerten/4216129-1740419-geschichtspark-zellengefaengnis-moabit.html)
  describes the surviving red-brick walls generally as 5 m high; the remaining
  15 mapped segments use 5 m only as a presentation value. The conflict is
  preserved instead of falsely relabelling every segment as measured.
- Berlin LoD2 object `DEBE01AL2yz00000` / viewer prism `2yz00000` remains the
  present walk-in cell geometry and the existing source voxel remains its
  Minecraft base. The procedural layer does not add a competing cell shell,
  lawn, path network or tree inventory.
- The
  [Landesdenkmalamt record `09050274`](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050274)
  documents the protected prison remains, dates and surviving wall/building
  context. Berlin's park account documents the three entrances, four-wing
  interpretive reading, three yards, hedges, Panoptikum marker and walk-in cell.
  It also records the remembrance of opponents imprisoned during National
  Socialism; this is preserved as source context rather than a reconstructed
  Gestapo or prison building.
  The protected explanatory landscape plan is a textual fact source only: it
  is not copied, traced, bundled or used as an image texture. Mortar courses,
  local trace widths, board dimensions and planting intervals are procedural,
  non-surveyed recognition details, not a historical prison reconstruction.

`street-details.json` schema 7 keeps two parallel traffic-signal records. The
raw `traffic_signals_dm` array preserves all 1,328 bounded OSM control nodes;
`traffic_signal_placements` gives each physical viewer mast a deterministic
display anchor. Exactly 1,092 source nodes covered by the same smoothed,
width-resolved, above-ground carriageway polygons as the viewer move to a true
polygon exterior. One additional boundary-noise case moves because its
decimetre-rounded mast would otherwise overlap the delivered road edge. All
1,093 moved poles retain at least 0.5 m clearance after quantisation; the 227
already-safe nodes stay exact. Eight nodes with direct
`crossing:island=yes` node/way evidence remain source-exact as verified refuge
islands and receive a small visible island base; an unverified road-union hole
is never interpreted as an island. Stable OSM keys and source coordinates make
every relocation auditable, and the raw list remains compatible with older
viewers.

Schema 7 also preserves `memorial=*` (and the deprecated
`memorial:type=*` fallback) instead of flattening every `historic=memorial`
point into one object. Every entry retains its stable `osm_element`, `osm_id`
and combined `osm_key`; `schwellenraum_protected` is the reviewed source-side
contract for unchanged Day rendering and indexed navigation exclusion. The
viewer therefore distinguishes Stolpersteine, plaques, statues, sculptures,
steles, busts, stones, war memorials, obelisks, ghost bikes, headstones,
benches and pavement plaques. Stolpersteine use the documented 0.10 m brass
top without an ink halo; a missing subtype yields only a conservative low
marker, never a falsely asserted landmark-sized block.

## Weidendammer Brücke and Brecht evidence contracts

Weidendammer Brücke separates four source roles:

- Exact OSM way [`6228081`](https://www.openstreetmap.org/way/6228081) controls
  the bridge centre and bearing in the committed coordinate frame.
- Berlin's
  [Masterplan Brücken inventory](https://www.berlin.de/sen/uvk/_assets/verkehr/infrastruktur/brueckenbau/masterplan-bruecken-berlin/mpb_anhang_1_brueckenliste_bestand.pdf)
  (data status June 2025, bridge 3446013) controls the current 69.48 x 25.17 m
  envelope, 1,749 m² area, steel/light-metal material class and bow-bridge
  construction. It does not provide ornamental part dimensions.
- [Landesdenkmalamt object `09030074`](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09030074)
  controls the protected three-opening system, two granite-clad piers, ten
  tripartite arch girders and paired forged eagles in the neo-Baroque railing.
  Its historic 22.4 m width remains recorded as a source conflict rather than
  silently replacing the current 25.17 m inventory width.
- Eagle feather segmentation, rail-field rhythm and deterministic love-lock
  placement are procedural, texture-free recognition geometry. The 192/96
  full/mobile lock counts are render budgets, not a current fixture inventory.
  Wolf Biermann's bridge-eagle association is factual cultural context only;
  no lyric, photograph, protected plan, portrait or texture is copied or
  bundled.

The Bertolt Brecht memorial keeps the same separation. Exact OSM node
[`988668382`](https://www.openstreetmap.org/node/988668382) controls placement.
The
[Bildhauerei in Berlin inventory](https://bildhauerei-in-berlin.de/bildwerk/bertolt-brecht-denkmal-5412/),
[Deutsche Digitale Bibliothek record](https://www.deutsche-digitale-bibliothek.de/item/5ALSSIMTMT2PKBR7UXTZZASRRBP7K366)
and [DEFA record](https://www.defa-stiftung.de/en/films/film-search/bertolt-brecht-platz/)
control its identity, 1988 installation and characteristic
six-metre sett platform, open asymmetric bench/seated bronze and three
cylindrical black-stone steles. Credits remain role-specific: installation
design Peter Flierl, sculpture Fritz Cremer, stonework/steles Carlo Wloch.
An attributed CC BY-SA 3.0 Commons image remains visual-reference evidence only;
no image or portrait texture is loaded. The copyrighted poem and quotations
are not reproduced; code-authored incision cues remain non-legible and all
uncited anatomy, joint and spacing values remain non-surveyed.

The release catalogue assigns Richard Wagner, Weidendammer Brücke, Bertolt
Brecht and Scharnhorst to records 90–93. All four shipped landmark payloads are
identical at 93 records; the alignment audit covers 41 relative-placement
contracts and retains three established manual-review anchors. The separately
modelled CSD memorial place remains outside that catalogue.

## Invalidenfriedhof and Kieler Eck evidence contract

The Invalidenfriedhof recognition layer keeps source roles separate:

- Berlin monument object `09010206` documents the protected cemetery ensemble
  and named historic grave monuments.
- OSM way `51804411`, the committed paths and individual grave anchors control
  plan placement and semantics; they do not supply facade or sculpture survey
  geometry. Exact OSM node `273120316` anchors Scharnhorst; OSM node `279219439`
  independently anchors the Hans Carl von Winterfeld monument.
- The
  [Berlin-Lexikon record](https://berlingeschichte.de/lexikon/mitte/i/invalidenfriedhof.htm)
  supplies Scharnhorst's published 5.60 m overall height. The
  [Staatliche Museen Schinkel portal](https://schinkel.smb.museum/image_orte.php?id=28)
  and monument record control its form, native-granite supports, high
  Carrara-marble sarcophagus, bronze lion, iron enclosure, authorship and
  conservation context. Karl Friedrich Schinkel designed the
  architecture, Friedrich Tieck the relief frieze, Christian Daniel Rauch
  modelled the lion and Theodor Kalide executed it; the Royal Prussian Iron
  Foundry in Berlin cast the bronze. The current sarcophagus and
  relief frieze are conservation copies; their presence does not license a
  claim that uncited local part dimensions are surveyed.
- OSM node `7430297888` identifies the Auguste-Viktoria bell, while Berlin
  LoD2 object `DEBE01YYK0001yqp` supplies its official building anchor and
  10.044 m measured building height. The published 1.60 m bell diameter and
  1.8 t mass apply only to the bell, not to uncited frame or spacing
  dimensions.
- Berlin's Wall documentation and monument inventory distinguish the 1902
  canal-side brick cemetery wall from the surviving concrete
  Hinterlandmauer. The committed official Wall layer and OSM wall ways retain
  their separate traces.
- OSM way `31347999`, monument object `09040270,T,010` and Stiftung Berliner
  Mauer documentation independently anchor the former Führungsstelle Kieler
  Eck / Gedenkstätte Günter Litfin. LoD2 object `DEBE01AL1pC0000R` supplies its
  8.946 m measured building height. Its recognition shell must not be merged
  into the cemetery wall, and uncited facade subdivisions must not be
  relabelled as LoD2 survey detail.

The v1.0.9 refinement corrects Witzleben's former Gothic interpretation to
its documented cast-iron Renaissance canopy with round arches, high plinth,
female genius and four crowned eagles. Winterfeld's brown granite pedestal,
bronze trophy and Schinkel enclosure, Rauch's neighbouring marble crosses,
and the bell's four continuous silver legs and twelve folded metal panels
follow inspected free photographs and the primary records. The old bell
four-sided cylinder incorrectly formed a diamond-oriented concrete-like
casing; its replacement remains within the same retained LoD2 envelope.
The canal boundary gains brick pier caps and joints; the Hinterlandmauer's
long white fields keep their grey surrounds. Minecraft walls now have the
same thin, continuous alignment instead of 1.1 m cubes with sample gaps.

Litfin has conflicting published footprint descriptions: the monument
database gives 3 × 3 m and the current LDA account 4.2 × 4.2 m. The measured
LoD2 roof remains 4.15 × 4.16 m and 8.946 m high. A 3.65 m local shaft is an
explicit visual estimate inside that envelope, not an assertion that either
published description constitutes a current shaft survey. The model retains
sixteen upper panes, eight small shaft openings, silver rails, downpipes,
entry, plaque and terraced approach.

All uncited local subdivisions remain procedural recognition geometry.
Ten inspected, freely licensed Commons photographs supplement prior supplied
field views; exact per-file metadata is mirrored in the canonical and public
Wikimedia manifests. No photograph is bundled, projected or converted into a
texture. Repeated members are batched, memorials remain static in all modes,
and physical collision follows represented solids while paths and open bays
stay traversable. See [v1.0.9 cemetery evidence](invalidenfriedhof-v109.md) and
[Litfin evidence](litfin-watchtower-refinement.md).

Primary public records:

- [Invalidenfriedhof monument ensemble](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09010206)
- [Berlin Wall remains at Invalidenfriedhof](https://www.berlin.de/mauer/orte/mauerreste/artikel.151178.php)
- [Invalidenfriedhof Wall monument record](https://www.berlin.de/landesdenkmalamt/denkmale/highlight-berliner-mauer/mauer-denkmale/invalidenfriedhof-648151.php)
- [Führungsstelle Kieler Eck monument record](https://www.berlin.de/landesdenkmalamt/denkmale/highlight-berliner-mauer/mauer-denkmale/fuehrungsstelle-kieler-eck-648149.php)
- [Gedenkstätte Günter Litfin](https://www.stiftung-berliner-mauer.de/de/gedenkstaette-guenter-litfin)
- [Auguste-Viktoria bell information](https://www.gedenktafeln-in-berlin.de/gedenktafeln/detail/augusta-viktoria-glocke)
- [OpenStreetMap watchtower footprint](https://www.openstreetmap.org/way/31347999)
- [OpenStreetMap bell anchor](https://www.openstreetmap.org/node/7430297888)
- [OpenStreetMap Hans Carl von Winterfeld anchor](https://www.openstreetmap.org/node/279219439)
- [OpenStreetMap Scharnhorst anchor](https://www.openstreetmap.org/node/273120316)
- [Schinkel portal: Scharnhorst grave monument](https://schinkel.smb.museum/image_orte.php?id=28)
- [Berlin-Lexikon Invalidenfriedhof record: published Scharnhorst height](https://berlingeschichte.de/lexikon/mitte/i/invalidenfriedhof.htm)

## Federal Ministry for Economic Affairs evidence contract

The canal-side ministry is an additive recognition layer over Berlin LoD2.
LoD2 prisms `yAAWS2KQ`, `-3202585`, `K0000EU2`, `K0000B4S` and `K0000A7g`
remain the geometry and height authority. OSM office way `24911034` fixes the
site identity; OSM building ways `28880802` and `28880803` identify the two
historic Invalidenhaus wings. The official ministry architecture page, Berlin
monument object `09011190` and the federal building documentation establish the
U-shaped historic complex, retained side wings and long replacement building
parallel to the Berlin-Spandauer Schifffahrtskanal. Window bay counts, local
trim projection and entrance subdivision are bounded procedural recognition
geometry, not survey claims. No reference photograph is bundled or projected.

Primary public records:

- [Federal Ministry architecture](https://www.bundeswirtschaftsministerium.de/Navigation/DE/Ministerium/Architektur/architektur.html)
- [Federal building record for Buildings E, F and G](https://www.museum-der-1000-orte.de/bauwerke/bauwerk/gebaude-e-f-und-g-ehem-invalidenhaus)
- [Berlin monument record 09011190](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09011190)
- [OpenStreetMap ministry site](https://www.openstreetmap.org/way/24911034)
- [OpenStreetMap south Invalidenhaus wing](https://www.openstreetmap.org/way/28880802)
- [OpenStreetMap north Invalidenhaus wing](https://www.openstreetmap.org/way/28880803)

## Berlin official support layers

Pipeline step 4 keeps official support data additive and scoped to the
Regierungsviertel bounds:

- `alkis`: public ALKIS Flurstücke WFS
  `https://gdi.berlin.de/services/wfs/alkis_flurstuecke`; the clipped
  derived artefact is `geo_data/regierungsviertel/alkis.gpkg`.
- `dop`: DOP 2025 ATOM/WMS
  `https://gdi.berlin.de/data/dop_2025_fruehjahr/atom/` and
  `https://gdi.berlin.de/services/wms/dop_2025_fruehjahr`; the
  derived QA/reference artefact is `dop_preview.png`.
- `dgm`: DGM1 ATOM/WMS
  `https://gdi.berlin.de/data/dgm1/atom/` and
  `https://gdi.berlin.de/services/wms/dgm1`; the derived QA/reference
  artefact is `dgm_preview.png`.

The raw service capabilities and ATOM feeds are cached under
`geo_data/regierungsviertel/raw/{alkis,dop,dgm}/` and gitignored.
Large DOP/DGM ZIP archives are referenced in those manifests, but are
not downloaded or committed by default.

## LoD2 BuildingPart preservation

The step-2 parser keeps complex CityGML buildings segmented. When a
`bldg:Building` contains `bldg:BuildingPart` children, the committed
`buildings.gpkg` stores the deepest parts as separate records with their own
official footprint, roof type and `measuredHeight`; it does not also render a
second, overlapping parent union. `parent_building_id`, `lod2_role`,
`building_name` and `source_creation_date` retain the ensemble relationship
and provenance.

This matters for the Bundeskanzleramt, Paul-Löbe-Haus and
Marie-Elisabeth-Lüders-Haus: their lower wings, central volumes and roof
elements no longer receive one area-derived fallback height. OSM named
building polygons associate the segmented LoD2 families with semantics, but
Berlin LoD2 remains the geometry and height anchor.

## Luisenstraße and theatre corridor refinement — v1.0.6

`luisenCorridorSource.json` is an exact subset of 120 delivered Berlin LoD2
parts, with 25 identity/material profiles and 65 already mapped OSM axes from
Luisenstraße, Schumannstraße and Reinhardtstraße. Heights, roof codes,
courtyard holes and footprints remain unchanged. Facade tops are static
values derived from the existing renderer's source roof/eaves interpretation;
they are not extra measured heights. The repeated bay counts, floor divisions,
colours, cornices, louvres and balcony details remain photo-proportioned
recognition estimates. Existing Luisenstraße 18 Landesvertretung geometry is
refined in its separate module, avoiding a duplicate corridor facade. See
[the full inventory and reference limits](luisen-corridor-refinement.md).

Four presentation differences are explicit in `fused_sources.json`:

- **Deutsches Theater / Kammerspiele:** the old fifteen-part display associated
  four main-theatre parts with the wrong stage and placed the portico on a
  side wing. Twenty-seven unchanged source parts now retain their two actual
  source parents, the main entrance and the separate Kammerspiele front.
  Neither source geometry nor heights move. The rooftop DT mark and facade
  subdivisions are code-built recognition details.
- **Heinrich-Böll-Stiftung:** source part `PZ80obrB` is an elevated L-shaped
  beletage, rather than the closed ground-level mass implied by its prism.
  The exact source outline, source maximum of 15.8 m and original record stay;
  its displayed underside is the explicitly non-surveyed 8.8 m viewer estimate.
  `G9NcorMt` retains its original core envelope. Drawn, Minecraft and pedestrian
  collision agree on the open space beneath the projecting public level.
  Its Minecraft core cap removes only the source voxel rounding from 29.2 m
  to the exact 28.8 m source roof, keeping the new roof fields visible.
- **Friedrichstadt-Palast:** source context prism `24314976` has a generic
  12 m fallback. Its exact eighteen-point OSM plan and record remain retained,
  while the recognition envelope follows the monument authority's 20 m main
  volume and 32 m stage-tower dimensions. Local staging, fascia and decoration
  remain labelled display approximations.
- **Luisenstraße 18 / Sachsen-Anhalt:** the former four-storey north-party-wall
  facade is corrected to three storeys on the verified eastern street edge.
  Nine upper bays and the closed 1874 oriel follow the photograph and monument
  record. All four LoD2 source bodies and their roof/collision envelopes remain.

Sixteen new freely licensed photographs are attributed in both Wikimedia
manifests, bringing them to 190 unique files. All are external references;
none adds a runtime image, crop, font or photographic texture. Official DOP
supports Böll roof vocabulary and theatre-front orientation without changing
its dl-de/zero-2-0 attribution. The tour catalogue and project bounds do not
change. Detailed evidence: [Böll](boell-stiftung-refinement.md),
[Deutsches Theater](deutsches-theater-refinement.md), and
[Friedrichstadt-Palast](friedrichstadt-palast-refinement.md), plus the separate
[Luisenstraße 18 facade](sachsen-anhalt-facade-refinement.md).

## Rohwedder-Haus, Bundesrat and Topography of Terror — v1.0.7

The viewer recognition supplement retains all 21 measured Rohwedder campus
parts, all four Bundesrat parts and the five Topography museum/site records.
Footprints, holes and original source heights stay in separate small exact
subsets; no building catalogue, tour stop or project boundary changes.

LDA limestone evidence resolves the Rohwedder OSM marble tag. The legacy
Bundesrechnungshof label remains attached to the northwestern source parts;
it is not presented as a verified current tenant. The measured Ehrenhof
risalit resolves a conflicting OSM courtyard omission. On the Bundesrat,
source-absent pediment and glazed roof are explicitly procedural supplements
informed by institutional references, DOP and freely licensed photographs.

Topography's four low site records describe ground/platforms. They now render
as thin walkable surfaces with the museum and archaeology cut out, retaining
their heights without filling the atrium or creating false occupied buildings.
The museum uses its exact outer ring, inner court and 13.2 m source top. The
Wall follows official Vorderlandmauer line 85 clipped to OSM remnant endpoints;
its 195.800 m route, the OSM line and the institution's approximate 200 m length
remain separately documented. Ground samples anchor local wall/ruin detail.
Exhibition artwork and historical reconstruction plans are not reproduced.

Seventeen external free-photo references bring both attribution manifests to
207 files. These are reference-only; the runtime remains image-free for these
models. Full source conflicts and evidence limits are recorded in
`fused_sources.json` and the individual [Rohwedder](rohwedder-haus-refinement.md),
[Bundesrat](bundesrat-refinement.md) and
[Topography](topography-terror-refinement.md) contracts.

## Bellevue and Großer Stern source refinement (v1.0.8)

`bellevueSource.json` preserves all fourteen palace LoD2 parts and the
permanent presidential office source footprint. The palace's original roof
planes replace flat maximum-height prisms. The office's coarse cone roof
conflicts with DOP 2025 and photographs; the viewer subdivides the roof within
its source envelope. Current 2026 renovation is documented without inventing
a date-specific scaffold arrangement.

`bismarckMoltkeSource.json` retains all three coarse monument records, exact
OSM nodes and the five occupied source voxel columns replaced by the model.
Published historic dimensions, current material evidence and photo-based
sculptural estimates remain distinct. Eight freely licensed photographs were
inspected and credited in both manifests (215 total records); no runtime
photographs or textures are added. The additive fusion conflict log records
all four source/display discrepancies. See
[Bellevue evidence](bellevue-refinement.md) and
[Bismarck/Moltke evidence](bismarck-moltke-refinement.md).

## 50Hertz and EINZ v1.0.9 source corrections

The five 50Hertz LoD2 parts retain their exact horizontal and maximum-height
contract. OSM extension `24022429` retains its original record separately:
the seven-floor completed extension uses the identical footprint and an
explicitly estimated 31 m display height. Two coarse pitched source roofs
are subdivided into photographed flat plates and bounded service housings;
original roof planes remain in the source JSON. The misplaced rectangular
EINZ podium overlay is removed in favour of its retained source parts.
See [50Hertz evidence](fifty-hertz-refinement.md).

## Heidestraße and Otto-Weidt-Platz v1.0.9

The facade layer retains 140 LoD2/OSM parts in 21 independent building groups.
The source mapping separates KPMG Heidestraße 58, the EINZ podium, Autobahn's
Staab office, BUWOG THE ONE, Budapester Höfe and the QH buildings. Source
footprints, courts and roof envelopes remain unchanged. Exposed-wall tests
prevent detail on concealed party walls. The four inspected Commons records
are mirrored into both reference manifests. See
[corridor evidence](europacity-architecture-refinement.md).

## Friedrichstraße and Museum Island source refinement (v1.0.10)

Step 5a appends twenty inspected, freely licensed photo references to both
Wikimedia manifests, preserving each manifest's previous 231-record prefix.
Each now has 251 title-unique records; the new twenty are identical across
both manifests and remain external, attribution-only references. No new
photograph or texture is bundled. Per-file credits are listed in the
[reference catalogue](../references/wikimedia/README.md).

Step 6 adds three viewer-recognition supplements and three grouped conflict
records to `fused_sources.json`. Its original 17,091 canonical features,
source availability, bounds reference and previous conflicts remain intact.
All new official parts were checked against the committed polygon. The
93-place tour catalogue and project boundary remain unchanged.

`friedrichstrasseArchitectureSource.json` retains 52 existing prism records
in nine groups around Friedrichstraße and Schiffbauerdamm. The 2 March 2026
LoD2 tile `390_5820` adds the Admiralspalast's 205 original wall/roof planes.
Its three parts retain their previous viewer ground through documented
1.690 / 2.719 / 3.541 m datum translations; their heights and court remain
source-bound. The other bodies and roofs stay intact. Exact OSM identities
separate Schiffbauerdamm 5, 6–7, 8, 12, the Albrechtstraße frontage, SpreeDreieck,
Meliá and the Ensemble's Neues Haus. Generic facade decoration is replaced
only on the owned source parts. The station, main Ensemble theatre and
public-art models remain separate. See
[Friedrichstraße evidence](friedrichstrasse-architecture-refinement.md).

`museumTriadSource.json` preserves the prior OSM museum records and all
26 complete parts from tile `391_5820`: twelve Pergamonmuseum parts,
thirteen Neues Museum parts and one Alte Nationalgalerie part. The original
low OSM prisms are retained as evidence while the complete LoD2 planes govern
the display. The Nationalgalerie's source-closed upper portico becomes a
bounded opening, retaining its base and inner wall; its local dimensions and
the Neues Museum court rooflights are explicitly estimated subdivisions.
The current Pergamon three-wing plan stays separate from future expansion
proposals. The misleading filename of one Commons view is retained but its
actual Nationalgalerie subject is recorded. See
[museum-triad evidence](museum-triad-refinement.md).

`domAltesMuseumSource.json` preserves eighteen official parts from tile
`391_5819`, including sixteen Altes Museum parts and its separate overlapping
portico, together with the prior OSM records. Neither the Dom's flat 98 m OSM
extrusion nor its flat 45.688 m LoD2 roof expresses the domes. Its exact plan
and 2.270 m source ground stay fixed; the published 98 m total silhouette
ends at viewer y=100.270 m, with estimated intermediate dome and lantern
dimensions. The museum keeps its original courts and roof planes, except
that two narrow display roof strips are limited to the retained 32.211 m
rotunda top, following DOP evidence; their higher source planes remain in the
JSON. The overlapping 7.301 m portico source is retained and not drawn twice.
The 6.9 m red-granite bowl retains exact OSM node `376689138`, three support
blocks and access steps. See
[Dom, Altes Museum and bowl evidence](dom-altes-museum-refinement.md).

## BahnTower, music museum and Spreebogen correction (v1.0.11)

[The BahnTower source supplement](db-tower-refinement.md) retains the three
original prism records and 99 original wall/roof planes, applying a documented
+0.377 m translation to keep the delivered street ground. The fully lit
26-storey night facade is an explicit reversible presentation choice.

[The music museum correction](music-museum-correction-v111.md) retains all
previous museum/Lenné records and the separate official entrance pavilion.
Absolute roof elevations correct the previous addition of a basement-relative
height to the street base. Rooflight bands and entrance details are bounded,
photo/orthophoto-guided display subdivisions.

[The Spreebogen bank correction](spreebogen-bank-refinement.md) retains the
exact mapped shoreline, park and path axes and existing lower-path ordinates.
Its continuous grading, path cross-sections and planting details are display
interpolation, not a new DGM survey. Raw ground, water and park payloads remain
unchanged. Conflicts are appended to the fusion manifest; reference photographs
remain external and credited individually.

## Potsdamer Platz traffic tower (v1.0.12)

The [traffic tower evidence](potsdamer-traffic-tower.md) preserves OSM way
`241572310`, its six perimeter vertices and unrounded centroid. The modern
replica uses the published 8.50 m total height, five open supports, glazed
cabin, five clocks and horizontal lenses. The original source record remains;
only its previous generic display is superseded. Local subdivisions and the
36-second demonstration cycle are estimates, not a current controller survey.
Three external Commons references are individually credited (258 records in
each manifest). Source fusion adds one supplement and one explicit conflict;
canonical features, original sources, bounds and the 93-place catalogue remain
unchanged. Complete initial building coverage is a lifecycle/performance
correction and does not change source geometry or data authority.


## Humboldt and Bebelplatz supplement (v1.0.31)

The [bounded LoD2 supplement](bebelplatz-building-source.md) retains thirteen
complete original parts of four parents at Humboldt University, Alte Bibliothek,
Hotel de Rome and St Hedwig. Six superseded OSM fallback prisms remain recorded
with their original geometry; only their display and walking support are replaced.
No canonical dataset, bounds or catalogue is expanded. The first three buildings
use the source wall/roof sheets; Hedwig's two curved green domes are an explicitly
photo-guided replacement of generalized roof planes within the authoritative
35.620 m full height. New facade divisions are procedural, not surveyed measurements.

[The empty library](bebelplatz-memorial.md) keeps exact OSM node `262525336`,
uses the inventory's 7.06 × 7.06 × 5.29 m room and fourteen empty shelf levels,
and retains the separately mapped bronze plaques. The exact OSM Bebelplatz
`sett` polygon supplies continuous grey-beige paving above the coarse orange
raster. Only six display ground cells above the chamber are suppressed;
canonical terrain remains unchanged. Source differences and their resolutions
are appended to `fused_sources.json`; seven external photo records are appended
to the two existing reference manifests, without bundling the photographs.


## Gendarmenmarkt perimeter / historic Charité v1.0.46

`gendarmenmarktPerimeterSource.json` preserves all 152 original LoD2 parts from
30 parents, including every wall/roof sheet and four explicit courtyard holes.
Its 109 earlier display prisms are preserved verbatim in `previousDisplayPrisms`
and the canonical payload; only their duplicated render is suppressed after the
complete replacement is installed. The 216 exterior fronts are exact source
wall segments with street-facing normals. Low foreground roof sheets clip the
lower decorating extent, not the whole upper facade. Source ground values and
rigid display translations remain separate. Pedestrian roof/courtyard queries
use the same source geometry.

The Charité layer preserves every existing envelope and adds 146 source-bound
historic parts from eleven documented families. Four modern Hufelandweg 3 link
parts are excluded from historic decoration, not removed from the city. Six
older Ruska parts retain geometry while correcting identity and facade reading.
Facades are photograph-proportioned procedural hints, not measured individual
windows. See the two v1.0.46 source documents for addresses and evidence.

### Step 10 v1.0.68: Scheunenviertel, universities and Teehaus

[Source/quality review](release-v1.0.68-review.md). The existing coverage polygon,
source priority and tour remain unchanged. Scheunenviertel adds complete
measured families in a finite street ring and shallow source-bound front/court
details; historical packet geometry is audited against v1.0.67. HU ornament
is additive. TU and VWS retain every original leaf and document the limited
industrial-envelope correction required for the open Umlauftank. The Teehaus
uses the surveyed footprint and documented December 2025 fire damage; all 90
old boundary polygons remain evidence. Clearing announced in April 2026 is
not taken as proof that work has finished. Both Commons manifests retain their
463-record prefix and append 12 inspected free references. The single extra
geometry-only companion packet preserves decoded-memory limits and never
participates in ground/water navigation lookup.

## North Mitte recognition sources, v1.0.74

The [BND](bnd-headquarters-v174.md), [Bernauer Straße memorial](berlin-wall-memorial-v174.md),
[Zionskirche](zionskirche-v174.md) and [Weinberg playground](weinberg-playground-v174.md)
records distinguish retained LoD2/OSM geometry, published architecture facts,
inspected freely licensed photo references and estimated small subdivisions.
The playground rubber boundary uses the official 2025 orthophoto; mapped sand,
pitches and source-cut paths are excluded from the material correction.

## Weinbergspark terrain, v1.0.76

The [bounded official DGM extract](../geo_data/regierungsviertel/weinberg-v176/README.md)
adds the real Weinbergsweg-to-Zionskirche rise. Bare-earth terrain and LoD2
building ground remain distinct sources: terrain is interpolated on a 10 m
grid, while each complete building receives one source-bound translation.
The [release contract](release-v1.0.76-review.md) documents the finite display
apron and matching native terraces. No source facade or roof is simplified.


## v229 — named parks, Panke, Wedding and district courts

See [scope and validation](refinements-v229.md) and [Panke bank source record](panke-banks-v229.md).
The bounded refinements retain source coordinates, separate drawn/native construction
and current runtime residency limits. The new constructor arrays are not retained
on render roots; navigation imports only compact profiles.
