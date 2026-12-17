# Western Berlin street fronts and school buildings, v1.0.290

This Step 10 layer adds eight direct views and leaves the existing tour intact.
The [location ledger](west-v410.json) records the source nodes and supporting
buildings separately from the viewer payload.

## What to look for

* **Gymnasium Steglitz · Uhrengiebel** and **Gymnasium Steglitz · Heesestraße**
  show the courtyard clock, the two arched doors and the timber leaves toward
  the street. Sills, terra-cotta accents and pale corner blocks fit 224 existing
  panes in each style. The inputs are the [street](steglitz-school-v250.md),
  [courtyard](steglitz-courtyard-v251.md) and [wing](steglitz-windows-v273.md)
  corrections. The window positions and existing muntins stay in place.
* **Gymnasium Tiergarten · Altonaer Straße** faces the projecting blue Aula
  of the modern wing in the Hansaviertel. Its south and east surfaces follow
  the retained [LoD2 parts](gymnasium-tiergarten-v140.md), with four continuous
  runs in Drawn and 26 separate exposed block faces in Native. Window sills
  follow the [v274 rows](schools-courts-v274.md) and preserve the
  [v341 joinery](west-schools-v341.md). The historic school building and the
  Hand mit Uhr keep their own models.
* **Walther-Schreiber-Platz** faces the Schloß-Straßen-Center at number 1.
  The glazed shop levels, slim pale uprights, canopy and upper fins follow the
  east facade and its curved return on the existing Berlin building
  `DEBE07YY90000121`. The generator checks both wall triangles in the released
  district mesh for each of the 21 Drawn and 83 Native segments.
* **Moabit · Turmstraße**, **Moabit · Birkenstraße**, **Friedenau · Rheinstraße**
  and **Friedenau · Bundesallee** focus on active commercial fronts. At 301
  mapped businesses the nearest eligible street-facing wall supports a small
  awning. Of these, 245 carry a hanging trade symbol such as a cup, spectacles
  or a barber pole. The geometric fit checks the two building styles separately,
  excludes mapped door positions and avoids overlap among neighbouring awnings.
  The four street views include fitted display windows, shop doors, cornices
  and upper-storey bays across ten Drawn and 28 Native wall runs. The scenes
  use the mapped shop categories at Turmstraße 14 and Rheinstraße 56 (salons),
  Birkenstraße 22 (groceries) and Bundesallee 87 (shoes). Displays, window
  divisions, materials and paving are architectural interpretations.

## Extent and accuracy

The selection covers the ALKIS localities of Moabit and Friedenau, a section of
the Hansaviertel beside the school, and the areas within approximately 315 m of
Gymnasium Steglitz and 256 m of Walther-Schreiber-Platz. Overlap goes to the first
matching locality. In particular the shopping centre is inside Friedenau.

| Area | Ground objects | Shop fronts |
| --- | ---: | ---: |
| Moabit | 600 | 228 |
| Friedenau | 183 | 49 |
| Heesestraße | 118 | 16 |
| Hansaviertel | 16 | 1 |
| Walther-Schreiber-Platz beyond Friedenau | 13 | 7 |

The 930 street objects comprise 525 bollards, 172 litter bins, 149 parking
ticket machines, 36 post boxes, 28 recycling containers and 20 charging stations.
The generator screens the mapped locations against the retained street and
ground geometry. Each solid object receives a small local collision footprint.

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0.
The Geofabrik Berlin extract of 15 December 2026 supplies positions and trade
types. Geoportal Berlin supplies LoD2 envelopes and the
[ALKIS locality boundaries](boroughs-v409.md#sources-and-interpretation),
Data Licence Germany – Zero 2.0. The sign graphics, awning presence and colour,
shop-to-wall matches, school trim, mall frontage design and fixture sizes are
interpretations. This is a selection of supported locations. The map does not
establish each shop's current operation or the exact appearance of its facade.

## Delivery and checks

The 51 tiles share 37,597 bytes of compressed recipes including Base64 and
JSON framing. The separate index occupies 2,020 bytes. Only the requested tile
is decompressed. The observed largest geometry allocation per tile was 515,568
bytes in Drawn and 632,928 bytes in Native, excluding JS and driver overhead.
Each streetscape has at most two instanced batches in Drawn and one in Native.
Ground ownership, existing budgets and disposal use the normal district stream.

Only the Steglitz school tile loads an additional 40,676-byte compressed file.
This lets the panes and doors arrive together with the underlying building
even when the full landmark collection takes longer to arrive. The Drawn
packet adds one mesh for the original 546 school wall and roof triangles and
one batch for the main panes, clock gable, hands, arches and door details.
The Native packet uses one batch for all 2,614 original block runs and
selected glazing and joinery. The original source coordinates and the v250,
v251 and v273 paint corrections are retained. The depth offset applies only
to the early geometry, giving final landmark details priority. The school
tile does not create another collision surface.

To regenerate, save the ALKIS WFS response linked above as `alkis.geojson` in
a scratch directory. The generator verifies the feature list and PBF hashes
against the v409 inputs. Subsequent runs can reuse the local `west.gz` extract.

```sh
uv run --with osmium --with pyproj --with numpy --with 'shapely>=2.1' python -m scripts.build_west_v410 /path/to/scratch --pbf /path/to/berlin.osm.pbf
uv run pytest tests/test_west_v410.py
cd src/app
bun test tests/west-v410.test.ts
```
