# Tegel · forest, wetland and measured roofs

The Tegeler Forst addition covers 6.81 km² in 45 local tiles. The Tegeler Fließ addition covers 1.16 km² in 23 tiles. Both use the viewer’s 512 m grid. The renderer requests each of the two data files on first approach to its area. Only active tiles create geometry, with up to four draws each. The two compressed JSON files total about 827 kB with gzip. These are source file measurements, separate from network or browser benchmarks.

## Sources and interpretation

- [Geoportal Berlin DGM1](https://gdi.berlin.de/data/dgm1/atom/) and [bDOM](https://gdi.berlin.de/data/bdom/atom/) supply 15 matching pairs of 1 m rasters. The coordinate system is ETRS89 / UTM 33N. Viewer X equals easting minus 389500, Z equals 5820000 minus northing. The forest uses a 32 m relief mesh sampled from DGM1. Its outer 72 m blend into the older ground. Marsh surfaces retain the existing water and ground datum.
- The 34,253 new canopy positions represent local bDOM minus DGM1 peaks, sampled in 10 m cells and separated by at least 6 m. They estimate canopy structure. They do not identify tree species, exact trunk locations or individual trees. A fixed seed places 9,084 sedge and reed tufts within mapped wetland classes, more densely near the Eichwerdersteg. The earlier boardwalk, original reed blades and older water surfaces remain in both styles.
- [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL, via [Geofabrik Berlin](https://download.geofabrik.de/europe/germany/berlin.html). The frozen forest and reserve boundaries and wetland tags come from the project’s Tegel sources. A second Berlin extract supplements paths and watercourses and masks vegetation along them and at buildings. Widths, colours and the distribution of grasses are illustrative. Watercourses in the new terrain are coloured ground strips. The older open-water meshes keep their own navigation.
- [Geoportal Berlin, LoD2](https://gdi.berlin.de/data/a_lod2/atom/) supplies Villa Borsig on Reiherwerder, building DEBE12YYJ0001vVI. The source spans 20.64 m vertically. Fitting the nonplanar roof rings to planes for triangulation gives a 20.617 m rendered shell. The drawn shell and navigation share 73 roof triangles. The cardinal model keeps the earlier block exterior and adds half-metre roof heights and upper openings. The older outline estimate was 12.70 m high. Schloss Tegel was checked against DEBE12YYJ00021IZ. It keeps its previous surveyed shell and corner details. The Schulfarm Scharfenberg keeps its 39 building parts from 13 source buildings. New jambs, transoms, sills, string courses, dormers and colours are estimates tied to the respective models.
- Geoportal Berlin data use [Data Licence Germany – Zero 2.0](https://www.govdata.de/dl-de/zero-2-0). [SHA-256 receipts](tegel-v406-sources.json) identify the source archives. Raw raster sheets are offline inputs only.

## Reproduction

Use Python 3.12 with NumPy, Shapely 2.1, pyproj and osmium. Put the raster archives named in the receipts together in one directory. The regular repository checkout supplies the frozen files under `geo_data/regierungsviertel`. Keep the raw data and cache outside the app.

```sh
python scripts/build_tegel_nature_v406.py /path/to/rasters /path/to/berlin-latest.osm.pbf /path/to/cache
python scripts/build_tegel_villa_v406.py /path/to/LoD2_382_5827.zip
cd src/app
bun test tests/tegel-nature-v406.test.ts tests/tegel-landscape-v378.test.ts tests/north-v405.test.ts tests/west-lakes-v194.test.ts
```

The tests cover all 68 tile attachments in both styles, cancellation, surface lookup, forest crown roots, measured building collision, cardinal transforms and geometry budgets. They do not simulate device-specific Safari or GPU memory pressure.
