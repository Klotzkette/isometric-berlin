# Berlin institutions and public monuments, v406

## What the inventory measures

The retained [source profile](../geo_data/regierungsviertel/institutions-v406-source.json.gz)
contains **3,379 location records**. A location can be a campus, a single
building, a tenant or a named work of art. Different institutions can share a
building. One institution can occupy multiple buildings or addresses.
The [geometry report](../geo_data/regierungsviertel/institutions-geometry-v406.json)
records which existing and additional geometry the viewer uses and which
locations have cameras.

| Source group | Locations | Locations linked to a building |
| --- | ---: | ---: |
| Hospitals and named clinics | 87 | 87 |
| Correctional sites | 14 | 14 |
| Current, former and ancillary court buildings | 32 | 32 |
| Gymnasien | 125 | 123 |
| Integrierte Sekundarschulen | 133 | 127 |
| Primary schools | 510 | 490 |
| Other secondary and combined schools | 71 | 68 |
| Other mapped schools | 395 | 356 |
| Music schools | 136 | 129 |
| Christian worship sites and chapels | 852 | 835 |
| Jewish worship sites classified as synagogues | 7 | 7 |
| Muslim worship sites | 68 | 67 |
| Buddhist sites | 19 | 17 |
| Other or unspecified religious sites | 59 | 53 |
| Named monuments and public artwork | 871 | 6 |

The 929 official Berlin school codes appear on 906 site records. The first
official school type determines the display category at a shared campus.
Each contributing code and type remains in the source profile. The secondary
school grouping includes Gemeinschaftsschulen and schools retaining historical
names. Facilities without precise type information stay in the broader school
category. A school or place of worship in a shared building can be a single
tenant. The source includes some small clinics alongside acute-care hospitals.
Correctional hospital sites are counted with hospitals when the mapped prison
name explicitly identifies a hospital. This is an architectural inventory with
snapshot dates, shared uses and some unnamed sites. A register of all currently
operating providers would need independent verification.

## Sources and spatial matching

- [Geofabrik Berlin extract](https://download.geofabrik.de/europe/germany/berlin/)
  from [OpenStreetMap](https://www.openstreetmap.org/copyright), © OpenStreetMap
  contributors, ODbL 1.0. The PBF replication timestamp is
  `2026-12-15T21:21:14Z`. The SHA-256 digest is
  `057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1`.
  The download site rotates the latest extract. The retained derived profile
  lets rebuilds use this release even after the original snapshot rolls off.
- Geoportal Berlin [ALKIS state boundary](berlin-boundaries-v200.md) and
  [2026/27 school inventory](public-institutions-v326.md), dl-de/zero-2-0.
  The source files are `berlin-boundaries-v200-source.json.gz` and
  `public-institutions-v326-inventory.json.gz` in `geo_data/regierungsviertel`.
  The extractor checks both digests before use.
- [Official school directory](https://bildung.berlin.de/Schulverzeichnis/index.aspx)
  and [court directory](https://www.berlin.de/gerichte/die-gerichte/) as
  retained for v326. The [district court ledger](district-courts-v229.md)
  distinguishes court annexes and archives, including the Zollspeicher.
  The [Jewish Museum Berlin](https://www.jmberlin.de/der-barocke-altbau) occupies the
  historical Kollegienhaus. The former court in Freiheit 16 retains its
  current district administration label and OSM historical name. The display
  groups courts sharing the Kammergericht at Elßholzstraße.

The two-pass parser projects complete OSM multipolygons into EPSG:25833,
then translates them into viewer coordinates. X is easting minus 389500 and Z
is 5820000 minus northing. Repeated closing points are omitted, all intermediate
vertices and courtyard rings remain, and coordinates are rounded to the nearest
millimetre. Numerical storage precision does not establish survey accuracy.
The official main-site points use the existing viewer projection. The smallest
mapped school area covering a main-site point receives its code. Other main-site
points remain independent.

A building belongs to a site when it is the source object, contains its
point or has at least 95 percent of its area inside the campus. Outbuildings
such as garages, sheds and service structures, unbuilt works and footprints
under 10 square metres are excluded. A point outside a polygon cannot claim
it by proximity. Point-only uses in mixed buildings carry a shared-use flag.
Same-use observations on a common building can be consolidated when names
agree or the secondary observation is anonymous. The original source IDs
remain available. The 5,620 building links identify 5,428 distinct exterior
outlines. The 954 mapped grounds have 14 additional polygon parts. Together
the 6,588 linked polygons passed validity and positive-area checks.

Site IDs begin with n, w or r for OSM nodes, ways and relations. The s prefix
marks independent official school points. Multipart exterior IDs may have an
ordinal suffix. A zero height marks a missing measurement. Model estimates
and official LoD2 sheets are accounted separately in the geometry report.

## Monument selection

The catalogue of 871 names is an input for matching. **55 works** have
additional geometry in 45 packets. They comprise 20 busts, 32 steles, two
obelisks and one relief wall. These packets use one mesh each and load their
profiles only for an active packet or a place search. The place camera waits
for the monument and its supporting ground owner.

The generator excludes every matching ID in the existing central street
detail archive, the Kollwitz work, both source points for the
[Oberschöneweide clinker stele](public-monuments-v326.md), complexes,
uncertain types and sites lacking a unique supported surface in both rendering
families. It checks each host asset against the manifest SHA-256, verifies
ground coverage outside water and building polygons and samples the actual
mesh triangles at the point. Separate drawn and native ground levels remain
in the bank. Monument placement adds no terrain. Existing burial grounds,
major memorial ensembles and the Virchow monument retain separate ownership.

The following [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing)
facts are CC0. The part qualifiers distinguish the bust from the pedestal.

| Work | Evidence used |
| --- | --- |
| [Erich Weinert](https://www.wikidata.org/wiki/Q107399915) | Bust height and width 0.65 × 0.60 m, pedestal 1.50 × 0.38 m |
| [Gerhart Hauptmann](https://www.wikidata.org/wiki/Q110824899) | Bust 0.45 m high on a 1.60 m pedestal |
| [Children in road traffic](https://www.wikidata.org/wiki/Q107232747) | Stele height 3.70 m |
| [Feuerwehrdenkmal](https://www.wikidata.org/wiki/Q113304996) | Relief wall, 1.80 m high and 5 m wide |
| [Cyclists' memorial](https://www.wikidata.org/wiki/Q109608030) | Stele classification |
| [Preußensäule](https://www.wikidata.org/wiki/Q2109151) | Sandstone |

The generator prioritises documented heights and mapped material tags.
Other dimensions, colours and cardinal orientations are illustrative.
The drawn busts use faceted silhouettes. Native construction uses stepped
cardinal sections. Individual likenesses, relief scenes and inscriptions
remain outside these schematic models.

## Reproduction

Use Python 3.12 from the repository root. The following rebuild starts with the
retained profile and requires the complete existing city packets.

```sh
gzip -dc geo_data/regierungsviertel/institutions-v406-source.json.gz > /tmp/berlin286sites.json
uv run --no-project --with pyproj==3.8.0 --with shapely==2.2.0 --with numpy==2.3.5 \
  python scripts/build_monuments_v406.py /tmp/berlin286sites.json
```

The raw JSON is also the input to the institution selection and packing scripts.
Its SHA-256 digest is
`e285a6e87ea4036841e69d901d911ac6b6bc00d622d0a238b29c4c2dbe112b58`.
With the matching source extract, the full two-pass replay produced the same
bytes. The optional archive flag writes gzip at level 9 with a zero timestamp.

```sh
uv run --no-project --with pyproj==3.8.0 --with shapely==2.2.0 --with numpy==2.3.5 --with osmium==4.4.0 \
  python scripts/build_institutions_v406.py /path/to/berlin.osm.pbf /tmp/replay-v406.json \
  --archive /tmp/replay-v406.json.gz
cmp /tmp/berlin286sites.json /tmp/replay-v406.json
uv run --no-project --with shapely --with pytest python -m pytest -q tests/test_institutions_v406.py
cd src/app
bun test tests/monuments-v406.test.ts
```
## Buildings delivered to the viewer

The point-to-building link above is a source inventory. The stricter render
join considers overlap with the actual buildings already in the scene, including
the central prisms, district packets, dedicated courthouses and health sites.
A shared address never establishes the use of an entire block. Of 2,508
non-monument records, 2,393 have a retained or new body after this join. At
115 sites the data do not establish an unambiguous addition or an existing
match. There is no generic replacement building at those points.

| Category | Matched sites | With at least one additional footprint |
| --- | ---: | ---: |
| Hospitals and clinics | 87 | 39 |
| Correctional sites | 14 | 7 |
| Courts and former sites | 32 | 0 |
| Gymnasien | 123 | 12 |
| Integrierte Sekundarschulen | 127 | 17 |
| Primary | 489 | 54 |
| Other secondary and combined | 68 | 8 |
| Other schools | 355 | 71 |
| Music schools | 129 | 19 |
| Churches and chapels | 826 | 386 |
| Synagogues | 7 | 0 |
| Mosques and prayer rooms | 67 | 19 |
| Buddhist sites | 17 | 2 |
| Other faith sites | 52 | 16 |

Of 5,428 distinct source polygons, 4,240 match prior buildings and 1,054
supply new geometry. The latter yield 1,123 bodies, including 818 with
measured walls and roofs from the [Berlin LoD2 archive](https://gdi.berlin.de/data/a_lod2/atom/)
(Geoportal Berlin, 3D-Gebäudemodelle, dl-de/zero-2-0).
The geometry ledger records all 591 input ZIP digests. Drawn geometry keeps
courts and local roof slopes. The block version uses one-metre footprint cells
and rounded body heights. The other 305 bodies use mapped footprints. Two
have explicit heights and 303 use storeys or type-based height estimates.
The survey is not an exhaustive directory of active operators or tenants.

Horizontal locations use ETRS89 / UTM zone 33N. Each new detail packet uses
centimetres relative to its local origin with millimetre precision. Heights are relative to the selected
building base, on the viewer's display ground. Courtyards and original
navigation rings remain open. On the existing Havelklinik footprint the
retained pavilion is subtracted before filling the remaining area.
Missing ground uses clipped campus polygons or a narrow estimated apron.

Public packet wall and roof colours have separate finish masks, with an
exception for the already authored Köpenick courthouse. These patterns,
window spacing, colour, trim and reflection are interpretations. Prior court,
hospital and correctional site window members receive a glass finish keyed
to the existing glazing paint. No claim is made that every retained building
received a new façade. No interior layout is reconstructed.

The viewer unpacks a building packet only on demand. A district owns its
mesh and navigation together. The 356 packets use 26 geographic modules and
have a maximum decoded JSON size of 421,734 bytes per packet. The 2,144
additional named views use the established link format, with addresses or
site identifiers where necessary. Earlier dedicated views take precedence.

### Replay of the geometry pass

Use the same Berlin LoD2 edition recorded in the ledger. The selector can
read existing ZIPs from the output directory or its sibling named
`preexisting`. It downloads missing files from the public archive. The
upstream edition may change. Use a fresh output directory for each snapshot.

```sh
gzip -dc geo_data/regierungsviertel/institutions-v406-source.json.gz > /tmp/berlin286sites.json
uv run --no-project --with shapely==2.2.0 python scripts/select_institutions_v406.py /tmp/berlin286sites.json /tmp/berlin286lod
uv run --no-project --with shapely==2.2.0 --with numpy python scripts/pack_institutions_v406.py /tmp/berlin286sites.json /tmp/berlin286lod
cd src/app
bun test tests/institutions-v406.test.ts tests/berlin-places-v378.test.ts
```

## Shared ownership correction in v407

The first packing pass only inspected district packets which advertised a
building count. The current join inspects all 3,087 district payloads,
including the separately graded sites. It also reads the independent V405
residential footprint bank. This retains the terraced complex at the
Buddhist House and the housing block at Victor-Klemperer-Kolleg instead of
assigning a second building to their addresses. The best existing building
takes precedence over an extra body. The geometry test reopens every
compressed packet, checks ring validity at final precision and tests every
pair of intersecting additions in both modes with a 0.1 m² tolerance.

The Ziekowstraße instance of Humboldt-Gymnasium receives an OSM ground
extension. Its 231 mapped paths and areas and 49 individual tree locations
are generated by `scripts/build_humboldt_ground_v407.py`. The two nearby sites
of the school stay separate.
