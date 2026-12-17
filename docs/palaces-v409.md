# Potsdam palaces, observatory and Alter Markt

The 19 new camera views extend the [Potsdam and Kleinmachnow base
map](potsdamBaseV409.md). The Berlin tour retains its 93 stops.
The Einsteinturm is a solar observatory on the Telegrafenberg. The
URANIA-Planetarium is on Gutenbergstraße. Each has a separate camera
and architectural model.

## Location and accuracy

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
[Geofabrik Brandenburg extract of 16 December 2026](https://download.geofabrik.de/europe/germany/brandenburg/brandenburg-261216.osm.pbf),
SHA-256 `328242b719091dbd6ea58e74afe6cfa90a3ecc0f05f2816147e1ae4d001d2b63`.
The derived map data in `src/app/src/data/palaces*V409.json` are also
available under ODbL 1.0. Positive identifiers denote OSM ways and
negative identifiers denote relations. The local origin of each view
follows the oriented bounding rectangle of its main outline. X and Z
use EPSG 25833 with an origin at 389500 m east and 5820000 m north.
The common display ground height is 3 m.

Mapped geometry establishes locations, orientation, footprints and courtyards.
The models interpret historic elevations, roof pitches, colours, glazing,
ornament and sculpture. Heights without reliable sources are estimates.
The terraces show planted areas, retaining walls and the central path at
the common ground level. The actual hillside gradient is absent.
The models omit photographic textures and interiors.

| Camera view | Geometry and interpretation |
| --- | --- |
| [Schloss Sanssouci](https://www.spsg.de/schloesser-gaerten/objekt/schloss-sanssouci/) | Way 142038726. The two curved roofs 696079137 and 696079138 shelter open colonnades. The central pavilion follows the oval projection 618993201. |
| Weinbergterrassen Sanssouci | Twelve grass plots, six central stair flights each flanked by 14 mapped glazed niches per side, and the Große Fontäne 73108880. The 168 niches determine the wall alignments. The fountain spray is static. |
| [Neues Palais](https://www.spsg.de/schloesser-gaerten/objekt/neues-palais/) | Way 13792205 spans approximately 214 m. The single 10 m height tag omits the drum and dome. Estimated eaves at 18.85 m and summit including the sphere at approximately 55 m. |
| [Heilandskirche Sacrow](https://www.heilandskirche-sacrow.de/?topic=architektur) | Ways 19606386, 1535247287 and 1535247289 provide the outer outline, nave and apse. Five west-facing arcade openings and a surrounding colonnade. The detached bell tower 620666140 stands on platform 189156466. The parish gives its height as 23.80 m. This takes precedence over the OSM estimate of 23 m. |
| [URANIA-Planetarium Potsdam](https://www.urania-planetarium.de/seite/307622/technik.html) | Dome 780224700 sits on the four-storey commercial building 28801904. The operator specifies a diameter of 8 m. The mapped outline, approximately 7.6 m across, determines its location. |
| [Einsteinturm](https://www.aip.de/de/institute/locations/einstein-tower/) | Ways 27139591 and 642814194. The rounded southern end and the northward offset of the dome define the building. Mapped height 20 m. |
| [Alter Markt Potsdam](https://www.nikolaipotsdam.de/gaeste) | Nikolaikirche 28491617 with building parts 383951094–383951112. The parish places the observation platform at 42 m and the cross at 78 m. The overall outline records 77 m. The paved square 19516976 follows outer way 13218356 with a cutout for the 25 m obelisk 203336395. |
| Altes Rathaus Potsdam | Way 28491626 with shaft, drum, dome and gilded Atlas figure. |
| Museum Barberini | Way 244088233 with twin rear wings, a strip of roof glazing and a central projecting colonnade. |
| Stadtschloss Potsdam | Relation 3297507. Courtyard 243912965 opens beneath the reconstructed Fortunaportal. |
| [Schloss Cecilienhof](https://www.spsg.de/schloesser-gaerten/objekt/schloss-cecilienhof/) | Relation 7661 retains five openings, timber framing and clustered brick chimneys. |
| [Historische Mühle Sanssouci](https://www.spsg.de/schloesser-gaerten/objekt/historische-muehle/) | Way 23218347, cap height 25.78 m. Fixed lattice sails, gallery and octagonal base. |
| [Neue Kammern von Sanssouci](https://www.spsg.de/schloesser-gaerten/objekt/neue-kammern-von-sanssouci/) | Way 13791980. Flat roof with a central dome following 799328400. |
| [Bildergalerie Sanssouci](https://www.spsg.de/schloesser-gaerten/objekt/bildergalerie-von-sanssouci/) | Way 40486840. Ridge at 10 m and central dome at approximately 12 m following 696105988. |
| [Schloss Charlottenhof](https://www.spsg.de/schloesser-gaerten/objekt/schloss-charlottenhof/) | Way 13874239 with axial porticoes, pediments and steps. |
| [Orangerieschloss](https://www.spsg.de/schloesser-gaerten/objekt/orangerieschloss/) | Relation 102262 with lateral plant halls, three open courtyards and twin observation towers. |
| [Schloss Babelsberg](https://www.spsg.de/schloesser-gaerten/objekt/schloss-babelsberg/) | Way 22960067. Tower positions follow the mapped building parts of relation 12534380. |
| Französische Kirche Potsdam | Way 28403420 with oval plan, colonnaded front and low dome. |
| Brandenburger Tor Potsdam | Way 50637691. Four groups of piers leave the central arch and two smaller gates open. |

## Memory and existing geometry

The 18 independent sites load their facade and footprint data on demand.
Sacrow uses two existing Wannsee tiles. The function
`prepareSacrowTransferV409` checks the original geometry, lines and
navigation ring. It also checks SHA-256 where WebCrypto is available.
When the data differ, the previous geometry remains visible.
The download retains the unmodified source files.

| Tile | Old church triangles and lines in drawn mode | Native block triangles | New model |
| --- | ---: | ---: | --- |
| outer187--37_19 | 74 and 25 | 79 | Nave, apse, podium and arcades |
| outer187--38_19 | 11 and 4 | 22 | Platform and campanile |

Successful verification hides only the old 14 m block OSM-way-19606386
and its outline. Adjacent steps 1540263350, other buildings and roads
remain intact. Replacement models are released with their respective
tiles. Each building uses at most two draw calls in drawn mode and one
in block mode. Native block mode uses scanline fills to generate cardinal
walls and stepped roofs. Mobile and desktop views use the same plans.

## Reproduction

Run these commands from the repository root with the Geofabrik extract
listed above.

```sh
uv run --no-project --with osmium==4.4.0 --with pyproj --with shapely \
  python scripts/build_palaces_v409.py brandenburg-261216.osm.pbf --exclude /tmp/palaces-exclude.json
uv run --no-project --with pytest python -m pytest -q tests/test_palaces_v409.py
cd src/app
bun test tests/palacesV409.test.ts
```

The exclusion list matches the 19 entries in the
[Potsdam source record](../geo_data/regierungsviertel/potsdamBaseSourcesV409.json).
Tests also check the four original Sacrow packets, camera placement,
tile bounds and separate native geometry.
