# Rathaus Friedenau, Rotes Rathaus and Berlin district halls

## Rathaus Friedenau at Breslauer Platz

The original surrounding-city prism assigned the maximum parent height of 69.04 m to the entire footprint. The new local packets use all eleven parts of Geoportal Berlin's [LoD2 building model](https://gdi.berlin.de/data/a_lod2/atom/LoD2_386_5814.zip), dated 1 March 2026, EPSG:25833, dl-de/zero-2-0. Its parent DEBE07YY900006te matches the retained navigation record and the location of [OSM relation 2631527](https://www.openstreetmap.org/relation/2631527). The common lowest ground surface at 39.794 m NHN aligns with the previous street base, preserving the surveyed differences in elevation. The survey captures a simplified upper roof of the clock tower. No fictional extra storey was added to reconcile it with a published finial height.

The drawn geometry uses 1,260 source triangles split across city183--5_9 and the thin western edge in city183--6_9. Both packets authenticate their own old prism triangles and ink before adding new walls, roof navigation and a guarded facade. The native version occupies 533 independently sampled 2 m cells on one packet. The retained district files and tour are unchanged. The accompanying [survey receipt](../geo_data/regierungsviertel/friedenau-townhall-v405.json) records the source digest and areas before clipping, after clipping and after centimetre quantisation.

The [2017 square elevation](https://commons.wikimedia.org/wiki/File:Rathaus_B-Friedenau_12-2017.jpg) and [rebuilding history](https://de.wikipedia.org/wiki/Rathaus_Friedenau) inform the paired windows below the attic, contrasting limestone courses, tower openings, clock band and sandstone colours. Exact subdivision, finishes, clock hands and unphotographed sides are procedural display estimates. No photographs are redistributed.

To regenerate, download the cited archive and run

```sh
PYTHONPATH=. python scripts/build_friedenau_townhall_v405.py /path/to/LoD2_386_5814.zip
```

## Existing city halls

The [district inventory](townhall-inventory-v227.md) remains authoritative for all 23 legacy district identities and the 12 current seats. Shared window geometry now separates metal framing, masonry returns and the broader limestone lintels at Reinickendorf. The native edition has its own cardinal reveals and Reinickendorf ground-floor transoms. The independently authored Neukölln replacement and its exact predecessor receipt are unchanged. No new unsupported towers or entrances were inferred.

The [Rotes Rathaus](alexander-civic-v149.md) keeps the measured courtyard walls, four clock faces and open tower terminal. Its 768 round openings use true semicircular glazing and angled brick courses in the drawn edition. The combined Rathaus and Marienkirche assembly changes from 32,595 to 25,683 instances, 2,598,060 to 2,076,204 buffer bytes and seven to eight draws. Native retains its stepped heads. The full static geometries are shared by desktop and touch.
