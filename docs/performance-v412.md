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
| 4 | Erneute Planung bei stehender Kamera und Pausen nach einem Bildwechsel. Gültige Liste wiederverwenden und nach einer Präsentation aufwecken | Übernommen. In neun synthetischen Testpaaren mit 36 Paketen dauerte eine geänderte Ortsanforderung im Median 5,6 statt vorher 77,8 ms. | Übertragung in Serie |
| 5 | Leere Übertragungsplätze für das Umland. Vorhandene zwei Plätze und 4 MiB auch für regionale Dateien nutzen | Übernommen. 22 echte Pakete in der Tagesansicht in 439 statt 1.234 ms, im Blockmodus in 589 statt 1.233 ms. Ein einzelner Dekodierer bleibt für die Veröffentlichung zuständig. | Reihenfolge sichtbarer Flächen |
| 6 | Sichtbare Freiflächen hinter bereits geladenen Details. Bodenstichproben zur Sortierung nutzen | Im 36-Kamera-Modell sinkt die Summe der Zeiten bis 75 Prozent Bodenabdeckung um 23,0 Prozent. Die erste Prioritätsgruppe bleibt geschützt. Die vollständige Anwendung ist im [Browservergleich](browser-v412.md) geprüft. | Zeit für Geländesuche |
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
- **Warteschlange.** Unveränderte Kamera mit 180 bzw. 1.500 offenen Aufträgen. Der Median der Planungszeit pro Aufruf sank von 170,4 auf 3,7 µs bzw. von 1.149,8 auf 3,0 µs. Bei 36 synthetischen Paketen wurde die Bildpause nach 32 Übergaben ausgelöst. Die Zeit vom neuen Bildsignal bis zum Abbau des Rests sank von 86,3 auf 15,8 ms. Es gab auch einzelne lange Pausen. Die Rangfolge der Flächen blieb für den Test konstant.
- **Fernsicht.** Sechs Ziele, zwei Richtungen und drei Abstände von ungefähr 0,3 bis 2,8 km. Das Raster aus 128 × 80 Strahlen bewertet sichtbare Bodenproben ab 1 km außerhalb des Kerns. Gebäude als Sichtblocker sind in dieser Stichprobe nicht enthalten. 17 Kameras erreichten die 75-Prozent-Marke mit weniger Aufträgen, 17 im Gleichstand und zwei mit je einem Auftrag mehr. Im separaten Zeitmodell mit 42 ms pro externer Datei, ursprünglicher Vorladegrenze und ohne Dekodierkosten lagen 16 vorn, 16 gleich und vier hinten. Die reine Fernmedianzeit blieb bei 273 ms. Die Gesamtsumme fiel von 45,402 auf 34,944 s. Die sechs zusätzlich vorgezogenen Kandidaten können nahe Details vorübergehend verzögern.
- **227 Ortsansichten.** Die gleiche Neigung und Entfernung von rund 2,05 km bei den archivierten Blickrichtungen lieferte 454 identische Endmengen für Desktop und Touch. In den ersten 40 Schritten stieg der mittlere Anteil abgedeckter Fernproben der Bezirksmaske von 4,40 auf 22,97 Prozent bei 1.280 × 800 und von 6,28 auf 36,97 Prozent bei 393 × 852. Drei der 348 auswertbaren Ansichten hatten bei Schritt 40 eine geringere Abdeckung. Der Test bewertet Reihenfolge, keine Bildrate.
- **U-Bahn.** 164 echte Zugangspunkte, synthetische Testfläche mit 320.000 Dreiecken und 160.000 instanziierten Quadern. Zehn Wechselpaare nach zwei Aufwärmpaaren. Die 1.576 tragenden Elemente, 1.333 Unterbrechungen, Matrizen, Indizes, Positionen und Höhenproben ergaben den gleichen SHA-256-Wert. Der Test misst eine einzelne Aufbauaufgabe.

### Regionale Vorabrufe einzeln prüfen

Die orthografische Ansicht um x = −35.700 m, z = 16.100 m ist 5,6 km breit. Das leere Berliner Hauptmanifest trennt den Umlandpfad von den übrigen Berliner Daten. Je Datei oder HTTP-Teilausschnitt wurden 42 ms Wartezeit eingefügt. Dieselbe Rangfolge, derselbe Decoder und dieselbe Warteschlange wurden in beiden Varianten verwendet. Einzig der Zugriff regionaler Pakete auf die zwei vorhandenen Vorabrufplätze wurde umgeschaltet.

| Modus | 1. Paket ms | 12. Paket ms | 22. Paket ms | Ersparnis bis zum letzten Paket |
|---|---:|---:|---:|---:|
| Tag | 58,2 → 62,5 | 625,5 → 272,2 | 1.233,5 → 439,2 | 64,4 % |
| Minecraft | 55,3 → 62,6 | 665,1 → 281,5 | 1.233,4 → 588,8 | 52,3 % |

Das sind Mediane aus acht Paaren in wechselnder Reihenfolge bis zur Übergabe der Geometrie, ohne GPU. Das erste Paket brauchte länger. Die zweite Aufgabe mit zwölf fest angeforderten Paketen aus drei verschiedenen Datenquellen brauchte insgesamt 718,2 → 272,6 ms bzw. 796,0 → 277,4 ms. Die frühere gemeinsame Messung beider Warteschlangenänderungen mit sechs Paaren ergab 1.359,2 → 416,0 ms bzw. 1.241,8 → 406,9 ms für alle 22 Pakete. Diese gemeinsame Messung entscheidet nicht über die Übernahme einer einzelnen Änderung.

Der [ausführbare Vergleich](../src/app/tests/measure-regional-prefetch-v412.ts) wiederholt die Aufgabe mit allen 22 Paketen. Er benötigt den vollständigen Checkout, die installierten Viewer-Abhängigkeiten und Bun. Mit Bun 1.3.10 ergab dieser Kontrolllauf 1.203,3 → 473,3 ms und 1.254,7 → 488,3 ms. Er prüft für jedes Paar Reihenfolge, Datenmenge, Geometrie, Farben und Instanzdaten. Der Probeaufbau vor der Zeitreihe bleibt außerhalb der Messung.

```sh
cd src/app
bun tests/measure-regional-prefetch-v412.ts
```

Der erste Eintrag je Zahlenpaar bezeichnet die serielle Übertragung. Die Ausgabe enthält alle Einzelzeiten in Millisekunden. `reduction` ist der eingesparte Anteil der Gesamtzeit. Die [Messdatei](measurements-v412.json) enthält die Ergebnisse unter `prefetch`, `replay` und `repeatedWebGL`.

### Bis der Boden in der Ferne sichtbar ist

Im nächsten Schritt wurden die gleichen 36 Perspektiven mit dem echten Lader von 1.0.291 jeweils einmal in beiden Varianten abgespielt. Nur der Sortierer wechselte. Die 1.135 beteiligten Pakete wurden vorher einmal verarbeitet. Für jede lokale Datei galten 42 ms Wartezeit, der simulierte Bildtakt betrug 60 Hz. Die Messung endet, sobald die Geometrie für 75 % der erreichbaren Fernbodenproben übergeben ist. Es gab 5.823 Übergaben. Die gemessene Zeit umfasst die Dekodierung. Die anschließende Verarbeitung auf der GPU ist separat geprüft. Der kürzeste der 36 Kameraabstände betrug rund 300 m. Die Nahaufnahmen am Spielplatz sind ein eigener Test.

| Blick | Zeit bis 75 %, Median in s | Summe in s | Erste Übergabe, Median in ms | Paketinhalt bis 75 %, Median in MB | Schnellere Kameras |
|---|---:|---:|---:|---:|---:|
| Nah | 2,156 → 1,618 | 147,05 → 94,94 | 127 → 121 | 0,952 → 0,846 | 9/12 |
| Mittel | 3,909 → 1,353 | 249,94 → 277,18 | 166 → 189 | 2,404 → 0,733 | 10/12 |
| Fern | 1,128 → 0,503 | 227,88 → 171,36 | 189 → 124 | 0,511 → 0,499 | 10/12 |
| Alle | 2,410 → 0,813 | 624,86 → 543,48 | 165 → 135 | 0,790 → 0,659 | 29/36 |

**Entscheidung.** Die summierte Zeit sank um 13,0 %. Sieben Ansichten kamen später an. Im mittleren Bereich allein stieg die Summe trotz des besseren Medians um 10,9 %. Bei einer zentralen Ansicht stieg sie von 59 auf 138 s. Die Auslastung schwankte selbst auf dem fest zugewiesenen CPU-Kern. Der reine Planungsaufwand je Kamerabewegung stieg im Median um 0,08 / 0,17 / 0,17 ms. Die Verbesserung entsteht beim Warten auf die sichtbaren Flächen.

Zur Kontrolle wurde nachträglich den in beiden Läufen derselben Kamera vorkommenden Paketen jeweils dieselbe mittlere Zeit zugerechnet. Diese Rechnung ergab insgesamt 7,05 % weniger Zeit und bei den zwölf Fernansichten 8,44 % weniger. Der Fernmedian war in dieser Rechnung gleich. Die große Differenz der Rohmediane im Fernbereich lässt sich daher nur zum Teil der Sortierung zuordnen. In neun von zwölf Fernansichten brauchten beide Versionen gleich viele Aufträge. Der Median aller 36 Ansichten sank von 42 auf 14, die Gesamtzahl von 3.271 auf 2.552.

In der Messdatei sind `arrivals` die Rohmessungen je Paar, `sharedOwnerControl` die ergänzende Rechnung und `planning` der reine Planungsaufwand. Die nach der Nahkorrektur erneut ermittelten 35.020 Plätze in den 36 Warteschlangen stimmten mit denen des Vergleichs überein.

### Nachprüfung des Nahbereichs

Im [ersten Browservergleich](https://github.com/Klotzkette/isometric-berlin/actions/runs/50115973149) vom Stand `e8f562c6` fehlten bei WebKit in einer noch ladenden Nahansicht zeitweise Geräte auf dem Blauen Spielplatz und Fassadendetails im Hintergrund. Das ganze Bild erreichte nur 0,987275 SSIM. Die Bildmitte allein erreichte 0,995525. Die Bildmitte hätte den Fehler übersehen. Zwei direkte Vergleichsläufe zeigten denselben Unterschied. In der Ferne gab es ebenfalls noch unterschiedlich vollständige Bilder. Fehlende Bildteile dürfen weder als höhere Bildrate noch als gleichwertiges Ergebnis gewertet werden.

Der [Kameratest](../src/app/tests/horizon-plan-v412.test.ts) reproduzierte die Ursache ohne Netz und GPU. Die zusätzliche Fernpriorisierung schob sichtbare Nachbarpakete zurück. Auf dem Desktop rutschten `northfront239-4_-4` und `play255-25-4_-4` von Rang 14 und 15 auf 16 und 17. Im Touchformat standen sie erst an Position 16 und 18. **Diese Variante ist verworfen.** In einem Abstand von unter 128 m vom Bodenpunkt des Ziels bleibt die ursprüngliche Reihenfolge erhalten. Bei flachem Blick bleiben auch die zwei schon früher vorgesehenen Vorzugsplätze erhalten. Die Änderung beeinflusst keine Einblendgrenze und entfernt kein Objekt.

| Prüfschritt | 1.0.291 | Verworfener Versuch | Korrigierter Stand |
|---|---:|---:|---:|
| Planungszeit Desktop, Median in ms | 0,366 | 0,548 | 0,376 |
| Planungszeit Touchformat, Median in ms | 0,150 | 0,211 | 0,151 |
| Übereinstimmung der vollständigen Nahreihenfolge mit 1.0.291 | 32/32 | 0/32 | 32/32 |

Die Messung verwendet 48 Umläufe mit je 16 Schritten nach zwölf Aufwärmrunden, alle sechs Reihenfolgen der drei Varianten gleich häufig. Die Korrektur spart gegenüber dem verworfenen Versuch 31,4 % und 28,5 % Planungszeit. Für die Nahansicht wird gegenüber 1.0.291 kein Gewinn bei der Sortierung angerechnet. Zusätzlich ergaben 450 Galerieaufrufe und 454 Kontrollen bei 127,9 m die vollständige Reihenfolge aus 1.0.291. In allen 454 kontrollierten Fernansichten stimmte die vollständige Reihenfolge der beiden neuen Stände überein. Die [Rohdaten](measurements-v412.json) trennen den verworfenen Stand unter `rejectedBrowser` vom Sortiervergleich unter `closeOrbit`.

Ein Belastungslauf des ersten Vergleichs endete in WebKit auf macOS bei beiden Fassungen mit einem Tab-Absturz. Der Lauf der umgekehrten Reihenfolge und der Touch-Lauf schlossen bei beiden Versionen ab. In einer Wiederholung schloss der erste Kandidat ab, während 1.0.291 erneut abstürzte. Die gesammelten Werte zum Speicher mehrerer Browserprozesse belegen keine eindeutige Ursache. Der [abschließende Browservergleich](browser-v412.md) ist separat ausgewiesen.

## Grafikkontrolle

Die Grenze für die isolierte Bildprüfung ist vollständige Übereinstimmung der RGBA-Daten bei gleicher Kamera und fertig geladener Szene. Die Reihenfolge während des Ladens darf sich ändern. Im übergreifenden Vergleich der veröffentlichten Fassungen wird zusätzlich SSIM ≥ 0,99 für unveränderte, fertig geladene Bildbereiche geprüft. Gewollte neue Architektur ist gesondert zu beurteilen. Ein Vergleich bei noch fehlenden Paketen ist keine Freigabe für Bildqualität.

Gleiche 22 echte Pakete in Chromium mit WebGL über SwiftShader, in drei Ständen der Warteschlange. Die Aufnahmen erfolgten nach der letzten Übergabe bei 560 × 560 Bildpunkten. Vier Richtungen und die erneute Anfahrt der Startposition pro Abstand lieferten identische SHA-256-Werte je Kameraposition über alle drei Stände. Bei 410 / 1.900 / 5.600 m Bildbreite gab es 8 / 16 / 35 Zeichenaufrufe. Je Lauf 254.117 Byte Paketinhalt und 2.003.276 Byte Geometrie. Bei voller Übersicht wurden 934.303 Dreiecke eingereicht. Die beiden ersten Einzelversuche unter paralleler CPU-Last widersprachen sich. Die letzte Übergabe änderte sich von 1.894 auf 1.457 ms und von 2.278 auf 3.211 ms.

Nach Ende der Builds wurde die Übertragung in sechs abwechselnden Paaren mit der gleichen 180 × 180 großen Ladeansicht in Chromium wiederholt. Pro Versuch kamen dieselben 254.117 Byte in derselben Reihenfolge im Viewer an. Der Median bis zur Übergabe aller 22 Pakete sank von 1.650 auf 1.028 ms (−37,7 %). Der letzte zugehörige Zeichenauftrag wurde nach 1.595 statt 2.260 ms eingereicht (−29,4 %). Die erste Bildeinreichung dieser Paketszene dauerte im Median 297 statt 218 ms. Diese kleine Szene wird nach Aufbau des WebGL-Kontexts gemessen. Sie zeigt den Gewinn beim Nachladen und den Nachteil am ersten Bild dieses Ausschnitts. Der Test bestimmt weder den Kaltstart der Anwendung noch die Bildausgabe am Bildschirm.

Der [Browservergleich](browser-v412.md) stellt die beiden vollständigen Fassungen auf Windows und macOS gegenüber. Die Messwerte stammen aus virtuellen Umgebungen. Sie geben weder die physische GPU-Belegung noch die Stabilität eines echten iPhones an.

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

[Adlon von der Behrenstraße](screenshots/adlon-behrenstrasse-v412.png) · [Rückseite der US-Botschaft](screenshots/us-behrenstrasse-v412.png)

Beide Originalaufnahmen stammen aus WebKit 26.5 mit dem korrigierten Produktionsbuild. Die Aufnahmen liegen ausschließlich in der Dokumentation und werden vom Viewer nicht geladen. Auf der rechten Seite der Botschaftsaufnahme sind auch verbleibende ungegliederte Nachbarwände zu sehen.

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

## Bestehende Einschränkung im Berliner Norden

Die optionale Übergabe des Geländes an das detaillierte Modell für Parks, Bahnanlagen und Krankenhäuser im Norden kann an ihrer Quellenprüfung scheitern. Die bisherige Darstellung bleibt dann sichtbar. Im ersten Touch-Lauf traten bei den Ortswechseln zu Heine und Brecht in zwei Gruppen 35 Meldungen auf. Die Zahl der Meldungen bezeichnet weder die Zahl betroffener Gebäude noch die Zahl der Abstürze.

Der [Kontrolllauf mit WebKit 26.5](https://github.com/Klotzkette/isometric-berlin/actions/runs/50118253778) erklärt, warum das Problem in der älteren Fassung leicht zu übersehen war. In 1.0.291 fehlten bis zum Ende der Beobachtung nach 309 Sekunden noch vier benötigte Bordsteingruppen. Die Quellenprüfung begann daher gar nicht. Im ersten Kandidaten waren die 17 erforderlichen Gruppen bereits nach 126 Sekunden vorhanden. Die anschließende Prüfung lehnte den Austausch ab. In beiden Durchläufen gelang die Wiederherstellung des WebGL-Kontexts.

Die Produktionsdaten aus 1.0.291 und dem ersten Kandidaten für 1.0.292 wurden unabhängig nachgebaut und in Chromium unter Linux bei einer Touchansicht von 393 × 750 Pixeln geprüft. Die Prüfung erwartet 125.364 Instanzen im ursprünglichen Bodenraster. Die beiden Fassungen enthalten jeweils 124.286. Die gesamten Matrizen und Farben beider Fassungen sind bytegleich (SHA-256 `fb9759e12fc26dbfe45ccc24ae5e06e432d068e60829884465db5ecf00822057`). Der zweite Kandidat ändert ausschließlich die Reihenfolge der Warteschlange für Nahaufnahmen.

Der Versuch, nur die aktuelle Bodenmatrix als weitere genaue Quelle zuzulassen, wurde verworfen. Zusätzlich weichen sieben Geländeteile aus dem Hintergrundprozess von der alten Vorlage ab. Für einen sicheren Austausch müssen die Zuordnungen für Straßen, Rasen, Wege und Erde jeweils neu nachgewiesen werden. Auch der alte Konstruktionstest `north-core-production-v309` weicht in beiden Ständen um jeweils 39 Instanzen ab. Die Prüfung im Viewer bleibt aktiv. Die zusätzliche Darstellung im Norden ist damit weiterhin nicht überall verfügbar.

## Prüfung der Veröffentlichung

Die Ausgabedateien stammen aus dem Produktionsstand `780672a51b906f2f239d805cea514940d61437f6`. Der Webseitenstand für den Vergleich ist `4e3e66b67ead1ec0df106d15ee01362df76cabcb`. Die nachträglichen Änderungen betreffen Messdaten, Dokumentation und Prüfprogramme.

- Der erneute Testlauf mit Bun 1.3.10 umfasste 1.007 bestandene Tests in 144 Dateien, einschließlich der U-Bahn-Übergänge, der Zeitprüfung am Stelenfeld, der Paketgrenzen und des neuen Nahbereichstests. Dies ist eine Auswahl aus dem Repository. Die separaten alten Geländeprüfungen im Norden sind oben dokumentiert.
- Der [unabhängige Vergleich der Blockmodelle](https://github.com/Klotzkette/isometric-berlin/actions/runs/50120644410) bestätigt auf macOS ARM64 und Ubuntu x64 je Geräteprofil dieselben bestehenden Einträge in derselben Reihenfolge mit identischen Prüfsummen. Es kommen zwei Fassadengruppen mit 1.585 und 3.901 Instanzen hinzu, zusammen 418.304 Byte. Die [älteren Kontrollstände](https://github.com/Klotzkette/isometric-berlin/actions/runs/50120305317) haben auf den beiden Prozessorarchitekturen unterschiedliche Geometrieprüfsummen. Sie wurden aus den jeweiligen Originalquellen unabhängig ermittelt. Es gibt keine numerische Toleranz bei den Vergleichen auf derselben Plattform.
- Auch die 107 Python-Prüfungen für den fertigen Build, die lokale Auslieferung und die Freigabe bestanden. Die getrennte historische Prüfung der nativen Geometrie bestand mit 162.364 Assertions. Ein zuvor gemeldeter Lesefehler an einer historischen gzip-Datei ließ sich beim direkten Abgleich des Git-Blobs und in der Wiederholung nicht bestätigen.
- Im Produktionsbuild sind 1.418 JavaScript-Module erreichbar. Die Vorladehinweise der dynamischen Importe sanken von 3.227 auf 780. Die statisch erreichbaren 3D-Module sind nach gzip um 73.091 Byte größer, der Einstieg um 11 Byte. Die 6.174 geografischen Kacheln und 22 weiteren Pakete wurden gesondert geprüft.
- Das Compact-ZIP enthält 11.663 Dateien, die entpackt mit der Webfassung übereinstimmen. Es benötigt 761.525.601 Byte, das Standard-ZIP 941.107.813 Byte. Beide Downloads sind gegenüber 1.0.291 um 173.487 Byte gewachsen. Das Compact-ZIP ist 19,08 % kleiner als die Standardausgabe. Die Einsparung entsteht durch verlustfreie Kodierung.
