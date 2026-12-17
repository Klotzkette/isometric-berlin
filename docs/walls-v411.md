# Two periods of Berlin's walls and the Waisenstraße inn

Step 10 adds nine local views. They leave the 93-stop route intact. Three
different kinds of evidence guide this work.

* [The Berlin plaque register](https://www.gedenktafeln-in-berlin.de/gedenktafeln/detail/berliner-stadtmauer/418)
  describes surviving parts of the medieval city wall on either side of
  Zur letzten Instanz and its metal commemorative plaque. The
  [exterior photograph](https://commons.wikimedia.org/wiki/File:Reste_der_Berliner_Stadtmauer1.png)
  shows the uneven fieldstone courses, brick infill, low ends and setts.
* [The restaurant's own street photograph](https://zurletzteninstanz.com/wp-content/uploads/2021/11/zurletzteninstanz.jpg)
  shows the four central window bays, three small sculpted heads, scales,
  timber shutters, transom, lanterns and bench. The entrance faces
  Waisenstraße 14–16. Littenstraße is on the other side of the block.
* [Topographie des Terrors](https://www.topographie.de/ueber-den-ort/geschichte-nach-1945)
  and its [site tour](https://www.topographie.de/ausstellungen/gelaenderundgang)
  place the Berlin Wall remnant on Niederkirchnerstraße beside Gropius Bau.
  See also [the v298 source review](wall-gallery-v298.md) for the existing
  wall and fence and [the v174 review](berlin-wall-memorial-v174.md) for
  protected monument and memorial owners on Bernauer Straße.

All photographs are for reference only. The app adds no image files, textures,
logos, copied artwork, transcripts of inscriptions or remote requests.

## What was built

| Location | OSM ways | Treatment |
| --- | --- | --- |
| Waisenstraße and Littenstraße | 518407196, 105742816 | Two separate medieval remnants, 34.67 m combined. Their low ends leave the gap past the old houses open. Faceted stone, mortar, brick patches and a metal tablet on the Waisenstraße side. |
| Park am Nordbahnhof | 188242529, 188242527, 188242526, 1196526675, 188242528, 188242530 | Six extant sections of Hinterlandsicherungsmauer, 362.98 m combined. Each turn and break survives. |
| Bernauer Straße | 1080465562 | 11.31 m of additional rear wall. The previously authored memorial remains intact. |
| Liesenstraße | 545536800 | 12.85 m of concrete slab wall on the mapped course. |
| Vorfeldsicherung | 1505087101 | 18.29 m of surviving wall alongside the former patrol route. |
| Bornholmer Straße | 56434759 | 152.68 m of former rear wall with the short angled returns. |
| Gropius Bau | 591200192, retained Berlin course 85 | Recesses, broken concrete edges, reinforcement and weathering on the existing 195.80 m Grenzmauer 75. |

The ten new inner and forward security wall sections total 558.11 m. The
history of the border does not establish today's geometry. The audit
[records](walls-v411.json) list additional candidates left untouched because
the earlier owners already represent them, a delivered building or road
overlaps them, they lack supplied city ground or they are separate exhibits.
No historical trace crosses the current roads to fill a missing section.
Other sections can exist outside this selection.

The three Waisenstraße addresses keep their [v257 source faces](litten-instanz-v257.md)
and [v297 details](litten-stadthaus-v297.md). The central house is
`DEBE01YYK0000626`. The two sides are `DEBE01YYK00009MO` and
`DEBE01YYK00008M9`. Inspection of the actual v257 layer showed that the
previous name read backwards from the street. The raised fascia now reads
left to right. The warm plaster behind the timber windows occludes the
generic packet glazing in the drawn central bay. The Native central front
uses its own cardinal returns against the 2 m stair cells, including the
change of backing plane at z = 238 m. Neither family rewrites the roofs
or the old source packet.

### Limits of the reconstruction

The current OSM courses and tagged heights are retained in the evidence.
The Gropius Bau details reuse the existing official registration, pitch,
breaks, coping levels and ground samples. Using the nearby offset OSM line
for a second concrete body would have obstructed the original openings.
For the remaining walls the extents, turns and breaks are mapped.
Where the tags supply no height, the precast slab display uses 3 m.
The variable medieval silhouette, individual stones, tablet and sett
placement, concrete joints, colouring, damage, sash details, reliefs and
furniture are estimates. The lettering follows the project's stroke alphabet.
The tablet shows relief lines with no pseudo-historical text.

## Storage, arrival and checks

The retained subset is from the Berlin Geofabrik download dated 2026-12-15
21:21:14 UTC, © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
ODbL 1.0. The evidence includes the SHA-256, way tags, projected metres and
reviewed exclusions. Only a 294-byte index and 1,348 bytes of runtime line
data are needed before bundling. Code and the seven local batches are
separate. Each resident host owns its world-space instancing buffers and
contributes to the stream byte accounting. A cold inn visit uses only the
Waisenstraße fittings from v257. Gropius Bau can show perforated panels
before the core arrives. The temporary meshes yield to the correct
justice or world family when ready. Each new wall segment has its own
navigation ring. Existing Topographie solids remain the sole permanent
collision owner there.

The fixture measured a largest packet of 247,028 bytes in drawn mode and
533,024 bytes in Native, including instance attributes and geometry.
Across all seven cold fixtures the respective totals were 579,476 and
1,111,904 bytes. These are geometry allocations measured by the app.
They exclude the old site owners, general city, JS, browser and GPU overhead.
The two geometry families use the same local detail on mobile and desktop.

Checks performed in an isolated Chromium WebGL harness included both
Waisenstraße faces, the inn and its retained surroundings in packet 5_0,
the Nordbahnhof break and the early and complete Gropius Bau wall. They
identified the mirrored name, blocked Native windows and overly recessed
fieldstone, which were corrected. This check is separate from full-city
performance and physical iPhone testing.

Reproduce from the repository root with Python 3.12. The second command
also needs osmium and pyproj plus the same extract.

```sh
python scripts/build_walls_v411.py --check
python scripts/build_walls_v411.py --pbf /path/to/berlin.osm.pbf --check
python -m pytest -q tests/test_walls_v411.py
cd src/app
bun test --isolate tests/walls-v411.test.ts
```
