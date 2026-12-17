# Potsdam and Kleinmachnow in the 3D model

## Coverage

This Step 10 extension follows two municipal boundaries. In the source
extract, [Potsdam](https://www.openstreetmap.org/relation/62369) covers
188.141 km² and [Kleinmachnow](https://www.openstreetmap.org/relation/447955)
covers 11.912 km². The request to include all of Potsdam also covers parts
of the municipality beyond the A10. Earlier models retain the 3.107 km²
already represented, including areas along the western bank of the Havel.
The extension adds 196.945 km². The original Berlin core and all 93 tour
stops remain unchanged.

The [boundary file](../geo_data/regierungsviertel/potsdamBaseBoundsV409.json)
contains both municipal outlines. The viewer converts EPSG 25833 coordinates
in metres using X = easting − 389500 and Z = 5820000 − northing.
The ground plane has a display height of 3 m. This layer does not model
surveyed terrain elevations.

## Sources and interpretation

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
[Geofabrik Brandenburg extract, 16 December 2026](https://download.geofabrik.de/europe/germany/brandenburg/brandenburg-261216.osm.pbf).
The [source record](../geo_data/regierungsviertel/potsdamBaseSourcesV409.json)
lists checksums, feature counts and buildings with dedicated models.
The derived map data in `src/app/src/data/potsdamBaseV409/` are also
available under ODbL 1.0. The viewer ships no aerial images or photographic
textures for this layer.

- The 47,798 building footprints and component polygons follow the mapped
  exterior rings and courtyards. The source gives explicit heights for 725
  and storey counts for a further 14,085. Building use and footprint area
  inform the remaining 32,988 height estimates. Small sheds and garages
  receive no invented rows of windows. A building crossing a boundary stays
  intact in the area containing its centroid.
- Heights extend to the top of the roof. Roof pitch, ridge direction,
  windows, plinths and paint are visual approximations. Suitable four-sided
  plans receive hipped roofs. Other pitched roofs on simple rings of up to
  18 vertices use two roof planes. Larger or complex outlines receive a
  closed top in a corresponding roof colour. Mapped colours in the supported
  palette and reported storey counts take precedence. The renderer gives
  44 addresses on Mittelstraße in the Holländisches Viertel a distinctive
  brick and window treatment.
- Recent developments in the Speicherstadt and around Jungfernsee follow
  mapped building footprints. Stadtquartier Krampnitz shows existing
  buildings and mapped construction areas. The model omits planned buildings
  that have yet to be built.
- Roads, footpaths, cycleways, railways and bridges follow mapped
  centrelines. Missing widths are estimated by feature type. Pavement
  strips, surface finishes and height differences between streets and
  bridges are schematic. Water polygons for Heiliger See and the Havel
  preserve island openings.
- The model places 12,823 individual trees at mapped points. A further
  313,384 crowns illustrate woodland. A generator seeded per tile produces
  stable positions with small offsets. Placement accounts for paths,
  buildings, water and individual trees within each tile. Species and
  heights are mostly estimates. No complete tree inventory is available
  for private gardens.
- Named landmarks in `build_palaces_v409.py` retain their dedicated models.
  They account for 17 footprints in the new area. Two additional identifiers
  belong to the previously modelled shore around Heilandskirche in Sacrow.
- On Alter Markt, the sandstone structure mapped as
  [way 1424341581](https://www.openstreetmap.org/way/1424341581) lies
  inside the base of the [25 m obelisk](https://www.openstreetmap.org/way/203336395).
  The model gives this footprint an estimated height of 30 cm beneath the
  44 cm platform and leaves its sides free of windows.

## Views and storage

Fourteen additional starting views cover Potsdam, Holländisches Viertel,
Heiliger See, Kleinmachnow, Babelsberg, Park Babelsberg, Schiffbauergasse,
Speicherstadt Potsdam, Volkspark Potsdam, Campus Jungfernsee, Krampnitz,
Am Stern, Schlaatz and Kirchsteigfeld. The viewer uses the
[view coordinates](../src/app/src/potsdamBaseViewsV409.ts) to identify
the corresponding tile.

The 889 tiles occupy 74 local files totalling 4,384,143 bytes. An ordinary
Berlin start requires none of these files. Tiles are 512 m wide, with
smaller subdivisions in dense areas. Each tile is an independent gzip
member with its own length and checksum checks. Coordinates use delta
encoding in 2 cm increments. A tile requires up to three draw calls for
buildings and ground, trunks, and crowns. Block mode uses separate
right-angled outlines and cuboid crowns.

The viewer requests only the compressed tile's byte range and checks
the returned `Content-Range` against its offset, length and file size.
If a server ignores `Range` and sends the whole file with HTTP 200,
the reader streams past adjacent tiles, retaining and decompressing
only the requested member. It rejects files or fallback responses
larger than 1,500,000 bytes (1.5 MB), as well as truncated tile data.

## Reproduction

Generation requires Python 3.12, pyosmium, NumPy, Shapely 2.2 and pyproj.
Set `CACHE` to a local working directory and `PBF` to the source file
linked above. Generate all data before publication.

```sh
uv run --with osmium --with numpy --with shapely --with pyproj python -m scripts.build_potsdam_base_v409 "$CACHE" --extract "$PBF"
uv run --with osmium --with numpy --with shapely --with pyproj python -m scripts.build_potsdam_base_v409 "$CACHE"
uv run pytest -q tests/test_potsdam_base_v409.py
cd src/app
bun test --isolate tests/potsdamBaseV409.test.ts
```
