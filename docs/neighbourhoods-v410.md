# Potsdam and Berlin neighbourhoods · v1.0.290

[32 direct views](neighbourhood-views-v410.md) include 28 new cameras and the four historic Potsdam cameras from [v1.0.289](region-v409.md). The regular tour still has 93 stops. The day, night and four other styles share the existing Drawn and Native geometry families. Building details and planting use the same local coordinate systems as the city.

## What to look for

| Area | Model and evidence |
| --- | --- |
| [Potsdam](potsdam-v410.md) | Compare the two elevations and three open passages of the Brandenburg Gate at Luisenplatz. On the Old Market, follow the Landtag, St Nicholas' Church and Museum Barberini to the Alte Fahrt arm of the Havel. |
| [Moabit, Friedenau, Walther-Schreiber-Platz and Steglitz](west-v410.md) | Look for the clock gable of Gymnasium Steglitz, the assembly hall of Gymnasium Tiergarten and the curved frontage at the square. Shop details and street furniture extend beyond the eight camera positions. |
| [Spandauer Vorstadt](mitte-v410.md) | The Gipsdreieck, two schools, be smart academy in the Alte Seifenfabrik and the Choriner Höfe. The ambiguous school reference is interpreted as Kastanienbaum-Grundschule. Conflicting retained heights obscure the lower part of its courtyard wing. |
| [Prenzlauer Berg](prenz-v410.md) | Entrances, pavement and facade details in Hagenauer Straße and Sredzkistraße, yards and chimneys at the Kulturbrauerei. |
| [Kreuzberg](kreuz-v410.md) | Walk the four mapped stretches of Forster Straße towards Wiener Straße. Other views include the park, sports facilities and two islands in the pond. |

The five site notes distinguish surveyed geometry and positions from approximations such as mouldings, window subdivisions, shop signs and planting. They include local test methods and dates. The models are exterior studies. Even adjacent survey layers can differ in date or height. Individual shop occupancy, all residential properties, current tree conditions and every park level have not been independently surveyed.

## Loading and continuity

The views specify the required detail and its underlying district or retained core. The additional geometry is attached on demand. Cancelled work cannot attach an unloaded neighbourhood. Its mesh buffers count against the existing city budget and retire with their district. Decoded geometry, compressed source files, GPU memory and transfer size are different measurements.

In a long perspective queue the old upper margin could extend beyond the horizon even when the visible screen ended at the ground. `upperMarginV410.ts` filters this speculative region after the first arrival. It applies only to plans with at least 192 candidates. The test allows a top clip coordinate of 1.04 times homogeneous W, extends each horizontal bound by 512 m and tests the vertical range from −64 m to 512 m. It protects the 3,072 m neighbourhoods of the camera and focus, retains the ordinary side and bottom margins, and does not change the viewport or far plane. Explicit arrivals are requested separately.

At Heiliger See with the 16∶10 desktop camera, 856 of 1,037 candidate districts lie beyond this padded upper plane. Their Drawn file sizes total 52,715,765 of the original 61,703,455 candidate bytes. This is potential work avoided in one selection. Existing caching, budgets and prioritisation could already prevent some transfers. It gives no frame rate or device memory guarantee.

The Luisenplatz view looks down across the fountain and gate. In the first trial its very low angle admitted 3,036 older Berlin district candidates beyond Potsdam. The steeper view admits none of that older Berlin set. The local plaza, Potsdam city surface, gate and regional horizon are separate. The standard view from the other side of the gate is unchanged.

If a frame stalls, district decoding previously ran independently for hundreds of packets. After the first city draw, the queue now checks the renderer frame number. After 32 packets or 6 MiB of new geometry, the pump waits for another draw before starting another ordinary packet. A single packet can cross the threshold. A newly requested destination can pass the gate. The wait is cancellable and the queue is checked again after each yield. This bounds new work between frames without applying a new limit to already visible buildings.

## Reproduction

From `src/app`, run `BERLIN_410_DIAGNOSTICS=1 bun test tests/upper-margin-v410.test.ts` to reproduce the figures and the sweep of 90 camera configurations. The test compares the guard with a separate Three.js frustum. Run `bun test --isolate --max-concurrency 1 tests/*410*.test.ts` for the geometry, source and link checks. The destination tests resolve all links, check the owning districts and test the supplementary detail groups against phone and desktop lenses in both families. Intersection alone cannot establish that a facade is unobstructed.

See [NOTICE](../NOTICE.md) for the open data and survey licences, including © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL 1.0, via Geofabrik, and Geoportal Berlin. The [regional sources](region-v409.md) continue to supply the underlying ground and settlement data.
