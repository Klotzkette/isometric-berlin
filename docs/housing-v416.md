# Large housing estates in Berlin

The [source inventory](estate-inventory-v416.md) covers 2,190 additional
residential buildings in 13 search areas. It uses Geoportal Berlin LoD2
ground surfaces and building-part heights. The selection identifies large
flat-roof residential buildings. It does not establish how a specific
building was constructed or which series it belongs to. Open spaces,
prior buildings, camera distances and stream budgets stay in place.

## Exterior detail

The [Marzahn and Hellersdorf](marzahn-mitte-v405.md) geometry retains all
1,643 source identifiers, all rings, opening counts and heights. The previous
stair shader could round an interpolated repeat phase slightly below an
integer. The branch switched within a column and produced visible speckles.
Rounding the constant before the remainder calculation fixes that issue.
Bay numbering now continues over small offsets in the source wall. A new
entrance no longer appears on every short panel. Recess shadows, inset
glazing, sill light, capped loggia screens and portal canopies share one
opaque surface. The western estates, long eastern buildings and taller
towers use different colour and spacing studies. Doorways are visual
details. They do not cut holes in navigation.

An additional 552 resident owners in the existing eastern districts have
4,980 verified exterior segments across both render families. To regenerate
these fittings, run the inventory build first, then run
`uv run python -m scripts.build_estate_fronts_v416 CACHE` with that same
filtered source directory. The generator checks both original wall triangles,
resident ID, outward clearance, existing facade companions and protected
models. Selections are independent in the cardinal geometry. The older
Marzahner Promenade and Helene-Weigel-Platz fronts also receive stair and
joint accents. The existing city files and navigation stay unchanged.

The [Schlangenbader Straße complex](schlange-v416.md) is a separate model
with two road tubes and seven stepped residential sections.

## Verification

Run the following command in `src/app` with Bun 1.3.10.

```sh
bun test --isolate --max-concurrency 1 --timeout 120000 tests/*-v416.test.ts tests/berlin-facades-v405.test.ts tests/district-views-v405.test.ts tests/aerial-coverage-v414.test.ts tests/public-ascent-v415.test.ts
```

The aerial test exercises the same 36 camera positions with the original
inventory and with the new estates. It measures the queue rank at which
distant ground becomes available. The desktop 75th-percentile rank sums
remain 502, 680 and 874. At medium and high altitude the 90th-percentile sums
change from 2,011 to 2,018 and 1,825 to 1,861. More buildings now share the
queue. These are ranks, not frame times.

Eight isolated Chromium WebGL comparisons at four Marzahn and Hellersdorf
cameras in both render families preserved every silhouette pixel, triangle
count and draw count. Facade pixels changed intentionally. These tests do
not measure real-device performance or prove coverage at every address.

## Direct views

- [Marzahn · Loggien](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=marzahn-loggien)
- [Schlangenbader Straße · Autobahnüberbauung](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=schlangenbader-strasse-autobahnuberbauung)
- [Märkisches Viertel · Hochhäuser](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=markisches-viertel-hochhauser)
- [Lichtenberg · Friedrichsfelde](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=lichtenberg-friedrichsfelde)
- [Lichtenberg · Hohenschönhausen](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=lichtenberg-hohenschonhausen)
- [Schlangenbader Straße · Nordportal](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=schlangenbader-strasse-nordportal)
- [Lichtenberg · Fennpfuhl](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=lichtenberg-fennpfuhl)
- [Gropiusstadt · Hochhaus](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=gropiusstadt-hochhaus)
- [Falkenhagener Feld · Wohnhochhaus](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=falkenhagener-feld-wohnhochhaus)
- [Staaken · Großsiedlung](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=staaken-grosssiedlung)
- [Marienfelde · Wohnhochhaus](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=marienfelde-wohnhochhaus)
- [Buch · Wohnhochhaus](https://klotzkette.github.io/isometric-berlin/?v=1.0.296&lang=de&theme=day#landmark=buch-wohnhochhaus)
