# Tankstellen, Bus- und Straßenbahnhöfe in Berlin

## Daten und Abgrenzung

Als Grundlage dient der [Berliner Geofabrik-Auszug vom 15.12.2026](https://download.geofabrik.de/europe/germany/berlin/berlin-261215.osm.pbf), © OpenStreetMap-Mitwirkende, [ODbL 1.0](https://www.openstreetmap.org/copyright). Stadtkontur aus Relation 62422, Projektion EPSG:25833. Der Abgleich mit den vorhandenen Gebäuden verwendet die beiden ausgelieferten Navigationsvarianten von `surrounding-berlin-v159` einschließlich der Gebäudedaten des Geoportals Berlin (dl-de/zero-2-0).

Im Auszug berühren 292 Objekte mit `amenity=fuel` Berlin. Das sind kartierte Einträge, keine aktuelle Betriebszählung. Der Abgleich mit `fuel-v351-dispositions.json.gz` lässt 13 ältere Darstellungen und 64 V351-Dächer beim bisherigen Modell. Für die übrigen 215 Einträge gilt folgende Aufteilung.

| Typ | Zahl | Darstellung |
|---|---:|---|
| open | 80 | Offenes Schutzdach mit kartiertem Grundriss und insgesamt 284 angenäherten Zapfinseln. Bei zwei engen Dächern nur Stützen. |
| fascia | 62 | Farbig gefasste Dachkante auf der vorhandenen Geometrie, ohne zweiten Baukörper. |
| locator | 73 | Kleines Zapfsäulensymbol am kartierten Standort. Ein verlässlicher Dachumriss fehlt oder die Zuordnung ist mehrdeutig. |

Ein Dach erfordert ein OSM-Dachpolygon mit räumlicher Überdeckung oder zusätzlichen Indizien aus den kartierten Zufahrten. Die Zuordnung bleibt eine Näherung. Die farbigen Bänder greifen teils die in der Karte verzeichnete Marke auf. Öffnungszeiten, Preise und Betreiberwechsel werden nicht dargestellt.

## Betriebshöfe

Zwölf kartierte Flächen umfassen Bus- und Straßenbahnstandorte einschließlich des kombinierten Standorts Lichtenberg, des historischen Straßenbahnhofs Niederschönhausen und der Busabstellung am Sportforum. Die 297 Gleisabschnitte folgen beschnittenen OSM-Linien. Die Modellierung ergänzt 35 Hallen bzw. Nebengebäude, übernimmt vorhandene Gebäudekonturen für Fassadendetails und berücksichtigt 47 kartierte Grünflächen. Die 78 Busse und 28 Bahnen sind unbewegte Staffage. Sie stehen auf rechnerisch freien Hofflächen bzw. auf Gleisen. Es werden weder reale Fahrzeugpositionen noch tatsächliche Belegung, Betriebszustand oder Vollständigkeit des BVG-Netzes behauptet. Dachlaternen, Tore, Fenster, Lackierungen und nicht belegte Höhen sind gestalterische Näherungen. Alle Ergänzungen verwenden die regionale Darstellungsebene bei Y = 3 m. Lokale Geländeunterschiede können zu Abweichungen führen.

## Nachvollziehen

`geo_data/regierungsviertel/mobility-v406.json` enthält die Zuordnung jeder OSM-ID zu ihrer Darstellung. Die Laufzeit lädt die Geometriebeschreibungen für West, Ost und Betriebshöfe bei Bedarf. Aus 114 regionalen Einträgen entstehen höchstens zwei Meshes pro geladenem Eintrag. Direktansichten gibt es für die zwölf Höfe und acht ausgewählte Tankstellen.

```sh
uv run --no-project --with pyproj==3.8.0 --with osmium==4.4.0 --with shapely==2.2.0 python scripts/build_mobility_v406.py /pfad/berlin-261215.osm.pbf
cd src/app
bun test --isolate tests/mobility-v406.test.ts
```

Der Generator prüft die SHA-256-Prüfsumme des Auszugs. Die Tests laden alle Einträge in beiden Modi, prüfen Ortsverweise, Eigentümerschaft, Dachfreiheit und räumliche Grenzen sowie Abbruch und Freigabe.
