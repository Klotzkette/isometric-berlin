# Scharfenberg, Reinickendorf and Spandau

## Schulfarm Insel Scharfenberg

Two search results open the island school on Tegeler See. One looks towards the old school and the sports hall. The other shows the new school. Approaching the island loads the detail packet. The lake keeps its shoreline and water level. The tour retains all 93 stops.

The [generator](../scripts/build_scharfenberg_v405.py) uses 39 building parts from 13 Berlin LoD2 objects. These include the school buildings, Haus der Künste, the sports hall, the leisure centre and six residences. It projects surfaces into viewer coordinates and places the buildings on the existing island elevation. The block edition uses merged metre cells with corresponding roof heights for navigation.

Eight parts have source heights above 13 m, including sections of nearly identical residences that are about seven metres high elsewhere. The generator retains those footprints, caps the affected heights at an estimated 6.55 m for residential parts and 8.30 m for school parts, and flags them as `estimated`. Roof colours, window divisions and path widths are estimates.

The 31 mapped lines and surfaces include paths and sports grounds. Tree positions follow local peaks in Berlin's surface model after terrain subtraction. Selected peaks are at least seven metres apart and exclude buildings, paths, sports grounds and the immediate shore. The 317 crowns approximate vegetation cover. Individual trunk locations and species are unknown.

## Nearby views

* At **Zitadelle Spandau**, slim panes fill nine existing pointed arches at the Palas. Light brickwork picks out the top of the Juliusturm at its existing height.
* On **Eiswerder**, 434 broad hall windows on former industrial buildings gain subdivisions and lintels.
* At **Schloss Tegel** and **Villa Borsig**, profiled sills and cornices follow the existing window axes. The villa dormers have separate frames.
* At **Tegeler Fließ**, 74 seed heads share the existing reed buffers near the Eichwerdersteg. The boardwalk and its walking surfaces are preserved.

These facade details and plant forms are illustrative. The citadel, Eiswerder and Villa Borsig have additional search entries.

## Sources and checks

The [geometry file](../src/app/src/data/scharfenbergV405.json) records object IDs, source files and SHA-256 digests. The survey uses ETRS89 / UTM 33N.

* Geoportal Berlin, [LoD2](https://gdi.berlin.de/data/a_lod2/atom/), [DGM1](https://gdi.berlin.de/data/dgm1/atom/) and [bDOM](https://gdi.berlin.de/data/bdom/atom/), Datenlizenz Deutschland – Zero – Version 2.0.
* © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0, [Geofabrik Berlin extract](https://download.geofabrik.de/europe/germany/berlin.html) dated 15 December 2026.
* [Existing Tegeler See landscape and shores](tegel-landschaft-v378.md).

Supply the directory containing the six Berlin ZIP archives, followed by the PBF extract. The [tests](../src/app/tests/north-v405.test.ts) cover both editions, the old school's roof collision, loading cancellation and preservation of the original Tegeler Fließ surfaces.

```sh
python scripts/build_scharfenberg_v405.py /path/to/archives /path/to/berlin-261215.osm.pbf
cd src/app
bun test tests/north-v405.test.ts tests/tegel-landscape-v378.test.ts tests/west-lakes-v194.test.ts tests/west-industrial-v230.test.ts tests/spandau-botanical-v230.test.ts
```
