# Fernsicht, Ladezeit und Fassaden in Mitte · 1.0.292

[Webviewer öffnen](https://klotzkette.github.io/isometric-berlin/?v=1.0.292&lang=de&theme=day) · [Messdaten](measurements-v412.json) · [Release mit Browserprüfungen](https://github.com/Klotzkette/isometric-berlin/releases/tag/v1.0.292)

## Welche Fassung lohnt sich auf dem PC?

| Nutzung | Empfehlung |
|---|---|
| Gelegentliche Fahrten | Im Webviewer werden die benötigten Stadtteile nachgeladen. Bereits gespeicherte Pakete können erneut verwendet werden. |
| Häufige Fahrten bei langsamer Verbindung | Das Compact-ZIP im Release enthält alle Stadtdateien. Es spart Übertragungsvolumen und Speicherplatz. Die äußeren Stadtteile benötigen etwas mehr Dekodierarbeit. |
| Häufige Fahrten bei knapper CPU-Leistung | Das Standard-ZIP benötigt mehr Platz und vermeidet den zusätzlichen Dekodierschritt für die Außenbezirke. |

Unter Windows das ZIP ganz entpacken und mit installiertem Python 3 `OPEN-3D-WINDOWS.bat` starten. Das Serverfenster geöffnet lassen. Auf dem Mac heißt der Starter `OPEN-3D-MAC.command`.

**Übertragung.** Auf demselben Linux-Rechner haben wir 14 Anfragen aus dem Start und der Stadterkundung mit maximal vier gleichzeitigen Anfragen verglichen. Vier Durchläufe in wechselnder Reihenfolge, GitHub Pages über den Cloud-Proxy gegen den offiziellen lokalen Starter von 1.0.291. Alle 112 Antworten stimmten paarweise bytegenau überein, auch der angeforderte Dateiausschnitt. Der Median betrug 1,143 s über Pages und 0,148 s lokal. Aus 5,20 MB Webtransfer wurden 10,18 MB Nutzdaten. Der Test umfasst weder den gesamten Start noch das Zeichnen. Ein Wechsel des Hosts allein hilft bei GPU-Wartezeiten nicht.

## Prüfregeln und Ausgangspunkt

Ausgangsstand ist [1.0.291](https://github.com/Klotzkette/isometric-berlin/commit/894747cb5a2a64f92831be55a07c17d5af68ab43). Für jede isolierte Maßnahme zählt der Gewinn in der jeweils untersuchten Phase. Mindestgewinn 3 Prozent, bei Ladeprioritäten zählt die Zeit bis zur vorab festgelegten Bodenabdeckung. Die Einzelgewinne lassen sich nicht addieren. Zeiten aus CPU-, Transport- und Grafiktests sind separat ausgewiesen.

Im Linux-Startprofil mit softwarebasiertem WebGL entfielen von 124,99 Profilsekunden 34,57 s auf Three.js. Der größte einzelne Zeitposten mit 13,63 s war der erste Programmzugriff einschließlich synchroner Treiberabfragen. Das begründet einen eigenen Test, bevor die Übertragung als Ursache für jeden Hänger angenommen wird. Die Zahlen hängen vom Grafiktreiber ab.

| Durchlauf | Gemessener Engpass und isolierter Versuch | Ergebnis und Entscheidung | Nächster Prüfpunkt |
|---|---|---|---|
| 1 | Erste Shader-Nutzung. Fertig verknüpfte Programme vor dem ersten Zeichnen abfragen | Verworfen. Auf dem geprüften Treiber war die Erweiterung für parallele Kompilierung nicht verfügbar. Kein Programm war für den Versuch geeignet. Shaderdiagnose bleibt aktiv. | Vorbereitung der Module |
| 2 | CPU-Zeit für redundante Vite-Vorladehinweise. Bereits statisch erreichbare Importe aus der Liste nehmen | Übernommen. Die isolierte Planung wurde für alle drei Listen schneller. Die geladenen Module bleiben vollständig. | Erneute Netzabfragen |
| 3 | Abgelaufene, inhaltsadressierte Stadtpakete. Lokale HTTP-Kopien mit identischer Versionskennung erneut zulassen | Übernommen. Im Wiederbesuchstest brauchten alle drei Entfernungen weniger Zeit. Das Manifest wird weiter geprüft. Nach Fehlern wird die betroffene Datei neu geholt. | Stillstand der Paketverarbeitung |
| 4 | Erneute Planung bei stehender Kamera und Pausen nach einem Bildwechsel. Gültige Liste wiederverwenden und nach einer Präsentation aufwecken | Übernommen. In neun synthetischen Testpaaren mit 36 Paketen dauerte eine geänderte Ortsanforderung im Median 5,9 statt vorher 79,1 ms. | Übertragung in Serie |
| 5 | Leere Übertragungsplätze für das Umland. Vorhandene zwei Plätze und 4 MiB auch für regionale Dateien nutzen | Übernommen. 22 echte Pakete in der Tagesansicht in 416 statt 1.359 ms, im Blockmodus in 407 statt 1.242 ms. Ein einzelner Dekodierer bleibt für die Veröffentlichung zuständig. | Reihenfolge sichtbarer Flächen |
| 6 | Sichtbare Freiflächen hinter bereits geladenen Details. Bodenstichproben zur Sortierung nutzen | Im 36-Kamera-Modell sinkt die Summe der Zeiten bis 75 Prozent Bodenabdeckung um 23,0 Prozent. Die erste Prioritätsgruppe bleibt geschützt. Die Messung im Browser folgt separat im Release. | Zeit für Geländesuche |
| 7 | CPU-Arbeit an U-Bahn-Zugängen. Unmögliche Schnittkandidaten vor der Dreiecksprüfung aussortieren | Übernommen. Median 881,0 auf 215,2 ms. Die Ergebnisse einschließlich der Reihenfolge waren identisch. | Treiberwartezeit an echter Hardware |

### Getrennte Messungen

| Aufgabe | Nah | Mittel | Fern |
|---|---:|---:|---:|
| JS-Vorladeplanung inklusive Startliste, Median in ms | 18,20 → 11,50 | 13,50 → 9,45 | 17,45 → 14,90 |
| Erneute Anforderung von 2, 6 und 12 Paketen, Median in ms | 61,70 → 10,30 | 122,75 → 27,70 | 266,60 → 39,30 |
| Anfragen beim Wiederbesuch nach Ablauf der Frist | 2 → 0 | 6 → 0 | 12 → 0 |
| Aufträge bis 75 Prozent des sichtbaren Fernbodens, Median | 47,5 → 24 | 100 → 15 | 9 → 9 |
| Simulierte Zeit bis zu dieser Marke, Summe je 12 Kameras in s | 10,038 → 8,274 | 19,656 → 12,642 | 15,708 → 14,028 |

- **Vorladen.** Echter Vite-Helfer aus dem Vorgänger, isoliertes HTML-Dokument in Chromium, 24 Wechselpaare je Liste nach vier Aufwärmpaaren. Frühere statische Abhängigkeiten ausgewertet, Importaufrufe ohne Netz oder Ausführung des Zielmoduls. Eine zweite, stark belastete Fernmessung ergab 92,75 → 88,40 ms einschließlich Startliste. Ihr Konfidenzintervall schloss Gleichstand ein. Beim reinen Aufbau der Fernliste ergab sie 39,95 → 29,50 ms. Diese Zeitangaben sind keine Startzeiten des Viewers.
- **Cache.** Zehn Wechselpaare in Chromium, echte Gzip-Dateien, abgeschlossene Cachefrist, 42 ms kontrollierte Verzögerung je Anfrage, drei gleichzeitig. Der Browser darf Kopien jederzeit verwerfen. Ein kalter Cache profitiert hiervon nicht. Die 6.174 Paketadressen des geprüften Manifests tragen einen SHA-256-Versionsparameter. Es gibt keinen zusätzlichen JavaScript-Speicher für besuchte Stadtteile.
- **Regionale Daten.** Sechs Wechselpaare pro Variante. Die orthografische Ansicht um x = −35.700 m, z = 16.100 m ist 5,6 km breit. Das leere Hauptmanifest trennt den Umlandpfad von den übrigen Berliner Daten. Je Datei oder 206-Ausschnitt wurden 42 ms Wartezeit eingefügt. Gemessen wurde bis zur Übergabe der Geometrie, ohne GPU. Tagesansicht für Paket 1, 12 und 22 mit 51,1 / 663,3 / 1.359,2 ms vorher und 51,5 / 259,8 / 416,0 ms danach. Im Blockmodus 50,8 / 726,6 / 1.241,8 und 54,7 / 248,5 / 406,9 ms. Das erste Paket allein wurde nicht schneller. Sämtliche Geometrie-, Farb- und Instanzdaten und die Veröffentlichungsfolge stimmten bei diesem Test überein.
- **Fernsicht.** Sechs Ziele, zwei Richtungen und drei Abstände von ungefähr 0,3 bis 2,8 km. Das Raster aus 128 × 80 Strahlen bewertet sichtbare Bodenproben ab 1 km außerhalb des Kerns. Gebäude als Sichtblocker sind in dieser Stichprobe nicht enthalten. 17 Kameras erreichten die 75-Prozent-Marke mit weniger Aufträgen, 17 im Gleichstand und zwei mit je einem Auftrag mehr. Im separaten Zeitmodell mit 42 ms pro externer Datei, ursprünglicher Vorladegrenze und ohne Dekodierkosten lagen 16 vorn, 16 gleich und vier hinten. Die reine Fernmedianzeit blieb bei 273 ms. Die Gesamtsumme fiel von 45,402 auf 34,944 s. Die sechs zusätzlich vorgezogenen Kandidaten können nahe Details vorübergehend verzögern.
- **227 Ortsansichten.** Die gleiche Neigung und Entfernung von rund 2,05 km bei den archivierten Blickrichtungen lieferte 454 identische Endmengen für Desktop und Touch. In den ersten 40 Schritten stieg der mittlere Anteil abgedeckter Fernproben der Bezirksmaske von 4,40 auf 22,97 Prozent bei 1.280 × 800 und von 6,28 auf 36,97 Prozent bei 393 × 852. Drei der 348 auswertbaren Ansichten hatten bei Schritt 40 eine geringere Abdeckung. Der Test bewertet Reihenfolge, keine Bildrate.
- **U-Bahn.** 164 echte Zugangspunkte, synthetische Testfläche mit 320.000 Dreiecken und 160.000 instanziierten Quadern. Zehn Wechselpaare nach zwei Aufwärmpaaren. Die 1.576 tragenden Elemente, 1.333 Unterbrechungen, Matrizen, Indizes, Positionen und Höhenproben ergaben den gleichen SHA-256-Wert. Der Test misst eine einzelne Aufbauaufgabe.

## Grafikkontrolle

Die Grenze für die isolierte Bildprüfung ist vollständige Übereinstimmung der RGBA-Daten bei gleicher Kamera und fertig geladener Szene. Die Reihenfolge während des Ladens darf sich ändern. Im übergreifenden Vergleich der veröffentlichten Fassungen wird zusätzlich SSIM ≥ 0,99 für unveränderte, fertig geladene Bildbereiche geprüft. Gewollte neue Architektur ist gesondert zu beurteilen. Ein Vergleich bei noch fehlenden Paketen ist keine Freigabe für Bildqualität.

Gleiche 22 echte Pakete in Chromium mit WebGL über SwiftShader, in drei Ständen der Warteschlange. Die Aufnahmen erfolgten nach der letzten Übergabe bei 560 × 560 Bildpunkten. Vier Richtungen und die erneute Anfahrt der Startposition pro Abstand lieferten identische SHA-256-Werte je Kameraposition über alle drei Stände. Bei 410 / 1.900 / 5.600 m Bildbreite gab es 8 / 16 / 35 Zeichenaufrufe. Je Lauf 254.117 Byte Paketinhalt und 2.003.276 Byte Geometrie. Bei voller Übersicht wurden 934.303 Dreiecke eingereicht. Der letzte Schritt mit regionaler Vorabrufoption reduzierte die Zeit zwischen dem Start der vorbereiteten Paketszene und der letzten Übergabe von 1.894 auf 1.457 ms. Die erste Bildeinreichung lag bei 333 und 376 ms. Die lokale Maschine war durch parallele Prüfungen stark belastet. Die Zeiten dieses Einzelvergleichs sind keine belastbare PC-Prognose.

Der vollständige Vergleich mit Windows und macOS einschließlich Start, Kamerawechsel, Bildintervallen, Speicher und Übertragungen gehört zum [Prüfbericht des Release](https://github.com/Klotzkette/isometric-berlin/releases/tag/v1.0.292). Die Messwerte stammen aus virtuellen Umgebungen. Sie geben weder die physische GPU-Belegung noch die Stabilität eines echten iPhones an.

### Bildzeiten mit 1.000 Einzelbildern pro Messpunkt

Für die langen Bildzeitreihen wurde die unveränderte Horizontschicht der oben beschriebenen Szene separat gezeichnet. Der vollständige Test mit allen 22 Paketen dient dem Bildvergleich. Fünf synchronisierte Zeiten dort erlauben keine aussagekräftige Berechnung der langsamsten 0,1 Prozent. Auf der isolierten Bodenschicht folgen je 1.000 Bilder einer festen Kamerabahn, mit einer synchronen WebGL-Pixelabfrage je Bild bei 256 × 256 Pixeln nach zwölf Aufwärmbildern. Die vier Prüfbilder plus Wiederholung wurden separat bei 560 × 560 aufgenommen.

Die Spalten für langsame Bilder enthalten die mittlere Dauer der zehn langsamsten Bilder und die Dauer des langsamsten Einzelbilds, jeweils in ms. Die zugehörigen niedrigen Bildraten ergeben sich aus 1.000 geteilt durch diese Werte. Der Speicherwert ist der höchste abgetastete JavaScript-Heap des Tests in MB. Er enthält die geladene Gesamtszene. In der Spalte für das erste Bild steht die Zeit bis zur ersten synchronen Zeichnung der jeweiligen Kamera auf der bereits geladenen Szene.

| Variante | Blick | Erstes Bild ms | Mittel ms | 1 % ms | 0,1 % ms | Heap MB | Zeichenaufrufe |
|---|---|---:|---:|---:|---:|---:|---:|
| Bisherige Warteschlange | Nah | 86,2 | 20,65 | 330,77 | 566,0 | 209,1 | 4 |
| Bisherige Warteschlange | Mittel | 104,2 | 23,06 | 200,87 | 354,3 | 186,6 | 4 |
| Bisherige Warteschlange | Fern | 225,6 | 39,13 | 269,51 | 320,2 | 186,9 | 6 |
| Bildsignal und Wiederverwendung | Nah | 45,0 | 14,53 | 124,96 | 312,3 | 209,3 | 4 |
| Bildsignal und Wiederverwendung | Mittel | 41,6 | 27,19 | 371,65 | 611,5 | 196,7 | 4 |
| Bildsignal und Wiederverwendung | Fern | 130,7 | 73,87 | 827,67 | 1633,0 | 186,9 | 6 |
| Zusätzlich regionale Vorabrufe | Nah | 57,8 | 22,00 | 272,51 | 446,1 | 210,2 | 4 |
| Zusätzlich regionale Vorabrufe | Mittel | 38,2 | 23,01 | 203,15 | 476,9 | 186,7 | 4 |
| Zusätzlich regionale Vorabrufe | Fern | 66,0 | 88,59 | 519,88 | 862,3 | 186,9 | 6 |

Alle drei Varianten nutzten 22 Netzantworten mit insgesamt 260.717 Byte einschließlich des vom Browser veranschlagten Protokollaufwands. Die WebGL-Zeiten schwanken unter paralleler CPU-Last stark. So trafen die 22 Pakete im zweiten belasteten Test mit Vorabruf sogar später vollständig ein. Die Rangfolge der Bildzeiten ist daher keine Grundlage für ein Versprechen höherer FPS. Der Vorteil der Übertragungsänderung wird getrennt mit fester Netzlatenz und identischen Paketen geprüft. Die [Messdaten](measurements-v412.json) enthalten die Einzelzeiten, Kontrollsummen, Zeichenaufrufe und übertragenen Bytes.

## Sichtbare Änderungen in Mitte

Die sechs Ortsteile sind nach den gespeicherten [ALKIS-Grenzen](../geo_data/regierungsviertel/house-districts-v233.geojson) ausgewählt. [Die Auswertung](../scripts/build_mitte_windows_v412.py) verknüpft bestehende LoD2-Teile mit den Nutzungsdaten, prüft die Außen- und Hofkanten gegen die Nachbarvolumen und schützt individuell modellierte Familien. Ein Gebäudeteil kann mehrere Wandabschnitte besitzen.

| Ortsteil | Geprüfte Kernteile | Mit geeigneten Wandkanten | Geeignete Kanten |
|---|---:|---:|---:|
| Gesundbrunnen | 1.416 | 803 | 4.138 |
| Hansaviertel | 941 | 249 | 828 |
| Mitte | 10.677 | 661 | 3.319 |
| Moabit | 5.578 | 2.337 | 10.786 |
| Tiergarten | 2.833 | 665 | 3.346 |
| Wedding | 2.391 | 1.392 | 7.502 |
| Gesamt | 23.836 | 6.107 | 29.919 |

Im vollständigen Test der verbleibenden Fernpakete nach dem ersten Aufbau griffen die Laufzeitprüfungen für 29.807 Wandabschnitte in beiden Geräteprofilen. Das entspricht 470.345 geschätzten Öffnungen. Ein Byte je Eckpunkt im betroffenen Zeichenstapel kostete 759.488 Byte auf dem Desktop und 700.108 Byte auf Touchgeräten. Die Fassadenfarbe bleibt erhalten. Das Fensterbild wird direkt auf der bestehenden Wand gefiltert, ohne vorgesetzte Fensterflächen oder neue Zeichenaufrufe. Im Nahmodell bleiben vorhandene körperliche Fenster geschützt. Die unabhängige Blockdarstellung behält ihre vorhandenen Fensterzellen.

Weitere [gestreamte Fassaden](mitte-walls-v412.md), die [US-Botschaft](us-embassy-v412.md) und das [Hotel Adlon](adlon-v412.md) sind getrennt dokumentiert. Die Zählungen der Ebenen dürfen nicht zu einer Hauszahl addiert werden. Unklare, verdeckte oder bereits individuell zugewiesene Wände bleiben unangetastet. Die Prüfung belegt keine vollständige Einzelvermessung des Bezirks.
