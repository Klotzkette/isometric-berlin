# Step 10 · Aufstieg und Fernsicht in 1.0.294

## 1 · Engpass und Vorgabe

Basis ist [1.0.293 C](https://github.com/Klotzkette/isometric-berlin/commit/688c2e38d41bd65a4d33488d0380ee42a1975c1d). Die erste Untersuchung ordnete die vorhandenen Ankunftszeiten jeder Kachel den tatsächlich hinzugekommenen Bodenproben zu. In zwölf Fernansichten füllten 886 der 1.180 bis zur 75-Prozent-Marke veröffentlichten Pakete keinen zusätzlichen Messpunkt jenseits eines Kilometers. Sie belegen 72,73 von 171,36 Sekunden der älteren Aufzeichnung. In der Kontrollgruppe der neuen Messung entfallen 21,51 von 49,05 Sekunden auf solche Intervalle. Die Kontrolle wiederholt alle 36 unveränderten Publikationsfolgen bis zur Messmarke.

In dieser Stufe bremst die Reihenfolge der seriellen Veröffentlichung. Auch ein Paket, das gerade keinen Punkt in der Ferne füllt, kann ein wichtiges Gebäude, Begleitgeometrie oder Boden im Vordergrund enthalten. Die verstrichene Zeit schließt überlappende Arbeit ein. Sie lässt sich keinem einzelnen CPU-Kern oder der GPU zurechnen. Aus diesem Versuch folgt keine Aussage über den größten Engpass der gesamten Webseite.

**Vorab gewählte Schwelle** sind mindestens drei Prozent weniger Veröffentlichungen bis zu 75 Prozent der abbildbaren Fernproben, summiert über zwölf Fernkameras. Die ersten 21 Plätze im Plan, die zugelassenen Pakete, die Reihenfolge bei Nahansicht und vor der Detailphase müssen gleich bleiben. Die Kontrollmessung zählt auch die Pakete bis zu 90 Prozent und die Zeit mit echter Geometrie bis 75 Prozent. Die visuelle Freigabe erfordert zusätzlich gleiche Ausgabe bei vergleichbarem Datenstand, SSIM ab 0,99 und störungsfreie Bewegungsproben. Die absichtlich neu gezeichneten Motive werden separat inspiziert.

## 2 · Einzelne Hypothese

Bei weit aufgezogener Kamera ab 900 m Abstand und 300 m Höhe sollen die Bodenpakete mit den meisten Treffern jenseits von 1.000 m um den Zielpunkt früher an die Reihe kommen. Dazu dienen die schon vorhandenen 375 Sehstrahlen, Kartenmasken und eine kompakte Liste mit mindestens zwei Treffern. Es werden höchstens 24 Pakete ab Index 22 auf jeden zweiten Platz vorgezogen. Der Rest behält seine relative Reihenfolge. Die erste Versuchsfassung durchsuchte die ganze Liste bis zu 24-mal. Das Einmal-Sammeln vermeidet diese wiederholten Abfragen und liefert dieselben Messpfade. Es gibt keine neuen Anfragen neben den bestehenden drei Plätzen, keine zusätzliche Detailstufe, keine kleinere Auflösung und keine neuen Ausblendkriterien.

## 3 · Kontrollierter Vergleich

[Messlauf mit zwei unabhängigen Kamerawinkeln](https://github.com/Klotzkette/isometric-berlin/actions/runs/50766834565) unter Ubuntu 24.04, Bun 1.3.10, je eine Messung pro Variante und Position, abwechselnde Reihenfolge innerhalb jedes Winkels. Pro Paar startet eine frische Stadt mit vorab geladenem Manifest. Dateien liegen lokal auf dem Runner mit einer Wartezeit von 42 ms je Abruf. Die Vorbereitung wärmt den Dateicache. Der Aufbau lädt die echten komprimierten Pakete und meldet das Einhängen in die Szene. Die Uhr für veröffentlichte Bilder läuft mit 60 Hz. WebGL und der Browser sind in diesem Versuch ausgeklammert. Der abgebrochene lokale Vorversuch bei konkurrierenden Builds floss nicht ein.

Der [Regressionstest](../src/app/tests/aerial-coverage-v414.test.ts) projiziert unabhängig 128 × 80 Strahlen auf das Bodenniveau. Sechs Ziele, zwei Winkel, drei Abstände, 48° Bildwinkel, Seitenverhältnis 1,6. Der Nenner umfasst Bodenpunkte jenseits des 1-km-Radius mit zugelassenem Besitzer in den unveränderten Bezirks- und Regionalmasken. Er repräsentiert weder die Gesamtfläche Berlins noch den Anteil fertiger Fassaden. Die Zahl der Aufrufe enthält auch begonnene Vorababrufe. Datenmengen beziehen sich auf ausgelieferte Nutzdaten bis zur Messmarke, inklusive bereits abgeschlossener Vorababrufe. Das Geometriemaximum ist der höchste zum Messzeitpunkt belegte Wert aus zwölf Ansichten. Der Gesamtspeicher eines Browserprozesses ist größer.

| Bereich | Zeit bis 75 % gesamt | Pakete bis 75 % | Pakete bis 90 % | Abrufe | Übertragen in MB | MB/s effektiv | Geometrie max. in MB |
|---|---:|---:|---:|---:|---:|---:|---:|
| Nah | 25,17 → 24,61 s | 502 → 502 | 1.175 → 1.175 | 445 → 447 | 79,43 → 79,19 | 3,16 → 3,22 | 117,20 → 117,20 |
| Mittel | 37,64 → 33,78 s | 870 → 680 | 2.144 → 2.011 | 693 → 528 | 129,26 → 117,36 | 3,43 → 3,47 | 188,08 → 186,20 |
| Fern | 49,05 → 43,33 s | 1.180 → 874 | 2.155 → 1.825 | 806 → 595 | 179,70 → 162,55 | 3,66 → 3,75 | 260,99 → 252,06 |

**Entscheidung für den Prüfstand.** Die Arbeitsmenge fällt um 25,9 % in der Ferne und 21,8 % in der Mitte. In vier der zwölf Fernansichten sind weniger Schritte nötig, in acht gleich viele. Keine der 36 Ansichten braucht mehr Schritte bis 75 %. Die gemessene Zeit sinkt in der Ferne um 11,7 %, in der Mitte um 10,2 %. Zwei der fünf veränderten mittleren Ansichten waren trotz kleinerer Schrittezahl um 143 bzw. 22 ms langsamer. Die unveränderte Nahreihenfolge liefert nur eine Schwankung von 2,2 %. Der Median bis zur ersten Fernkachel liegt bei 60,75 bzw. 61,11 ms. Die Planung steigt von 13,90 auf 14,88 ms. Es gibt keinen Beleg für einen schnelleren ersten Pixel aus dieser Maßnahme. Die Paketmenge der vollständigen Stadt bleibt gleich.

**Nächster Messpunkt.** Zwei zentrale Fernansichten beanspruchen nach der Umstellung zusammen noch 38,25 der 43,33 Sekunden. Insbesondere die großen dortigen Bodenpakete, ihre Vorbereitung und die Zeit bis zur tatsächlichen Bildschirmdarstellung verdienen eine getrennte Messung. Die erste Bildabgabe bei Bewegung bleibt eine eigene Prüfung.

## 4 · Einzelwerte

Die Kennung bezeichnet Bereich, X des Zielpunkts und die Höhe des ungezoomten Kameravektors. Der Test enthält alle zugehörigen Z- und Blickkoordinaten. Jede Tabellenzelle zeigt vorher → nachher.

| Kamera | Pakete | Zeit in ms | Abrufe | Nutzdaten in Byte | Geometriepuffer in Byte |
|---|---:|---:|---:|---:|---:|
| near_2140_1250 | 112 → 112 | 6588 → 6404 | 84 → 84 | 30299635 → 30299635 | 92693874 → 92693874 |
| near_2140_650 | 164 → 164 | 13044 → 12794 | 147 → 147 | 39073126 → 39073126 | 117204323 → 117204323 |
| near_-21559_1250 | 11 → 11 | 446 → 428 | 10 → 10 | 260589 → 260589 | 3878536 → 3878536 |
| near_-21559_650 | 2 → 2 | 109 → 108 | 4 → 4 | 127953 → 127953 | 295767 → 295767 |
| near_5810_1250 | 48 → 48 | 1140 → 1097 | 45 → 45 | 3458436 → 3458436 | 7974741 → 7974741 |
| near_5810_650 | 37 → 37 | 790 → 813 | 35 → 35 | 2013177 → 2013177 | 4718414 → 4718414 |
| near_14900_1250 | 9 → 9 | 209 → 170 | 9 → 9 | 210331 → 167311 | 656729 → 656729 |
| near_14900_650 | 8 → 8 | 261 → 307 | 7 → 8 | 219869 → 252508 | 801671 → 801671 |
| near_-8400_1250 | 4 → 4 | 191 → 191 | 6 → 6 | 609713 → 609713 | 462798 → 462798 |
| near_-8400_650 | 11 → 11 | 403 → 392 | 9 → 9 | 403593 → 403593 | 3264367 → 3264367 |
| near_8200_1250 | 40 → 40 | 709 → 677 | 36 → 37 | 1050078 → 835525 | 2912985 → 2912985 |
| near_8200_650 | 56 → 56 | 1285 → 1231 | 53 → 53 | 1700702 → 1684872 | 4541755 → 4541755 |
| mid_2140_1250 | 255 → 249 | 12651 → 12794 | 178 → 171 | 58476159 → 57591944 | 188080562 → 186197245 |
| mid_2140_650 | 235 → 183 | 16207 → 14741 | 193 → 141 | 51206593 → 46453682 | 155185714 → 144163614 |
| mid_-21559_1250 | 13 → 13 | 482 → 476 | 11 → 11 | 311875 → 311875 | 4631768 → 4631768 |
| mid_-21559_650 | 11 → 11 | 434 → 448 | 9 → 9 | 193929 → 193929 | 4393433 → 4393433 |
| mid_5810_1250 | 182 → 70 | 3752 → 1766 | 150 → 60 | 11750721 → 6139869 | 28127091 → 15295986 |
| mid_5810_650 | 79 → 60 | 1802 → 1275 | 65 → 50 | 4001566 → 3271510 | 9295785 → 7950780 |
| mid_14900_1250 | 15 → 15 | 263 → 310 | 13 → 14 | 279423 → 301859 | 1423714 → 1423714 |
| mid_14900_650 | 13 → 13 | 323 → 270 | 12 → 11 | 254288 → 231852 | 1206169 → 1206169 |
| mid_-8400_1250 | 13 → 13 | 402 → 403 | 10 → 10 | 718138 → 718138 | 3554002 → 3554002 |
| mid_-8400_650 | 15 → 15 | 482 → 487 | 11 → 11 | 827995 → 827995 | 4232612 → 4232612 |
| mid_8200_1250 | 24 → 23 | 469 → 491 | 24 → 24 | 748296 → 858162 | 3030043 → 3231519 |
| mid_8200_650 | 15 → 15 | 368 → 319 | 17 → 16 | 487748 → 462895 | 1740186 → 1740186 |
| far_2140_1250 | 434 → 373 | 17166 → 16177 | 263 → 218 | 80527277 → 76511639 | 260992493 → 252059587 |
| far_2140_650 | 391 → 347 | 23482 → 22071 | 262 → 218 | 77875135 → 73925469 | 250064899 → 241259469 |
| far_-21559_1250 | 6 → 6 | 306 → 307 | 8 → 8 | 249227 → 249227 | 2026570 → 2026570 |
| far_-21559_650 | 6 → 6 | 330 → 315 | 8 → 8 | 230474 → 230474 | 2026570 → 2026570 |
| far_5810_1250 | 147 → 58 | 3024 → 1692 | 109 → 58 | 10937841 → 5993224 | 28153161 → 15173089 |
| far_5810_650 | 149 → 37 | 3227 → 1306 | 106 → 37 | 7671163 → 3477090 | 19636923 → 8143029 |
| far_14900_1250 | 6 → 6 | 255 → 211 | 7 → 6 | 181667 → 159231 | 649349 → 649349 |
| far_14900_650 | 5 → 5 | 162 → 212 | 5 → 6 | 96822 → 119258 | 473687 → 473687 |
| far_-8400_1250 | 11 → 11 | 351 → 354 | 9 → 9 | 686279 → 686279 | 3098626 → 3098626 |
| far_-8400_650 | 7 → 7 | 265 → 267 | 7 → 7 | 632240 → 632240 | 1739534 → 1739534 |
| far_8200_1250 | 11 → 11 | 275 → 259 | 13 → 12 | 358941 → 334088 | 1106660 → 1106660 |
| far_8200_650 | 7 → 7 | 207 → 161 | 9 → 8 | 256960 → 232107 | 575118 → 575118 |

## 5 · Gegenprobe mit umgekehrter Reihenfolge

In der [Wiederholung](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771017026) wurden alle 36 Paare jeweils in der anderen Reihenfolge gemessen. Die beiden Läufe bestätigen exakt die gleichen Paketfolgen für jede Variante und dieselben Zielwerte für 75 und 90 Prozent. Die Tabelle gewichtet die beiden Läufe gleich. Pro Zelle stehen die Summen über zwölf Ansichten, gemittelt über die zwei Durchläufe. Das Verhältnis der gesamten Datenmenge zur gesamten Zeit beschreibt nur den Durchsatz des simulierten Abrufs.

| Bereich | Zeit erste Reihe | Zeit umgekehrt | Zeit gemittelt | Zeitersparnis | Abrufe | Übertragen in MB | MB/s |
|---|---:|---:|---:|---:|---:|---:|---:|
| Nah | 25,17 → 24,61 s | 24,55 → 24,83 s | 24,86 → 24,72 s | 0,6 % | 445,5 → 446 | 79,23 → 79,31 | 3,19 → 3,21 |
| Mittel | 37,64 → 33,78 s | 37,72 → 33,18 s | 37,68 → 33,48 s | 11,1 % | 692,5 → 529 | 129,24 → 117,40 | 3,43 → 3,51 |
| Fern | 49,05 → 43,33 s | 48,68 → 46,73 s | 48,86 → 45,03 s | 7,8 % | 805,5 → 596 | 179,68 → 162,58 | 3,68 → 3,61 |

Der Ferngewinn besteht auch in umgekehrter Reihenfolge (+4,0 % Zeitersparnis). Die vier tatsächlich neu geordneten Fernansichten erreichen die Messmarke in beiden Läufen früher. Bei den übrigen acht ändert sich die nötige Anzahl der Pakete nicht. Für die schnellere Fernabdeckung war vor allem die vermiedene Übertragung vor der Messmarke entscheidend. Einen durchgängig höheren Byte-Durchsatz zeigen die Daten nicht.

**Ausreißer in Potsdam.** In der umgekehrten Reihe wartete der Kandidat beim ersten Paket von `far_-21559_650` 3.444,53 ms, die Basis 68,13 ms. Die Planung dauerte 13,17 bzw. 22,06 ms. Identische sechs veröffentlichte Pakete, acht Abrufe und 230.474 Byte in gleicher Reihenfolge bis zur Messmarke. Die erste Reihe dauerte insgesamt 314,90 bzw. 330,11 ms. Die Ursache des einmaligen Stillstands lässt sich ohne genauere Ablaufspur nicht bestimmen. Der Wert geht vollständig in die Tabelle ein. Der Median der ersten Fernkachel liegt bei 61,89 → 62,70 ms. Ein besserer Kaltstart ist nicht nachgewiesen.

### Fernansichten, beide Reihenfolgen

| Ziel und Kamerahöhe | Erste Reihe in ms | Umgekehrt in ms | Zeitdifferenz gemittelt in ms |
|---|---:|---:|---:|
| far_2140_1250 | 17166 → 16177 | 17163 → 16507 | -823 |
| far_2140_650 | 23482 → 22071 | 23092 → 21647 | -1428 |
| far_-21559_1250 | 306 → 307 | 312 → 319 | +4 |
| far_-21559_650 | 330 → 315 | 329 → 3706 | +1681 |
| far_5810_1250 | 3024 → 1692 | 3089 → 1706 | -1358 |
| far_5810_650 | 3227 → 1306 | 3225 → 1330 | -1908 |
| far_14900_1250 | 255 → 211 | 198 → 256 | +7 |
| far_14900_650 | 162 → 212 | 209 → 161 | +1 |
| far_-8400_1250 | 351 → 354 | 353 → 346 | -2 |
| far_-8400_650 | 265 → 267 | 276 → 276 | +1 |
| far_8200_1250 | 275 → 259 | 268 → 264 | -10 |
| far_8200_650 | 207 → 161 | 159 → 213 | +4 |
