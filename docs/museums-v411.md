# Five Museumsinsel façades · v411

The five exterior views use the original museum footprints in the Berlin
release, each with a separate local owner. They leave the 93-stop route,
survey records, walkable surfaces, altar, neighbouring museums, James-Simon-
Galerie and Museumskolonnaden in their existing owners.

## Geometry and evidence

The [evidence register](museums-v411.json) gives source hashes, parent IDs and
external image references. The measurements are those already recorded in
[the triad survey](museum-triad-refinement.md),
[Dom and Altes Museum](dom-altes-museum-refinement.md) and
[the island detail register](museums-v147.md). The geometry files are
`museumTriadSource.json`, `domAltesMuseumSource.json` and
`spreeRecognitionSource.json` in the viewer sources. The generator samples
the display adjustments of those exact owners, including the open portico and
the two dome profiles. The coordinates retain metres in the viewer frame.
No extra city prism, generic footprint or permanent duplicate shell is added.

The following photographs were inspected as visual references. Colours,
materials, joint spacing, moulding sizes, relief and sculpture are procedural
interpretations. Photographs stay outside the viewer and the repository.

* **Altes Museum · Säulenhalle** follows the two levels of framed red fields
  behind the eighteen Ionic shafts, with a much darker transomed centre,
  warm metal accents, stair noses, cornice profiles and folded eagle wings.
  The two bronze horse groups use their existing anchors and poses, even
  during the simpler opening silhouette. See
  [Ansgar Koreng, CC BY 4.0](https://commons.wikimedia.org/wiki/File:Altes_Museum,_Berlin-Mitte,_170117,_ako.jpg).
* **Alte Nationalgalerie · Freitreppe** keeps the two stair flights open.
  Cheek cladding follows each rise. The gate gains concentric archivolts,
  the landing gains urns, a moulded pedestal and a more articulated equestrian
  silhouette. The high portico has a deeper cornice, richer capitals,
  relief panels and colour breaks around the recessed door.
  [Bahnfrend, front](https://commons.wikimedia.org/wiki/File:Alte_Nationalgalerie,_2024_(01).jpg)
  and [side](https://commons.wikimedia.org/wiki/File:Alte_Nationalgalerie,_2024_(02).jpg),
  both CC BY-SA 4.0.
* **Neues Museum · Treppenhalle** looks at the exterior of the staircase
  hall. Both three-bay risalits have individual panes, dark crossbars, stone
  capitals, stepped sill and lintel courses, projecting teeth and a relief
  following the slope. The other windows reuse pane centres and orientations
  from the existing geometry. See
  [HerrAdams, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Berlin,_Neues_Museum_2014-07_(1).jpg)
  and [the side elevation](https://commons.wikimedia.org/wiki/File:Neues_Museum_Berlin.jpg).
* **Pergamonmuseum · Nordflügel** presents one of the two enriched Ionic
  pavilion fronts. Both have five subdivided casements below blind fan
  recesses, sills on brackets, keystones, shaft joints, capitals and a
  central pediment field. The recorded pitched end walls constrain the
  upper courses. The largely blind main hall, ongoing construction exclusions
  and reversible altar view are preserved. See
  [HerrAdams, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Berlin,_Pergamonmuseum_2014-07.jpg).
* **Bode-Museum · Monbijoubrücke** follows the curved entrance at the tip of
  the island. Each of eleven axes has distinct upper surrounds, radial
  lower glazing, a baluster rhythm and visible cornice layers. Both dome
  drums have divided openings and meridian seams. The original lettering
  remains partly occluded by capitals from some low angles.
  [Till Niermann, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Bode-Museum_front_detail.jpg).

## Loading, limits and checks

In `src/app`, run `bun scripts/build-museums-v411.ts` to reproduce the five
compressed opening supports and the shared window and dome control records.
The six generated JSON files total 58,747 bytes on disk. A warm entry skips
the corresponding opening packet. A cold entry renders an architectural
subset until the full city is attached. Its temporary group then stays
hidden until rollback or eviction. A separate parent marker hides both
parts of the Pergamon exterior during the altar reveal. Block mode uses
cardinal surface strips, with separate sampling for domes. The opening
version is a simplified representation. Full source geometry, including the
inscriptions and finer sculpture, continues to come from the normal city.

| Combined incremental geometry for five simultaneously resident owners | Drawn | Native |
| --- | ---: | ---: |
| Warm, detail only | 377,716 B | 888,544 B |
| All cold supports plus detail | 868,052 B | 2,239,700 B |
| Largest single cold owner | 304,972 B | 613,012 B |
| Permanent batches per museum | 2 | 1 |

These are measured typed-array totals. They exclude the older city,
temporary decoder allocations, JavaScript objects and driver overhead.
They do not measure browser startup or memory pressure on an iPhone.

Run `bun test tests/museums-v411.test.ts` from `src/app`. The test covers
cancellation, direction and target bounds, finite transforms, exact buffer
accounting, cold and warm geometry equivalence for permanent detail, handover,
rollback, the Pergamon marker and disposal. Local Chromium/SwiftShader checks
compared the base model, streamed arrival and combined museum geometry. The
combined scene included the previous three museum builders, James-Simon-
Galerie and Museumskolonnaden. Drawn views were checked at 996 × 654 and
393 × 852, native views at 996 × 654. These were isolated architectural
views with level ground, without the full city, on a desktop browser.
