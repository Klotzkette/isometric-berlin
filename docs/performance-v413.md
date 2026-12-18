# Bildaufbau, Arbeitsspeicher und Behrenstraße · Prüfstand 1.0.293

[Öffentlicher Webviewer 1.0.292](https://klotzkette.github.io/isometric-berlin/?v=1.0.292&lang=de&theme=day) · [Browservergleich](browser-v413.md) · [Messdaten der Grafiktests](measurements-v413.json) · [Fassadenvergleich](dz-bank-south-v413.md)

**Dieser Bericht beschreibt den ersten Prüfstand B.** Der [zweite Prüfstand C](roads-v413.md) enthält dieselben Änderungen sowie eine andere Übertragung der Straßen im Desktop-Hintergrundprozess. Der neue Vergleich dokumentiert beide Prüfungen getrennt.

**Entscheidung nach dem ersten Versuch.** Bei gleicher Geländeabdeckung und identischem Objektbestand erfüllen alle fünf zusätzlichen Desktop-Fernbildpaare die Bildgrenze. Die Bewegung in Edge auf Windows wurde in der Ferne um 6,8 % schneller, gemessen an der mittleren Bildzeit. Im Touchprofil auf macOS nahm die Bildzeit um 19,9 % zu. In zwei von drei Bewegungstests auf Desktop-WebKit stürzte der neue Stand ab. Deshalb bleibt die öffentliche Website bei 1.0.292. [Messwerte und Ausfälle im gesamten Viewer](#wirkung-im-gesamten-viewer)

## Aufgabe und Maßstab

Verglichen werden der [Stand 1.0.292](https://github.com/Klotzkette/isometric-berlin/commit/2dcd36b493824acfaf204aa8f004673844598113) und der [ersten Prüfstand von 1.0.293](https://github.com/Klotzkette/isometric-berlin/commit/2977c37b6cccdef5c58b4ba502469c1a97d2542a). Bei jeder isolierten Änderung galt vor dem Vergleich die Schwelle von mindestens drei Prozent kürzerer Zeit für den untersuchten Arbeitsschritt. Einzelgewinne lassen sich weder addieren noch als Geschwindigkeitsgewinn der ganzen Anwendung ausgeben.

Für die isolierte Grafikprüfung müssen die RGBA-Prüfsummen bei gleicher Kamera übereinstimmen. Bei der Speicheroptimierung zählt die vollständige Bytefolge und bei der Fassadenprüfung die Identität der vorhandenen Geometrie, Farben und Matrizen. Die übergreifende Grenze für vergleichbare, unveränderte Bildbereiche im Browser bleibt SSIM ≥ 0,99. Bilder, bei denen verschiedene Teile noch laden, sind gesondert auszuweisen. Die neue Architektur an der Behrenstraße wird gegen die vorhandenen Wände und Bildquellen geprüft. Keine der Maßnahmen ändert die Sichtweite, die Auflösung, die Einblendgrenzen, die Reihenfolge der Datenanforderungen oder die Detailstufen.

## Ausgangsmessung

Im Chromium-Profil mit Software-WebGL unter Linux war die Wartezeit innerhalb der gemessenen Grafikaufrufe der größte einzelne Zeitposten. Der Wrapper um die WebGL-Funktionen erhielt 174,47 von 471,74 Profilsekunden. Beim ersten Bild entfielen 13,95 Sekunden auf die Abfrage der Shaderprotokolle, 3,67 Sekunden auf die Programmprotokolle und 1,24 Sekunden auf Programmparameter. Eine solche Abfrage kann auch das Ende früherer Grafikarbeit abwarten. Die Fehlerdiagnose bleibt aktiv.

Beim zusätzlichen Sprung zur Übersicht über den Stadtkern (Position 1.150 / 1.770 / 1.200 m, Ziel 0 / 2 / 0 m) blockierte eine einzelne Abfrage rund 97 Sekunden. Diese Zusatzmessung von 1.0.292 überschritt die Wartegrenze von 120 Sekunden. Sie geht weder als fertige Ansicht noch als Zeitgewinn in die Auswertung ein. Die folgenden drei Kameras waren vorher bereits aufgezeichnet. Das Profil lief unter hoher Auslastung auf dem gemeinsamen Testrechner. Es eignet sich zur Lokalisierung der Arbeit, nicht zur Vorhersage von Ladezeiten am eigenen Computer.

| Blick | Dreiecke im protokollierten Gesamtbild | Auffällige Einzelgruppe | Dreiecke dieser Gruppe |
|---|---:|---|---:|
| Nah | 2.201.730 | Bodenplatten | 497.664 |
| Mittel | 473.786 | Kulturbrauerei | 96.564 |
| Fern | 1.569.440 | Bänke, Beckenränder und Geländer im Volkspark Friedrichshain | 211.224 |

## Durchlauf 1 · Sichtbare Bereiche in der Ferne

**Hypothese.** Die grobe Sichtprüfung ließ die gesamte Objektgruppe im Volkspark Friedrichshain durch. Ein beträchtlicher Teil ihrer Bauteile lag außerhalb des Sichtfelds. Die vorhandene feinere Prüfung kann solche Abschnitte vor dem Zeichnen auslassen. Die erste CPU-Probe ergab im Fernbild 10.944 statt 211.224 Dreiecke allein für die Ausstattung im Friedrichshain. Die geprüften Rathausfenster und Bayer-Fassaden brachten bei diesen Kameras keinen Vorteil und blieben bei ihrer bisherigen Behandlung. Auch die Rundbögen bleiben unverändert.

**Umsetzung.** Die [Berechnung der sichtbaren Abschnitte](../src/app/src/groundDrawRangesV383.ts) prüft nun sieben statische Gruppen für den Volkspark Friedrichshain, den Humboldthain, Anlagen in Mitte, die Kulturbrauerei, die Hagenauer Straße und die Bahn in der Europacity. Für je 16 aufeinanderfolgende Quader wird der vollständig umschließende Raum einschließlich fünf Zentimetern Reserve berechnet. Gezeichnet werden bis zu zwei zusammenhängende Abschnitte. Sie behalten ihre ursprüngliche Reihenfolge und die zugehörigen Farben. Unklare Shader erhalten die vollständige Gruppe. Die bisherigen Prüfungen auf veränderte Daten, Kameras und Programme bleiben erhalten.

**Bildprüfung.** Der [Regressionstest](../src/app/tests/park-draws-v413.test.ts) kontrolliert die ausgelassenen Elemente anhand einzelner Quader mit vier Kamerapositionen, je fünf Schwenkwinkeln einschließlich Rückkehr, geänderten Matrizen und unbekannten Shadern. In Chromium mit SwiftShader wurden die sieben Originalgruppen ohne die übrige Stadt gezeichnet. Vorher und nachher blieb der Grafiktreiber gleich. Zwei Paare liefen in entgegengesetzter Startreihenfolge. Die erste Messung teilte sich den Rechner anfangs mit dem umfangreichen Profil. Daher zählen auch die Richtung des zweiten Paars, die Volumina und die unabhängigen Bildprüfungen.

Die Kameras entsprechen den drei Posen aus dem [Browsertest](browser-v413.md). Das Sichtfeld beträgt 47 Grad, das Seitenverhältnis 1,6. Nach der ersten Zeichnung folgen fünf RGBA-Vergleiche mit 512 × 320 Pixeln. Dabei wird der Startwinkel zweimal wieder erreicht. Die Bildzeiten stammen aus 16 Schritten pro Paar mit 128 × 80 Pixeln nach drei Aufwärmbildern. Die Auflösung gilt nur für den isolierten Test. Eine synchrone Pixelabfrage schließt jedes Bild ab. Die erste Zeichnung misst den bereits aufgebauten Ausschnitt. Die zwei Varianten verwenden denselben Renderer und die gleichen Puffer. Nach Aufbau der Szene fließen in beiden Varianten null zusätzliche Netzwerkbytes pro Bild.

| Abstand | Erste Zeichnung ms | Mittel ms | 1 % Low FPS | 0,1 % Low FPS | Aufrufe je Bild | Dreiecke je Bild | Heap MB |
|---|---:|---:|---:|---:|---:|---:|---:|
| Nah | 1217,8 → 798,5 | 953,33 → 402,36 | 0,43 → 1,10 | 0,43 → 1,10 | 5,00 → 7,00 | 302160 → 131100 | 91,0 → 91,7 |
| Mittel | 244,2 → 18,1 | 407,56 → 26,16 | 1,22 → 10,22 | 1,22 → 10,22 | 2,00 | 141012 → 8064 | 66,8 → 71,7 |
| Fern | 1679,5 → 318,0 | 943,27 → 493,46 | 0,49 → 1,13 | 0,49 → 1,13 | 3,19 → 4,00 | 357989 → 162684 | 74,3 → 67,9 |

Die Spalten für langsame Bilder verwenden 1.000 geteilt durch den mittleren Abstand in Millisekunden der langsamsten 1 bzw. 0,1 Prozent, auf ganze Intervalle aufgerundet. Bei 32 Bildern fällt beides auf das langsamste Intervall zurück. Die Angaben zum Heap sind Spitzenwerte aus JavaScript-Stichproben. Sie enthalten auch die geladenen Testdaten. Die Bildrate im kompletten Viewer hängt von erheblich mehr Arbeit ab.

**Entscheidung.** In beiden Fernpaaren sank die mittlere Bildzeit, zusammen um 47,7 %. Die sieben Gruppen erforderten dabei 54,6 % weniger Dreiecke und im Mittel 0,81 zusätzliche Zeichenaufrufe. Alle 30 Einzelvergleiche stimmten pixelgenau überein. Im Mittelbild lagen sämtliche sieben Gruppen außerhalb des Bilds oder unter der Pixelgröße. Dort bestanden beide Aufnahmen nur aus dem Hintergrund. Der große Zeitunterschied im Mittelbild belegt den Aufwand für unsichtbare Geometrie. Die anderen Bilder und die geometrische Einzelprüfung sind für die sichtbaren Details ausschlaggebend. In der Ferne trugen die sieben Gruppen bei den Kontrollbildern 114 bis 121 Pixel bei. Der übrige Bildinhalt wird im gesonderten Browsertest geprüft.

### Lange Kontrollmessung

Für eine durchgehend sichtbare Gruppe mit 2.557 Quadern aus dem Mitte-Modell liefen acht Paare mit wechselnder Startreihenfolge und je 125 Zeichnungen. Es sind also 1.000 Bilder je Entfernung und Variante. Die 1-%-Angabe umfasst die zehn langsamsten Intervalle, die 0,1-%-Angabe das langsamste. Alle übrigen Einstellungen einschließlich der Pixelprüfung und des fehlenden Netzwerkverkehrs pro Bild blieben gleich. Die Kamera blickt auf 2.188 / 21 / −1.515 m. Der Höhenunterschied zum Ziel und der horizontale Abstand betragen jeweils 42, 241 bzw. 969 m. Der Winkel schwankt um 0,67 rad mit einer Amplitude von 0,025 rad.

| Abstand | Erste Zeichnung ms | Mittel ms | 1 % Low FPS | 0,1 % Low FPS | Aufrufe je Bild | Dreiecke je Bild | Heap MB |
|---|---:|---:|---:|---:|---:|---:|---:|
| Nah | 198,8 → 159,5 | 95,31 → 66,12 | 2,49 → 1,88 | 2,00 → 1,20 | 1,00 → 2,00 | 30684 → 15168 | 69,8 → 77,0 |
| Mittel | 218,0 → 153,6 | 126,18 → 144,36 | 1,13 → 1,15 | 0,90 → 0,83 | 1,00 | 30684 | 43,9 → 47,3 |
| Fern | 104,1 → 92,1 | 102,79 → 105,83 | 2,02 → 1,77 | 0,89 → 1,47 | 1,00 | 30684 | 50,4 → 53,8 |

Alle 120 Bildpaare stimmten pixelgenau überein. Das sind fünf Kontrollbilder aus jeder der 24 gepaarten Sequenzen. Die Messung erfasst keine vollständige Einzelbildanalyse des ganzen Films. Die CPU war gleichzeitig mit anderen Tests und dem Erstellen der Pakete beschäftigt.

Im Nahbereich fiel die mittlere Zeit in sieben von acht Paaren, zusammen um 30,6 %. Die langsamsten Bilder verschlechterten sich. In der Mitte und in der Ferne ging jeweils die komplette Gruppe mit unverändert einem Zeichenaufruf an die Grafikkarte. Hier streuten die paarweisen Veränderungen zwischen −45,4 und +114,6 % bzw. zwischen −28,3 und +96,9 %. Die Mittelwerte lagen um 14,4 bzw. 3,0 % höher. Für diese Ansichten gibt es keinen nachgewiesenen Zeitgewinn. Die Entscheidung für die Änderung beruht auf dem Vergleich der sieben Gruppen im festgelegten Kamerapfad. Als Nächstes lohnt die getrennte Messung des CPU-Aufwands der Sichtprüfung bei vollständig sichtbaren Gruppen und der Ausreißer auf einem Rechner mit eigener Grafikkarte.

### Den Vergleich wiederholen

Der [Test](replay-v413/compare.py) lädt die bisherige Zeichenlogik mit Git aus dem Vergleichsstand und die neue aus dem Arbeitsverzeichnis. Beide verwenden dieselben [Objekte und Kameras](replay-v413/compare.js). Die gemessenen Bildzeiten enthalten die Wartezeit für das Auslesen eines Pixels. Das Auslesen findet ausschließlich im Test statt. Die 512 × 320 großen Vergleichsbilder werden vollständig gehasht. Bei einem Bildunterschied, WebGL-Fehler oder Verlust des Kontexts bricht der Test ab.

Vorausgesetzt sind der ausgecheckte Stand 1.0.293 inklusive der Git-Historie, die installierten Abhängigkeiten unter `src/app`, Bun im Suchpfad, Python mit Playwright und Chromium. Hier kamen Bun 1.3.10, Playwright 1.62.0 und Chromium 156.0.8078.79 mit SwiftShader zum Einsatz. Vom Stammverzeichnis des Projekts aus sind die beiden Aufrufe

```sh
python docs/replay-v413/compare.py groups /tmp/berlin-groups.json
python docs/replay-v413/compare.py control /tmp/berlin-control.json
```

Der Schalter `--smoke` verkürzt den Lauf für die Funktionsprüfung. Bei abweichendem Programmpfad lässt sich `--chromium` angeben. In den [Rohdaten](measurements-v413.json) kennzeichnet `arm` mit dem Wert 0 die bisherige Fassung und mit dem Wert 1 die neue. Auf den SHA-256-Wert folgt die Zahl der Pixel mit anderer Farbe als der Hintergrund. Exakte Zeiten und Heap-Spitzen hängen vom Betriebssystem und von der parallelen Last ab.

## Durchlauf 2 · Nachgeladene Stadtteile

Im zweiten Durchlauf lag der Fokus auf der Zeit für das Nachladen der Stadtteile. Die synchrone Kompression von Positions- und Farbwerten beanspruchte 21,01 von 30,00 Sekunden der gemessenen Kompressionszeit über sechs Anfahrten. Getrennte Bytefolgen und Differenzen innerhalb dieser Folgen reduzierten die Wiederholungsarbeit. Eine kleinere Hashtabelle allein sparte im Vorversuch kaum Platz. Die [vollständige Variante](district-backing-v413.md) verkürzte den Median für Komprimieren und Wiederherstellen um 46,2 % im Nahbereich, 25,8 % in der Mitte und 44,6 % in der Ferne.

Die Summe der gespeicherten Nutzdaten der 110 geprüften Puffervorkommen sank von 33.990.045 auf 10.334.759 Byte. Der Vergleich umfasst wiederkehrende Daten aus mehreren Fahrten. Er misst die komprimierte Ablage im Browser. Beim Wiederherstellen werden je Block bis zu 256 KiB temporärer Speicher benötigt. Alle 91.671.324 Ausgangsbytes und die 404 Unterbrechungspunkte blieben erhalten. Der nächste Prüfpunkt ist der Aufwand beim gleichzeitigen Wiederherstellen mehrerer sichtbarer Puffer nach Verlust des WebGL-Kontexts.

## Durchlauf 3 · Fassadenkontrolle beim Start

Im Startprofil fielen mehrere Fassadenprüfungen auf. Die vier Rückruffunktionen zur Prüfung der Modellmerkmale benötigten 4,72 von 7,32 Profilsekunden im Wilhelmstraßen-Modul. Reine Schleifenumstellungen ohne kompaktere Datensätze brachten keinen verlässlichen Gewinn. Geprüft und übernommen wurde die gemeinsame [Speicherung und Prüfung der Merkmale](wilhelm-v413.md). Sie benötigte 4,7 % weniger CPU-Zeit in V8 und 24,8 % weniger in JavaScriptCore unter Bun. Alle acht Geometrievergleiche blieben bytegleich. Die vollständige Prüfung der geladenen Modelle benötigte in der gezeichneten Variante 8,0 % und in der Blockansicht 3,5 % weniger CPU-Zeit. Ein Zusatzversuch mit veränderbaren synthetischen Quelldaten blieb mit 2,9 % unter der Schwelle. Auf das Auslassen vermeintlich doppelter Prüfungen wurde verzichtet. Zwischen den Aufrufen könnten sich Quelldaten ändern. Der nächste Prüfpunkt ist der verbleibende Zeitbedarf der Geometrieprüfsummen.

## Gestaltung an der Behrenstraße

Die [Wohnfassade der DZ Bank](dz-bank-south-v413.md) erhält ihre Faltungen, Fenster, Brüstungen und Eingänge direkt am bestehenden Baukörper. Der erste Entwurf verdeckte Teile der fünften Fensterreihe. Die korrigierte Fassung wurde an allen 117 Fenstern geprüft. Die zusätzliche Gruppe benötigt 79.992 Byte in der gezeichneten Ansicht bzw. 63.652 Byte in der Blockansicht und beansprucht bei Sichtbarkeit einen weiteren Zeichenaufruf. Die Abmessungen der kleinen Bauteile sind Schätzungen anhand zweier Fotografien.

[Frontalansicht in 1.0.292](screenshots/dz-bank-behrenstrasse-v412.png) · [Frontansicht der Behrenstraße 73](screenshots/dz-bank-behrenstrasse-v413.png) · [Blick von Westen](screenshots/dz-bank-von-westen-v413.png) · [US-Botschaft mit Wohnflügel der DZ Bank](screenshots/us-dz-bank-v413.png) · [Bisheriger Blick auf die US-Botschaft](screenshots/us-behrenstrasse-v412.png)

Die drei neuen Aufnahmen stammen aus dem [vollständigen Viewer unter WebKit 26.5](https://github.com/Klotzkette/isometric-berlin/actions/runs/50342083593/job/155297022711). Die 1.044 Instanzen waren in den Nahansichten geladen. Für die Frontalansicht begrenzte die Kamerasteuerung den Winkel auf 87 Grad. Die tatsächliche Kameraposition war 515,044 / 21,341 / 499,488 m mit Blick auf 511 / 19 / 455 m bei 47 Grad Sichtfeld. Der Blick von Westen beginnt bei 478 / 26 / 482 m mit Ziel 509 / 19 / 455 m bei 58 Grad Sichtfeld.

**Die Linien vor den Fenstern.** Der [Kartenverlauf der Berliner Mauer von 1989](../src/app/src/BerlinBoundariesV200.ts) liegt wie die Landesgrenze über dem Modell. Der Viewer zeigt beide Linien bewusst auch über den Gebäuden. Eine unabhängige Projektion der Mauerdaten erklärt die roten Linien in beiden Aufnahmen. In der Frontalansicht liegen 2.855 von 2.855 rotbetonten Pixeln der Zeilen 350 bis 389 innerhalb von 1,5 Pixeln der projizierten Mauersegmente. In der Sicht von Westen sind es 761 von 762 Pixeln in den Zeilen 278 bis 287. Die Auswertung zählt ab Zeile null und verwendet Rotwerte über 39, die mehr als doppelt so hoch wie der Grün- und der Blauwert sind. Die [Tests zur Sichtbarkeit](../src/app/tests/detail-visibility-motion.test.ts) verlangen das Beibehalten dieser Karteneinträge bei wechselnder Entfernung.

Im [Kontrolllauf von 1.0.292](https://github.com/Klotzkette/isometric-berlin/actions/runs/50345868169) stimmten bei allen drei Bildern Kameraposition, Ziel und Sichtfeld exakt mit 1.0.293 überein. Bereits in der Vorgängerversion lagen frontal 3.185 von 3.185 und von Westen 733 von 734 rotbetonten Pixeln auf denselben Linien innerhalb derselben Toleranz. Der direkte Kontrolllauf sprang vom Weinbergspark zur US-Botschaft. Auf der zuvor geprüften [längeren Strecke](https://github.com/Klotzkette/isometric-berlin/actions/runs/50344149343) war 1.0.292 zweimal in WebKit beim Wechsel vom Pergamonmuseum zur Letzten Instanz abgestürzt. 1.0.293 bewältigte diese Strecke im ersten Lauf. Daraus lässt sich keine allgemeine Absturzrate ableiten.

© OpenStreetMap contributors · 3D building models: Geoportal Berlin (dl-de/zero-2-0) · Visual references: Wikimedia Commons/Wikipedia

## Wirkung im gesamten Viewer

[Einzelläufe einschließlich 1-%- und 0,1-%-Werten, Speicher, Draw Calls und Datenübertragung](browser-v413.md) · [Messdaten aus dem Browser](measure-browser-v413.json)

Die isolierten Versuche erfüllten ihre jeweilige Schwelle. Auf den gesamten Viewer übertragen ergaben sich je nach Rechner und Blickrichtung unterschiedliche Ergebnisse. Negative Werte bedeuten kürzere Bildzeiten. Ein Paar umfasst beide Versionen auf derselben Maschine. Auf beiden Systemen liefen lokale HTTP-Server, sodass die Messung den Einfluss der öffentlichen Website nicht beziffert.

| Plattform | Paare | Kaltstart in s | Erstes Fernbild in ms | Bildzeit nah | Bildzeit mittel | Bildzeit fern | Abdeckung nach 30 s | Abdeckung nach 90 s |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge | 2 | 23,16 → 23,65 | 46,45 → 59,30 | -5,73 % | -11,31 % | -6,77 % | 19,35 → 20,35 % | 45,15 → 48,70 % |
| WebKit | 1 | 63,98 → 50,66 | 428,00 → 471,00 | -11,05 % | -24,35 % | -3,57 % | 32,50 → 32,50 % | 63,80 → 76,60 % |
| Touch | 2 | 48,15 → 51,40 | 200,00 → 236,00 | 1,33 % | 8,61 % | 19,90 % | 99,00 → 97,80 % | 100,00 → 100,00 % |

Auf Windows mit Edge und SwiftShader war die Bewegung in beiden Reihenfolgen im Mittel- und Fernbereich schneller. Der erste Fernframe dauerte im Mittel knapp 13 ms länger. Nach 90 Sekunden waren im Mittel 3,55 Prozentpunkte mehr der abgefragten fernen Bodenstellen belegt. Bei der Bewegung vergingen in der Fernansicht auch im neuen Stand rund 992 bzw. 1.238 ms zwischen zwei Zeichenaufträgen außerhalb des Three.js-Composers. Der nächste Engpass liegt also in diesem Zeitraum. Darin können das Abarbeiten der Grafikaufträge, Wartezeiten des Browsers und das Laden der Stadtteile stecken. Um diese Anteile zu trennen, braucht es eine weitere Zeitmessung auf einem Windows-Rechner mit Hardwarebeschleunigung.

Das Touchprofil unter macOS zeigte je nach Reihenfolge gegensätzliche Ergebnisse. Der Fernlauf dauerte pro Bild bei zuerst ausgeführter alter Fassung 4,0 % weniger und bei zuerst ausgeführter neuer Fassung 36,2 % mehr Zeit. Die Auslastung der Testrechner schwankte stark. Über die beiden Paare verschlechterte sich die mittlere Zeit um 19,9 %. Bei der ersten Darstellung und bei der Bewegung ist hier keine allgemeine Beschleunigung nachgewiesen. Die Tests liefen auf virtuellen Maschinen. Ein physisches iPhone 16 war nicht beteiligt.

### Sichtbare Unterschiede während des Aufbaus

Die ersten Fernbilder auf beiden Windows-Maschinen und im ersten WebKit-Paar unterschritten während des Ladens teilweise SSIM 0,99. Im neuen Stand waren beim Vergleich bereits 127, 124 bzw. 85 weitere der 1.653 fernen Bodenproben belegt. In der Zusatzprüfung bei identischen Bodenproben, Kameras, Ladezuständen und Objektlisten waren alle vier Windows-Fernbildpaare pixelgleich. Im ersten passenden WebKit-Paar mit 105 Gruppen wichen 14 von 1.024.000 Pixeln um höchstens zwei von 255 Stufen je Farbkanal ab. SSIM lag über 0,9999999.

Ein Touch-Nahbildpaar erreichte beim Nachladen nur SSIM 0,988336. Die 4.022 unterschiedlichen Pixel liegen in den Bildzeilen 66 bis 140. Im älteren Stand waren die Kartenlinien schon zu sehen, im neueren fehlten sie bei dieser Aufnahme noch. In der Gegenrichtung waren alle drei Touch-Vergleiche pixelgleich. Das lässt sich mit einem zeitlichen Versatz beim Laden der Ebenen erklären. Im Bildvergleich wurde kein Pixel ausgeblendet.

Bei dem [stillstehenden Touch-Versuch](https://github.com/Klotzkette/isometric-berlin/actions/runs/50345087244) waren die lokalen Gruppen in beiden Versionen stabil. Der Test erreichte in keiner Version die kombinierte Bedingung aus vollständiger Welt, allen geprüften Linien und zwölf Sekunden Ruhe. Dieser Lauf speicherte nur Statusdaten und erlaubt keinen zusätzlichen Pixelvergleich. Aus dem Bewegungstest sind beide Bildzustände auch für die Vorgängerversion belegt. Der frühe Stand in 1.0.293 stimmt bis auf das letzte RGB-Pixel mit dem [früheren Test von 1.0.291 und 1.0.292](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408) überein. Das Bild mit den sichtbaren Linien ist in beiden Versionen im zweiten Touch-Paar pixelgleich.

Die Bildproben und die Prüfungen der sichtbaren Geometrie schließen einen Verlust von Details für die verglichenen Bereiche weitgehend aus. Sie können weder jede mögliche Kamerafahrt noch die vollständige Abwesenheit kurzer Übergangseffekte auf jedem Gerät bestätigen.

### WebKit im Fernbereich

Ein Gegenlauf mit WebKit auf dem Mac [brach bei 1.0.293 ab](https://github.com/Klotzkette/isometric-berlin/actions/runs/50344721074/job/155306191290). Der letzte Messpunkt lag 49,343 Sekunden nach dem Wechsel zur Fernansicht. Zu diesem Zeitpunkt waren 827 von 1.653 Bodenproben und 53 Objektgruppen sichtbar. Der WebContent-Prozess meldete `EXC_BAD_ACCESS` und `SIGSEGV`. Es gab vorab keinen gemeldeten JavaScript- oder Netzwerkfehler. Dieser Versuch zählt als Ausfall. Die Messwerte bis zum Abbruch ersetzen kein abgeschlossenes Paar.

Der Aufrufstapel beginnt bei `JSC::LLInt::entryOSR` und `llint_function_for_call_prologue`. Zwölf aufeinanderfolgende Einträge, darunter `JSC::asyncGeneratorBodyCall` und `JSC::asyncIteratorNextWithDriver`, sind auch im [Absturzbericht von 1.0.291](https://github.com/Klotzkette/isometric-berlin/actions/runs/50128615883) vorhanden. Dort unterscheiden sich die obersten Einträge. Ähnliche Ausfälle in 1.0.292 sind [dokumentiert](browser-v412.md). Im ausgelieferten Straßenmodul sind die asynchronen Generatoren seit 1.0.292 bytegleich. Die Änderung an den Geometriepuffern greift in der synchronen Kompression. Unterschiede im zeitlichen Ablauf, der Speicherbelegung oder der Optimierung durch JavaScriptCore bleiben möglich. Der Befund beweist weder einen Speichermangel noch eine gemeinsame Ursache.

Ein nächster isolierter Versuch sollte die Übergaben der Straßenpakete durch die verschachtelten asynchronen Generatoren messen und dabei identische Daten, Reihenfolge, Wartepunkte und Abbrüche prüfen. Eine Änderung am Generatorablauf allein auf Verdacht wurde zurückgestellt. Der erfolgreiche Test der Wiederherstellung eines verlorenen WebGL-Kontexts betrifft einen anderen Fehlerfall. Nach einem Prozessabsturz kann der JavaScript-Code im Tab keine Wiederherstellung mehr ausführen.

Die [Wiederholung auf einer zweiten Maschine](https://github.com/Klotzkette/isometric-berlin/actions/runs/50347084384/job/155314395937) endete für 1.0.293 bereits in der mittleren Ansicht mit einem weiteren Tab-Absturz. JavaScriptCore meldete diesmal `EXC_BREAKPOINT` und `SIGKILL` während der Optimierung eines Codeblocks. Beide Ausfälle betrafen Läufe, bei denen der neue Stand zuerst gestartet wurde. Auf beiden Maschinen schloss 1.0.292 den anschließenden Vergleich ab. Der Desktop-WebKit-Lauf in der anderen Reihenfolge war bei beiden Versionen erfolgreich.

**Entscheidung zu B.** Der erste Prüfstand bleibt ausschließlich als Vergleich verfügbar. Trotz des messbaren Gewinns unter Edge erfüllt das Gesamtpaket die geforderte Stabilität nicht. Die Verbesserung des Kaltstarts und der Bewegung auf dem Mobilgerät ist ebenfalls offen. Es erfolgt kein Austausch der öffentlichen Fassung und keine Beförderung zum neuesten Release.

## Prüfung der vorbereiteten Dateien

Der [getestete Webseitenstand](https://github.com/Klotzkette/isometric-berlin/commit/1bdbb14617885003b58d05c34bab9aa3ef8d1cc3) stammt aus dem Produktionsstand `2977c37b`. Im abschließenden Quellcommit folgen die neuen Tests, Bilder und Messdaten sowie die Dokumentation.

- In einem gemeinsamen Durchlauf bestanden 1.032 Tests mit 1.588.683 Assertions in [151 ausgewählten Dateien](replay-v413/tests.txt). Der Aufruf im Verzeichnis `src/app` war `bun test --isolate --max-concurrency 1 --timeout 120000 $(cat ../../docs/replay-v413/tests.txt)`. Weitere 13 Prüfungen der Grenzlinien und der Sichtbarkeit bei Bewegung bestanden in `berlin-boundaries-v200.test.ts` und `detail-visibility-motion.test.ts`.
- Insgesamt bestanden 268 verschiedene Python-Tests. Dazu gehören die 107 Prüfungen der Pakete, des Starts und der Freigabe mit dem fertigen Build. Für zwei Testserver brauchte die Testumgebung eine lokale Netzwerkfreigabe. Der vollständige Paketlauf mit der Freigabe war erfolgreich.
- Für `core-material-v211` bestanden sieben historische und Kernprüfungen mit 162.469 Assertions. Dieser lange Lauf begann vor der letzten Korrektur der gezeichneten DZ-Bank-Variante. Für den endgültigen Quellstand bestanden zusätzlich der aktuelle Vergleich der Blockgeometrie mit zehn Assertions und alle acht Prüfungen der Versionshistorie mit 424 Assertions. Die früheren Geometrie- und Farbpuffer der Blockansicht blieben in beiden Geräteprofilen erhalten.
- Der kurze Wiederholungslauf beider [Grafiktests](replay-v413/compare.py) erzeugte dieselben 60 Bildprüfsummen wie die zugehörigen Ausgangsmessungen, einschließlich der wiederholten Kamerapositionen.

### Umfang des Downloads

Die Größen beziehen sich auf die lokal gebauten Testpakete. Für diese Version wurde kein Release veröffentlicht. Die statischen Importe des Einstiegs einschließlich des Startmoduls belegen zusammen weiterhin 264.721 Byte. Nach gzip-Kompression sind es 86.040 Byte, fünf Byte mehr als bisher. Für die statischen 3D-Importe einschließlich der neuen Architektur beträgt der Zuwachs nach gzip 1.962 Byte. Der vollständige Webbestand wächst um 5.648 Byte auf 933.343.073 Byte. Der Viewer lädt davon jeweils die für den Besuch nötigen Dateien.

Das Compact-ZIP enthält 11.663 Dateien und entpackt genau den Webbestand. Sowohl das Compact-ZIP mit 761.527.934 Byte als auch das Standard-ZIP mit 941.110.146 Byte sind um 2.333 Byte gewachsen. Das TAR-Archiv benötigt 938.590.948 Byte. Die [SHA-256-Werte](measurements-v413.json) stehen bei `archives`. Bei langsamen Verbindungen spart die lokale Installation die wiederholten Übertragungen. Sie ändert nichts am Rechenaufwand der Grafikkarte. Das Standardpaket vermeidet einen Teil der Dekompression für die Umgebung.

### Prüfung der Dateien

Die Produktionsfassung enthält die vollständigen Geodaten. In der separaten Typprüfung mit TypeScript 5.9.3 wurden 516 sehr große JSON-Importe durch strukturgleiche Auszüge vertreten. Die Typprüfung ergab keine Fehler. Für 4.285 Build- und Quelldateien und 6.214 öffentliche Dateien wurde die Übereinstimmung mit dem Quellstand geprüft.

Alle 1.418 JavaScript-Module sind über die Programmeinstiege und ihre 2.060 statischen und 1.079 dynamischen Importe erreichbar. Alle 5.343 wiederverwendeten Dateinamen im Verzeichnis `assets` behalten ihren Inhalt. Die Stadtdateien im Verzeichnis `mesh` blieben unverändert. Die Quellenangaben zur Architektur wurden mit der Webfassung und beiden lokalen Fassungen abgeglichen.

Beide lokalen Ausgaben bestanden den Starttest und jeweils 14 Bereichsabfragen. Geprüft wurden 6.174 Einträge im Stadtverzeichnis und 22 weitere komprimierte Dateien. Alle drei Archive wurden vollständig gelesen und Datei für Datei mit ihrer Vorlage verglichen.

### Browsertest

Der [Funktionstest auf GitHub](https://github.com/Klotzkette/isometric-berlin/actions/runs/50342083593) startete am Blauen Spielplatz im Weinbergspark und prüfte Zoom und Ortswechsel. Alle 19 Aufnahmen und die zugehörigen Kamerapositionen wurden geprüft. In diesen Läufen gab es keine Abstürze, JavaScript-Fehler oder fehlgeschlagenen Dateiabrufe.

- Edge 159 unter Windows zeigte das Amtsgericht Wedding, die Berliner Mauer am Gropius Bau und die Kastanienbaum-Grundschule. Beim Auslesen der Grafikdaten meldete der Treiber vier Wartezeiten.
- WebKit 26.5 unter macOS zeigte das Pergamonmuseum, Zur letzten Instanz und das alte goldene Kuppelkreuz. Drei zusätzliche Aufnahmen zeigen die US-Botschaft und die DZ Bank von der Behrenstraße. In beiden Ansichten der Bank lagen die 1.044 Fassadenteile als eine Instanzgruppe im Sichtbereich. Die Kamerasteuerung begrenzte den frontalen Blick wie vorgesehen auf 87° zur Senkrechten. Dadurch stand die Kamera auf einer Höhe von 21,34 Metern im Modell.
- Im simulierten Touchprofil von WebKit waren Heinrich Heine, Bertolt Brecht und das Bode-Museum zu sehen. Nach einem absichtlich ausgelösten Verlust des WebGL-Kontexts kehrte das Museum ohne Neuladen zurück. WebKit meldete einen Löschversuch für ein Objekt eines anderen Kontexts. Beide WebKit-Profile ignorierten die Browseroption `interactive-widget`.

Im Touchprofil meldete die Prüfung für den Berliner Norden 49-mal eine Abweichung im Gelände. Diese Prüfung ist weiterhin offen. Ein physisches iPhone wurde in diesen Läufen nicht geprüft.

### Offene Punkte

Die [bekannte Einschränkung im Berliner Norden](performance-v412.md#bestehende-einschränkung-im-berliner-norden) bleibt bestehen. Wenn die zusätzlichen Geländedaten ihre Quellenprüfung nicht bestehen, behält der Viewer das bisherige Modell. Die Prüfung bleibt aktiv. Tests mit Touch-Eingaben auf macOS beantworten die Frage nach der Speichergrenze auf einem realen iPhone nicht.
