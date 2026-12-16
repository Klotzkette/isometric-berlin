# Wannsee, Schwanenwerder and Pfaueninsel

The viewer retains all [V194 lake owners](west-lakes-v194.md), the V187
terrain and complete [V346 island buildings and paths](islands-v346.md).
The supplement covers the Großer and Kleiner Wannsee shores, the adjacent
Havel reaches on both banks including Kladow and Imchen, Schwanenwerder and
Pfaueninsel. The northern part of the Großer Wannsee is in the Havel water
polygon. Combining the water polygons before calculating offsets prevents a
false bank at the map partition. There is no second water sheet. The existing
Strandbad model with its separate terrain and landing places stays in charge
of that section.

## What was observed and what was estimated

* The source is © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
  under the ODbL, distributed by [Geofabrik](https://download.geofabrik.de/europe/germany/berlin.html).
  The Berlin extract has replication timestamp `2026-12-15T21:21:14Z` and
  SHA-256 `057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1`.
  Each packet records the contributing object IDs. Positive values identify
  nodes, negative values identify ways by their absolute number.
* 271 pier ways and nine ferry landing polygons supply deck geometry. Examples
  include the six Wannsee bridges A–F, the two Pfaueninsel landings and
  Steg 4 in Kladow. These are counts of source features. Intersecting fingers
  of the same jetty are joined before triangulation. Untagged centre lines
  use a nominal 1.65 m width. Deck slopes, timber and edge finishes, 2,876
  pilings and their caps are estimated. Shared surface triangles provide
  walking heights. Ways tagged private or no access and landings adjoining
  Schwanenwerder are excluded from that walking layer. The simulation makes
  no inference of public access rights.
* 110 bench locations and 122 tree locations are individual map points.
  Seat lengths, colours and orientation to the nearest mapped path are
  interpretive. The backrest and seat counts use mapped tags where available.
  2,399 extra tree positions are repeatable samples in 98 mapped woodland
  areas. The generator masks known roads, buildings, water and existing
  V187 forest samples. It also scatters 704 clumps in the water portions of
  nine mapped reed beds. Crown forms, species colours and plant heights are
  estimates. The supplement is selective and does not survey every garden,
  individual tree, beach or landing.
* The 38 independently streamed groups each draw at most three meshes.
  Local centimetre offsets, triangle indices and instance parameters occupy
  four lazy JSON files (333,047 bytes altogether). Only the 3,165-byte host
  index is static data. Native retains the continuous mapped water and pier
  contours with independent cardinal fixtures, trees and reeds. No texture,
  extra tour stop, animation loop or change to the resident limits is needed.

## Reproduction

The generator reads the existing `bounds-outskirts-v187.geojson`,
`west-lakes-v194-source.geojson` and V378 Strandbad packet. Obtain the
[dated extract](https://download.geofabrik.de/europe/germany/berlin/berlin-261215.osm.pbf)
and verify its digest. A moved or expired download may resolve to a newer
snapshot, which the generator rejects.

```sh
uv run --no-project --with osmium==4.4.0 --with pyproj==3.8.0 --with shapely==2.2.0 --with numpy==2.3.5 python scripts/build_wannsee_v405.py /path/to/berlin-261215.osm.pbf
cd src/app
bun test tests/wannsee-v405.test.ts tests/tegel-landscape-v378.test.ts
```
