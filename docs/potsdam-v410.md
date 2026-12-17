# Potsdam, from Luisenplatz to the Havel

The [v409 palace models](palaces-v409.md) keep their 19 original camera
positions and the same mapped building footprints. Four additional views
open specific elevations and the river.

| Search term | View and source |
| --- | --- |
| Luisenplatz Potsdam | Looking east over the fountain at the field side of the [Brandenburger Tor](https://www.potsdam.de/de/brandenburger-tor-und-luisenplatz). The city's description distinguishes Unger's paired columns facing the field from Gontard's pilasters facing the town. The v409 view looks the other way. Three separate barrel vaults span the same four piers. |
| Landtag Brandenburg | Fortunaportal, curved galleries, slate roofs, glazed lantern, gilded figure and the three flagpoles in the court. [Landeshauptstadt Potsdam](https://www.potsdam.de/de/landtag-brandenburg). |
| Nikolaikirche Potsdam | Oblique view of the market portico and the upper lunette. Two lateral lights, four angels, the gallery and ribbed dome retain the [parish](https://www.nikolaipotsdam.de/gaeste) heights of 42 m at the gallery and 78 m at the cross. |
| Alte Fahrt Potsdam | The Havel arm between Freundschaftsinsel and the rear court of the [Museum Barberini](https://www.museum-barberini.de/de/museum/695/uber-das-museum). The original museum view shows the market elevation with 4 + 5 + 4 openings, fanlights and six crowning vases. |

The gate and Landtag references include photographs on the municipal
website by Barbara Plate, Michael Lüder, Potsdam Museum, Landeshauptstadt
Potsdam / Madleen Köppen, Frank Daenzer and Landtag Brandenburg / Stefan
Gloede. Market and courtyard references from Museum Barberini include
photographs by Lukas Spörl, Henry Balaszeskul and Helge Mundt. No
photographs, scans or external textures are served with the model.

## Which details are measured

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
[Geofabrik Brandenburg extract of 16 December 2026](https://download.geofabrik.de/europe/germany/brandenburg/brandenburg-261216.osm.pbf),
SHA-256 `328242b719091dbd6ea58e74afe6cfa90a3ecc0f05f2816147e1ae4d001d2b63`.
The derived data in [riverV410.json](../src/app/src/data/riverV410.json)
are also available under ODbL 1.0. Way keys and the first value of every
furniture row are OSM identifiers. Projected coordinates use EPSG 25833
with X = easting − 389500 and Z = 5820000 − northing, in metres.

The packet contains 30 ways and 149 nodes for 72 benches and 77 lamps.
The six rings of Luisenplatz relation 4127339 include four openings for
the underground parking entrances and the fountain basin 116034268.
The promenade 429320688 shares the bank of Alte Fahrt 52510566. Distinct
segments of that outline guide the contrasting city and island edges.
The two moorings follow 733581579 and 1206169075. Lange Brücke uses
paths 49447839, 409440501 and 409440502 for the railings by the crossing.

Ground infill across the gate, museum thresholds, the church landing
and the palace court interpolates between mapped outlines and paths.
The exact widths, levels, sculpture, individual ornaments, roof profiles,
railings, paving, the orientation of benches and the planted fringe are
visual estimates. The fountain spray and ripples are static. The existing
[regional map](potsdamBaseV409.md) owns the river surface and navigation.
This pass adds both banks near the museum and details at the bridge.
It does not modify the whole Havel or introduce surveyed terrain heights.

## Reproduction and resource use

From the repository root, using the extract above, run

```sh
uv run --no-project --with osmium==4.4.0 --with pyproj \
  python scripts/build_river_v410.py brandenburg-261216.osm.pbf
cd src/app
bun test tests/palacesV409.test.ts tests/potsdamV410.test.ts
```

Both detail owners load the same module on demand. The new JSON is
10,813 bytes. The paired meshes use at most two draw calls per owner in
drawn styles and one in native block style. Geometry accounting in the
isolated test scene, in bytes, excludes the regional map, JS heap and
framebuffers.

| Group | Drawn | Native block |
| --- | ---: | ---: |
| All 18 palace owners, including the four revised buildings | 4,402,308 | 6,549,200 |
| Luisenplatz | 44,552 | 88,108 |
| Alte Fahrt and promenade | 98,152 | 714,500 |

Tests check camera owners, common bank and path coordinates, all three
arch openings with ray casts, tile bounds, material paths, cancellation
and navigation. Local Chromium inspection used software WebGL in a
regional scene. It does not measure phone frame rates or crash rates.
