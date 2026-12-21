# Step 10 · Gendarmenmarkt and the Fernsehturm approach

The existing [Gendarmenmarkt envelopes and architecture](gendarmenmarkt-v138.md)
provide both tower centres, all seven portico fronts and the 0.075 radian
local bearing. The six lateral and central temple fronts now have paired
bronze-coloured doors, splayed stone surrounds, transoms and pane divisions.
The new faces clear the 10.9 m side of each tower core, where a door at
10.65 m would be hidden. The 24 drum windows use the existing half-bay angles
and their separate drawn and block radii. Capital collars, dentils and shallow
sculptural groups articulate the porticoes and Konzerthaus gable. The
reliefs are stylised, with no claim to a surveyed reconstruction of the figures.

At the [Fernsehturm pavilions](fernsehturm-pavilions-v155.md) the folded-roof
ribs interpolate the three source coordinates of triangular facets. The
entrance frames follow the existing bay pitch, door handles and measured
height limits. The overhead link and internal joints are excluded. The
subdivisions and colours are artistic choices. The existing official LoD2
sheets, silhouette, maps, collision rules and tour are unchanged.

### Reading the pavilion sign from the station

The station-facing edge of the source ring runs south. Looking at the building
from the station, the lettering must advance north. Reversing the endpoints for
the label alone fixes the mirrored lettering without reversing the normal.
Both families use the same entrance glass. Removing the extra native 1.1 m
setback for the fascia and lettering keeps them behind the folded canopy.

The test-only receipt in `tests/fixtures/alexander-entrance-v414.json.gz`
stores the 96 original drawn strokes and 248 native blocks (including the
fascia) from 688c2e38, and the previous 32-bit instance transform words for
those parts only. It also pins the corrected batches. The test hashes the
whole 1.0.294 Alexanderplatz scene before projecting the older view. It takes
out exactly 4,526 drawn or 12,784 native v341 instances in a clone for the
v281 test and checks the original cinema additions and the old budgets.

The pre-v341 comparison retains all four historical reference values. The
unmodified v1.0.220 constructors and their inputs were independently replayed
on Linux x64, Bun 1.3.10. Their four output streams match the corresponding
prefixes from 688c2e38 exactly there. The Linux x64 check uses those additional
exact hashes. For the same published source the JavaScript math libraries
in Bun and Node 24 produce slightly different doubles in hypot and atan2
before the scene is packed into Float32 buffers. There is no tolerance on
the matched renderer output.

## Neptunbrunnen approach

[© OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The derived
data in `src/app/src/data/mitteDetailsV414.json` are available under ODbL 1.0.
The [OSM map extract](https://api.openstreetmap.org/api/0.6/map?bbox=13.40530,52.51859,13.40925,52.52100)
retrieved on 21 December 2026 has SHA-256
`2d1469abad958aa818524fbef13b7fe5e4e9a583f5f2520c18749d853fa2d94c`.
The viewer uses the checked-in features without a network request.

* `lawns` stores the way ID and three X/Z pairs of each triangular
  `landuse=grass` patch in the 27530599–27530624 group. The closing vertex
  is implicit. Each lawn gets a narrow stone edge along its actual boundaries.
* `benches` stores node ID, X, Z, compass direction and seat count.
  The selection covers 59 small wooden seats tagged `amenity=bench`,
  `material=wood`, `backrest=yes`, `armrest=no` with numerical direction,
  excluding long multi-seat runs above five places. A missing capacity
  defaults to four. Width per place, colours, curb and seat heights are
  display estimates. The back is opposite the direction of a seated visitor.
* Both tables use EPSG:25833, X = easting − 389500 and Z = 5820000 − northing,
  rounded to three decimals. The source mapping has no millimetre accuracy.

## Cost and checks

The additions have three independent instanced box batches and one 12-triangle
lawn mesh. The separated bounds allow the existing frustum culling to skip
the other district. Each mode uses 2,167 boxes, 26,016 triangles in total
and 167,500 bytes of geometry and instance arrays. These numbers exclude
JavaScript objects, materials, drivers and the pre-existing layers.

`src/app/tests/mitte-details-v414.test.ts` covers both modes, source
vertices, extents, finite transforms, static state and draw, triangle and
attribute budgets. For close inspection use a perspective camera from
[1461, 29, 505] toward [1417, 25, 531] for the French tower or from
[2662, 32, −216] toward [2616, 13, −178] for the eastern pavilion.
