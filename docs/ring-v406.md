# Ringbahn · v406

## Sources and scope

The [Berlin extract](https://download.geofabrik.de/europe/germany/berlin/berlin-261215.osm.pbf)
from Geofabrik (2026-12-15 21:21:14 UTC, © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
ODbL 1.0) is recorded in `geo_data/regierungsviertel/ring-v406.json`. Its
SHA-256 is `057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1`.
All 27 v190 station anchors match at millimetre storage precision in the
local EPSG:25833 frame. This measures agreement between imports. Actual
survey uncertainty is unknown. The stops in [S41](https://www.openstreetmap.org/relation/14981)
and [S42](https://www.openstreetmap.org/relation/14983) match 29 existing
platform relations. Gesundbrunnen and Treptower Park use separate platforms
by direction. All 27 have direct views, including
`#landmark=s-bahnhof-gesundbrunnen`.

* 289 platform furniture points survived footprint, level and clearance checks.
  They include 92 benches, 73 bins, 58 lamps, 49 ticket machines and 17 clocks.
  The new profiles follow 96 segments of existing canopy edges.
* In Schöneberg, [Ring](https://www.openstreetmap.org/relation/3673123) layer 2
  now crosses above [S1](https://www.openstreetmap.org/relation/6863392) layer 1.
  The original relative heights, platform footprints, roof elevations and
  both faces of the sign are retained.
* Gesundbrunnen uses the v307 Berlin LoD2 roof DEBE00YYNf00003i, its five
  eastern stair covers and the existing reference concourse. The handrails
  join actual first and last tread tops in each of 31 stair flights. One
  additional Landsberger Allee flight only has drawn treads. Furniture here
  and at Gesundbrunnen follows the graded v307 platform triangles and the
  separately compiled native platform rows. See [v307](rail-sse-v307.md)
  for terrain and building provenance.

Fittings, sign placement, colours, sections and structural rhythms are
illustrative. The clocks are static. Earlier platform and terrain approximations
remain, including the margins of the Gesundbrunnen cutting. This pass adds
no new navigation surfaces, route geometry or station shells. All 27 fitting groups use absolute station coordinates. In v407 both groups
attach with the station identities during the required pass. The later terrain
transfer can settle without creating a second set of the same fittings.
One culled instance batch per station adds 265,164 bytes of matrix and colour
buffers in drawn mode or 582,312 in native mode, before GPU and object overhead.

## Replay

Run `uv run --with shapely python scripts/build_ring_detail_v406.py` from
the repository root. To renew the receipt, add `--with osmium --with pyproj`
before `python` and `--pbf PATH` after the script name. Tests are
`tests/test_ring_detail_v406.py` and `src/app/tests/ring-detail-v406.test.ts`.
