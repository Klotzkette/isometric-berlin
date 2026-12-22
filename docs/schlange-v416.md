# Schlangenbader Straße, the motorway housing in Wilmersdorf

The “Schlange” lies in Wilmersdorf, near the approach to Steglitz. The new
`schlange416` owner spans X −4580 to −4469 and Z 4700 to 5345. Its four
northern and three southern stepped sections follow the bend of the former
A104. Wiesbadener Straße crosses underneath the gap between the two groups.
The two motorway tubes sit above the crossing and below the apartments.
Short approaches end at the edges of this local model. OSM identifies the
motorway as under construction with access closed. The barriers reflect that
snapshot. This model does not provide driving directions or a through route.

## Evidence and interpretation

* [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
  (ODbL), ways [35141584](https://www.openstreetmap.org/way/35141584) and
  [223390882](https://www.openstreetmap.org/way/223390882), both apartments,
  14 storeys and 46 m. The two carriageway centrelines use ways 22027807,
  22027822, 138614363, 138614357, 1133816136–1133816138 and
  1222970263–1222970266. Their midpoints locate the stepped sections.
  Crossing ways 22026581 and 1285529171–1285529172 and covered footpaths
  1105733116–1105733117 determine the opening between them.
  [Local OSM extract](https://api.openstreetmap.org/api/0.6/map?bbox=13.305,52.470,13.308,52.476)
  SHA-256 `dca4510409c604d168c27e80b59572ace28583de67d532b12316df288d1b3532`.
* Geoportal Berlin [LoD2](https://gdi.berlin.de/data/a_lod2/atom/),
  [dl-de/zero-2-0](https://www.govdata.de/dl-de/zero-2-0). The two ground
  outlines DEBE04YY500039re and DEBE04YY50003GfY bound the residential
  groups. Their single roof heights of 21.505 and approximately 25.87 m
  collapse the terracing. The explicit OSM heights determine the lift cores.
  DEBE04YY50005aPG and DEBE04YY50005aSI locate the portal buildings.
  Archive SHA-256 for LoD2_384_5814.zip is
  `5fcd42545a7cfe358fad2077194828e314be3fe452053dac074807395cae1935`
  and for LoD2_384_5815.zip
  `ed8bb7b49a1d0c9e8a44a10303cac5f8957703c80337d5e914215e77bf7f0c16`.
* [Geoportal Berlin spring 2025 orthophoto](https://gdi.berlin.de/services/wms/dop_2025_fruehjahr?service=WMS&request=GetMap&version=1.3.0&layers=dop_2025&styles=&crs=EPSG:25833&bbox=384880,5814650,385080,5815300&width=600&height=1950&format=image/jpeg),
  same licence. The image shows the seven divisions, narrow roof spines,
  terraces on both sides, central interruption and two light portal roofs.
  SHA-256 `3063c88e0ca40662bb85d5e06da8dbab853a538bd988632466b9c792aa898502`.
  Scene X is easting minus 389500, Z is 5820000 minus northing.

The building sections are fitted geometric interpretations. The deck height
clears the existing south podium at scene Y = 12. The floor spacing, tube
widths, portal indicators, louvres, lane paint, terrace steps, lights, glazing, partitions, parapets,
planters and colours are estimates. Narrow ancillary wings and the motorway
beyond the two approaches are outside this model. Native frames follow the
same control points with a cardinal fit.

## Ownership and checks

The retained city183--9_9 and city183--9_10 packets have no residential body
for either apartment way. The model preserves the neighbouring OSM relation
148799 and the existing south portal podium, OSM way 35142236. It changes no
old packet, source polygon, navigation record or streaming limit. It adds
one lazily loaded instanced mesh per active representation. Navigation follows
the principal volumes and allows the separate vertical openings.

Run `bun test tests/schlange-v416.test.ts` in `src/app`. The tests cover both
families, four and three crowns, the 46 m height, tile limits, tunnel openings,
the transverse gap, one draw, geometry accounting and cancellation. The
measured cost per active family is 7,308 box instances and 556,128 bytes of
tracked GPU arrays. This excludes JavaScript objects and renderer overhead.
