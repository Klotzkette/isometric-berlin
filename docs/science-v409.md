# Adlershof, Altglienicke and the approach to BER

Direct links open [Adlershof · Wissenschaftsstadt](https://klotzkette.github.io/isometric-berlin/#landmark=adlershof-wissenschaftsstadt) and the S-Bahn stations at [Adlershof](https://klotzkette.github.io/isometric-berlin/#landmark=s-bahnhof-adlershof), [Altglienicke](https://klotzkette.github.io/isometric-berlin/#landmark=s-bahnhof-altglienicke), [Grünbergallee](https://klotzkette.github.io/isometric-berlin/#landmark=s-bahnhof-grunbergallee), [Schönefeld](https://klotzkette.github.io/isometric-berlin/#landmark=s-bahnhof-schonefeld) and [Grünau](https://klotzkette.github.io/isometric-berlin/#landmark=s-bahnhof-grunau). Grünau lies on the eastern branch. The existing airport views and tour remain available.

## Model coverage and interpretation

- **Adlershof.** The viewer selects 1,331 buildings across 27 existing tiles for additional facade detailing. It places window bands on suitable exterior walls, skipping short segments and edges cut by tile boundaries. The laboratory windows have narrow mullions and horizontal transoms. The Lise-Meitner-Haus facades and the dedicated models of the Windkanal, Trudelturm, Erwin-Schrödinger-Zentrum and Kugellabore remain separate. The new layer also includes 30 mapped solar arrays clipped to matching roofs and six tram platforms mapped as closed polygons.
- **South of Adlershof.** The drawing follows 67,711 roof planes and their interior rings across 27,113 additional buildings in Berlin’s LoD2 model. Walls extend from roof edges to a shared ground level. Flat and pitched roofs use different finishes. The block view samples each plane independently in orthogonal strips.
- **Approach to Schönefeld.** The model adds 2,255 OSM footprints in Berlin and 1,153 in Brandenburg outside previously modeled areas. Height or floor counts are available for 454 of them. The other heights are estimates based on building use and footprint area. Electrical systems, service rooms and internal structures are outside the reconstruction.
- **Railways.** The five stations have eight mapped island platforms with openings for access. The data also includes about 63.4 km of additional individual tracks, including parallel tracks and sidings. The S-Bahn alignment from the [earlier airport approach](transportV378-korridore.md) remains in place. Platform edges, the central shelter at Adlershof, posts, signs and tactile strips use estimated dimensions. The model follows the horizontal alignment of the tracks. It captures only some of the differences in elevation between railways, bridges and road underpasses.
- **Trees.** The new Berlin coverage includes 5,115 mapped tree locations. The selection keeps clear of the buildings, railway infrastructure and mapped woodland considered in the survey. Heights and crown diameters follow OpenStreetMap where available. Other dimensions and all crown shapes and colors are estimates.

The [data record](science-v409.json) contains the corridor boundary, OSM platform relations, counts and checksums. The coordinate system is ETRS89 / UTM 33N. Viewer X equals easting minus 389,500 m and viewer Z equals 5,820,000 m minus northing. The new layer subtracts the retained city manifest coverage, including the airport, from the corridor. Individual buildings can be missing at the edges where a footprint crosses an earlier boundary. Heights use the flat reference plane of the surrounding area. Window spacing, parapets and colors are artistic interpretations. Individual photographic evidence is unavailable for many facades.

## Sources and licensing

**Geoportal Berlin** provides the [LoD2 building models](https://daten.berlin.de/datensaetze/3d-gebaeudemodelle-lod2-berlin) under [Datenlizenz Deutschland – Zero 2.0](https://www.govdata.de/dl-de/zero-2-0). The 36 archives are available under `https://gdi.berlin.de/data/a_lod2/atom/` using the filenames in the data record. The state boundary and earlier Adlershof model come from [Berlin boundaries v200](berlin-boundaries-v200.md) and [eastern districts v200](east-city-v200.md). Additional references cover the [technical monuments](adlershof-kuehn-v261.md) and [university buildings](university-refinement-v347.md).

**© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)**, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The Geofabrik extracts cover [Berlin](https://download.geofabrik.de/europe/germany/berlin.html) on 15 December 2026 and [Brandenburg](https://download.geofabrik.de/europe/germany/brandenburg.html) on 16 December 2026. The script checks both SHA-256 values. The source package includes the OpenStreetMap derivatives under `src/app/src/data/scienceV409/`. Negative object IDs denote relations. Positive IDs denote ways, or nodes in the tree table.

## Rebuilding and verification

The viewer requests the layer only near its tiles. The 220 additional tiles are grouped into small gzip files. Together with the Adlershof assignments, they occupy 2,322,294 compressed bytes. The viewer verifies length and CRC, supports cancellation on location changes and releases each tile’s geometry and materials when it unloads.

To rebuild, start with an empty working directory. Place the 36 archives in its `lod/` subdirectory and copy the project’s `geo_data/regierungsviertel/berlin-boundaries-v200-source.json.gz` into the working directory. Run the following commands from the repository root.

```sh
uv run --no-project --python 3.12 --with osmium==4.4.0 --with pyproj==3.8.0 --with shapely==2.2.0 --with numpy scripts/build_science_v409.py "$WORK" "$BERLIN_PBF" "$BRANDENBURG_PBF"
uv run pytest -q tests/test_science_v409.py
cd src/app && bun test tests/science-v409.test.ts
```

A repeat run using the same working directory can omit the two PBF arguments and process the cached intermediate data again. Keep raw archives and intermediate files outside the project.
