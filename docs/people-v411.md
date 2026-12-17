# Berlin portrait monuments · v411

## What the count means

202 distinct mapped works receive modelling changes. The count is by OpenStreetMap node. It includes different works commemorating the same person, such as the two portraits of Carl von Ossietzky. The separate Goethe, Lessing and Brecht work, graves, anonymous figures, plaques and Stolpersteine are excluded.

| Owner | Works | Change |
| --- | ---: | --- |
| New regional packets | 86 | Additional monuments on supported map points |
| Former generic Drawn markers | 80 | Named sculptures, stones and steles in both geometry families |
| Existing Joseph Uphues model | 1 | Additional marble details at the retained anchor |
| [v406](../src/app/src/MonumentsV406.ts) | 35 | 20 portrait busts and 15 named steles refined in their original meshes |

Every one of the first 167 has a separate link. The other 35 keep their v406 cameras. The 93-stop route is unchanged. The new groups range from the AVUS motorcyclists and the Great Elector on horseback to the busts along the Spree in Moabit, the Charité physicians, the Humboldt University courtyard and the Hauptmann von Köpenick. There are also smaller memorial stones and crosses. Portraits, poses, costumes and reliefs are stylized interpretations. No claim is made to surveyed likeness, exhaustive coverage or a confirmed current condition at every site.

## Location and form

The [reviewed list](../scripts/people-v411.csv) records the node, original name, WGS84 position, mapped material, artist, Wikidata ID and mapped height when available. It then gives the display title, sculptural form, profile, height and yaw. 108 records have a Wikidata ID, 99 a mapped material and 62 an artist tag. Three anonymous nodes were identified by their mapped inscriptions, for Paul Schwarz, Erich Lodemann and Alfred Grünberg. The source retains no inscription text. Only two new rows supply a tagged overall height. Elsewhere dimensions, bearings, local colour and sculptural details are estimates, except where an earlier documented profile supplies them.

* © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0. [Geofabrik Berlin](https://download.geofabrik.de/europe/germany/berlin.html), replication time 2026-12-15 21:21:14 UTC. PBF SHA-256 `057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1`. The selection and derived location data retain ODbL attribution.
* [Geoportal Berlin](https://gdi.berlin.de/services/wfs/alkis_land) supplies the retained v200 state boundary. The generator checks every point against it. Coordinates are EPSG:25833 easting minus 389500 and 5820000 minus northing. The generic markers retain decimetre points except for Hegel, whose updated node lies about 73 cm from the older position.
* [Heinrich Heine](https://de.wikipedia.org/wiki/Heinrich-Heine-Denkmal_(Berlin)) by Waldemar Grzimek. The 2002 casting at [Platz der Märzrevolution](https://www.openstreetmap.org/node/8725243863) has a seated figure with separated legs, asymmetric outstretched arms, swept hair and a continuous relief band over shell limestone. The smaller relief figures are original abstractions. The independent 1958 casting in Weinbergspark remains at node 1884384977 under v166.
* [Moltke by Joseph Uphues](https://bildhauerei-in-berlin.de/bildwerk/moltke-denkmal-5323/) retains the 9.2 m presentation profile at the Großer Stern. The additional cap, cuff, coat, hand, boot and column details follow the earlier model. The lost historical substructure remains absent.
* The [Walter Lübcke Memorial](https://cdu-denkmal.de) confirms the life-size bronze statue identified as [node 13347648673](https://www.openstreetmap.org/node/13347648673). No image, political text or branding is reproduced.

## Runtime and checks

82 points use the core terrain sampler. 40 are checked against Drawn and Native district triangles. 45 use the retained v409 regional surface. Their footings start at the persistent horizon height and extend into the near-field ground. A shared link waits for its packet and applicable terrain owners. Only the exact 80 former marker keys are delegated from the street dispatcher. The existing Moltke body may be mounted early for a cold link, with the temporary copy hidden when the active world arrives. This handover reverses on rollback.

The three generated JSON files total 29,605 bytes uncompressed. The host list and delegated keys account for 7,539 bytes. The rest accompanies the regional views or detailing. Each of the 111 permanent detail packets adds one indexed mesh, with a maximum of 345,456 bytes in Drawn and 439,776 in Native. Those figures count geometry buffers only and exclude the early copy of the pre-existing Moltke body. Mobile hardware performance was not measured.

Run `python scripts/build_people_v411.py` from the project root. Add `--verify-pbf path/to/berlin.osm.pbf` for the optional osmium verification of all 167 source rows against the pinned extract. The application does not fetch mapping services. From `src/app`, run `bun test tests/people-v411.test.ts tests/monuments-v406.test.ts tests/bismarck-moltke-monuments.test.ts tests/destination-detail-v411.test.ts` to check identities, host ownership, shared links, camera frusta, disposal, cancellation, geometry budgets and the cold-link handover in both geometry families.
