# Schritt 10 · v414 · Zoo Berlin und Tierpark Friedrichsfelde

Die Szenen stellen Gehege und typische Tiere dar. Individuenzahlen, Körpermaße, Bewegung, Bepflanzung, Klettergerät und Ruheplätze sind modelliert. Diese Angaben belegen weder den aktuellen Tierbestand noch den exakten Standort einer Einrichtung im Gehege. Vermessene Gebäude, Bodenflächen, Navigation und die vorhandenen Tierwege bleiben erhalten.

| Ort | Basis und Darstellung | Blickziel x, y, z in Metern |
| --- | --- | --- |
| Zoo · Schimpansen | [OSM 18442285](https://www.openstreetmap.org/way/18442285) und [Zoo Berlin](https://www.zoo-berlin.de/de/zoo-erleben/tiere-erlebniswelten/asiatischer-elefant-1). Zwei bisherige Tiere auf denselben Wegen. Neue Silhouette im Knöchelgang, Schultern, gebeugte Hinterbeine, Fingerballen, Ohren, Brauen und Schnauze. Kletteranlage mit Podest, Quer- und Strickleiter. | −2340, 6.1, 1350.5 |
| Zoo · Rote Riesenkängurus | [OSM 551946070](https://www.openstreetmap.org/way/551946070) und [Zoo Berlin](https://www.zoo-berlin.de/de/zoo-erleben/tiere-erlebniswelten/rotes-riesenkaenguru). Zwei Größen, rotes Fell, heller Bauch, gestufter Stützschwanz, große Hinterläufe und dunkle Ohrspitzen. | −1779, 6, 1089 |
| Zoo · Ameisenbären | [OSM 18440288](https://www.openstreetmap.org/way/18440288) nennt Ameisenbären und enthält einen offenen Hinweis zur Art. Die Figur orientiert sich illustrativ am Großen Ameisenbären mit buschigem Schwanz, schräger Brustzeichnung und Röhrenschnauze. Die Art vor Ort ist unbestätigt. Hohler Stamm und Gräser im Innenbereich. | −1942.8, 5.75, 1084.5 |
| Tierpark · Gelbfuß-Felsenkängurus | [OSM 39980131](https://www.openstreetmap.org/way/39980131) und [Tierpark Berlin](https://www.tierpark-berlin.de/de/tierpark-erleben/tiere-erlebniswelten/gelbfuss-felsenkaenguru). Zwei deutlich kleinere Tiere mit gelben Läufen, gestreiftem Schwanz und Flankenstreifen an gestuften Felsen. | 10699.5, 3.54, 1886 |

## Daten und Prüfung

Die drei zusätzlichen Gehegepolygone in `src/app/tests/fixtures/zooEnclosuresV414.json` stammen aus dem [Geofabrik-Auszug Berlin](https://download.geofabrik.de/europe/germany/berlin.html), Datenstand 20.12.2026 21:21:20 UTC laut PBF-Header. © [OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). SHA-256 der Eingabe `690a215b637dfee2705151c68edcb2ea79e934aae5a955e5999231de3ff5ef1d`. Umrechnung der Wegknoten nach EPSG:25833, x = E − 389500, z = 5820000 − N, auf Millimeter gerundet. Die Originaldaten der Betreiber dienen nur zur inhaltlichen Kontrolle. Die Testdatei wird im Viewer nicht geladen.

Die fünf neuen Figuren verwenden die vorhandene Uhr und Frustum-Prüfung je Tierstandort mit maximal 10 Aktualisierungen pro Sekunde. Kängurus bewegen beide Füße im gemeinsamen Höhenrhythmus, der Ameisenbär nutzt die gegengleiche Beinansteuerung. Die Ansichten haben getrennte Geometrien und identische Routen. Es gibt keine zusätzlichen Timer, Texturen oder periodischen Netzanfragen. Die Details hängen am Lebenszyklus dreier bereits gestreamter Kacheln. Bei gleichzeitiger Belegung aller drei Kacheln entstehen fünf zusätzliche Meshes. Die von `attachWorldSpaceDetail` gezählten Geometrie- und Instanzpuffer dieser Ergänzungen umfassen 117 332 Byte gezeichnet und 29 308 Byte nativ. Diese Werte betreffen ausschließlich die neuen Kachelgruppen. Sie enthalten keine JS-Objekte, Ausgangskopien für Animation, Treiberspeicher oder die Änderung des bisherigen Schimpansenmodells.

Aus `src/app` mit Bun ausführen.

```sh
bun test --isolate --max-concurrency 1 --timeout 600000 tests/zoo-habitats-v414.test.ts tests/zoo-animal-shapes-v282.test.ts tests/zoo-animal-scene-v282.test.ts tests/zoo-west-v379.test.ts tests/tierpark-east-v379.test.ts
```

Der Zusatztest prüft je Tier 128 Positionen im Gehege einschließlich Körperradius und Reserve zwischen den Stichproben. Er überprüft außerdem verbundene konvexe Körperteile an der Startpose, reproduzierbare Bewegungen, doppelte Montage, Freigabe und das Pufferbudget.
