# Upper-storey windows in the streamed parts of Mitte

The source is the [Berlin LoD2 building model](https://gdi.berlin.de/data/a_lod2/atom/) already delivered in the city packets. The [ALKIS Ortsteile](https://gdi.berlin.de/services/wfs/alkis_ortsteile) selection uses the six localities with Berlin district key 01 in `geo_data/regierungsviertel/house-districts-v233.geojson`. Geoportal Berlin supplies both under [Data Licence Germany – Zero 2.0](https://www.govdata.de/dl-de/zero-2-0).

## Coverage

The search uses each of the six ALKIS polygons and the representative point of each DEBE01 exterior footprint. This particular packet family has qualifying walls in three localities. The other localities have separate resident and Alt-Mitte models. Buildings spanning tiles count once in the owner columns. Each physical elevation can have multiple wall segments.

| Family | Distinct ordinary source owners checked | Owners with additions | Moabit segments | Gesundbrunnen segments | Wedding segments | Total segments |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Drawn | 2,289 | 1,383 | 1,840 | 1,944 | 85 | 3,869 |
| Minecraft | 2,195 | 1,195 | 1,661 | 1,367 | 43 | 3,071 |

The two rows describe alternative presentations of the same neighbourhoods. They must not be added to count houses. No count implies complete district coverage.

## How a wall qualifies

Each wall requires both original triangles in the generic wall paint on the exact centimetre-quantised vertical extent of a mapped exterior edge. A wall must start at ground level, be 6–42 m tall and have an unobstructed strip extending 2.3 m outwards. No inner ring qualifies. The offline selection excludes known authored IDs and nearby companion vertices, Moabit fittings and earlier grey-facade windows. It retains up to four of the longest eligible edges per footprint. Native faces require independent support on a cardinal wall in the Minecraft packet. A tile seam, a missing owner or a changed source receipt cannot supply a new wall.

The retained wall geometry and navigation stay unchanged. Window spacing, bay count, tint, frames, recess shading and sills are illustrative estimates. The first 3 m above street level remain free for entrances and previous detail. Each upper-storey grid uses one quad in the existing v377 batched facade material. A derivative filter preserves the average aperture coverage in distant views.

## Cost and verification

The 207-byte tile index selects 27 possible hosts. The 40,626-byte JSON catalogue loads on demand. A four-byte record selects a building and an oriented ring edge. Each family has separate origin, navigation and source-mesh fingerprints. The largest host adds one draw with 383 quads and 79,664 bytes of geometry including indices, charged to the ordinary stream budget and retired with its host. The owner and layout records used to construct the batch remain local to the build. No new texture, shader family, per-frame search or residency allowance is required.

Run `uv run python -m scripts.build_mitte_walls_v412 --check` from the repository root to verify the selection. Run `bun test tests/mitte-walls-v412.test.ts` from `src/app` to admit all 54 combinations against the delivered source packets. The tests verify layout and bounds, orientation, cardinality, ownership, memory and rejection of changed or missing support.
