# Startreihenfolge und Fernaufbau von Kandidat D

A steht für 1.0.292, D für den Prüfstand 1.0.294. In der [Hauptprüfung D → A](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258951) startete D jeweils zuerst. In der [gesonderten Kontrolle A → D](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258972) begann jede Maschine mit A. Beide Gruppen nutzen dieselben Builds, Kamerapositionen und Messschritte. Zeit- und Bildvergleiche in den Tabellen zeigen stets A → D.

Der erste Start jeder Maschine folgt unmittelbar auf die Softwareinstallation. Auf dem Mac schwankt bereits die vor dem Aufruf gemeldete Auslastung. Ob sie eine konkrete Zeitdifferenz erklärt, bleibt offen. Der Touchtest simuliert ein Mobilgerät auf dem Mac. Edge nutzt den Softwarerenderer SwiftShader. Die Tests enthalten keine Übertragung aus GitHub Pages.

## Vollständig durchgelaufene Seitenaufrufe und Systemlast

Die Paare zählen je Fassung abgeschlossene Aufrufe ohne gemeldeten Absturz, Kontextverlust oder Fehler. Die Systemlast bezeichnet den Mittelwert der letzten Minute vor dem jeweiligen Aufruf auf den virtuellen Macs. Sie ist keine Prozentangabe. Abgebrochene Paare fließen in keine Laufzeitdifferenz ein.

| Plattform | Gruppe | A vollständig | D vollständig | Last A → D |
|---|---|---:|---:|---:|
| Edge | DA | 1 / 1 | 1 / 1 | – → – |
| Edge | AD | 1 / 1 | 1 / 1 | – → – |
| WebKit | DA | 2 / 2 | 2 / 2 | 5,03 → 29,02 |
| WebKit | AD | 2 / 2 | 2 / 2 | 37,48 → 12,88 |
| Touch | DA | 1 / 1 | 1 / 1 | 9,24 → 39,01 |
| Touch | AD | 1 / 1 | 1 / 1 | 15,36 → 4,42 |

## Geschwindigkeit bei getrennter und gleich gewichteter Reihenfolge

Die erste Zeit misst die Dauer ab Navigation bis zur ersten Abgabe des Bildes mit korrekter Kamera. Bildzeiten sind Abstände zwischen abgeschlossenen Renderaufrufen in denselben Kameraschritten. Je Gruppe steht das arithmetische Mittel der vollständigen Paare. Negative Prozentwerte bedeuten kürzere Zeiten. Die gemeinsame Kennzahl ist das geometrische Mittel der beiden Verhältnisse D/A. Damit bekommt jede Reihenfolge das gleiche Gewicht. Sie fehlt bei einer unvollständigen Messreihe.

Diese Kennzahl beschreibt die beiden Gruppen. Sie korrigiert weder die unterschiedliche Auslastung einzelner Maschinen noch eine unterschiedliche Anzahl geladener Objekte. Ein einzelner Durchlauf je Reihenfolge auf Edge und Touch bzw. zwei auf Desktop-WebKit reichen nicht aus, um kleine Unterschiede sicher einer einzelnen Änderung zuzuschreiben.

| Plattform | Messgröße | DA · A → D | DA · Δ | AD · A → D | AD · Δ | Beide · Δ |
|---|---|---:|---:|---:|---:|---:|
| Edge | Kaltstart in s | 19,47 → 19,84 | 1,89 % | 24,90 → 24,85 | -0,18 % | 0,85 % |
| Edge | Erstes Fernbild in ms | 42,20 → 43,80 | 3,79 % | 48,40 → 43,40 | -10,33 % | -3,53 % |
| Edge | Nah in ms | 2127,52 → 2064,64 | -2,96 % | 2540,21 → 2458,11 | -3,23 % | -3,09 % |
| Edge | Mittel in ms | 545,15 → 488,14 | -10,46 % | 746,80 → 678,69 | -9,12 % | -9,79 % |
| Edge | Fern in ms | 1049,49 → 1067,08 | 1,68 % | 1335,27 → 1331,99 | -0,25 % | 0,71 % |
| WebKit | Kaltstart in s | 37,97 → 46,45 | 22,33 % | 56,47 → 39,80 | -29,52 % | -7,15 % |
| WebKit | Erstes Fernbild in ms | 147,00 → 289,00 | 96,60 % | 311,50 → 206,00 | -33,87 % | 14,02 % |
| WebKit | Nah in ms | 144,76 → 157,00 | 8,46 % | 181,34 → 168,37 | -7,15 % | 0,35 % |
| WebKit | Mittel in ms | 63,46 → 68,78 | 8,38 % | 79,47 → 69,10 | -13,05 % | -2,92 % |
| WebKit | Fern in ms | 83,98 → 83,28 | -0,83 % | 106,42 → 87,22 | -18,04 % | -9,84 % |
| Touch | Kaltstart in s | 40,58 → 53,71 | 32,37 % | 44,94 → 36,02 | -19,85 % | 3,00 % |
| Touch | Erstes Fernbild in ms | 49,00 → 326,00 | 565,31 % | 316,00 → 62,00 | -80,38 % | 14,25 % |
| Touch | Nah in ms | 126,13 → 140,04 | 11,03 % | 163,06 → 115,79 | -28,99 % | -11,21 % |
| Touch | Mittel in ms | 48,87 → 61,74 | 26,33 % | 59,18 → 50,29 | -15,03 % | 3,60 % |
| Touch | Fern in ms | 53,02 → 73,97 | 39,50 % | 57,27 → 55,74 | -2,68 % | 16,52 % |

## Aufbau in der Ferne

Die Prozentwerte beschreiben den Anteil abgedeckter Fernproben mit detailliertem Gelände. Die Zeiten geben den ersten Nachweis der gewählten Anzahl sichtbarer Objektgruppen seit dem Wechsel in die Fernansicht an. Zwischen zwei Beobachtungen bestehen teils erhebliche Messlücken. Die Einzelberichte nennen die tatsächlichen Gruppenzahlen, die letzte Beobachtung unter der Schwelle und den ersten Nachweis. Ein fehlender Wert bei der Ankunftszeit bedeutet, dass nicht jede Seite der betreffenden Fassung die Schwelle im Beobachtungsfenster erreicht hat. Die Schwellen sind kein Maß für das Eintreffen jedes einzelnen Stadtobjekts.

| Plattform | Gruppe | Abdeckung 30 s in % A → D | Abdeckung 90 s in % A → D | Schwelle | Erster Nachweis in s A → D |
|---|---|---:|---:|---:|---:|
| Edge | DA | 22,90 → 36,40 | 50,00 → 66,50 | 61 | 140,68 → 169,09 |
| Edge | AD | 17,80 → 24,10 | 38,50 → 60,20 | 61 | 176,95 → – |
| WebKit | DA | 42,15 → 48,00 | 79,60 → 86,30 | 105 | 137,88 → 146,93 |
| WebKit | AD | 28,00 → 47,90 | 68,45 → 89,80 | 105 | 159,58 → 138,39 |
| Touch | DA | 100,00 → 98,00 | 100,00 → 100,00 | 59 | 37,68 → 44,93 |
| Touch | AD | 100,00 → 100,00 | 100,00 → 100,00 | 59 | 38,98 → 31,16 |

## Standbilder

Die erste Zahl zählt in den drei direkten Standbildpaaren die Vergleiche unter 0,99 SSIM. Die weiteren Spalten werten zusätzliche Fernaufnahmen bei gleicher Kamera, gleichem Zustand, gleichen Objektlisten und gleicher Geländeabdeckung aus. Ein Quervergleich nutzt eine A-Aufnahme der anderen WebKit-Maschine derselben Prüfgruppe. Er liefert keine Laufzeitmessung. Es wird kein Bild ersetzt oder maskiert. Die SSIM-Werte genügen nicht zur Beurteilung jedes Zwischenbilds bei Bewegung.

| Lauf | Direkt unter 0,99 | Fernszenen gleich | Davon quer | Pixelgleich | Niedrigster SSIM gleicher Fernszenen | Δ Pixel max. | Δ Kanal max. |
|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AD1 | 1 / 3 | 0 | 0 | 0 | – | – | – |
| Edge-DA1 | 1 / 3 | 0 | 0 | 0 | – | – | – |
| Touch-AD1 | 0 / 3 | 0 | 0 | 0 | – | – | – |
| Touch-DA1 | 0 / 3 | 0 | 0 | 0 | – | – | – |
| WebKit-AD1 | 1 / 3 | 0 | 0 | 0 | – | – | – |
| WebKit-AD2 | 1 / 3 | 0 | 0 | 0 | – | – | – |
| WebKit-DA1 | 2 / 3 | 1 | 0 | 0 | 0,9999848158 | 71 | 94 |
| WebKit-DA2 | 1 / 3 | 0 | 0 | 0 | – | – | – |

### Gleich weit aufgebaute Fernansichten aus beiden Gruppen

Hier wird jede D-Fernaufnahme zusätzlich mit A-Referenzen der jeweils anderen Gruppe abgeglichen. Diese Tabelle umfasst alle erfassten Bildpaare bei identischer Kamera, Bildgröße, Browserfassung, Betriebszustand und identischen Listen der sichtbaren Objektgruppen, Bodenflächen und Horizontgruppen. Die Zahlen sind keine unabhängigen Versuche. Kein Laufzeitwert wird zwischen Maschinen verglichen.

| D-Aufruf | Bildpaare | Pixelgleich | Niedrigster SSIM | Δ Pixel max. | Δ Kanal max. |
|---|---:|---:|---:|---:|---:|
| Edge-AD1 | 0 | 0 | – | – | – |
| Edge-DA1 | 0 | 0 | – | – | – |
| Touch-AD1 | 1 | 0 | 0,9999911310 | 22 | 109 |
| Touch-DA1 | 1 | 0 | 0,9999911310 | 22 | 109 |
| WebKit-AD1 | 0 | 0 | – | – | – |
| WebKit-AD2 | 1 | 0 | 0,9999848142 | 70 | 94 |
| WebKit-DA1 | 0 | 0 | – | – | – |
| WebKit-DA2 | 0 | 0 | – | – | – |

## Speicher, Daten und Zeichenaufträge im Fernbereich

Diese Angaben hängen auch vom tatsächlich erreichten Aufbau ab. RSS bezeichnet die gemessene Prozessspitze, die Datenmenge folgt den in dieser Stufe gemeldeten Browserantworten. Zeichenaufträge sind Draw Calls pro Bild im gemeinsamen Bewegungsausschnitt.

| Plattform | Messgröße | DA · A → D | DA · Δ | AD · A → D | AD · Δ | Beide · Δ |
|---|---|---:|---:|---:|---:|---:|
| Edge | RSS in MiB | 2086,39 → 2032,82 | -2,57 % | 2170,04 → 2066,88 | -4,75 % | -3,67 % |
| Edge | Daten in MiB | 5,66 → 6,53 | 15,38 % | 5,31 → 12,02 | 126,14 % | 61,53 % |
| Edge | Zeichenaufträge | 347,94 → 350,81 | 0,83 % | 331,31 → 325,34 | -1,80 % | -0,50 % |
| WebKit | RSS in MiB | 2920,68 → 2676,56 | -8,36 % | 2731,86 → 2972,70 | 8,82 % | -0,14 % |
| WebKit | Daten in MiB | 27,80 → 26,62 | -4,26 % | 33,68 → 25,26 | -24,99 % | -15,26 % |
| WebKit | Zeichenaufträge | 512,93 → 488,41 | -4,78 % | 444,15 → 463,03 | 4,25 % | -0,37 % |
| Touch | RSS in MiB | 3057,64 → 2817,44 | -7,86 % | 2636,64 → 2743,38 | 4,05 % | -2,08 % |
| Touch | Daten in MiB | 15,87 → 39,41 | 148,36 % | 39,41 → 15,87 | -59,73 % | 0,00 % |
| Touch | Zeichenaufträge | 261,25 → 262,25 | 0,38 % | 261,25 → 262,25 | 0,38 % | 0,38 % |

Beide Einzelberichte enthalten zusätzlich die 1-%- und 0,1-%-Lows, Stichprobengrößen und die Grenzen der jeweiligen Messung. Frühere Prüfstände von 1.0.293 bleiben separat dokumentiert.

## Erste Sekunden nach dem Aufstieg

Jedes Wertepaar zeigt A → D für denselben Kamerasprung. Für den Fernbereich zählen Bodenproben ab einem Kilometer vom Kameraziel. Die erste Tabelle misst den Anteil der Proben, deren detaillierte Bodenfläche in der Hauptszene zum Zeichnen vorlag. Die zweite Tabelle misst die gröbere Landschaft anhand ihrer eigenen Stichprobe. Beide Ebenen können sich überdecken. Ein voller Hintergrund belegt für sich noch keine vollständigen Gebäudedetails.

Zu jeder Sekunde gilt die letzte beobachtete Szene bis dahin. Ein Strich bedeutet, dass noch keine Fernansicht erfasst war. Die zeitgewichteten Mittel zählen vor der ersten Beobachtung null und halten den letzten Stand bis zur nächsten Stichprobe. Die längste Messlücke in den ersten zehn Sekunden steht rechts. Im Messprotokoll sind für jeden Zeitpunkt die Stichprobengröße, die Zeit der letzten Beobachtung und die Zahl der sichtbaren Gruppen hinterlegt.

### Detailflächen im Fernbereich in Prozent

| Lauf | Erstes Fernbild | 1 s | 3 s | 5 s | 10 s | Mittel 0–10 s | Mittel 0–30 s | Messlücke in ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge-AD1 | 4,4 → 4,4 | 4,4 → 4,4 | 4,4 → 4,4 | 4,4 → 4,4 | 8,7 → 8,7 | 6,3 → 5,7 | 11,2 → 12,3 | 1443 → 1335 |
| Edge-DA1 | 4,4 → 4,4 | 4,4 → 4,4 | 8,7 → 4,4 | 8,7 → 8,7 | 8,7 → 8,7 | 7,5 → 7,3 | 14,6 → 17,4 | 1148 → 1063 |
| Touch-AD1 | 0,2 → 0,2 | 0,2 → 0,2 | 52,2 → 0,2 | 52,2 → 35,2 | 63,6 → 65,5 | 44,6 → 31,5 | 72,6 → 74,4 | 2742 → 1559 |
| Touch-DA1 | 0,2 → 0,2 | 0,2 → 0,2 | 0,2 → 52,2 | 35,2 → 52,2 | 52,2 → 82,3 | 29,9 → 50,5 | 63,4 → 80,0 | 1472 → 2290 |
| WebKit-AD1 | 4,4 → 4,4 | 4,4 → 4,4 | 4,4 → 4,4 | 8,7 → 8,7 | 16,2 → 16,2 | 6,8 → 8,0 | 15,8 → 26,8 | 767 → 631 |
| WebKit-AD2 | 4,4 → 4,4 | 4,4 → 4,4 | 4,4 → 4,4 | 8,7 → 8,7 | 16,2 → 24,1 | 7,5 → 9,4 | 17,8 → 29,8 | 712 → 626 |
| WebKit-DA1 | 4,4 → 4,4 | 4,4 → 4,4 | 8,7 → 8,7 | 8,7 → 8,7 | 20,9 → 24,1 | 12,4 → 12,8 | 27,6 → 33,5 | 281 → 344 |
| WebKit-DA2 | 4,4 → 4,4 | 4,4 → 4,4 | 4,4 → 4,4 | 8,7 → 4,4 | 16,2 → 8,7 | 8,3 → 6,0 | 17,1 → 19,8 | 572 → 690 |

### Hintergrund im Fernbereich in Prozent

| Lauf | Erstes Fernbild | 1 s | 3 s | 5 s | 10 s | Mittel 0–10 s | Mittel 0–30 s | Messlücke in ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge-AD1 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 99,5 → 99,6 | 99,8 → 99,9 | 1443 → 1335 |
| Edge-DA1 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 99,6 → 99,6 | 99,9 → 99,9 | 1148 → 1063 |
| Touch-AD1 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 96,8 → 99,4 | 99,0 → 99,8 | 2742 → 1559 |
| Touch-DA1 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 99,5 → 96,7 | 99,8 → 98,9 | 1472 → 2290 |
| WebKit-AD1 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 96,6 → 97,8 | 98,9 → 99,3 | 767 → 631 |
| WebKit-AD2 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 97,2 → 98,1 | 99,1 → 99,4 | 712 → 626 |
| WebKit-DA1 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 98,9 → 97,0 | 99,6 → 99,0 | 281 → 344 |
| WebKit-DA2 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 100,0 → 100,0 | 98,2 → 97,2 | 99,4 → 99,1 | 572 → 690 |
