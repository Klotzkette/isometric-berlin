# Step 10 · Roads and land inside the Berliner Ring

## Extent and evidence

The owner requested roads and fields up to the A10 and new detail in Potsdam,
Kleinmachnow and Berlin. The [regional scope](region-v409.md) follows the outer
of the two closed carriageways from [V347](regional-transport-v347.md).
The detailed landscape here uses 1,676.415 km² of that envelope after clipping
out retained ground and the two municipal models. This area measures the
selection mask. Mapped features cover parts of it and other land shows the
regional backdrop. The selection includes gaps in earlier Berlin coverage.
Existing Berlin, BER, A10 and Grünheide geometry stays in its original files.
The general surroundings are a landscape model. Residential and commercial
ground colours identify mapped land uses. Only designated building supplements
and earlier models supply architecture.

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), via the Geofabrik
[Berlin extract, 15 December 2026](https://download.geofabrik.de/europe/germany/berlin/berlin-261215.osm.pbf)
and [Brandenburg extract, 16 December 2026](https://download.geofabrik.de/europe/germany/brandenburg/brandenburg-261216.osm.pbf).
The [source and byte receipt](orbitalSourcesV409.json) contains the full hashes,
owner counts and independently checkable output digests. Both regional databases
are provided under the ODbL. The public source panel carries the attribution.
No reference photographs or external map service are required.

Within overlapping extracts the Berlin edition wins by OSM identity. An area
and a centreline can each have an independent function. A10 way IDs follow the
retained V347 route and interchange dataset to match the existing line work.
The two original closed courses still contain all 1,001 way members. The new
orbital surface has 979 main-road members. The other 22 lie wholly in Potsdam.
For the four ways that cross that municipality, the new geometry stops at
its actual boundary. Where the carriageway itself defines the outer border,
only municipal and tile boundaries split its centreline. Re-clipping against
a newly noded version of the same line had caused gaps at floating-point ties.

## Reading the map

The new host packets include 338,532 distinct contributing road and path ways.
The figure includes pedestrian ways, service roads, forest tracks, cycleways
and motorway approaches. The mapped fields comprise 1,119 arable areas, 5,116
meadows, 210 orchard, vineyard and nursery areas and 1,306 allotment grounds.
There are 3,397 woodland areas, 577 wetlands and 2,036 water polygons before tile
splits. Linear channels and ditches supplement the larger water surfaces.
Departmental or private access rights cannot be inferred from these map lines.

* Coordinates use EPSG:25833, x = E − 389500, z = 5820000 − N. Areas retain
  their holes. The offline render grid has 5 cm spacing after the clipping
  operation. Precision collapse removes subgrid fragments. Osmium reported
  one unbuildable source geometry per extract before the spatial selection.
* Roads use source widths where usable. Otherwise the generator uses tagged
  lanes and a shoulder estimate, or the documented class widths in
  [the generator](../scripts/build_orbital_v409.py). Each A10 main way has
  two to six mapped lanes. This supplement uses 3.5 m per lane and 2.5 m
  total shoulder allowance. Short 6 m painted sections at 18 m spacing are
  display estimates. Class-dependent ribbons use joined angle bisectors.
  Widths straddle clipped centrelines, including at the outside road edge.
  The layer provides a cartographic reading at the regional datum. Interchanges
  retain the earlier V347 line work. Engineering bridge heights are unknown.
  Covered and underground routes are excluded from this surface pass.
* Field colours, row orientation and furrow spacing are illustrative. The
  shader fades rows as they become too fine for individual pixels. Woodland
  uses 385,567 illustrative crown centres drawn from a jittered 32 m grid
  inside mapped forest. The generator excludes mapped roads, water and
  urban land with margins and checks buildings in the Schönefeld addition.
  These crowns convey cover. They have no surveyed individual heights or
  species. Native draws separate cardinal tree courses and orthogonal field
  rows over the same georeferenced map. Touch and desktop share all records.
* Actual lake rings provide water checks and holes remain walkable. Where
  a mapped road or path crosses the drawn water, its surface strip can carry
  the visitor. Linear ditch strokes remain symbols.

## Loading and validation

The index references 582 independent gzip members in 45 static binary banks
totalling 11,314,862 bytes. Central Berlin startup reads no bank. A target tile
uses one byte range on supporting servers. For hosts serving the entire file,
the decoder extracts just the requested member and enforces a 2 MiB response
bound. The largest member is 82,976 bytes compressed and 102,314 bytes before
geometry expansion. Every member has a CRC, decoded-size and coordinate check.
The host owns one indexed surface draw plus at most one instanced canopy draw.
All assets share the existing cancellation, budget and disposal path.
In the test across both families the largest tile held 689,990 bytes of geometry.
The receipt's maxGeometry is the generator's preliminary estimate before lane
paint, exact triangulation and instance primitives.

The six camera links show Schönefelder Kreuz, Kreuz Oranienburg, Dreieck Barnim,
Dreieck Nuthetal, Falkensee and Erkner. Headless Chromium with software WebGL
rendered these six views and the separate Native Schönefelder Kreuz variant
against the Vite-built supplemental layers. They used 158 regional backdrop
files, 45 detail banks and the original V347 assembly. The test exercised
HTTP 200 fallback, with separate Bun tests for 206 delivery, every tile in
both geometry families, early cancellation, invalid input and disposal.

## Reproduction

Use Python 3.12 and the hashed extracts above. Generate the
Potsdam and Kleinmachnow bounds first with
[build_potsdam_base_v409.py](../scripts/build_potsdam_base_v409.py).
Keep the external cache if the distant regional backdrop is regenerated.

```sh
uv run --no-project --with osmium==4.4.0 --with pyproj==3.8.0 \
  --with shapely==2.2.0 --with numpy==2.3.5 \
  python scripts/build_orbital_v409.py /path/to/temporary-cache \
  --berlin /path/to/berlin-261215.osm.pbf \
  --brandenburg /path/to/brandenburg-261216.osm.pbf

uv run pytest -q tests/test_orbital_v409.py
cd src/app
bun test tests/orbital-v409.test.ts
```
