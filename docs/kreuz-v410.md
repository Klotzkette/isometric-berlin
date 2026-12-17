# Forster Straße, Wiener Straße und Görlitzer Park

Die sechs neuen Orte zeigen die Forster Straße aus der Höhe und unter den Bäumen, die Einmündung an der Wiener Straße, die Sportfelder im Görlitzer Park, den Sportplatz Wiener Straße und den Parkteich. Die Kamera am Teich blickt über beide Inseln. Für den Einstieg müssen die jeweilige Bodenparzelle und ihre Zusatzgeometrie bereit sein.

## Geometrie und Grenzen

* Der Straßenzug folgt allen vier OSM-Abschnitten der Forster Straße (4494996, 30829938, 858177673, 858177674). Das 19-m-Band um die Mittelachse schneidet die amtlichen Gehweg-, Stellplatz-, Überfahrts-, Grünflächen- und Baumscheibenpolygone an den vorhandenen Gebäude- und Gewässergrenzen. Die gezeichnete Darstellung verwendet zusätzlich die Bordsteinlinien. Die Fahrbahn und bisherige Details wie Ladeneinbauten bleiben erhalten.
* 87 vorhandene Straßenfassaden erhalten Brüstungen, Stürze, Fensterteilungen und Gesimse. Die Profile übernehmen Fensterachsen und Aussparungen der v188-Wanddaten. Im Blockmodus werden auch geeignete kurze, bislang fensterlose Teilwände der Forster Straße mit aufgemessener Basis und Höhe des vorhandenen Modells verwendet. Oberflächenfarben und die handwerklichen Details sind gestalterische Annäherungen.
* Der Parkumring stammt von OSM-Weg 15740772. Angaben zum Belag verfeinern die vorhandenen Wege. Sportplatz 55503803 und Sprintbahn 55503807 behalten ihre kartierte Ausrichtung. Die westliche Gruppe umfasst Basketball, Fußball, Beachvolleyball und eine Skateanlage. Tore, Linien, Leuchten, Pflanzungen und Spielgeräte sind modelliert. Ihre Ausgestaltung und die genauen Einzelmaße sind nicht vermessen.
* Der geschlossene Parkteich nutzt seinen vorhandenen Uferverlauf einschließlich der beiden Inseln. Sein sichtbarer Wasserspiegel liegt 37 cm unter der ebenen Modellfläche, mit einem flachen Farbübergang am Rand. Die Geländehöhe ist ein Darstellungswert. Das Bodenprofil der zentralen Senke bleibt vereinfacht. Die Kollisionsflächen des Gewässers bleiben unverändert.
* Der Baumbestand umfasst die im Abfragefenster liegenden Park- und Straßenbäume der ausgewählten Straßen und Anlagen. Position, Höhe und Kronenbreite kommen aus dem Baumkataster. Bei fehlenden Maßen setzt der Generator 9 m Höhe oder eine von der Höhe abgeleitete Kronenbreite an. Standorte in Gebäuden oder im Wasser und Anlagenbäume auf Fahrwegen entfallen je nach vorhandener Geometrie. Sträucher werden innerhalb kartierter Gebüschflächen verteilt.

| Inhalt | Gezeichnet | Blockmodus |
|---|---:|---:|
| Baumstandorte | 1.791 | 1.781 |
| Fassadenabschnitte | 87 | 292 |
| Sportflächen und Laufbahnen | 8 | 8 |
| Leuchten | 91 | 91 |
| Dreiecke bzw. rechteckige Bodenstreifen | 8.464 | 23.294 |
| Datenmenge aller vier JSON-Dateien in Byte | 247.980 | 372.688 |

Pro Gebiet und Darstellungsfamilie lädt der Viewer eine komprimierte Datei. Pro Gebiet werden höchstens vier Geometriegruppen gezeichnet, im Blockmodus zwei. Die Tages- und Nachtmaterialien verwenden dieselbe Geometrie. Die Prüfdaten gehören nicht zum Startpaket.

## Quellen und Nachbau

Der [Nachweis](kreuz-v410.json) enthält die Prüfsummen der sortierten Quelldaten, Baumkennungen samt Koordinaten und ursprünglichen Maßen, Gebäude-IDs und die verwendeten zusätzlichen OSM-Objekte.

* Geoportal Berlin, [Baumbestand](https://gdi.berlin.de/services/wfs/baumbestand) und [Straßenbefahrung Berlin 2014/15](https://gdi.berlin.de/services/wfs/strassenbefahrung), [Datenlizenz Deutschland – Zero 2.0](https://www.govdata.de/dl-de/zero-2-0). Abfrage am 17.12.2026 in EPSG:25833. Die dynamischen Dienste können sich ändern. Die Straßenbefahrung bildet den damaligen Bestand ab.
* © [OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright), ODbL 1.0, [Geofabrik Berlin](https://download.geofabrik.de/europe/germany/berlin.html), Berlin-Auszug vom 15.12.2026. Das Skript prüft die SHA-256-Summe vor der Extraktion.
* Aus dem Projekt stammen die Grundgeometrie v159/v182, die Navigationspolygone und die Fassadennachweise v188. Die Ausgabe bleibt relativ zum bisherigen Bezugspunkt 389500 / 5820000.

```sh
uv run --no-project --with osmium==4.4.0 --with pyproj==3.8.0 --with shapely==2.2.0 --with numpy==2.3.5 python scripts/build_kreuz_v410.py /tmp/kreuz410 /path/to/berlin-261215.osm.pbf
uv run --no-project python -m unittest discover -s tests -p test_kreuz_v410.py
cd src/app
bun test tests/kreuz-v410.test.ts
```

Der erste Aufruf legt die Rohdaten im angegebenen Arbeitsverzeichnis ab. Erneute Aufrufe verwenden diesen Stand. Vor dem Vergleich mit späteren WFS-Abfragen die Prüfsummen kontrollieren.
