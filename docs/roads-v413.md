# Straßenpakete im Desktop-Hintergrundprozess · 1.0.293

[Erster Vergleich mit 1.0.292](performance-v413.md) · [Zweiter Browservergleich](browser-roads-v413.md) · [Messpaare und 425 Einzelbelege](roads-data-v413.json)

**Ergebnis nach acht Vergleichspaaren.** Der [Vergleich beider Startreihenfolgen](browser-order-v413.md) zeigt unter Edge 8,6 % kürzere Bildzeiten in der Ferne. Der Kaltstart in Desktop-WebKit dauerte dagegen 11,0 % länger. [Die öffentliche Fassung bleibt bei 1.0.292.](#entscheidung)

## Befund und Kriterium

Im [ersten Versuch](browser-v413.md) mit 1.0.293 stürzte in zwei von drei Desktop-WebKit-Läufen der Tab ab. Beide Male war die neue Fassung zuerst an der Reihe. Die beiden Fehlerprotokolle nennen unter anderem JavaScriptCore und asynchrone Generatoren. Im ausgelieferten Programm dient diese Art der Datenübergabe ausschließlich dem Laden von Straßen. Die Protokolle enthalten weder den Namen einer JavaScript-Funktion noch eine Straßen-ID. Eine Ursache ist damit nicht bewiesen.

Der erste Absturz lag mehr als 49 Sekunden nach dem Wechsel zur Fernansicht. Die mittlere und die ferne Kamera haben denselben Zielpunkt. Bei unverändertem Ziel ist das fortlaufende Laden im Hintergrund eine plausiblere Stelle für den Versuch als ein neuer Abruf für die Ankunft an einem anderen Ort. Den Übergang kann man isoliert ändern, ohne in die Geometrie oder die Reihenfolge der Daten einzugreifen.

**Vorab festgelegte Bedingungen.** Die mittlere Zeit des reinen Lesers, gemessen als Median, muss um mindestens drei Prozent sinken. Die Reihenfolge und der Inhalt jedes vollständig dekodierten Straßenpakets sowie die Übergabe der Geometrie müssen exakt erhalten bleiben. Für die Stabilitätsprobe müssen zwei voneinander unabhängige Desktop-WebKit-Maschinen die neue Fassung zuerst ausführen und jeweils alle drei Entfernungen ohne Absturz durchlaufen. Weitere Vergleiche laufen unter Edge sowie mit Touch-Eingabe auf dem Mac. Für Bilder mit gleichem Aufbau gilt weiterhin SSIM ≥ 0,99. Ausgefallene Läufe werden nicht durch bessere Wiederholungen ersetzt.

## Ein einziger Eingriff

Ausgangspunkt ist [der erste Prüfstand](https://github.com/Klotzkette/isometric-berlin/commit/c56d0d407ecc4c182c3aba302e0773cbdc536bf9). Der [zweite Prüfstand](https://github.com/Klotzkette/isometric-berlin/commit/d2ea5372b5f61c748d876c3289920581f9d5f704) ändert nur zwei Produktionsdateien.

- Der [binäre Leser](../src/app/src/binaryRoadBatchesV376.ts) teilt die bestehende Logik für Verzeichnis, fragmentierte Bytefolgen und sauberes Beenden zwischen zwei Zugriffen. Der Desktop-Hintergrundprozess kann die vollständige Datei über eine einzige asynchrone Rückruffunktion abarbeiten. Damit entfallen dort drei ineinander verschachtelte asynchrone Generatoren.
- Der [Hintergrundprozess](../src/app/src/progressiveWorld.worker.ts) verwendet dieselben Funktionen zum Dekomprimieren, Konstruieren und Übergeben. Er wartet weiterhin auf die Bestätigung und gibt danach Zeit an den Browser zurück. Bereits erledigte Abschnitte werden vor dem Dekomprimieren übergangen. Der mobile Einzelabruf, Anfahrten und ältere Textdateien bleiben beim bisherigen Verfahren. Weder Sichtweite noch Straßenmaterialien, Fahrbahnformen oder Datenquellen wurden geändert.

## Daten und Tempo

Als Quelle diente der vollständige Binärstrom von 8.047.992 Byte. Er enthält 143 Asphalt-, 142 Pflaster- und 140 Bordsteinpakete. Geprüft wurden alle 425 Einträge, jeweils mit 64 KiB pro Lesestück sowie zusätzlichen Versuchen mit anderen Stückelungen, Abbruch, Übertragungsfehlern und Wiederaufnahme.

- Alle 22.863.132 dekodierten Byte waren in beiden Varianten gleich. Aus den 565 Geometrien gingen 1.130 Transferpuffer mit 31.639.332 identischen Byte hervor.
- Ein erster Vergleich der Materialbeschreibungen schlug wegen zufällig erzeugter Three.js-Kennungen fehl. Die Wiederholung prüfte die Rohpuffer unverändert und die Beschreibungen zweimal. Einmal verwendete sie denselben Startwert für die Zufallsfolge und einmal ordnete sie die 990 unterschiedlichen Kennungen nach der Reihenfolge ihres Auftretens. Beide Prüfungen bestanden.
- Die Tests für den [Leser](../src/app/tests/binary-road-batches-v376.test.ts) und den [Hintergrundprozess](../src/app/tests/progressive-worker-resume.test.ts) prüfen auch das Warten auf die Empfangsbestätigung, das Schließen des Lesers bei Fehlern und die Übernahme eines bereits erledigten Abschnitts mit beschädigtem komprimiertem Inhalt.

In Bun 1.3.10 unter Linux liefen nach vier Aufwärmpaaren 24 Messpaare mit wechselnder Reihenfolge. Die erste Zeile verwendet 20 vollständige Durchgänge je Probe, die zweite einen. Alle Zahlen gelten je vollständiger Datei im Arbeitsspeicher. Netz, Grafik und Übergabe zwischen Prozessen sind hier ausgeschlossen.

| Arbeitsschritt | Median bisher | Median neu | Änderung der Mediane | Median der einzelnen Einsparungen | Schneller |
|---|---:|---:|---:|---:|---:|
| Nur Lesen | 2,350 ms | 2,163 ms | −7,99 % | 12,48 % | 16/24 |
| Einschließlich Dekompression | 624,841 ms | 586,111 ms | −6,20 % | 0,79 % | 12/24 |

Der reine Leser erfüllt die Schwelle mit einer Ersparnis von rund 0,19 ms pro Datei. Für das Lesen einschließlich Dekompression ist der gepaarte Vorteil zu klein und die Streuung bei parallelem Build zu groß für eine belastbare Aussage. Den Ausschlag für die Stabilitätsfrage gibt der getrennte Browsertest.

## Build und Wiederholung

Der für die Kamerafahrten verwendete Stand enthält 11.664 Dateien und 933.344.079 Byte. Sein Commit ist `1b51cb75d44682a361a3b3d6ba05361c360f3570`. Das sind 1.006 Byte mehr als im ersten Prüfstand. Bei einem Vergleich der JavaScript-Dateien mit vereinheitlichten Prüfsummen in den Importpfaden bleiben ausschließlich Änderungen an `arrivalRoadRangesV376` und `progressiveWorld.worker`. Alle Stadtdateien, 6.174 im Verzeichnis erfassten Einträge und 22 weiteren gzip-Dateien sind geprüft. Der Einstieg einschließlich der statischen Importe umfasst weiterhin 264.721 Byte. Die Prüfung der lokalen Auslieferung mit 14 Bereichsabfragen war erfolgreich.

Die Typprüfung des Anwendungscodes mit TypeScript 5.9.3 ergab keine Fehler. Für 516 große JSON-Dateien kamen strukturgleiche Auszüge zum Einsatz. Im Vite-Build wurden die vollständigen Geodaten verarbeitet. Eine zusätzliche strenge Typprüfung der beiden geänderten Testdateien mit vollständigen Bun-Typen meldete 13 bestehende Fehler. Der Vergleich mit den ursprünglichen Dateien ergab dieselben Meldungen nach Abgleich der verschobenen Zeilennummern. Betroffen sind die Deklarationen für Timer und Streams, Fetch-Testfunktionen und Typen der Beispieldaten.

Ein erster Lauf der Testauswahl erkannte zwei neue Produktionsdateien, die im Änderungsnachweis noch fehlten. Die beiden Prüfsummen und die vollständige Rückführung zu 1.0.292 wurden ergänzt. Die bisherigen Einträge blieben unverändert. Die vier historischen Prüfdateien zu v410 bis v413 bestanden anschließend mit 432 Assertions.

Für die [176 ausgewählten Testdateien](replay-v413/tests-roads.txt) liegen nach den Nachprüfungen 1.234 erfolgreiche Bun-Tests vor. Der erste Versuch endete während parallel laufender Arbeiten an der 16-GiB-Grenze des Testrechners. Beim folgenden Lauf bestanden zunächst 1.215 Tests. Die acht Fehlermeldungen umfassten fünf fehlgeschlagene Tests und drei Dateien, die beim Laden der Testdaten abbrachen.

- Für die Tiergartenwege, das Straßengelände und die Hauptstraßenfassaden fehlten im verkleinerten Checkout drei archivierte Quellen. Aus demselben Git-Stand wiederhergestellt und anhand der Git-Objektkennungen verifiziert, ergaben sich 14 bestandene Tests in diesen Dateien.
- Die Bauprüfung des Hintergrundprozesses brauchte unter Last 204 Sekunden bei einem Limit von 180. Sie bestand einzeln in 145 Sekunden. Das Zeitlimit blieb unverändert. Die zwei Prüfungen belegen unter anderem, dass die großen Stadtteilpakete außerhalb des Gebäudeprozesses und die Gebäudeerzeugung außerhalb des späten Straßenprozesses bleiben.
- Vier historische [Fassadenprüfungen](../src/app/tests/frontage-preservation-v208.test.ts) scheiterten auch in der unveränderten 1.0.292. Die Tests prüfen jetzt die aktuelle und die historische Farbpalette getrennt, sichern die vollständige aktuelle Kunstgruppe vor der Rekonstruktion des Vorgängers und berücksichtigen die geänderte Gruppierung der Modulimporte. Ein Rundungsunterschied von genau einem Schritt in einer Quaternion ist nur zulässig, wenn alle 76 Matrix- und Farbbytes identisch sind. Die historischen Prüfdaten und der Anwendungscode blieben bei dieser Reparatur unverändert. Alle neun Tests der Datei bestanden mit 66.241 Assertions.

Bei der kurzen [Wiederholung des Straßenvergleichs](replay-v413/roads/README.md) stimmten alle 425 Einträge, 565 Geometrien und 1.130 Übertragungspuffer einschließlich beider Kennungsvergleiche. Der kurze Lauf überprüft die Reproduzierbarkeit. Die oben angegebenen Zeiten stammen aus dem vollständigen Lauf.

Zur abschließenden Kontrolle wurden die erfolgreichen Testnamen je Datei abgeglichen. In einem weiteren großen Lauf bestanden 1.143 Tests in den ersten 157 Dateien. Als Bun bei der nächsten Datei über zwei Minuten ohne Fortschritt blieb, wurde dieser Testprozess beendet. Alle 17 verbleibenden Dateien einschließlich der betroffenen `north-core-actual-v310.test.ts` bestanden in einem frischen Prozess mit 78 Tests. Hinzu kommen die 11 einzeln wiederholten Straßenprüfungen und 2 gesonderten Hintergrundprozessprüfungen. Der Abgleich ergibt dieselben 1.234 bestandenen Tests in 176 Dateien. Es gab keinen fehlerfreien Gesamtlauf in einem einzigen Prozess.

Zur Wiederholung aus `src/app` mit Bun 1.3.10, vollständigem Git-Verlauf und den im Repository enthaltenen Quelldaten können die Prozesse pro Datei getrennt werden.

```sh
while IFS= read -r file
do
  bun test --isolate --max-concurrency 1 --timeout 120000 "$file" || exit 1
done < ../../docs/replay-v413/tests-roads.txt
```

## Vergleich mit der veröffentlichten Fassung

Die Leistungsdaten für den vollständigen Viewer stammen vom [zweiten Browservergleich](browser-roads-v413.md) mit seinem [Messdatensatz](measure-browser-roads-v413.json). Die vier Maschinen begannen mit dem zweiten Prüfstand und führten danach die veröffentlichte 1.0.292 aus. Der vollständige Browsertest vergleicht somit den Gesamteffekt seit 1.0.292. Der isolierte Lesertest vergleicht allein den geänderten Arbeitsschritt zwischen den Prüfständen. Die erste Messfassung und die zweite liefen auf unterschiedlichen virtuellen Rechnern. Es lässt sich daraus keine Absturzursache ableiten.

Im vollständigen Browser besteht C die vorab festgelegte WebKit-Stabilitätsprobe. Bei gleicher Kameraposition und übereinstimmenden Objekten und Bodenproben blieb die Bildqualität über der festgelegten Grenze. Die Abweichungen beim Aufbau sind für die Benutzung wichtig. Erstaufnahmen am Desktop waren noch unterschiedlich weit geladen. Deshalb sind sowohl die ersten Aufnahmen als auch die späteren Vergleiche ausgewiesen.

### Vier Rechner mit C an erster Stelle

Die Werte beziehen sich auf die [ersten vier Paare](browser-roads-v413.md). Das Vorzeichen gilt für die **Zeit pro Bild**. Kleinere Werte sind günstiger. Der Kaltstart endet mit dem ersten an WebGL übergebenen Szenenbild mit korrekter Kamera.

| Rechner | Kaltstart 1.0.292 → C in s | Nah | Mittel | Fern | Erster Nachweis der angegebenen Gruppen in der Ferne, 1.0.292 → C in s |
|---|---:|---:|---:|---:|---:|
| Edge auf Windows | 25,58 → 24,93 | −4,3 % | −9,2 % | −4,7 % | 61 Gruppen nach 180,5 → 157,3 |
| WebKit auf dem Mac 1 | 59,69 → 58,18 | +0,6 % | +17,5 % | +36,3 % | 105 Gruppen nach 142,9 → 182,8 |
| WebKit auf dem Mac 2 | 54,78 → 51,60 | +0,5 % | +18,9 % | +26,1 % | mindestens 105 Gruppen nach 138,2 → 182,1 |
| Touch auf dem Mac | 50,11 → 45,73 | −7,0 % | +11,2 % | +3,7 % | 59 Gruppen nach 43,4 → 46,4 |

Die erste Beobachtung der Gruppen ist eine obere Grenze für den jeweiligen Ladezeitpunkt. Die [Intervalle und Anteile des sichtbaren Geländes](browser-roads-v413.md#zeit-bis-zu-einem-vergleichbaren-aufbau-der-fernansicht) zeigen die Abstände der Stichproben. Auf dem zweiten Mac hatte 1.0.292 bei der ersten Fernaufnahme schon 109 Gruppen. Das spätere C-Bild mit 105 Gruppen wird für die Qualitätsmessung deshalb mit der 105er-Aufnahme der Referenz vom ersten Mac verglichen. Dieser Quervergleich dient ausschließlich der Bildprüfung.

- Die acht Bildpaare für Nah- und Mittelansicht sowie die Touch-Fernaufnahme waren pixelgleich. Das gilt auch für das zusätzliche Edge-Fernbild mit 61 Objektgruppen bei 1.036 übereinstimmenden Bodenproben.
- Die beiden Desktop-WebKit-Vergleiche mit 105 Gruppen und 1.498 übereinstimmenden Bodenproben unterscheiden sich in fünf bzw. sieben von 1.024.000 Pixeln. Die größte Kanalabweichung beträgt 3 von 255. Der SSIM liegt jeweils über 0,99999998.
- In den **ersten** Fernaufnahmen hingegen lag der SSIM bei Edge bei 0,96575 und bei den beiden Desktop-WebKit-Paaren bei 0,96589 und 0,94337. Edge hatte in C fünf zusätzliche Gruppen, WebKit dagegen 19 bzw. 23 weniger. Diese Messungen liegen unter der Bildgrenze und beschreiben einen unterschiedlichen Fortschritt beim Laden. Sie sind kein Nachweis für die Gleichheit der Bilder während der Bewegung. Einzelbilder können kurze Sprünge oder Flackern zwischen Aufnahmen nicht ausschließen.
- Der [Vergleich der beiden Prüfstände B und C](roads-images-v413.json) verwendet die vorhandenen Aufnahmen mit übereinstimmender Kamera, Belegung und Bodenabdeckung. Vier Edge- und zwei Touch-Paare in der Ferne stimmen pixelgenau überein. Die zwei Desktop-WebKit-Paare liegen über 0,99999997 SSIM. Damit wurde keine Laufzeitdifferenz zwischen B und C gemessen.

Die Windows-Messung lief mit Softwaregrafik. Das mobile Profil simuliert Touch auf macOS. Weder ein physisches iPhone noch die Internetverbindung zu GitHub Pages wurde dabei gemessen. Auf den drei Mac-Rechnern lag das Lastmittel vor dem ersten Start bei 40 bis 51 und vor dem zweiten bei 9 bis 10. Das kann den Vergleich verzerren. Eine Gegenprobe mit umgekehrter Startreihenfolge steht getrennt neben den ersten vier Messpaaren.

## Ortswechsel und Wiederherstellung

Der separate [Funktionstest mit 19 Bildern](functional-roads-v413.md) umfasste drei Routen einschließlich der DZ Bank sowie die Wiederherstellung der Grafik im Touchprofil. Alle drei Routen wurden abgeschlossen. Die bekannten Warnungen der Geländeprüfung im Berliner Norden und ein Löschversuch für ein Objekt eines älteren WebGL-Kontexts bleiben offen.

**Querlinie in der Behrenstraße.** Die Frontalansicht der DZ Bank ist gegenüber der ersten Testfassung pixelgleich. Im Blick von Westen war eine dunkle Kante quer auf einer Fahrbahnhälfte zu sehen. Bei 1.280 × 800 Bildpunkten projiziert sich das vorhandene Segment von (542,7 / 4,99 / 477,5) bis (540,9 / 4,99 / 471,3) aus `restored-kerbs-1-0` auf (1.157,36 / 559,12) bis (1.059,28 / 545,93). Dies erklärt die auffällige Linie. Die Straßenpakete verwenden hier dieselben Koordinaten wie 1.0.292. Ob diese Kante an dieser Stelle sachlich richtig ist, bleibt zu klären. Der Messversuch ändert die Quellgeometrie nicht.

## Unabhängige Gegenprobe und gemeinsame Auswertung

In der [Gegenprobe](browser-control-v413.md) lief 1.0.292 zuerst auf vier weiteren virtuellen Maschinen. Alle acht Paare aus beiden Gruppen beendeten sämtliche Kamerafahrten. Die [Auswertung beider Startreihenfolgen](browser-order-v413.md) gewichtet beide Gruppen gleich und verwendet das geometrische Mittel ihrer Zeitverhältnisse. Minus bedeutet kürzere Zeit. Die prozentualen Werte beschreiben die gemessenen Rechner und bilden keine Prognose für andere Geräte.

| Plattform | Kaltstart | Erstes Bild nach Fernwechsel | Bildzeit nah | Bildzeit mittel | Bildzeit fern |
|---|---:|---:|---:|---:|---:|
| Edge mit Softwaregrafik | −2,18 % | +17,51 % | −5,13 % | −13,12 % | −8,62 % |
| WebKit auf dem Mac | +10,96 % | −34,57 % | +1,59 % | +11,19 % | −19,82 % |
| Touch auf dem Mac | −16,26 % | −9,14 % | −6,94 % | −0,82 % | −2,63 % |

- **Windows.** In beiden Reihenfolgen verkürzte sich die Bildzeit in allen drei Entfernungen um mehr als drei Prozent. Die erste Abgabe eines Fernbilds verzögerte sich um 7,3 bzw. 6,0 ms. Der erste Nachweis von 61 sichtbaren Gruppen erfolgte rund 23 bzw. 27 Sekunden früher. Der gemessene Prozessspeicher in der Ferne stieg um 5,89 %, die gemeldete Datenmenge in diesem Abschnitt um 31,35 %. Hier kamen innerhalb des Messfensters mehr Daten an. Daraus lässt sich keine Einsparung der gesamten Übertragung ableiten.
- **Mac.** Je nach Reihenfolge stieg die Bildzeit in der Ferne im Mittel um 31,30 % oder fiel um 51,03 %. Beim Kaltstart betrugen die Mittelwerte in der Gegenprobe 60,30 und 77,41 Sekunden. In der mittleren Entfernung stieg die Bildzeit in beiden Gruppen. Die WebKit-Fernaufnahme von 1.0.292 erreichte in der Gegenprobe in beiden Fällen die Schwelle von 105 sichtbaren Objektgruppen innerhalb des aufgenommenen Zeitfensters nicht.
- **Touch.** Beide Kaltstarts und beide Nahfahrten waren kürzer. In der Ferne blieb die kombinierte Änderung unter der Drei-Prozent-Schwelle. Der erste Nachweis von 59 Gruppen kam trotz identischer Endbilder 3,1 bzw. 7,3 Sekunden später. Die im Fernabschnitt gemeldeten Antworten umfassten in beiden Gruppen rund 15,87 statt 39,41 MiB. Das ist keine Messung des Gesamtdownloads.
- **Bilder.** 19 der 24 direkt verglichenen Bildpaare stimmen pixelgenau überein. Fünf Fernpaare blieben bei unterschiedlichem Ladefortschritt unter 0,99 SSIM. Die [ergänzenden Bildvergleiche zwischen den beiden Startreihenfolgen](roads-control-images-v413.json) verwenden nur übereinstimmende Szenenzustände und ergeben keine Laufzeitwerte. Alle 22 Vergleiche erfüllen die Grenze. Sie umfassen mehrere Aufnahmen derselben Kameras und sind keine 22 unabhängigen Versuche.

Die Einzelprotokolle enthalten Mittelwerte, 1-%- und 0,1-%-Lows, Stichprobengrößen, Zeit bis zum ersten Bild, Speicher, Zeichenaufrufe und Datendurchsatz. Unter 1.000 gemeinsamen Intervallen beschreibt der 0,1-%-Wert nur das langsamste beobachtete Intervall. Die Messdaten liegen für die [erste Gruppe](measure-browser-roads-v413.json), die [Gegenprobe](measure-browser-control-v413.json) und den [Vergleich](measure-browser-order-v413.json) getrennt vor.

## Entscheidung

**Keine Freigabe für die öffentliche Website.** Die isolierten Änderungen unterschreiten die Zeitgrenze für den jeweils gemessenen Arbeitsschritt und bleiben im [separaten Testzweig](https://github.com/Klotzkette/isometric-berlin/tree/performance/viewer-293-strassen) für eine Nachprüfung verfügbar. Die öffentliche 1.0.292 bleibt unverändert. Die vier Desktop-WebKit-Fahrten in C endeten ohne Seitenabsturz. Die Umkehr der Startreihenfolge verändert die Laufzeiten jedoch so stark, dass ein zuverlässig schnellerer Start und Fernaufbau für den gesamten Viewer nicht belegt sind. Die abweichenden Ladestände und die langsameren Starts in der Gegenprobe sprechen gegen die Übernahme der Kombination. Die Gegenprobe ersetzt keinen der vorab festgelegten Durchläufe.

Für einen Test ohne Quellcode steht die [geprüfte Webfassung C als ZIP](https://github.com/Klotzkette/isometric-berlin/archive/1b51cb75d44682a361a3b3d6ba05361c360f3570.zip) bereit. Nach dem Entpacken startet der lokale Server mit Python 3 über `OPEN-3D-WINDOWS.bat` oder `python3 serve-local.py`. Der Download belegt rund 762 MB, entpackt sind es 933 MB. Die Größenersparnis des Speicherversuchs betrifft die komprimierte Ablage bestimmter Geometriepuffer im Browser. Der komplette Download ist nicht kleiner geworden.

**Nächster Messpunkt.** Der frühe Aufbau des Geländes und die Wartezeit zwischen den Zeichenaufträgen müssen getrennt gemessen werden. In den beiden ersten WebKit-Fernfahrten mit C entfielen deutlich mehr Millisekunden pro Bild auf die Zeit zwischen den Aufträgen als auf das Zusammenstellen der Szene. Darin können sich Wartezeiten auf den Grafiktreiber, der Takt des Browsers und das Laden der Daten überlagern. Für den nächsten Vergleich sollten zunächst beide Fassungen mit festem, bereits geladenem Gelände und dann mit derselben Reihenfolge der ankommenden Pakete laufen. Das kann zeigen, wie viel der Abweichung die wechselnde Last beim Nachladen erklärt. Die Sichtweite, die geometrischen Details und die Auflösung bleiben unverändert.
