# Berlin street details in v1.0.289

The [location ledger](boroughs-v409.json) identifies 2,548 mapped features.
The selection includes the six localities of Mitte, both localities of
Friedrichshain-Kreuzberg, Prenzlauer Berg, Pankow, Schöneberg, Steglitz,
Niederschönhausen and Weißensee. It covers the places in these areas where
the existing ground and the map evidence support an addition. No buildings,
tree populations, paths or earlier furniture were removed. The surrounding
neighbourhoods retain their existing level of architectural detail.

| Street detail | Mapped features | Representation |
| --- | ---: | --- |
| Hedges | 785 | 15.66 km of mapped courses with individual crowns |
| Ornamental fences and railings | 452 | 10.75 km with rails, posts and bars |
| Brick and stone walls | 106 | 1.95 km with footings and coping |
| Litfaßsäulen | 355 | 221 survey-confirmed anchors and 134 OSM locations |
| Hand pumps | 228 | Four profile families with collars, lever and spout |
| Bicycle stands | 331 areas | 2,458 estimated hoops fitted to the mapped areas |
| Individual shrubs and planters | 291 | Point-based foliage and containers |

Twelve direct views use the prefix `Straßenbrunnen · `. Examples include
`Linienstraße in Mitte`, `Bergmannstraße in Kreuzberg` and `Althoffplatz in Steglitz`.
The original 93-stop route is unchanged. The water pumps represent physical
fixtures only. Their presence gives no indication of operation or water quality.

## Sources and interpretation

* © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
  ODbL 1.0. The Geofabrik Berlin extract from 15 December 2026 supplies
  mapped points, lines, areas, tags and capacities.
* Geoportal Berlin, [Data Licence Germany – Zero 2.0](https://www.govdata.de/dl-de/zero-2-0).
  The [ALKIS locality boundaries](https://gdi.berlin.de/services/wfs/alkis_ortsteile?service=WFS&version=2.0.0&request=GetFeature&typeNames=alkis_ortsteile:ortsteile&outputFormat=application/json&srsName=EPSG:25833&count=100)
  set the eligible districts. The [2014–15 street survey](https://gdi.berlin.de/services/wfs/strassenbefahrung?service=WFS&version=2.0.0&request=GetFeature&typeNames=strassenbefahrung:ag_werbesaeule&outputFormat=application/json&srsName=EPSG:25833&count=5000)
  contributes a column anchor only if there is exactly one match within 1.2 m
  of the current OSM point. The three dedicated Kollwitzplatz models have a
  four-metre exclusion. The older city supplies its existing LoD2 envelopes,
  terrain grids and obstacle polygons.
* Coordinates are projected to EPSG 25833 and stored in local centimetres.
  World X is easting minus 389,500 m. World Z is 5,820,000 m minus northing.
  The ledger stores each accepted source's category, OSM identifier, first
  fitted X and Z in metres, first tile, municipal column ID when available,
  and localities. Hedges, railings, walls and bike areas use OSM ways.
  The other categories use nodes.
* The screen includes core prisms and voxel buildings, retained district
  obstacles in both geometry families, water, street surfaces, selected mapped
  path centrelines, gates and protected plots. Paths and gates break long
  feature runs. The 7,723 fitted pieces include short line spans of up to
  six metres. Core smooth and voxel surfaces use their respective terrain
  height samplers. Elsewhere the renderer samples the district terrain.
* Shapes, azimuths of individual point models, unsurveyed height and width,
  fence rhythm, pump fittings, paper graphics and colours are interpretations.
  Pump families use the mapped model type. Capacity gives an estimate of
  one hoop for two bicycles. The generator checks the stand alignment against
  each mapped bicycle parking area. Neither an exact installation count nor
  a photographic reconstruction can be inferred from these fittings.

## Delivery and verification

The viewer imports four compressed banks on demand. They occupy 121,699 bytes
in the repository including the four trailing newlines. Each of the 176 tiles
decodes separately. Drawn uses up to three instanced batches. Native uses
one cardinal block batch per tile. The largest measured tile uses 263,704
bytes of geometry buffers in Drawn and 409,372 bytes in Native. Scratch
decoding, JavaScript objects and driver overhead are separate. The original
stream budget remains in force. The source ledger stays outside the viewer.

To regenerate, put the two WFS responses linked above in a scratch directory
as `alkis.geojson` and `ad.geojson`. Their feature lists and the OSM PBF have
SHA-256 checks in the generator. The changing GeoServer timestamps are
excluded from the feature hashes.

```sh
uv run --with osmium --with shapely --with pyproj python scripts/build_boroughs_v409.py /path/to/berlin.osm.pbf /path/to/scratch
uv run pytest tests/test_boroughs_v409.py
cd src/app
bun test tests/boroughs-v409.test.ts
```

The tests cover all first anchors, streamed bounds, cancellation, finite
instance matrices, independent Native alignment, original ground ownership,
peak per-tile geometry cost and complete tile disposal.
