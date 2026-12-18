# Startreihenfolge und Fernaufbau von Kandidat C

[Auswertung](roads-v413.md) · [Erste Gruppe](browser-roads-v413.md) · [Gegenprobe](browser-control-v413.md) · [Daten](measure-browser-order-v413.json)

A steht für 1.0.292, C für den zweiten Kandidaten für 1.0.293. In der [Hauptprüfung C → A](https://github.com/Klotzkette/isometric-berlin/actions/runs/50351375907) startete C jeweils zuerst. In der [gesonderten Kontrolle A → C](https://github.com/Klotzkette/isometric-berlin/actions/runs/50354358467) begann jede Maschine mit A. Beide Gruppen nutzen dieselben Builds, Kamerapositionen und Messschritte. Zeit- und Bildvergleiche in den Tabellen zeigen stets A → C.

Das erste Aufrufen eines Builds fällt mit dem kalten Zustand der Maschine und vorangegangener Softwareinstallation zusammen. Auf dem Mac schwankt bereits die vor dem Aufruf gemeldete Auslastung. Ob sie eine konkrete Zeitdifferenz erklärt, bleibt offen. Der Touchtest simuliert ein Mobilgerät auf dem Mac. Edge nutzt den Softwarerenderer SwiftShader. Die Tests enthalten keine Übertragung aus GitHub Pages.

## Vollständig durchgelaufene Seitenaufrufe und Systemlast

Die Paare zählen je Fassung abgeschlossene Aufrufe ohne gemeldeten Absturz, Kontextverlust oder Fehler. Die Systemlast bezeichnet den Mittelwert der letzten Minute vor dem jeweiligen Aufruf auf den virtuellen Macs. Sie ist keine Prozentangabe. Abgebrochene Paare fließen in keine Laufzeitdifferenz ein.

| Plattform | Gruppe | A vollständig | C vollständig | Last A → C |
|---|---|---:|---:|---:|
| Edge | CA | 1 / 1 | 1 / 1 | – → – |
| Edge | AC | 1 / 1 | 1 / 1 | – → – |
| WebKit | CA | 2 / 2 | 2 / 2 | 9,26 → 47,34 |
| WebKit | AC | 2 / 2 | 2 / 2 | 44,64 → 30,14 |
| Touch | CA | 1 / 1 | 1 / 1 | 9,66 → 40,07 |
| Touch | AC | 1 / 1 | 1 / 1 | 37,67 → 7,41 |

## Geschwindigkeit bei getrennter und gleich gewichteter Reihenfolge

Die erste Zeit misst die Dauer ab Navigation bis zur ersten Abgabe des Bildes mit korrekter Kamera. Bildzeiten sind Abstände zwischen abgeschlossenen Renderaufrufen in denselben Kameraschritten. Je Gruppe steht das arithmetische Mittel der vollständigen Paare. Negative Prozentwerte bedeuten kürzere Zeiten. Die gemeinsame Kennzahl ist das geometrische Mittel der beiden Verhältnisse C/A. Damit bekommt jede Reihenfolge das gleiche Gewicht. Sie fehlt bei einer unvollständigen Messreihe.

Diese Kennzahl beschreibt die beiden Gruppen. Sie korrigiert weder die unterschiedliche Auslastung einzelner Maschinen noch eine unterschiedliche Anzahl geladener Objekte. Ein einzelner Durchlauf je Reihenfolge auf Edge und Touch bzw. zwei auf Desktop-WebKit reichen nicht aus, um kleine Unterschiede sicher einer einzelnen Änderung zuzuschreiben.

| Plattform | Messgröße | CA · A → C | CA · Δ | AC · A → C | AC · Δ | Beide · Δ |
|---|---|---:|---:|---:|---:|---:|
| Edge | Kaltstart in s | 25,58 → 24,93 | -2,55 % | 24,04 → 23,60 | -1,81 % | -2,18 % |
| Edge | Erstes Fernbild in ms | 35,70 → 43,00 | 20,45 % | 41,00 → 47,00 | 14,63 % | 17,51 % |
| Edge | Nah in ms | 2555,04 → 2444,05 | -4,34 % | 2613,85 → 2459,60 | -5,90 % | -5,13 % |
| Edge | Mittel in ms | 747,10 → 678,35 | -9,20 % | 693,98 → 576,97 | -16,86 % | -13,12 % |
| Edge | Fern in ms | 1331,95 → 1268,99 | -4,73 % | 1442,64 → 1264,32 | -12,36 % | -8,62 % |
| WebKit | Kaltstart in s | 57,24 → 54,89 | -4,10 % | 60,30 → 77,41 | 28,37 % | 10,96 % |
| WebKit | Erstes Fernbild in ms | 325,00 → 300,00 | -7,69 % | 642,50 → 298,00 | -53,62 % | -34,57 % |
| WebKit | Nah in ms | 189,56 → 190,61 | 0,55 % | 180,74 → 185,52 | 2,64 % | 1,59 % |
| WebKit | Mittel in ms | 72,80 → 86,05 | 18,20 % | 82,41 → 86,20 | 4,59 % | 11,19 % |
| WebKit | Fern in ms | 87,29 → 114,61 | 31,30 % | 188,34 → 92,23 | -51,03 % | -19,82 % |
| Touch | Kaltstart in s | 50,11 → 45,73 | -8,75 % | 48,41 → 37,21 | -23,15 % | -16,26 % |
| Touch | Erstes Fernbild in ms | 136,00 → 424,00 | 211,76 % | 287,00 → 76,00 | -73,52 % | -9,14 % |
| Touch | Nah in ms | 132,71 → 123,46 | -6,97 % | 140,28 → 130,57 | -6,92 % | -6,94 % |
| Touch | Mittel in ms | 64,49 → 71,70 | 11,18 % | 61,18 → 54,13 | -11,52 % | -0,82 % |
| Touch | Fern in ms | 63,92 → 66,28 | 3,68 % | 64,65 → 59,12 | -8,56 % | -2,63 % |

## Aufbau in der Ferne

Die Prozentwerte beschreiben den Anteil abgedeckter Fernproben mit detailliertem Gelände. Die Zeiten geben den ersten Nachweis der gewählten Anzahl sichtbarer Objektgruppen seit dem Wechsel in die Fernansicht an. Zwischen zwei Beobachtungen bestehen teils erhebliche Messlücken. Die Einzelberichte nennen die tatsächlichen Gruppenzahlen, die letzte Beobachtung unter der Schwelle und den ersten Nachweis. Ein fehlender Wert bei der Ankunftszeit bedeutet, dass nicht jede Seite der betreffenden Fassung die Schwelle im Beobachtungsfenster erreicht hat. Die Schwellen sind kein Maß für das Eintreffen jedes einzelnen Stadtobjekts.

| Plattform | Gruppe | Abdeckung 30 s in % A → C | Abdeckung 90 s in % A → C | Schwelle | Erster Nachweis in s A → C |
|---|---|---:|---:|---:|---:|
| Edge | CA | 17,80 → 20,90 | 38,50 → 44,80 | 61 | 180,48 → 157,33 |
| Edge | AC | 17,80 → 17,80 | 32,50 → 38,50 | 61 | 199,55 → 172,64 |
| WebKit | CA | 38,65 → 24,45 | 74,85 → 64,20 | 105 | 140,58 → 182,47 |
| WebKit | AC | 22,90 → 35,50 | 52,60 → 72,85 | 105 | – → 147,60 |
| Touch | CA | 98,00 → 95,60 | 100,00 → 100,00 | 59 | 43,37 → 46,44 |
| Touch | AC | 100,00 → 96,20 | 100,00 → 100,00 | 59 | 36,24 → 43,55 |

## Standbilder

Die erste Zahl zählt in den drei direkten Standbildpaaren die Vergleiche unter 0,99 SSIM. Die weiteren Spalten werten zusätzliche Fernaufnahmen bei gleicher Kamera, gleichem Zustand, gleichen Objektlisten und gleicher Geländeabdeckung aus. Ein Quervergleich nutzt eine A-Aufnahme der anderen WebKit-Maschine derselben Prüfgruppe. Er liefert keine Laufzeitmessung. Es wird kein Bild ersetzt oder maskiert. Die SSIM-Werte genügen nicht zur Beurteilung jedes Zwischenbilds bei Bewegung.

| Lauf | Direkt unter 0,99 | Fernszenen gleich | Davon quer | Pixelgleich | Niedrigster SSIM gleicher Fernszenen | Δ Pixel max. | Δ Kanal max. |
|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AC1 | 0 / 3 | 3 | 0 | 3 | 1,0000000000 | 0 | 0 |
| Edge-CA1 | 1 / 3 | 1 | 0 | 1 | 1,0000000000 | 0 | 0 |
| Touch-AC1 | 0 / 3 | 0 | 0 | 0 | – | – | – |
| Touch-CA1 | 0 / 3 | 0 | 0 | 0 | – | – | – |
| WebKit-AC1 | 1 / 3 | 0 | 0 | 0 | – | – | – |
| WebKit-AC2 | 1 / 3 | 0 | 0 | 0 | – | – | – |
| WebKit-CA1 | 1 / 3 | 1 | 0 | 0 | 0,9999999902 | 5 | 3 |
| WebKit-CA2 | 1 / 3 | 1 | 1 | 0 | 0,9999999913 | 7 | 3 |

### Gleich weit aufgebaute Fernansichten aus beiden Gruppen

Die beiden A-Aufnahmen der Desktop-WebKit-Zusatzkontrolle erreichten im Beobachtungsfenster weniger Objektgruppen als C. Daher folgt ein getrennter Abgleich der C-Fernaufnahmen aus AC mit den A-Referenzen der Hauptgruppe CA. Diese Tabelle umfasst alle erfassten Bildpaare bei identischer Kamera, Bildgröße, Browserfassung, Betriebszustand und identischen Listen der sichtbaren Objektgruppen, Bodenflächen und Horizontgruppen. Die Zahlen sind keine unabhängigen Versuche. Kein Laufzeitwert wird zwischen Maschinen verglichen.

| C-Aufruf | Bildpaare | Pixelgleich | Niedrigster SSIM | Δ Pixel max. | Δ Kanal max. |
|---|---:|---:|---:|---:|---:|
| Edge-AC1 | 4 | 4 | 1,0000000000 | 0 | 0 |
| Touch-AC1 | 1 | 1 | 1,0000000000 | 0 | 0 |
| WebKit-AC1 | 9 | 0 | 0,9999999425 | 17 | 5 |
| WebKit-AC2 | 8 | 0 | 0,9999999419 | 15 | 5 |

## Speicher, Daten und Zeichenaufträge im Fernbereich

Diese Angaben hängen auch vom tatsächlich erreichten Aufbau ab. RSS bezeichnet die gemessene Prozessspitze, die Datenmenge folgt den in dieser Stufe gemeldeten Browserantworten. Zeichenaufträge sind Draw Calls pro Bild im gemeinsamen Bewegungsausschnitt.

| Plattform | Messgröße | CA · A → C | CA · Δ | AC · A → C | AC · Δ | Beide · Δ |
|---|---|---:|---:|---:|---:|---:|
| Edge | RSS in MiB | 2084,29 → 2100,57 | 0,78 % | 1990,64 → 2214,74 | 11,26 % | 5,89 % |
| Edge | Daten in MiB | 4,79 → 6,01 | 25,42 % | 4,00 → 5,51 | 37,57 % | 31,35 % |
| Edge | Zeichenaufträge | 326,16 → 341,66 | 4,75 % | 317,56 → 333,00 | 4,86 % | 4,81 % |
| WebKit | RSS in MiB | 2848,61 → 2719,22 | -4,54 % | 2562,07 → 2777,61 | 8,41 % | 1,73 % |
| WebKit | Daten in MiB | 37,69 → 32,43 | -13,95 % | 28,36 → 37,10 | 30,85 % | 6,11 % |
| WebKit | Zeichenaufträge | 478,62 → 425,08 | -11,19 % | 371,25 → 470,73 | 26,80 % | 6,12 % |
| Touch | RSS in MiB | 3099,23 → 2634,12 | -15,01 % | 2684,47 → 2685,28 | 0,03 % | -7,79 % |
| Touch | Daten in MiB | 39,41 → 15,87 | -59,72 % | 39,41 → 15,87 | -59,73 % | -59,73 % |
| Touch | Zeichenaufträge | 261,25 → 262,25 | 0,38 % | 261,25 → 262,25 | 0,38 % | 0,38 % |

Beide Einzelberichte enthalten zusätzlich die 1-%- und 0,1-%-Lows, Stichprobengrößen und die Grenzen der jeweiligen Messung. Die ursprüngliche Fassung von 1.0.293 mit zwei WebKit-Abstürzen ist in diesem Vergleich nicht enthalten und bleibt separat dokumentiert.
