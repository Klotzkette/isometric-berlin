# Kastanienbaum-Grundschule and the blue playground · v411

## Gipsstraße 23A

The old courtyard view looked at sheet 23 of `DEBE3Dhltny3kcZ5`. The real west wing `DEBE01YYK00006XB` meets that face. A line from the former camera to its target crosses more than eight metres of school footprint in both district families. The courtyard camera now faces the long exposed elevation east of the wing. The wing, the director’s house and every existing school component stay in place.

The six estimated rows on the exposed elevation were inconsistent with the [Landesdenkmalamt record 09035166](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09035166). It describes a four-storey school, separate three-storey director’s house, segmental arches, console cornice, sill course and restrained terracotta work. The v411 brick finish stands outside the old shallow six-row details. Four levels of divided lights, arched heads and small medallions follow the main school. The lower return has its own wall schedule. The Gipsstraße entrance gains a transom, house number, stone steps, basement grilles and a white panel with a blue band. The [director’s house photograph](https://denkmaldatenbank.berlin.de/media/uploads/Mit/04/09035166b.jpg), LDA-Archiv, Bittner 2008, was consulted for appearance only. Existing [v185](schools-v185.md), [v252](gips-koppen-v252.md) and [v410](mitte-v410.md) records still describe the earlier layers.

### Where the roof was missing

The west wing straddles the original core and district `4_-2`. The district footprint ends diagonally. Core prism `23991471` ends at 14.2 viewer metres and preserves the other side of that diagonal. The new Drawn mesh closes just the missing upper wedge above the old prism. Its roof vertices come from the intersection of the three core plan points with the second footprint of `DEBE01YYK00006XB`. Native uses the two-metre cells whose centres lie in that intersection, with the top snapped to 19 m. No district, prism or navigation blocker was removed. The building envelope used for collision remains unchanged.

[Berlin LoD2, Geoportal Berlin](https://gdi.berlin.de/data/a_lod2/atom/LoD2_391_5820.zip), 24 March 2026 archive member `LoD2_33_391_5820_1_BE.xml`, dl-de/zero-2.0, SHA-256 `ed927ae9ab86d06815eaa9e95e4a7abf328a876e7e680986192314155e203a08`. Viewer coordinates use EPSG:25833 easting minus 389500, 5820000 minus northing. The wing roof uses the source plane relative to 36.797 m plus the same 3 m district base. The clipping polygon has local x/z corners (2080.5, −832.5), (2072.8, −853.4) and (2087.7, −835.2). The main school uses `DEBE01YYK00001Eq` and both original leaves. The low projection remains independent. Window and door locations, wing storeys, fittings and colours are interpretations. The published record gives no individual aperture survey.

## Blauer Spielplatz im Weinbergspark

The direct view requires `4_-3` and `school411-blue`. The v411 detail group includes the calibrated [v174 rubber footprint](weinberg-playground-v174.md), its own live walking floor, and local paths, sand, benches, trees, two swings and a slide for the first visible frame. It keeps the [v255 site](playgrounds-v255.md) `00008100:0014bb4c` distinct from the Plansche. The early terrain rests 16 mm beneath the retained v166 sheets. All detailed layers still load normally.

The [designer’s project description and reference photographs](https://www.van-geisten.de/Projekte/Spiel%20und%20Freizeit/Spielplatz%20am%20Weinbergsweg/) show rolling blue rubber, a pale raised edge, red swing frames and concrete seating with wood. The [Bezirksamt Mitte project page](https://www.berlin.de/ba-mitte/politik-und-verwaltung/aemter/strassen-und-gruenflaechenamt/planung-entwurf-neubau/spielplatz-weinbergsweg-1373898.php) documents the refurbishment. No plan, photograph or texture is reproduced.

The 182.17 m² plan and the mapped sandpit and pitch exclusions are unchanged. Drawn subdivides each original triangle on a shared edge lattice and interpolates walking heights from the emitted vertices. Native keeps the v174 quarter-metre footprint, uses the v176 stepped base and quantises the rubber top in five-centimetre steps. The new floor only responds inside the resident rubber footprint. The six rounded rises, their heights, seating profiles, small equipment fittings, finish colours and tree crowns are visual estimates. The relief does not claim a new ground survey.

All 38 prop anchors come from the retained v166 extract, © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0. The v174 record lists the Berlin spring orthophoto and microfeature sources. Run `python scripts/build_school_v411.py` with Shapely 2 to rebuild the 19,560-byte local support file. It clips the retained layers to the rectangle from (2144, −1552) to (2224, −1480) and stores only those anchors plus compressed Drawn and Native support.

## Checks

Run `python -m pytest -q tests/test_school_v411.py tests/test_mitte_v410.py` and, from `src/app`, `bun test tests/school-v411.test.ts tests/mitte-v410.test.ts`. Checks cover the old obstruction, new sightline, four main levels, the existing projection and west wing, direct-view ownership, cancellation, disposal, source rebuilding, footprint area, Native coverage and transforms, and ray agreement with live walking height.

| Resident package | Drawn geometry | Native geometry |
| --- | ---: | ---: |
| `mitte410-school`, including earlier accents | 319,022 B | 324,936 B |
| `school411-blue` | 530,153 B | 326,500 B |

The counts cover registered geometry buffers for one style at a time. They exclude driver allocations, source arrays, the walking index, existing city and transient buffers. Local Chromium checks used the school and playground views with district geometry, selected early or late details and simplified surroundings. They provide a desktop framing check only.
