# Europa-Center from Breitscheidplatz, step 10, V414

## What the survey changed

The [V161 model](europa-center-v161.md) uses OSM part
[26408381](https://www.openstreetmap.org/way/26408381) for its office band.
Reprojection of its nodes to EPSG:25833 puts that band **north** of tower
[26408382](https://www.openstreetmap.org/way/26408382). It cannot represent the
additional wing facing Breitscheidplatz. Both earlier parts, their roof details,
the animated star and the entire [podium](https://www.openstreetmap.org/way/1054276972)
remain in place. The podium's local ID is 54276972. Its independently supplied
south shop windows remain in their original batch.

The [Geoportal Berlin LoD2 tile 387_5818](https://gdi.berlin.de/data/a_lod2/atom/LoD2_387_5818.zip)
contains building DEBE04YY5000019X, Europa-Center. Two building parts dated
1 March 2026 define the new outlines and the offset roof ridges.

| Part | Geometry | Eave and ridge heights in the viewer |
| --- | --- | --- |
| DEBE3DU4iMklPEsj | West wing, approximately 62 × 25 m | 26.70 m and 29.25 m |
| DEBE3DaV15sHFrfC | Covered court, approximately 30 × 28 m | 19.19 m and 22.61 m |

Coordinates use x = easting − 389500 and z = 5820000 − northing. The two
parts share the west wing's south-east grade reference (34.477 m at
−2357.58, 1570.23) mapped to the existing 5.2 m viewer ground. The small
variations along the eaves are levelled to their low edges. Rims and ridges
are rounded to centimetres. The covered court's western ridge end meets the
west edge, forming a steep return.

The [Berlin monument record](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09096462)
and the two credited visual references in the V161 notes inform the
three-storey office rhythm, turquoise panes and aluminium profiles. Pane
counts, rib spacing, surface colours, entrance division, projecting canopy
and the drawn EUROPA-CENTER lettering are interpretive. The lettering is
generated with the project's stroke alphabet. No new photograph, logo,
font, texture or online geodata request is required by the viewer.

**Attribution** — © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
(ODbL 1.0), 3D building models from Geoportal Berlin
([dl-de/zero-2-0](https://www.govdata.de/dl-de/zero-2-0)).

## Streaming and verification

The shared street owner `wit383--5_3` creates this one local assembly.
It reuses the owner's cancellation guard, duplicate protection, transform
freeze, memory accounting and retirement. There is no separate per-frame
work. The drawn version uses 606 instanced pieces and 12 roof triangles,
two draws and 48,000 bytes of geometry and instance arrays. Native uses 259
cardinal blocks in one draw and 20,332 bytes. Its stepped walls start at
the actual 17.2 m roof of the shipped 4 m podium runs. The arcade follows
their west edges at x = −2376, −2380 and −2384. Full and mobile use the
same geometry within each representation.

From `src/app`, run
`bun test --timeout 60000 tests/europa-west-v414.test.ts tests/wittenberg-quartier-v383.test.ts`.
Five tests passed, including repeated admission, footprint bounds, roof
raycasts, cardinal native matrices, stable buffers across rebuilds, storage
limits, adjacent shopfronts and the Wittenbergplatz assembly. Standalone
drawn checks used an orthographic camera at (−2500, 167, 1648) facing
(−2335, 35, 1557), 194 m across, plus an 86 m close view from
(−2532, 87, 1585) towards (−2362, 15, 1537). They isolate the podium,
V161 tower, north band and V414 additions from the rest of the city.
