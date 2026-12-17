# US-Botschaft am Pariser Platz 2, Fassaden zum Mahnmal und zur Ebertstraße

Der Blick vom Denkmal für die ermordeten Juden Europas trifft auf die
Behrenstraße. Dort steht vor dem zurückgesetzten Bürotrakt ein niedriger
Baukörper mit einer verglasten Ecke. Die neue Geometrie in
`src/app/src/UsEmbassyV412.ts` bildet diese Staffelung ab. Auf der Westseite
verbindet ein metallisch gefasster Abschnitt die beiden unterschiedlich hohen
Flügel. Der bestehende Eingang am Pariser Platz, die Flagge, alle Gebäudekörper
und der offene Hof bleiben erhalten. Die gemeinsame Wand an der DZ Bank erhält
keine zusätzlichen Fenster.

## Lage und Maße

Das [Berliner LoD2-Gebäudemodell, Kachel 389/5819](https://gdi.berlin.de/data/a_lod2/atom/LoD2_389_5819.zip)
enthält im Objekt `DEBE01YYK00000k5` die „Botschaft der Vereinigten Staaten
von Amerika“. Der Abgleich erfolgte mit der CityGML-Datei
`LoD2_33_389_5819_1_BE.xml` und dem bereits im Projekt enthaltenen
`public/mesh/regierungsviertel/lod2-prisms.json`. Die Kurzkennungen in der
Tabelle bezeichnen die vorhandenen Gebäudeteile. Die Koordinaten sind auf
Dezimeter gerundete Werte im Koordinatensystem des Viewers. X wächst nach
Osten, Z nach Süden. Y bezeichnet die Höhe im Modell.

| Abschnitt | Kennung | Kante von X/Z bis X/Z in m | Oberkante Y in m |
| --- | --- | --- | ---: |
| Ecke Ebertstraße / Behrenstraße, Glasfront | `c4Gx61vn` | 427,2 / 462,7 bis 436,9 / 461,9 | 15,2 |
| Niedriger Sockel an der Behrenstraße | `G8LXlg4U` | 440,9 / 462,2 bis 468,5 / 459,9 | 12,6 |
| Südlicher Bürotrakt, Westteil | `Hq6phC2X` | 434,4 / 455,7 bis 450,9 / 454,2 | 29,9 |
| Südlicher Bürotrakt, Ostteil | `PNUhJerP` | 450,9 / 454,2 bis 482,4 / 451,5 | 28,6 |
| Ebertstraße, Nordteil | `w8t9x8kK` | 437,5 / 363,5 bis 432,9 / 408,4 | 25,6 |
| Ebertstraße, Verbindung | `gwbsZDSx` | 432,9 / 408,4 bis 431,7 / 420,0 | 30,8 |
| Ebertstraße, Südteil | `4aJGkr11` | 431,7 / 420,0 bis 428,8 / 447,3 | 31,9 |

Der runde Dachaufbau folgt den 16 Kanten des Teils `31A6nJMu` bis Y = 35,3 m.
Die Verkleidungen an Pult- und Satteldächern enden an den im Viewer berechneten
Traufen. Für Minecraft sind die belegten Flächen von `minecraft-voxels.json`
maßgeblich. Beispielsweise springt der obere Südflügel im Viermeterraster bei
X = 452 m von Z = 456 m auf Z = 452 m zurück.

## Bildquellen und Grenzen der Genauigkeit

- [Jörg Zägel, US-Botschaft an der Ecke Ebertstraße und Behrenstraße, 2. April 2011](https://commons.wikimedia.org/wiki/File:Berlin,_Mitte,_Ebertstrasse,_US-Botschaft.jpg),
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Die
  Südwestansicht zeigt die helle horizontale Steingliederung, geteilte Fenster,
  Sonnenschutz, den dunklen Glaseckbau, das Vordach und die metallische
  Dachrundung.
- [Moore Ruble Yudell, United States Embassy, Berlin](https://www.moorerubleyudell.com/project/united-states-embassy-berlin/).
  Die Außen- und Hofaufnahmen ergänzen die Ansicht entlang der Ebertstraße
  sowie die Einteilung der Verglasung und die Farbwahl.

Die Fotos dienen nur als externe Referenz. Der Viewer lädt keine Fotos.
Fensterzahl, Geschossteilung, Materialfarben, Rahmenbreiten, Vordachtiefen
und die weniger einsehbaren Hoffassaden sind gestalterische Näherungen.
Die dargestellten Laibungen entstehen durch vorstehende Pfeiler und Brüstungen
vor einer tiefer liegenden Glasfläche. Die vorhandenen Wände bleiben geschlossen.

## Prüfung und Aufwand

`src/app/tests/us-embassy-v412.test.ts` prüft die Sicht auf Fenster, Pfeiler
und Sonnenschutz über Strahlen von Süden und Westen sowie die Lage vor den
belegten Minecraft-Blöcken. Die Tests sichern zusätzlich die orthogonale
Blockgeometrie, Farbpalette, Tag- und Nachtmaterialien und den Speicherrahmen.

Pro aktiver Geometrievariante kommt ein statischer, texturfreier Zeichenaufruf
hinzu. Die gezeichnete Variante hat 1.387 Instanzen mit 106.060 Byte, die
Blockvariante 1.585 Instanzen mit 121.108 Byte. Darin enthalten sind die
Instanzmatrizen, Farben und die Geometriepuffer des Einheitswürfels. Für Touch
und Desktop wird dieselbe Detaillierung verwendet.
