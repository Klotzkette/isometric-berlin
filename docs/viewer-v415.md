# Schritt 10 · Gemeinsamer Viewer 1.0.295

[Öffentlicher Viewer](https://klotzkette.github.io/isometric-berlin/?v=1.0.295&lang=de) · [Quellcode](https://github.com/Klotzkette/isometric-berlin/tree/v1.0.295) · [Lokale Pakete](https://github.com/Klotzkette/isometric-berlin/releases/tag/v1.0.295)

## Inhalt

Die [DZ Bank an der Behrenstraße](dz-bank-south-v413.md), die [Pavillons des Fernsehturms und der Gendarmenmarkt](mitte-v414.md), der [Westflügel des Europa-Centers](europa-v414.md), die [Gehege und Tiere beider Zoos](zoos-v414.md) und die [Pflanzungen, Wegränder und Denkmäler im Tiergarten](tiergarten-v414.md) stammen aus demselben Quellstand für Web und Download. Der ergänzende Landschaftsschmuck im Tiergarten gehört weiterhin zur gezeichneten Ansicht und wird erst in Parknähe nachgeladen.

Die [kompakte Ablage der Bezirksdaten](district-backing-v413.md), die [gemeinsamen Fassadendaten](wilhelm-v413.md) und das [serielle Lesen der Desktop-Straßenpakete](roads-v413.md) bleiben erhalten. Es gibt keine zusätzlichen Abrufe bei externen Kartendiensten.

## Auswahl der Ladereihenfolge

Die bisherigen Prüfberichte für [1.0.293](browser-order-v413.md) und [1.0.294](performance-v414.md) dokumentieren Vorversuche. Die jeweils damalige Entscheidung zur Veröffentlichung ist historisch. Bei der 1.0.294-Touchsimulation wechselte die Änderung der Fernbildzeit je nach Testreihenfolge zwischen +39,5 und −2,68 Prozent. Der Versuch mit dem Gesamtpaket trennt den Einfluss der Ladereihenfolge nicht von den übrigen Änderungen oder der unterschiedlichen Rechnerlast.

Die öffentliche Version gibt die zusätzliche [Priorität für entfernte Bodenflächen](aufstieg-v414.md) nur am Desktop frei. Die bewährte Geräteerkennung des Viewers behandelt auch Touchscreens mit angeschlossener Maus als Mobilgerät. Die Auswahl erfolgt einmal bei Anlage der Umgebung und bleibt bei Ortswechseln und während der Kamerafahrt gleich. Die erste Kameraphase, die zugelassenen Kacheln, der Detailumfang, die Auflösung und die Reichweite bleiben erhalten. Auf dem Desktop greift die Priorisierung erst bei mindestens 900 m Abstand und 300 m Höhe. Auch dort können nach einem Kamerasprung noch Details nachladen.

## Nachvollziehbare Kontrollen

Der [Fahrttest](../src/app/tests/public-ascent-v415.test.ts) prüft je zwölf geordnete Paketlisten bei sechs Kamerapositionen einschließlich Rückflug. Die Referenzwerte stammen aus dem unveränderten Planer der öffentlichen Version [2dcd36b4](https://github.com/Klotzkette/isometric-berlin/commit/2dcd36b493824acfaf204aa8f004673844598113) für die Hochformatfahrt und dem Prüfstand [32db2c3d](https://github.com/Klotzkette/isometric-berlin/commit/32db2c3d4ae48f6207ad1f629369f8a12d5c56e4) für die Desktopfahrt. Für jede Bildschirmform vergleicht der Test außerdem bei identischer Kamera den gesamten zugelassenen Paketbestand beider Reihenfolgen. Der [36-Kamera-Test](../src/app/tests/aerial-coverage-v414.test.ts) kontrolliert die Abdeckung mit einem unabhängigen Messraster.

Der [Quellabgleich](../src/app/tests/source-history-v415.test.ts) hält die Unterschiede zum vorigen Prüfstand fest. Die früheren Nachweise und die zugehörigen Git-Stände bleiben erhalten.

Die Tests lassen sich aus `src/app` mit Bun 1.3.10 in einem Checkout mit der vollständigen Vorgeschichte ausführen.

```sh
bun test --isolate --max-concurrency 1 --timeout 120000 tests/*-v415.test.ts tests/*-v414.test.ts tests/source-history-v413.test.ts
```
