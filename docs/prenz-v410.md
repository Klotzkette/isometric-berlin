# Prenzlauer Berg · v410

This Step 10 addition covers the Hagenauer Straße corridor, the Sredzkistraße
fronts and the Kulturbrauerei yards. It adds three named views and four
streamed detail groups. Each view waits for the underlying building tile and
the local detail. Sredzkistraße also requires the existing survey and v209
glazing. No changes were made to tour order, city streaming budgets or mobile
quality. Existing facade and roof geometry remains in place.

## Sources and interpretation

* The [Berlin public street survey](https://gdi.berlin.de/) from 2014/15
  supplies 88 clipped records for Hagenauer Straße, including 26 kerb lines
  and 11 vehicle crossings. The adjoining v381 survey is excluded. Its
  established material palette, metre-scale paving joints and ramp treatment
  continue along the new walk. There are no surveyed Hagenauer tree pits in
  this extract. The public forecourt and streets in this part of Berlin use
  the viewer's 3 m datum. Berlin Geoportal, dl-de/zero-2-0.
* © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
  ODbL 1.0, Geofabrik Berlin extract dated 15 December 2026. Locations for 36
  lamps, 8 benches, 13 entrances and 7 courtyard trees come from mapped nodes.
  Their forms, tree dimensions and colours are estimated. Way IDs 38348889,
  38704170 and 611674344 delineate sett paving. Ways 1064420546 and 1064431037
  locate Soda Beach Garden and Frannz Biergarten. Only complete footprints
  inside the clipped seating areas receive illustrative tables and parasols.
* The northern chimney on way 1557723183 near the Maschinenhaus is absent
  from the existing roof shape. Two consecutive 1 m cells at its mapped centre
  give 36.87 and 36.71 m above ground in the GeoBasis-DE/LGB
  [surface and ground height services](https://isk.geobasis-bb.de/).
  The higher sample sets the open rim. The taper, collars and bands are
  interpretive. The southern chimney, way 377907066, already has a Berlin
  LoD2 body DEBE03YY600003b2. The added brick facing and iron bands follow
  each family's own existing envelope. See also the
  [brewery history](https://www.kulturbrauerei.de/gelaende/geschichte/).
* Five previously bare western tenements get windows fitted to actual frontage
  segments in tile 6_-5, with a different layout on the cardinal surfaces.
  Cornices and arch details use the retained v185 apertures. The Hagenauer
  tile supplies inner frames, panes, mullions and sills for all 322 existing
  bays as soon as the street appears. Their recessed positions keep the outer
  v185 glazing visible when the rest of the city loads. This adds 97,888 bytes
  of instance buffers to that tile without a second draw call. Sredzkistraße
  casings use the v252 measured face recipes on 36 drawn fronts and 55 native
  spans. Architectural trim, opening rhythms and finish are visual estimates.
  This is a geographically constrained illustration, not a measured facade survey.

## Reproduction and checks

`docs/prenz-v410.json.gz` retains the bounded source selections, WFS and WCS
queries, hashes and sampled height differences. With NumPy and Shapely 2.1+
installed, run `uv run python scripts/build_prenz_v410.py` from the repository
root. The five runtime data files total less than 24 kB. Together the four
groups allocate 667,440 bytes of geometry in drawn mode and 597,268 bytes in
native mode, measured by the existing attachment helper.

Run `uv run pytest tests/test_prenz_v410.py` and, from `src/app`,
`bun test tests/prenz-v410.test.ts`. Tests exercise both families, bounds,
camera ownership, cancellation, concurrent attachment and disposal. A local
Chromium rendering check used the retained district meshes and selected
neighbouring layers. This isolated check does not measure phone performance.
