# Berlin im Browser · Zusatzkontrolle A → D für 1.0.294

A steht für 1.0.292 und D für den Prüfstand von 1.0.294. A lief in dieser gesonderten Kontrollgruppe auf jeder der vier frischen Maschinen zuerst. Die primäre Gruppe mit D an erster Stelle wird getrennt ausgewertet. Die Pfeile zeigen die Vergleichsrichtung A → D. Der Messcode bezeichnet D in den Rohdaten weiterhin mit dem Schlüssel B. Ein Strich bedeutet, dass der Browser keinen verwertbaren Wert meldete oder die Messung den Zielwert verfehlte.

[Drei Desktop-Vergleiche und ein Touch-Vergleich](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258972). 4 von 4 Aufgaben schlossen die Prüfung erfolgreich ab. Die Rohdaten der GitHub-Aktion sind zeitlich befristet.

Die Tests laufen auf virtuellen Maschinen. Ein Paar nutzt je dieselbe Maschine, zwei frische Browser und den jeweiligen lokalen HTTP-Server. Jede Plattform hat ihre eigene Auslastung und Grafiktreiber. Der Touchversuch simuliert ein Mobilgerät auf dem Mac und liefert keine Messung auf einem echten iPhone. Die Laufzeiten enthalten keine Verbindung zu GitHub Pages. Diese Messung prüft die Kombination der Änderungen. Eine einzelne Messreihe kann kleine Unterschiede im Bereich von drei Prozent nicht sicher vom Messrauschen trennen.

Alle Läufe verwenden den Tagmodus und dieselben Kamerapositionen. Die Nahansicht beginnt mit einem Kaltstart am Blauen Spielplatz im Weinbergspark. Die Mittelansicht wechselt nach Nordosten, die Fernansicht sieht auf dasselbe Gelände aus größerer Höhe. Ein Umlauf verändert den Blickwinkel in 16 Sinusschritten. Die Bewegung läuft mindestens 33 Sekunden, bis ein Umlauf endet. Die Obergrenzen sind 82 Sekunden oder 1056 Bilder. Für die Standbilder kehrt die Kamera an die Ausgangsposition zurück und wartet mindestens 8,5 Sekunden.

Alle drei Perspektiven haben ein Sichtfeld von 47 Grad. Die Desktopansichten verwenden 1280 × 800 CSS-Pixel mit Pixelfaktor 1. Der Touchversuch nutzt 393 × 852 CSS-Pixel mit Pixelfaktor 3. Tatsächliche Renderauflösungen stehen unten in der Bildtabelle.

| Sicht | Kamera (x / y / z) | Zielpunkt (x / y / z) | maximale Schwenkung |
|---|---|---|---:|
| Nah | 2200 / 28,5 / −1500 | 2188 / 21,3 / −1515 | 0,045 rad |
| Mittel | 5457,9 / 324,3 / −2052,6 | 5250 / 3 / −2250 | 0,025 rad |
| Fern | 6240 / 1533 / −1310 | 5250 / 3 / −2250 | 0,025 rad |

| Lauf | Plattform | Browser | Ergebnis |
|---|---|---|---|
| [Touch-AD1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258972/job/156674255080) | macos-15 | 26.5 | bestanden |
| [WebKit-AD2](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258972/job/156674255457) | macos-15 | 26.5 | bestanden |
| [Edge-AD1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258972/job/156674255474) | windows-2022 | 159.0.4402.55 | bestanden |
| [WebKit-AD1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258972/job/156674255504) | macos-15 | 26.5 | bestanden |

## Übersicht

Der Kaltstart läuft vom Aufruf der Seite bis zum ersten eingereichten Bild der Nahkamera. Fernsicht beginnt ab dem Wechsel in die höchste Kameraposition. Bei der Bildzeit bedeuten negative Prozentwerte eine kürzere Wartezeit. Für die Prozentangaben werden die Mittelwerte je Fassung auf derselben Plattform verglichen. Als Einzelversuche zählen ausschließlich die vollständig abgeschlossenen Paare. Laufzeiten aus abgebrochenen Versuchen gehen in keine Mittelwerte ein.

| Plattform | Paare | Kaltstart in s | Erster Fernframe in ms | Bildzeit nah | Bildzeit mittel | Bildzeit fern | Abdeckung nach 30 s | Abdeckung nach 90 s |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge | 1 | 24,90 → 24,85 | 48,40 → 43,40 | -3,23 % | -9,12 % | -0,25 % | 17,80 → 24,10 % | 38,50 → 60,20 % |
| WebKit | 2 | 56,47 → 39,80 | 311,50 → 206,00 | -7,15 % | -13,05 % | -18,04 % | 28,00 → 47,90 % | 68,45 → 89,80 % |
| Touch | 1 | 44,94 → 36,02 | 316,00 → 62,00 | -28,99 % | -15,03 % | -2,68 % | 100,00 → 100,00 % | 100,00 → 100,00 % |

## Erster Frame und Bewegung

TTFR ist die Zeit bis zur ersten Abgabe des Szenenbilds an den Grafiktreiber mit der korrekten Kamera. Im Nahbereich zählt die Zeit ab Navigation, danach ab Kamerawechsel. Die Anzeige am Monitor kann später erfolgen. Die nächste Spalte zählt pro Stufe das erste Bild mit der örtlichen Bodenplatte. Weitere Objekte können später eintreffen.

Die erfassten Draw Calls summieren die Three.js-Zähler der Renderer-Aufrufe je Szene einschließlich Nachbearbeitung. Die Bewegungsmessung vergleicht pro Paar nur die gemeinsame Folge von Kameraschritten. Gemessen werden Abstände zwischen abgeschlossenen Renderaufrufen, inklusive etwaiger Wartezeiten. Die Lows in Bildern pro Sekunde ergeben sich aus 1000 geteilt durch den mittleren Abstand der langsamsten 1 bzw. 0,1 Prozent der Intervalle, auf ganze Intervalle aufgerundet. Bei weniger als 100 bzw. 1000 Intervallen ist das nur der Kehrwert des längsten Intervalls. Solche Werte sind für die Abschätzung seltener Ruckler unzureichend.

| Lauf | Sicht | TTFR s | Ziel s | gleiche Intervalle | Mittel ms | 1 % Low | 0,1 % Low | Calls je Bild |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AD1 | Nah | 24,90 → 24,85 | 24,90 → 24,85 | 15 | 2540,2 → 2458,1 | 0,191 → 0,190 | 0,191 → 0,190 | 309,5 → 312,1 |
| Edge-AD1 | Mittel | 0,06 → 0,06 | 1,12 → 1,01 | 47 | 746,8 → 678,7 | 1,206 → 1,279 | 1,206 → 1,279 | 159,0 → 163,9 |
| Edge-AD1 | Fern | 0,05 → 0,04 | 0,05 → 0,04 | 31 | 1335,3 → 1332,0 | 0,713 → 0,614 | 0,713 → 0,614 | 331,3 → 325,3 |
| Touch-AD1 | Nah | 44,94 → 36,02 | 44,94 → 36,02 | 207 | 163,1 → 115,8 | 1,482 → 2,473 | 1,335 → 2,088 | 181,4 → 195,1 |
| Touch-AD1 | Mittel | 0,06 → 0,06 | 1,67 → 2,53 | 575 | 59,2 → 50,3 | 3,112 → 4,556 | 2,488 → 3,509 | 88,4 → 89,4 |
| Touch-AD1 | Fern | 0,32 → 0,06 | 0,32 → 0,06 | 575 | 57,3 → 55,7 | 3,979 → 3,289 | 3,257 → 1,828 | 261,2 → 262,2 |
| WebKit-AD1 | Nah | 49,94 → 37,92 | 49,94 → 37,92 | 191 | 173,8 → 179,5 | 1,054 → 1,362 | 0,943 → 1,357 | 401,9 → 368,9 |
| WebKit-AD1 | Mittel | 0,26 → 0,10 | 3,50 → 3,75 | 431 | 76,9 → 75,8 | 2,199 → 2,188 | 1,730 → 1,629 | 215,4 → 215,4 |
| WebKit-AD1 | Fern | 0,34 → 0,22 | 0,34 → 0,22 | 367 | 93,4 → 82,6 | 1,680 → 2,028 | 1,575 → 1,890 | 443,3 → 470,2 |
| WebKit-AD2 | Nah | 63,01 → 41,68 | 63,01 → 41,68 | 175 | 188,9 → 157,3 | 1,067 → 0,868 | 1,037 → 0,637 | 309,0 → 442,8 |
| WebKit-AD2 | Mittel | 0,37 → 0,12 | 4,21 → 2,31 | 415 | 82,1 → 62,4 | 2,608 → 4,167 | 2,445 → 3,268 | 213,4 → 223,9 |
| WebKit-AD2 | Fern | 0,28 → 0,19 | 0,28 → 0,19 | 287 | 119,5 → 91,9 | 1,527 → 2,095 | 1,255 → 1,786 | 445,0 → 455,8 |

## Geometrie, Speicher und Datentransfer

Die Prozesse werden etwa einmal pro Sekunde abgetastet. Der Spitzenwert summiert die residenten Speicherseiten der WebKit-Prozesse auf dem Mac bzw. der Prozesse des Testlaufs unter Windows. Geteilte Seiten können mehrfach zählen. Das ist eine Näherung. Die Werte für die Bezirksgeometrie sind Maxima der gemeldeten residenten Puffer beim ersten Bild, während der Bewegung und beim Standbild. Der JS-Heap ist browserspezifisch und gerundet.

Die Datenmenge folgt der Resource Timing API. Sie zählt bis zum Ende der Stufe gemeldete Antworten mit Anforderung innerhalb der Stufe, ohne HTTP-Header. Der HTML-Abruf ist in der ersten Stufe enthalten. In einer späteren Stufe beendete Anfragen und nicht gemeldete Abrufe können fehlen. Die Rate ist der Mittelwert über die gesamte jeweilige Stufe. Die Transfermenge hängt auch davon ab, wie viele Details schon eingetroffen sind.

| Lauf | Sicht | RSS MiB | Geometrie MiB | Heap MiB | Dauer s | Anfragen | Daten MiB | MiB/s |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AD1 | Nah | 2445,4 → 2433,2 | 29,9 → 29,9 | 999,3 → 967,6 | 116,0 → 113,0 | 444 → 442 | 132,56 → 132,65 | 1,143 → 1,174 |
| Edge-AD1 | Mittel | 2513,5 → 2498,4 | 5,4 → 5,4 | 961,4 → 957,2 | 65,9 → 73,7 | 85 → 86 | 8,46 → 8,49 | 0,128 → 0,115 |
| Edge-AD1 | Fern | 2170,0 → 2066,9 | 14,0 → 16,9 | 931,3 → 943,3 | 155,4 → 154,2 | 94 → 95 | 5,31 → 12,02 | 0,034 → 0,078 |
| Touch-AD1 | Nah | 2751,4 → 2918,8 | 16,4 → 23,3 | – → – | 96,5 → 86,3 | 435 → 456 | 131,29 → 163,63 | 1,360 → 1,897 |
| Touch-AD1 | Mittel | 2870,6 → 2937,9 | 16,4 → 23,3 | – → – | 61,6 → 61,3 | 140 → 197 | 23,20 → 19,78 | 0,377 → 0,323 |
| Touch-AD1 | Fern | 2636,6 → 2743,4 | 21,5 → 21,5 | – → – | 137,5 → 138,3 | 169 → 167 | 39,41 → 15,87 | 0,286 → 0,115 |
| WebKit-AD1 | Nah | 2847,5 → 3249,7 | 16,4 → 16,4 | – → – | 100,9 → 89,7 | 421 → 422 | 128,84 → 128,86 | 1,276 → 1,437 |
| WebKit-AD1 | Mittel | 2643,5 → 2831,5 | 16,4 → 16,4 | – → – | 61,7 → 61,5 | 89 → 89 | 8,33 → 8,33 | 0,135 → 0,135 |
| WebKit-AD1 | Fern | 2694,6 → 2757,9 | 29,9 → 37,4 | – → – | 138,8 → 138,0 | 203 → 263 | 33,88 → 37,33 | 0,244 → 0,271 |
| WebKit-AD2 | Nah | 2829,9 → 3181,6 | 16,4 → 22,5 | – → – | 113,5 → 94,0 | 421 → 423 | 128,84 → 129,01 | 1,135 → 1,373 |
| WebKit-AD2 | Mittel | 2789,4 → 3158,0 | 16,4 → 22,7 | – → – | 62,0 → 62,5 | 89 → 90 | 8,33 → 31,44 | 0,134 → 0,503 |
| WebKit-AD2 | Fern | 2769,2 → 3187,5 | 28,9 → 36,6 | – → – | 139,8 → 139,2 | 198 → 253 | 33,48 → 13,20 | 0,239 → 0,095 |

## Vordergrund und Zielaufnahme

Der Nahbereich erfordert zusätzlich zur Bodenplatte die speziell modellierte Spielplatzgruppe, die Spielgeräte der beiden angrenzenden Flächengruppen und die Fassaden des nördlich anschließenden Bereichs. Die Zeit bezieht sich auf das erste gemeinsame Auftreten in der Szene. Die letzte Spalte zählt gültige Fernstrahlen zum Zeitpunkt der Aufnahme.

| Lauf | fünf Nahgruppen nach s | fünf im Nahbild A / D | abgedeckte Fernproben A / D |
|---|---:|---|---|
| Edge-AD1 | 57,20 → 56,04 | ja / ja | 869 von 1653 / 1142 von 1653 |
| Touch-AD1 | 86,41 → 62,50 | ja / ja | 640 von 640 / 640 von 640 |
| WebKit-AD1 | 84,47 → 69,98 | ja / ja | 1417 von 1653 / 1609 von 1653 |
| WebKit-AD2 | 97,53 → 70,52 | ja / ja | 1417 von 1653 / 1606 von 1653 |

## Aufbau in der Ferne

Während der ersten 90 Sekunden nach dem Herauszoomen wird ein Raster aus 75 × 45 Sichtstrahlen mit der Ebene auf Höhe 3 geschnitten. Gewertet werden gültige Bodenproben mit mindestens einem Kilometer Abstand vom Zielpunkt. Eine Probe zählt als abgedeckt, sobald mindestens eine für ihre Ortsmaske zuständige Fläche in der Renderliste des Hauptbilds steht. Die statische Fernmessung liest diese Liste synchron am Ende der eigentlichen Szenenausgabe. Dazwischenliegende Vorbereitungsbilder zählen nicht. Diese Größe beschreibt verfügbare Geometrie. Sie prüft keine Verdeckung pro Pixel. Die grobe Horizontfläche und die detaillierten Bezirksflächen werden getrennt gezählt. Das 90-s-Mittel gewichtet die erreichte Abdeckung nach Zeit, vor der ersten Beobachtung zählt null. Kurze Veränderungen zwischen Renderbeobachtungen können fehlen.

| Lauf | Fernproben | erste Details s | 25 % s | 50 % s | nach 30 s % | nach 90 s % | Mittel % | Horizontmittel % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge-AD1 | 1653 | 0,05 → 0,04 | 56,97 → 32,60 | – → 55,56 | 17,8 → 24,1 | 38,5 → 60,2 | 22,0 → 36,2 | 99,9 → 100,0 |
| Touch-AD1 | 640 | 0,32 → 0,06 | 1,59 → 4,13 | 2,06 → 5,64 | 100,0 → 100,0 | 100,0 → 100,0 | 90,9 → 91,5 | 99,7 → 99,9 |
| WebKit-AD1 | 1653 | 0,34 → 0,22 | 30,25 → 14,38 | 51,29 → 34,30 | 23,5 → 44,7 | 65,5 → 89,8 | 39,9 → 55,2 | 99,6 → 99,8 |
| WebKit-AD2 | 1653 | 0,28 → 0,19 | 25,54 → 12,97 | 44,53 → 28,94 | 32,5 → 51,1 | 71,4 → 89,8 | 42,8 → 57,7 | 99,7 → 99,8 |

## Standbilder und Unterschiede

Die PNG-Aufnahmen stammen direkt aus dem jeweiligen WebGL-Framebuffer. Verglichen werden RGB-Kanäle mit einem Gaußfenster von 11 × 11 Pixeln, Sigma 1,5, Dynamikumfang 255 und ohne Rand. Die Bildmitte umfasst die mittleren 50 Prozent von Höhe und Breite. PSNR bezieht sich auf das volle Bild, identische Bilder ergeben mathematisch einen unendlichen Wert. Ein SSIM unter 0,99 erfordert eine Prüfung. Die beiden Stände können durch neue Gestaltung und asynchrones Laden unterschiedliche Objekte zeigen. Deshalb ist der Gesamtvergleich kein Nachweis pixelgleicher Ausgabe bei identischem Szeneninhalt. Die letzten Spalten zeigen neben der Zahl veränderter Pixel und der maximalen Kanalabweichung die Zahl der nur für A bzw. nur für D zur Aufnahme sichtbaren Objektgruppen und ob weitere Bezirksdaten ausstanden.

| Lauf | Sicht | Framebuffer | Kamera gleich | SSIM voll | SSIM Mitte | PSNR dB | Δ Pixel | Δ max | nur A / nur D | offen A / D |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| Edge-AD1 | Nah | 1280×800 | ja | 0,9999934183 | 0,9999944661 | 77,730 | 56 | 20 | 0 / 0 | ja / ja |
| Edge-AD1 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Edge-AD1 | Fern | 1280×800 | ja | 0,8629668136 | 0,9993573995 | 21,918 | 162925 | 200 | 15 / 7 | ja / ja |
| Touch-AD1 | Nah | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 1 | ja / ja |
| Touch-AD1 | Mittel | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Touch-AD1 | Fern | 530×1150 | ja | 0,9999911310 | 1,0000000000 | 63,536 | 22 | 109 | 0 / 0 | nein / nein |
| WebKit-AD1 | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| WebKit-AD1 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-AD1 | Fern | 1280×800 | ja | 0,9538257154 | 1,0000000000 | 27,014 | 49606 | 194 | 0 / 17 | ja / ja |
| WebKit-AD2 | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 1 | ja / ja |
| WebKit-AD2 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-AD2 | Fern | 1280×800 | ja | 0,9542701150 | 1,0000000000 | 27,073 | 48839 | 194 | 0 / 15 | ja / ja |

## Zeiten innerhalb und zwischen den Zeichenaufträgen

Der Abstand von einem abgeschlossenen Bildauftrag bis zum nächsten umfasst zwei Phasen. Die innere Zeit läuft vom Aufruf des Three.js-Composers bis zu seiner Rückkehr. Die übrige Zeit reicht vom Ende des vorigen Aufrufs bis zum Beginn des nächsten. Beide können CPU-Arbeit, Browserwartezeiten und Treibersynchronisation enthalten. Die Messung erlaubt keine reine GPU-Zeitangabe. Die Grafikklassifikation beruht auf einer freiwilligen Browserangabe nach Ablauf aller Messungen.

| Lauf | Sicht | Grafikangabe A / D | Im Composer in ms | Dazwischen in ms | Anteil im Composer in % |
|---|---|---|---:|---:|---:|
| Edge-AD1 | Nah | SwiftShader / SwiftShader | 59,79 → 55,67 | 2480,42 → 2402,44 | 2,35 → 2,27 |
| Edge-AD1 | Mittel | SwiftShader / SwiftShader | 39,96 → 39,44 | 706,84 → 639,25 | 5,35 → 5,81 |
| Edge-AD1 | Fern | SwiftShader / SwiftShader | 9,83 → 9,80 | 1325,44 → 1322,19 | 0,74 → 0,73 |
| Touch-AD1 | Nah | Apple/Metal / Apple/Metal | 13,19 → 9,43 | 149,87 → 106,36 | 8,09 → 8,14 |
| Touch-AD1 | Mittel | Apple/Metal / Apple/Metal | 26,43 → 7,17 | 32,76 → 43,11 | 44,65 → 14,27 |
| Touch-AD1 | Fern | Apple/Metal / Apple/Metal | 9,79 → 9,26 | 47,48 → 46,47 | 17,10 → 16,62 |
| WebKit-AD1 | Nah | Apple/Metal / Apple/Metal | 20,20 → 16,32 | 153,56 → 163,15 | 11,62 → 9,09 |
| WebKit-AD1 | Mittel | Apple/Metal / Apple/Metal | 14,56 → 14,10 | 62,31 → 61,69 | 18,95 → 18,60 |
| WebKit-AD1 | Fern | Apple/Metal / Apple/Metal | 17,70 → 15,61 | 75,69 → 66,95 | 18,95 → 18,91 |
| WebKit-AD2 | Nah | Apple/Metal / Apple/Metal | 21,47 → 14,91 | 167,43 → 142,37 | 11,37 → 9,48 |
| WebKit-AD2 | Mittel | Apple/Metal / Apple/Metal | 15,63 → 12,49 | 66,44 → 49,92 | 19,04 → 20,01 |
| WebKit-AD2 | Fern | Apple/Metal / Apple/Metal | 25,11 → 16,78 | 94,34 → 75,11 | 21,02 → 18,26 |

### Takt der Animationsaufrufe und lange Frames

Die folgenden Werte erfassen sämtliche Aufrufe der Kamerabewegung, auch ohne eingereichten Zeichenauftrag. Die Dauer bezeichnet das gesamte Bewegungsfenster der jeweiligen Stufe. Der Strich bei langen Animationsframes bedeutet, dass die Browserangabe fehlt oder der 200 Einträge große Zeitpuffer während dieser Stufe bereits voll war. Die Meldungen sind auf den verfügbaren Zeitpuffer begrenzt. Die Skriptzeit erfasst ausschließlich vom Browser ausgewiesene Skriptanteile langer Frames. Kürzere Aufgaben und Wartezeiten sind darin nur teilweise enthalten.

| Lauf | Sicht | Intervall in ms | Größtes Intervall in ms | Dauer in s | Lange Frames | Darin Skriptzeit in s |
|---|---|---:|---:|---:|---:|---:|
| Edge-AD1 | Nah | 978,51 → 924,29 | 2955,10 → 2896,20 | 40,12 → 38,82 | – → – | – → – |
| Edge-AD1 | Mittel | 732,29 → 665,57 | 829,10 → 781,80 | 35,15 → 42,60 | – → – | – → – |
| Edge-AD1 | Fern | 1333,40 → 1292,27 | 1403,40 → 1628,00 | 42,67 → 41,35 | – → – | – → – |
| Touch-AD1 | Nah | 47,81 → 36,63 | 722,00 → 407,00 | 33,95 → 33,44 | – → – | – → – |
| Touch-AD1 | Mittel | 28,07 → 21,91 | 396,00 → 207,00 | 34,05 → 33,35 | – → – | – → – |
| Touch-AD1 | Fern | 24,32 → 24,01 | 244,00 → 541,00 | 33,17 → 33,01 | – → – | – → – |
| WebKit-AD1 | Nah | 46,95 → 51,86 | 902,00 → 659,00 | 33,29 → 34,38 | – → – | – → – |
| WebKit-AD1 | Mittel | 29,98 → 28,57 | 527,00 → 566,00 | 33,15 → 33,74 | – → – | – → – |
| WebKit-AD1 | Fern | 35,75 → 33,14 | 621,00 → 517,00 | 34,36 → 33,11 | – → – | – → – |
| WebKit-AD2 | Nah | 48,08 → 42,56 | 734,00 → 1480,00 | 33,12 → 34,95 | – → – | – → – |
| WebKit-AD2 | Mittel | 32,24 → 29,66 | 376,00 → 573,00 | 34,11 → 34,58 | – → – | – → – |
| WebKit-AD2 | Fern | 44,12 → 34,34 | 740,00 → 545,00 | 34,37 → 33,55 | – → – | – → – |

## Zusätzliche Fernaufnahmen

Im Anschluss an sämtliche Zeitmessungen blieb die Desktopkamera für bis zu 55 Sekunden bei Edge und 40 Sekunden bei WebKit in derselben Position. Weitere Standbilder wurden bei festgelegten Fortschritten im Aufbau aufgenommen. Edge beginnt bei 55 Objektgruppen und erhöht die Marke jeweils um drei, WebKit ab 90 jeweils um fünf. Übersprungene Marken liefern ein gemeinsames Bild. Ein abgeschlossener Aufbau ergibt ein letztes Bild. Diese Zusatzbilder ändern keine der oben erhobenen Zeitreihen.

Die ergänzende Prüfung vergleicht Aufnahmen nur dann, wenn Projektion, Bildgröße, Betriebszustand, die sichtbaren Horizontgruppen und jeder einzelne abgedeckte Fernstrahl übereinstimmen. In der Spalte „Listen gleich“ müssen zusätzlich die sichtbaren Objektgruppen, Fernflächen und Horizontgruppen identisch sein. Ein Strich bei einem Lauf bedeutet, dass es kein geeignetes Bildpaar gab. Die primären Vergleiche bleiben oben vollständig ausgewiesen. Die vorletzte Spalte zählt veränderte Pixel. Die letzte Spalte zeigt die größte Änderung eines Farbkanals auf der Skala von 0 bis 255. Ein gerundeter SSIM von 1 bedeutet nur bei null abweichenden Pixeln vollständige Gleichheit.

| Lauf | Gruppen A / D | Fernproben A / D | Listen gleich | SSIM voll | PSNR dB | Δ Pixel | Δ max |
|---|---|---|---|---:|---:|---:|---:|
| Edge-AD1 | – | – | – | – | – | – | – |
| WebKit-AD1 | – | – | – | – | – | – | – |
| WebKit-AD2 | – | – | – | – | – | – | – |

### Kontrollaufnahmen auf verschiedenen Maschinen

Für diese Bildkontrolle stammen A und D aus unterschiedlichen Aufträgen mit demselben Browsertyp. Es gelten dieselben Bedingungen für Kamera, Auflösung und den erreichten Aufbau. Aus diesen Paaren werden keine Zeiten verglichen.

| A aus | D aus | Sicht | Fernproben A / D | Gruppen A / D | Listen gleich | SSIM voll | PSNR dB | Δ Pixel | Δ max |
|---|---|---|---|---|---|---:|---:|---:|---:|
| WebKit AD1 | WebKit AD2 | Mittel | – | 18 / 18 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit AD2 | WebKit AD1 | Nah | – | 10 / 10 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit AD2 | WebKit AD1 | Mittel | – | 18 / 18 | ja | 1,0000000000 | identisch | 0 | 0 |

## Seitenstabilität und Bildprüfung

Diese Zusatzkontrolle stellt A an die erste Stelle und untersucht die Abhängigkeit von der Reihenfolge. Die ursprüngliche Stabilitätsprüfung mit D an erster Stelle wird nicht ersetzt. Für die Bildqualität gilt die Grenze von 0,99 SSIM. Die Pixelgleichheit wird gesondert ausgewiesen. Die Aufgaben wurden nicht wiederholt.

| Lauf | Fassung | Bilder | Seitenabstürze | WebGL-Ereignisse | JS-Fehler | Abruffehler | Durchgelaufen |
|---|---|---:|---:|---:|---:|---:|---|
| Touch-AD1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Touch-AD1 | D | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-AD2 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-AD2 | D | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Edge-AD1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Edge-AD1 | D | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-AD1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-AD1 | D | 3 / 3 | 0 | 0 | 0 | 0 | ja |

D lief auf 2 von 2 WebKit-Desktopmaschinen durch. Der einzelne Touch-Versuch auf macOS kann weder Safari auf dem iPhone noch das Speicherlimit eines Mobilgeräts nachbilden.

### Tatsächlich erfasste Fernansicht

Zum Zeitpunkt der Aufnahme können unterschiedlich viele Bezirksflächen vorhanden sein. Die Tabelle stellt die abgedeckten Fernproben beider Seiten dem SSIM des vollen Bildes gegenüber. Die letzten Spalten betreffen nur die zusätzlichen Aufnahmen bei identischer Kamera, Bildgröße, Betriebszustand, Objektliste und Abdeckung. Ein Strich bezeichnet fehlende Vergleichsbilder. Alle Primärvergleiche bleiben vollständig erhalten.

| Lauf | Fernproben A / D | SSIM primär | Zusätzliche Paare | Davon pixelgleich | Niedrigster zusätzlicher SSIM |
|---|---|---:|---:|---:|---:|
| Touch-AD1 | 640 / 640 von 640 | 0,9999911310 | 0 | 0 | – |
| WebKit-AD2 | 1417 / 1606 von 1653 | 0,9542701150 | 0 | 0 | – |
| Edge-AD1 | 869 / 1142 von 1653 | 0,8629668136 | 0 | 0 | – |
| WebKit-AD1 | 1417 / 1609 von 1653 | 0,9538257154 | 0 | 0 | – |

Unter der Grenze von 0,99 bleiben im Primärvergleich WebKit-AD2 (fern), Edge-AD1 (fern), WebKit-AD1 (fern).

Die Aufnahmen zeigen einzelne Zeitpunkte. Sie erlauben keine Aussage über jedes mögliche Flackern oder einen sprunghaften Übergang zwischen zwei Bildern. Unterschiede im erreichten Ladestand werden weder maskiert noch durch spätere Aufnahmen ersetzt. Der Vergleich mit 1.0.292 prüft die gesamte neue Fassung. Einzelne Optimierungen sind an diesem Vergleich der Gesamtfassung nicht separat ablesbar.

### Zeit bis zu einem vergleichbaren Aufbau der Fernansicht

Die Uhr beginnt beim Wechsel in die Fernansicht. Die Schwellen für den Vergleich mit den vorherigen Versuchen sind 61 sichtbare Objektgruppen bei Edge, 105 bei Desktop-WebKit und 59 bei Touch. Sie beschreiben den gesamten sichtbaren Aufbau in der Fernansicht. Die letzte Spalte zählt die dabei tatsächlich erreichten Fernproben mit detaillierter Bodenfläche. Gleiche Anzahlen allein garantieren keine identische Objektliste.

Die Tabelle nennt die letzte Beobachtung unter der Schwelle und die erste Beobachtung mit mindestens so vielen Gruppen. Dazwischen liegt eine Messlücke. Die Differenz bezieht sich nur auf die ersten Nachweise. Sie ist keine exakte Ladezeitdifferenz. Die Zeitreihe erfasst den frühen Aufbau. Nach der Kamerafahrt belegen das Primärbild und die weiteren Standbilder diskrete Fortschritte. Der frühere Aufbau und die PNG-Aufnahmen können das Timing beeinflussen.

| Lauf | Schwelle | A unterhalb → erreicht in s | D unterhalb → erreicht in s | Δ Nachweis in s | Gruppen A / D | Fernproben A / D |
|---|---:|---|---|---:|---:|---:|
| Edge-AD1 | 61 | 160,912 → 176,947 | 201,665 → – | – | 61 / – | 1036 / – |
| Touch-AD1 | 59 | 38,872 → 38,984 | 30,260 → 31,157 | -7,827 | 59 / 59 | 640 / 640 |
| WebKit-AD1 | 105 | 142,809 → 155,622 | 93,917 → 137,870 | -17,752 | 105 / 109 | 1498 / 1609 |
| WebKit-AD2 | 105 | 150,329 → 163,534 | 96,390 → 138,905 | -24,629 | 105 / 107 | 1498 / 1606 |

Für den frühesten Aufbau lässt sich zusätzlich die erste Beobachtung fester Anteile der detailreichen Fernproben vergleichen. Hier zählen nur die Zeitreihen der festen Kamera vor der Kamerafahrt. Ein Strich bedeutet, dass die Schwelle in diesem Abschnitt nicht belegt ist.

| Lauf | 25 % in s A → D | 50 % in s A → D | 75 % in s A → D | 90 % in s A → D | 100 % in s A → D |
|---|---:|---:|---:|---:|---:|
| Edge-AD1 | 56,968 → 32,601 | – → 55,564 | – → – | – → – | – → – |
| Touch-AD1 | 1,591 → 4,134 | 2,062 → 5,643 | 15,800 → 10,013 | 18,607 → 12,343 | 29,580 → 23,812 |
| WebKit-AD1 | 30,249 → 14,380 | 51,290 → 34,295 | – → 68,714 | – → 92,428 | – → – |
| WebKit-AD2 | 25,543 → 12,968 | 44,529 → 28,942 | – → 64,975 | – → 91,104 | – → – |

### Auslastung vor dem Start

Die Tabelle zeigt das vom Betriebssystem der virtuellen Maschine gemeldete Lastmittel über eine, fünf und fünfzehn Minuten. Es ist keine Prozentangabe. Eine unterschiedliche Auslastung schränkt die Übertragbarkeit der Laufzeiten ein.

| Lauf | Logische Prozessoren | A | D |
|---|---:|---:|---:|
| Touch-AD1 | 3 | 15,36 / 19,65 / 9,61 | 4,42 / 11,23 / 8,81 |
| WebKit-AD2 | 3 | 35,17 / 28,18 / 12,44 | 18,70 / 20,99 / 14,21 |
| WebKit-AD1 | 3 | 39,79 / 27,88 / 12,04 | 7,07 / 15,91 / 11,65 |

## Kennungen

- Ausgangsstand `4e3e66b67ead1ec0df106d15ee01362df76cabcb`
- Teststand `35faf68737ba5085043347aa01c4cbfd01679cfc`
- SHA-256 der Testanweisung `8468f674606175cfa0fcc7fe0b841cb0f837f448b42583c945a0cb867984611d`
