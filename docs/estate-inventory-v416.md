# Berlin housing estates · source inventory

Step 10 adds **2,190 residential building identifiers** on land outside the
preceding detailed city footprints. The earlier [Marzahn and Hellersdorf
inventory](marzahn-mitte-v405.md) retains all 1,643 identifiers. This count
also excludes any new façade treatments attached to older building packets.
There are 510 new buildings reaching 30 m, including 130 reaching 45 m and
14 reaching 60 m. The range of maximum heights per building is 14.01–90.08 m.

## Selection

The source is [Geoportal Berlin LoD2](https://gdi.berlin.de/data/a_lod2/atom/),
[Data Licence Germany – Zero 2.0](https://www.govdata.de/dl-de/zero-2-0).
The [edition record](estates-sources-v416.json) lists the 88 selected 1 km
CityGML archives, in processing order, with their SHA-256 digests. The selection
windows follow the source grid and cross locality lines. Their counts describe
the sampled areas. They cannot establish an official count of prefabricated
buildings or the construction series of individual houses.

| Search area | New building IDs |
| --- | ---: |
| Märkisches Viertel and adjacent streets | 356 |
| Fennpfuhl · Lichtenberg | 293 |
| Friedrichsfelde · Karlshorst | 280 |
| Hohenschönhausen · Welsekiez | 92 |
| Gropiusstadt · Britz | 431 |
| Staaken · Heerstraße | 223 |
| Falkenhagener Feld | 179 |
| Marienfelde · Lankwitz | 94 |
| Pankow | 94 |
| Siemensstadt · Haselhorst | 65 |
| Buch · Karow | 45 |
| Reinickendorf · Tegel | 30 |
| Lichterfelde Süd | 8 |

The compiler checks Berlin municipality keys, residential functions
`31001_1010`, `31001_1110` and `31001_1120`, at least one flat-roof
part (type 1000) reaching 14 m and a sum of valid ground sheets of at
least 88 m². It reads valid above-ground parts, including low attachments,
with their own measured heights. It excludes 1,519 candidates intersecting
the retained detailed ground mask, Marzahn or science tile extents, depot
extents or civic footprints. The Köpenick sample yielded no new bodies.
Existing models take precedence, including terrain with no matching building.

## Geometry and interpretation

The drawn layer uses the original ground polygons, interior rings and part
heights rounded to centimetres. Coordinates use EPSG 25833 projected to
X = easting − 389500, Z = 5820000 − northing. The parts retain the parent
building ID. Nine parents with more than 0.1 m² of overlapping ground sheets
use the highest part over each overlap. The drawn layer contains **10,390
part volumes**. Minecraft derives **12,534 volumes** from an independent
two-metre centre sample. In 30 buildings the highest part falls between
these centres. A local 0.5 m grid recovers those peaks. Each new cap
excludes the cells of other owners and replaces only the part of its own
lower volumes directly under the cap. Both families retain the same 2,190
owners and the same maximum height for each owner to the centimetre.
Narrower lower features still follow the two-metre block interpretation.

The viewer places roof caps at measured relative heights above the existing
3 m datum. Only the wall bottoms extend to 2.84 m to meet the regional
backdrop. Navigation uses the unchanged 3 m datum. No new aprons cover
paths or ground from the [regional layer](region-v409.md). The roof planes
are flat approximations. Window dimensions, bay and storey counts, loggias,
stair accents and refurbishment colours are interpretations. The footprints
and differentiated heights provide the evidence for the massing.

## Storage and reproduction

The two geometry families occupy 1,914,088 bytes of source JSON in 25
pairs of lazy sectors. The largest file is 147,418 bytes. The common
6,829-byte index bounds both geometries of 159 tiles. Each 3 km sector
addresses at most 25 tiles. A complete parent stays in its centroid tile
even across tile or sector boundaries. The maximum decoded single tile
is 17,263 bytes drawn and 23,207 bytes native, before mesh construction.
These figures describe the source files and decoded records. Actual
transfer sizes depend on bundling and HTTP compression.

The [compiler](../scripts/build_estates_v416.py) accepts a local cache
directory and writes its selection table there as `selected.tsv`. Each
line gives ID, X, Z, area in m², maximum height in m, search area,
tile X and tile Z. Supply a separate empty output directory to compare
a regeneration with the released data. The compiler checks the archive
digests before accepting a new edition.

```sh
uv run python -m scripts.build_estates_v416 geo_data/regierungsviertel/raw/lod2/estates416
uv run pytest -q tests/test_estates_v416.py
```

The Python checks read every shipped sector and verify source identity,
negative tile arithmetic, peak heights, native grid alignment, footprint bounds and
decoding through the last byte. The viewer tests exercise the Three.js
geometry, material and navigation assembly.
