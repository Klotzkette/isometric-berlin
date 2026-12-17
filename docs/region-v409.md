# Potsdam, Kleinmachnow and the Berliner Ring

Step 10 in v1.0.289 broadens the field and street coverage at the owner's request.
The 93-stop Berlin tour and its coordinates remain unchanged. The additional
57 starting views are available through the [place directory](region-views-v409.md).
The same coverage is available in all six modes and on touchscreens.

## Extent

The old Berlin area has several independent geometry owners. The central
polygon alone cannot describe this extension. The [scope generator](../scripts/build_regional_scope_v409.py)
joins the 1,001 retained main road segments from [v347](regional-transport-v347.md)
into the two closed carriageways. The outer one encloses 2,176.782 km².
The [municipal additions](../geo_data/regierungsviertel/potsdamBaseBoundsV409.json)
cover Potsdam and Kleinmachnow including 13.061 km² beyond the road.
The calculation uses EPSG 25833 with X = E − 389500 and Z = 5820000 − N.

The mask subtracts the core, the surrounding manifest footprint, the existing
Wannsee and park areas including holes, and the previous airport ground.
The total new ground is **1,873.360 km²**. The western Havel overlaps prior
coverage by 3.107 km², including the two original Sacrow church parcels.
Those parcels retain their unrelated features. A replacement for the church
is only applied to the verified old building geometry. The outer envelope
keeps the existing camera limits and adds a 3 m display datum as a fallback
while the local terrain is in transit.

| Layer | Evidence and limitations |
| --- | --- |
| [Berlin streets](boroughs-v409.md) | 2,548 mapped details in 14 localities, fitted to supported ground. Small fittings and planting forms are illustrative. |
| [Adlershof to BER](science-v409.md) | 27,113 LoD2 envelopes, 67,711 roof surfaces, 3,408 mapped additions, 1,331 existing building fronts and 5,115 trees. |
| [Potsdam and Kleinmachnow](potsdamBaseV409.md) | 47,798 building footprints across 889 tiles. 725 use height tags and 14,085 use levels. The other 32,988 use estimated heights. |
| [Palaces and public buildings](palaces-v409.md) | Separate views for the Einsteinturm and URANIA-Planetarium. Nineteen places including Sanssouci, its terraces, Neues Palais, Alter Markt, Cecilienhof and Sacrow. Architectural detail and vertical relief are interpreted. |
| [A10 landscape](orbital-v409.md) | 582 tiles with mapped road and path segments, agricultural land, wetland, woods and water. This layer covers land and routes across the remaining territory. It does not model every village or road deck. |

## Storage and distance

The [horizon generator](../scripts/build_regional_horizon_v409.py) keeps a
separate low-cost distant rendering of the mapped ground. It draws the
terrain even before the nearest full polygons are ready. Each 4,096 m cell
has a single indexed mesh at Y = 2.84 m and uses tile-local decimetre
coordinates. The distant layer simplifies land-cover boundaries at 4 m,
omits small patches, preserves holes and leaves the full local surveys
unchanged. The [158 member receipts](horizon-v409.json) cover 3,647,703
compressed bytes. They are fetched on demand and released on eviction.
The navigation model uses the local geometry instead of the overview.
Rebuild after the orbital and municipal extraction stages with their cache
directories as arguments.

```sh
uv run --with 'shapely>=2.1' --with pyproj --with numpy python -m scripts.build_regional_horizon_v409 ORBITAL_CACHE POTSDAM_CACHE
```

Region selection first checks conservative 8 km unions and then 2 km
buckets. It reuses one box for the exact lens tests and an existing
queue for camera movement. Unchanged settled views skip re-enqueueing
after the live source gates have run. The controller checks again on
movement, retirement, recovery, failed packets and a change of destination.
The previous admission, retirement and transfer limits remain in place.

Potsdam and the orbital layer use independent gzip members. The viewer
requests only the required member and verifies the returned byte interval,
uncompressed size and CRC before publishing. The local launcher supports
the same single-range requests. A server sending a whole bank is also
supported. The reader bounds the response and discards unrelated bytes.
One failed or cancelled transfer cannot install a partial tile.

## Sources and review

The German regional extracts are © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
under ODbL 1.0, supplied by [Geofabrik](https://download.geofabrik.de/europe/germany.html).
The Berlin extract is dated 15 December 2026 and the Brandenburg extract
16 December 2026. The individual records above include source checksums,
credits for Berlin public data and the assumptions used in each builder.
See also the [project notices](../NOTICE.md).

The new regression checks include independent geometry decoding, floor
membership, native and drawn builds, camera links, HTTP 200 and 206,
aborted requests, malformed responses, CRC rejection and disposal.
The regional map itself is a static model and does not provide route
guidance, engineering elevations or a cadastral survey.
