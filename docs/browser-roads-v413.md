# Berlin im Browser · Überprüfung des Kandidaten C für 1.0.293

[Versuchsaufbau und Auswertung](roads-v413.md) · [Daten für diese vier Paare](measure-browser-roads-v413.json)

A steht für 1.0.292 und C für den überarbeiteten Kandidaten von 1.0.293. C lief auf jeder der vier frischen Maschinen zuerst. Die Pfeile zeigen die Vergleichsrichtung A → C. Der unveränderte Messcode bezeichnet C in den Rohdaten weiterhin mit dem Schlüssel B. Ein Strich bedeutet, dass der Browser keinen verwertbaren Wert meldete oder die Messung den Zielwert verfehlte.

[Drei Desktop-Vergleiche und ein Touch-Vergleich](https://github.com/Klotzkette/isometric-berlin/actions/runs/50351375907). 4 von 4 Aufgaben schlossen die Prüfung erfolgreich ab. Die Rohdaten der GitHub-Aktion sind zeitlich befristet.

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
| [Edge-CA1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50351375907/job/155329246791) | windows-2022 | 159.0.4402.55 | bestanden |
| [WebKit-CA1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50351375907/job/155329247167) | macos-15 | 26.5 | bestanden |
| [Touch-CA1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50351375907/job/155329247255) | macos-15 | 26.5 | bestanden |
| [WebKit-CA2](https://github.com/Klotzkette/isometric-berlin/actions/runs/50351375907/job/155329247319) | macos-15 | 26.5 | bestanden |

## Übersicht

Der Kaltstart läuft vom Aufruf der Seite bis zum ersten eingereichten Bild der Nahkamera. Fernsicht beginnt ab dem Wechsel in die höchste Kameraposition. Bei der Bildzeit bedeuten negative Prozentwerte eine kürzere Wartezeit. Für die Prozentangaben werden die Mittelwerte je Fassung auf derselben Plattform verglichen. Als Einzelversuche zählen ausschließlich die vollständig abgeschlossenen Paare. Laufzeiten aus abgebrochenen Versuchen gehen in keine Mittelwerte ein.

| Plattform | Paare | Kaltstart in s | Erster Fernframe in ms | Bildzeit nah | Bildzeit mittel | Bildzeit fern | Abdeckung nach 30 s | Abdeckung nach 90 s |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge | 1 | 25,58 → 24,93 | 35,70 → 43,00 | -4,34 % | -9,20 % | -4,73 % | 17,80 → 20,90 % | 38,50 → 44,80 % |
| WebKit | 2 | 57,24 → 54,89 | 325,00 → 300,00 | 0,55 % | 18,20 % | 31,30 % | 38,65 → 24,45 % | 74,85 → 64,20 % |
| Touch | 1 | 50,11 → 45,73 | 136,00 → 424,00 | -6,97 % | 11,18 % | 3,68 % | 98,00 → 95,60 % | 100,00 → 100,00 % |

## Erster Frame und Bewegung

TTFR ist die Zeit bis zur ersten Abgabe des Szenenbilds an den Grafiktreiber mit der korrekten Kamera. Im Nahbereich zählt die Zeit ab Navigation, danach ab Kamerawechsel. Die Anzeige am Monitor kann später erfolgen. Die nächste Spalte zählt pro Stufe das erste Bild mit der örtlichen Bodenplatte. Weitere Objekte können später eintreffen.

Die erfassten Draw Calls summieren die Three.js-Zähler der Renderer-Aufrufe je Szene einschließlich Nachbearbeitung. Die Bewegungsmessung vergleicht pro Paar nur die gemeinsame Folge von Kameraschritten. Gemessen werden Abstände zwischen abgeschlossenen Renderaufrufen, inklusive etwaiger Wartezeiten. Die Lows in Bildern pro Sekunde ergeben sich aus 1000 geteilt durch den mittleren Abstand der langsamsten 1 bzw. 0,1 Prozent der Intervalle, auf ganze Intervalle aufgerundet. Bei weniger als 100 bzw. 1000 Intervallen ist das nur der Kehrwert des längsten Intervalls. Solche Werte sind für die Abschätzung seltener Ruckler unzureichend.

| Lauf | Sicht | TTFR s | Ziel s | gleiche Intervalle | Mittel ms | 1 % Low | 0,1 % Low | Calls je Bild |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-CA1 | Nah | 25,58 → 24,93 | 25,58 → 24,93 | 15 | 2555,0 → 2444,0 | 0,187 → 0,190 | 0,187 → 0,190 | 309,5 → 312,1 |
| Edge-CA1 | Mittel | 0,06 → 0,07 | 1,19 → 1,03 | 47 | 747,1 → 678,4 | 1,207 → 1,303 | 1,207 → 1,303 | 161,3 → 162,3 |
| Edge-CA1 | Fern | 0,04 → 0,04 | 0,04 → 0,04 | 31 | 1332,0 → 1269,0 | 0,667 → 0,742 | 0,667 → 0,742 | 326,2 → 341,7 |
| Touch-CA1 | Nah | 50,11 → 45,73 | 50,11 → 45,73 | 255 | 132,7 → 123,5 | 1,749 → 1,476 | 1,534 → 1,183 | 192,7 → 200,9 |
| Touch-CA1 | Mittel | 0,28 → 0,13 | 2,19 → 2,48 | 463 | 64,5 → 71,7 | 2,486 → 2,139 | 1,605 → 1,326 | 88,4 → 89,4 |
| Touch-CA1 | Fern | 0,14 → 0,42 | 0,14 → 0,42 | 495 | 63,9 → 66,3 | 2,046 → 2,109 | 1,531 → 1,536 | 261,2 → 262,2 |
| WebKit-CA1 | Nah | 59,69 → 58,18 | 59,69 → 58,18 | 175 | 188,0 → 189,1 | 1,471 → 1,076 | 1,464 → 1,073 | 289,7 → 275,3 |
| WebKit-CA1 | Mittel | 0,28 → 0,08 | 4,04 → 4,36 | 399 | 72,3 → 84,9 | 2,596 → 1,968 | 2,347 → 1,608 | 212,3 → 211,9 |
| WebKit-CA1 | Fern | 0,24 → 0,34 | 0,24 → 0,34 | 303 | 88,9 → 121,2 | 1,585 → 1,440 | 1,071 → 1,206 | 458,1 → 422,2 |
| WebKit-CA2 | Nah | 54,78 → 51,60 | 54,78 → 51,60 | 175 | 191,1 → 192,1 | 0,956 → 1,015 | 0,646 → 0,788 | 267,3 → 410,6 |
| WebKit-CA2 | Mittel | 0,08 → 0,14 | 4,67 → 4,28 | 383 | 73,3 → 87,2 | 2,387 → 1,831 | 2,041 → 1,538 | 207,3 → 208,8 |
| WebKit-CA2 | Fern | 0,41 → 0,26 | 0,41 → 0,26 | 319 | 85,7 → 108,1 | 1,558 → 1,612 | 1,161 → 1,515 | 499,1 → 428,0 |

## Geometrie, Speicher und Datentransfer

Die Prozesse werden etwa einmal pro Sekunde abgetastet. Der Spitzenwert summiert die residenten Speicherseiten der WebKit-Prozesse auf dem Mac bzw. der Prozesse des Testlaufs unter Windows. Geteilte Seiten können mehrfach zählen. Das ist eine Näherung. Die Werte für die Bezirksgeometrie sind Maxima der gemeldeten residenten Puffer beim ersten Bild, während der Bewegung und beim Standbild. Der JS-Heap ist browserspezifisch und gerundet.

Die Datenmenge folgt der Resource Timing API. Sie zählt bis zum Ende der Stufe gemeldete Antworten mit Anforderung innerhalb der Stufe, ohne HTTP-Header. Der HTML-Abruf ist in der ersten Stufe enthalten. In einer späteren Stufe beendete Anfragen und nicht gemeldete Abrufe können fehlen. Die Rate ist der Mittelwert über die gesamte jeweilige Stufe. Die Transfermenge hängt auch davon ab, wie viele Details schon eingetroffen sind.

| Lauf | Sicht | RSS MiB | Geometrie MiB | Heap MiB | Dauer s | Anfragen | Daten MiB | MiB/s |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-CA1 | Nah | 2452,0 → 2533,1 | 29,9 → 29,9 | 989,4 → 972,0 | 117,3 → 112,6 | 440 → 444 | 132,60 → 132,57 | 1,130 → 1,177 |
| Edge-CA1 | Mittel | 2465,9 → 2499,8 | 5,4 → 5,4 | 964,6 → 955,9 | 67,2 → 74,4 | 86 → 85 | 8,49 → 8,46 | 0,126 → 0,114 |
| Edge-CA1 | Fern | 2084,3 → 2100,6 | 14,0 → 16,0 | 941,0 → 933,8 | 154,6 → 151,7 | 92 → 105 | 4,79 → 6,01 | 0,031 → 0,040 |
| Touch-CA1 | Nah | 2999,9 → 2834,1 | 16,4 → 23,3 | – → – | 102,0 → 97,1 | 437 → 456 | 131,31 → 163,63 | 1,287 → 1,685 |
| Touch-CA1 | Mittel | 3068,8 → 2774,8 | 3,8 → 23,3 | – → – | 61,7 → 61,2 | 148 → 159 | 23,59 → 18,09 | 0,382 → 0,296 |
| Touch-CA1 | Fern | 3099,2 → 2634,1 | 21,5 → 21,5 | – → – | 137,8 → 138,4 | 169 → 168 | 39,41 → 15,87 | 0,286 → 0,115 |
| WebKit-CA1 | Nah | 2984,5 → 2857,6 | 16,4 → 16,4 | – → – | 110,5 → 108,5 | 420 → 421 | 128,83 → 128,85 | 1,165 → 1,188 |
| WebKit-CA1 | Mittel | 2818,7 → 2781,0 | 16,4 → 16,4 | – → – | 61,6 → 61,5 | 89 → 89 | 8,33 → 8,33 | 0,135 → 0,135 |
| WebKit-CA1 | Fern | 2939,4 → 2724,9 | 33,5 → 25,3 | – → – | 138,9 → 141,6 | 226 → 167 | 35,56 → 32,31 | 0,256 → 0,228 |
| WebKit-CA2 | Nah | 3055,6 → 2889,3 | 16,4 → 16,4 | – → – | 106,2 → 104,5 | 421 → 421 | 128,84 → 128,85 | 1,213 → 1,233 |
| WebKit-CA2 | Mittel | 2678,2 → 2555,4 | 16,4 → 16,4 | – → – | 61,6 → 61,4 | 89 → 89 | 8,33 → 8,33 | 0,135 → 0,136 |
| WebKit-CA2 | Fern | 2757,8 → 2713,6 | 36,2 → 25,8 | – → – | 138,5 → 140,0 | 265 → 179 | 39,81 → 32,55 | 0,287 → 0,232 |

## Vordergrund und Zielaufnahme

Der Nahbereich erfordert zusätzlich zur Bodenplatte die speziell modellierte Spielplatzgruppe, die Spielgeräte der beiden angrenzenden Flächengruppen und die Fassaden des nördlich anschließenden Bereichs. Die Zeit bezieht sich auf das erste gemeinsame Auftreten in der Szene. Die letzte Spalte zählt gültige Fernstrahlen zum Zeitpunkt der Aufnahme.

| Lauf | fünf Nahgruppen nach s | fünf im Nahbild A / C | abgedeckte Fernproben A / C |
|---|---:|---|---|
| Edge-CA1 | 58,17 → 56,04 | ja / ja | 869 von 1653 / 993 von 1653 |
| Touch-CA1 | 84,32 → 73,84 | ja / ja | 640 von 640 / 640 von 640 |
| WebKit-CA1 | 91,72 → 96,38 | ja / ja | 1451 von 1653 / 1325 von 1653 |
| WebKit-CA2 | 94,03 → 82,63 | ja / ja | 1533 von 1653 / 1325 von 1653 |

## Aufbau in der Ferne

Während der ersten 90 Sekunden nach dem Herauszoomen wird ein Raster aus 75 × 45 Sichtstrahlen mit der Ebene auf Höhe 3 geschnitten. Gewertet werden gültige Bodenproben mit mindestens einem Kilometer Abstand vom Zielpunkt. Eine Probe zählt als abgedeckt, sobald mindestens eine für ihre Ortsmaske zuständige Fläche in der Renderliste des Hauptbilds steht. Die statische Fernmessung liest diese Liste synchron am Ende der eigentlichen Szenenausgabe. Dazwischenliegende Vorbereitungsbilder zählen nicht. Diese Größe beschreibt verfügbare Geometrie. Sie prüft keine Verdeckung pro Pixel. Die grobe Horizontfläche und die detaillierten Bezirksflächen werden getrennt gezählt. Das 90-s-Mittel gewichtet die erreichte Abdeckung nach Zeit, vor der ersten Beobachtung zählt null. Kurze Veränderungen zwischen Renderbeobachtungen können fehlen.

| Lauf | Fernproben | erste Details s | 25 % s | 50 % s | nach 30 s % | nach 90 s % | Mittel % | Horizontmittel % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge-CA1 | 1653 | 0,04 → 0,04 | 62,74 → 46,14 | – → – | 17,8 → 20,9 | 38,5 → 44,8 | 20,9 → 25,8 | 100,0 → 100,0 |
| Touch-CA1 | 640 | 0,14 → 0,42 | 1,53 → 7,09 | 2,27 → 9,31 | 98,0 → 95,6 | 100,0 → 100,0 | 89,3 → 82,1 | 99,8 → 99,5 |
| WebKit-CA1 | 1653 | 0,24 → 0,34 | 28,86 → 29,26 | 43,91 → 54,03 | 32,5 → 25,4 | 71,4 → 63,8 | 43,5 → 38,8 | 99,7 → 99,6 |
| WebKit-CA2 | 1653 | 0,41 → 0,26 | 20,63 → 31,94 | 32,88 → 55,03 | 44,8 → 23,5 | 78,3 → 64,6 | 49,4 → 38,6 | 99,5 → 99,7 |

## Standbilder und Unterschiede

Die PNG-Aufnahmen stammen direkt aus dem jeweiligen WebGL-Framebuffer. Verglichen werden RGB-Kanäle mit einem Gaußfenster von 11 × 11 Pixeln, Sigma 1,5, Dynamikumfang 255 und ohne Rand. Die Bildmitte umfasst die mittleren 50 Prozent von Höhe und Breite. PSNR bezieht sich auf das volle Bild, identische Bilder ergeben mathematisch einen unendlichen Wert. Ein SSIM unter 0,99 erfordert eine Prüfung. Die beiden Stände können durch neue Gestaltung und asynchrones Laden unterschiedliche Objekte zeigen. Deshalb ist der Gesamtvergleich kein Nachweis pixelgleicher Ausgabe bei identischem Szeneninhalt. Die letzten Spalten zeigen neben der Zahl veränderter Pixel und der maximalen Kanalabweichung die Zahl der nur für A bzw. nur für C zur Aufnahme sichtbaren Objektgruppen und ob weitere Bezirksdaten ausstanden.

| Lauf | Sicht | Framebuffer | Kamera gleich | SSIM voll | SSIM Mitte | PSNR dB | Δ Pixel | Δ max | nur A / nur C | offen A / C |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| Edge-CA1 | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| Edge-CA1 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Edge-CA1 | Fern | 1280×800 | ja | 0,9657488173 | 1,0000000000 | 28,488 | 38338 | 158 | 0 / 5 | ja / ja |
| Touch-CA1 | Nah | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 1 | ja / ja |
| Touch-CA1 | Mittel | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Touch-CA1 | Fern | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-CA1 | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| WebKit-CA1 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-CA1 | Fern | 1280×800 | ja | 0,9658931128 | 1,0000000000 | 28,076 | 37833 | 200 | 19 / 0 | ja / ja |
| WebKit-CA2 | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| WebKit-CA2 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-CA2 | Fern | 1280×800 | ja | 0,9433655041 | 1,0000000000 | 26,105 | 63284 | 200 | 23 / 0 | ja / ja |

## Zeiten innerhalb und zwischen den Zeichenaufträgen

Der Abstand von einem abgeschlossenen Bildauftrag bis zum nächsten umfasst zwei Phasen. Die innere Zeit läuft vom Aufruf des Three.js-Composers bis zu seiner Rückkehr. Die übrige Zeit reicht vom Ende des vorigen Aufrufs bis zum Beginn des nächsten. Beide können CPU-Arbeit, Browserwartezeiten und Treibersynchronisation enthalten. Die Messung erlaubt keine reine GPU-Zeitangabe. Die Grafikklassifikation beruht auf einer freiwilligen Browserangabe nach Ablauf aller Messungen.

| Lauf | Sicht | Grafikangabe A / C | Im Composer in ms | Dazwischen in ms | Anteil im Composer in % |
|---|---|---|---:|---:|---:|
| Edge-CA1 | Nah | SwiftShader / SwiftShader | 57,93 → 55,16 | 2497,11 → 2388,89 | 2,27 → 2,26 |
| Edge-CA1 | Mittel | SwiftShader / SwiftShader | 39,29 → 39,55 | 707,81 → 638,80 | 5,26 → 5,83 |
| Edge-CA1 | Fern | SwiftShader / SwiftShader | 9,93 → 10,40 | 1322,03 → 1258,59 | 0,74 → 0,82 |
| Touch-CA1 | Nah | Apple/Metal / Apple/Metal | 10,56 → 10,36 | 122,15 → 113,11 | 7,96 → 8,39 |
| Touch-CA1 | Mittel | Apple/Metal / Apple/Metal | 14,81 → 11,01 | 49,68 → 60,69 | 22,97 → 15,36 |
| Touch-CA1 | Fern | Apple/Metal / Apple/Metal | 11,51 → 11,42 | 52,41 → 54,86 | 18,01 → 17,23 |
| WebKit-CA1 | Nah | Apple/Metal / Apple/Metal | 17,02 → 22,45 | 170,99 → 166,67 | 9,05 → 11,87 |
| WebKit-CA1 | Mittel | Apple/Metal / Apple/Metal | 12,95 → 16,47 | 59,36 → 68,47 | 17,91 → 19,39 |
| WebKit-CA1 | Fern | Apple/Metal / Apple/Metal | 15,38 → 23,86 | 73,52 → 97,29 | 17,30 → 19,70 |
| WebKit-CA2 | Nah | Apple/Metal / Apple/Metal | 15,87 → 23,95 | 175,24 → 168,14 | 8,31 → 12,47 |
| WebKit-CA2 | Mittel | Apple/Metal / Apple/Metal | 13,23 → 16,26 | 60,06 → 70,90 | 18,05 → 18,66 |
| WebKit-CA2 | Fern | Apple/Metal / Apple/Metal | 14,77 → 20,99 | 70,92 → 87,08 | 17,23 → 19,42 |

### Takt der Animationsaufrufe und lange Frames

Die folgenden Werte erfassen sämtliche Aufrufe der Kamerabewegung, auch ohne eingereichten Zeichenauftrag. Die Dauer bezeichnet das gesamte Bewegungsfenster der jeweiligen Stufe. Der Strich bei langen Animationsframes bedeutet, dass die Browserangabe fehlt oder der 200 Einträge große Zeitpuffer während dieser Stufe bereits voll war. Die Meldungen sind auf den verfügbaren Zeitpuffer begrenzt. Die Skriptzeit erfasst ausschließlich vom Browser ausgewiesene Skriptanteile langer Frames. Kürzere Aufgaben und Wartezeiten sind darin nur teilweise enthalten.

| Lauf | Sicht | Intervall in ms | Größtes Intervall in ms | Dauer in s | Lange Frames | Darin Skriptzeit in s |
|---|---|---:|---:|---:|---:|---:|
| Edge-CA1 | Nah | 962,56 → 897,66 | 2963,10 → 2861,50 | 40,43 → 38,60 | – → – | – → – |
| Edge-CA1 | Mittel | 746,88 → 665,38 | 828,70 → 767,60 | 35,85 → 42,58 | – → – | – → – |
| Edge-CA1 | Fern | 1330,03 → 1267,33 | 1500,20 → 1347,00 | 42,56 → 40,55 | – → – | – → – |
| Touch-CA1 | Nah | 38,09 → 36,11 | 587,00 → 798,00 | 33,86 → 34,49 | – → – | – → – |
| Touch-CA1 | Mittel | 29,78 → 30,05 | 664,00 → 740,00 | 33,80 → 33,24 | – → – | – → – |
| Touch-CA1 | Fern | 27,02 → 28,00 | 576,00 → 652,00 | 33,54 → 33,18 | – → – | – → – |
| WebKit-CA1 | Nah | 47,26 → 58,44 | 662,00 → 725,00 | 33,08 → 33,14 | – → – | – → – |
| WebKit-CA1 | Mittel | 27,47 → 32,68 | 460,00 → 599,00 | 33,84 → 33,92 | – → – | – → – |
| WebKit-CA1 | Fern | 33,69 → 45,32 | 860,00 → 829,00 | 33,86 → 36,80 | – → – | – → – |
| WebKit-CA2 | Nah | 51,49 → 48,12 | 1545,00 → 1260,00 | 33,57 → 33,69 | – → – | – → – |
| WebKit-CA2 | Mittel | 28,77 → 32,11 | 446,00 → 580,00 | 33,15 → 33,43 | – → – | – → – |
| WebKit-CA2 | Fern | 32,84 → 40,30 | 862,00 → 659,00 | 33,83 → 34,54 | – → – | – → – |

## Zusätzliche Fernaufnahmen

Im Anschluss an sämtliche Zeitmessungen blieb die Desktopkamera für bis zu 55 Sekunden bei Edge und 40 Sekunden bei WebKit in derselben Position. Weitere Standbilder wurden bei festgelegten Fortschritten im Aufbau aufgenommen. Edge beginnt bei 55 Objektgruppen und erhöht die Marke jeweils um drei, WebKit ab 90 jeweils um fünf. Übersprungene Marken liefern ein gemeinsames Bild. Ein abgeschlossener Aufbau ergibt ein letztes Bild. Diese Zusatzbilder ändern keine der oben erhobenen Zeitreihen.

Die ergänzende Prüfung vergleicht Aufnahmen nur dann, wenn Projektion, Bildgröße, Betriebszustand, die sichtbaren Horizontgruppen und jeder einzelne abgedeckte Fernstrahl übereinstimmen. In der Spalte „Listen gleich“ müssen zusätzlich die sichtbaren Objektgruppen, Fernflächen und Horizontgruppen identisch sein. Ein Strich bei einem Lauf bedeutet, dass es kein geeignetes Bildpaar gab. Die primären Vergleiche bleiben oben vollständig ausgewiesen. Die vorletzte Spalte zählt veränderte Pixel. Die letzte Spalte zeigt die größte Änderung eines Farbkanals auf der Skala von 0 bis 255. Ein gerundeter SSIM von 1 bedeutet nur bei null abweichenden Pixeln vollständige Gleichheit.

| Lauf | Gruppen A / C | Fernproben A / C | Listen gleich | SSIM voll | PSNR dB | Δ Pixel | Δ max |
|---|---|---|---|---:|---:|---:|---:|
| Edge-CA1 | 61 / 61 | 1036 / 1036 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit-CA1 | 105 / 105 | 1498 / 1498 | ja | 0,9999999902 | 97,8199 | 5 | 3 |
| WebKit-CA2 | – | – | – | – | – | – | – |

### Kontrollaufnahmen auf verschiedenen Maschinen

Für diese Bildkontrolle stammen A und C aus unterschiedlichen Aufträgen mit demselben Browsertyp. Es gelten dieselben Bedingungen für Kamera, Auflösung und den erreichten Aufbau. Aus diesen Paaren werden keine Zeiten verglichen.

| A aus | C aus | Sicht | Fernproben A / C | Gruppen A / C | Listen gleich | SSIM voll | PSNR dB | Δ Pixel | Δ max |
|---|---|---|---|---|---|---:|---:|---:|---:|
| WebKit CA1 | WebKit CA2 | Nah | – | 10 / 10 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit CA1 | WebKit CA2 | Mittel | – | 18 / 18 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit CA1 | WebKit CA2 | Fern | 1498 / 1498 | 105 / 105 | ja | 0,9999999913 | 97,9535 | 7 | 3 |
| WebKit CA2 | WebKit CA1 | Nah | – | 10 / 10 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit CA2 | WebKit CA1 | Mittel | – | 18 / 18 | ja | 1,0000000000 | identisch | 0 | 0 |

## Seitenstabilität und Bildprüfung

Die vorab festgelegte Stabilitätsprüfung verlangt für C zwei vollständig durchlaufene WebKit-Desktopversuche mit C an erster Stelle. Für die Bildqualität gilt die Grenze von 0,99 SSIM. Die Pixelgleichheit wird gesondert ausgewiesen. Die Aufgaben wurden nicht wiederholt.

| Lauf | Fassung | Bilder | Seitenabstürze | WebGL-Ereignisse | JS-Fehler | Abruffehler | Durchgelaufen |
|---|---|---:|---:|---:|---:|---:|---|
| Edge-CA1 | C | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Edge-CA1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-CA1 | C | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-CA1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Touch-CA1 | C | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Touch-CA1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-CA2 | C | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-CA2 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |

C lief auf 2 von 2 WebKit-Desktopmaschinen durch. Der einzelne Touch-Versuch auf macOS kann weder Safari auf dem iPhone noch das Speicherlimit eines Mobilgeräts nachbilden.

### Tatsächlich erfasste Fernansicht

Zum Zeitpunkt der Aufnahme können unterschiedlich viele Bezirksflächen vorhanden sein. Die Tabelle stellt die abgedeckten Fernproben beider Seiten dem SSIM des vollen Bildes gegenüber. Die letzten Spalten betreffen nur die zusätzlichen Aufnahmen bei identischer Kamera, Bildgröße, Betriebszustand, Objektliste und Abdeckung. Ein Strich bezeichnet fehlende Vergleichsbilder. Alle Primärvergleiche bleiben vollständig erhalten.

| Lauf | Fernproben A / C | SSIM primär | Zusätzliche Paare | Davon pixelgleich | Niedrigster zusätzlicher SSIM |
|---|---|---:|---:|---:|---:|
| Edge-CA1 | 869 / 993 von 1653 | 0,9657488173 | 1 | 1 | 1,0000000000 |
| WebKit-CA1 | 1451 / 1325 von 1653 | 0,9658931128 | 1 | 0 | 0,9999999902 |
| Touch-CA1 | 640 / 640 von 640 | 1,0000000000 | 0 | 0 | – |
| WebKit-CA2 | 1533 / 1325 von 1653 | 0,9433655041 | 0 | 0 | – |

Unter der Grenze von 0,99 bleiben im Primärvergleich Edge-CA1 (fern), WebKit-CA1 (fern), WebKit-CA2 (fern).

Die Aufnahmen zeigen einzelne Zeitpunkte. Sie erlauben keine Aussage über jedes mögliche Flackern oder einen sprunghaften Übergang zwischen zwei Bildern. Unterschiede im erreichten Ladestand werden weder maskiert noch durch spätere Aufnahmen ersetzt. Der Vergleich mit 1.0.292 prüft die gesamte neue Fassung. Er isoliert keine Laufzeitdifferenz zur ersten Fassung von 1.0.293.

### Zeit bis zu einem vergleichbaren Aufbau der Fernansicht

Die Uhr beginnt beim Wechsel in die Fernansicht. Die Schwellen für diese nachträgliche Auswertung sind 61 sichtbare Objektgruppen bei Edge, 105 bei Desktop-WebKit und 59 bei Touch. Sie beschreiben den gesamten sichtbaren Aufbau in der Fernansicht. Die letzte Spalte zählt die dabei tatsächlich erreichten Fernproben mit detaillierter Bodenfläche. Gleiche Anzahlen allein garantieren keine identische Objektliste.

Die Tabelle nennt die letzte Beobachtung unter der Schwelle und die erste Beobachtung mit mindestens so vielen Gruppen. Dazwischen liegt eine Messlücke. Die Differenz bezieht sich nur auf die ersten Nachweise. Sie ist keine exakte Ladezeitdifferenz. Die Zeitreihe erfasst den frühen Aufbau. Nach der Kamerafahrt belegen das Primärbild und die weiteren Standbilder diskrete Fortschritte. Der frühere Aufbau und die PNG-Aufnahmen können das Timing beeinflussen.

| Lauf | Schwelle | A unterhalb → erreicht in s | C unterhalb → erreicht in s | Δ Nachweis in s | Gruppen A / C | Fernproben A / C |
|---|---:|---|---|---:|---:|---:|
| Edge-CA1 | 61 | 167,221 → 180,476 | 150,265 → 157,329 | -23,147 | 61 / 61 | 1036 / 1036 |
| Touch-CA1 | 59 | 43,256 → 43,369 | 45,211 → 46,436 | 3,067 | 59 / 59 | 640 / 640 |
| WebKit-CA1 | 105 | 139,271 → 142,949 | 168,899 → 182,821 | 39,872 | 105 / 105 | 1498 / 1498 |
| WebKit-CA2 | 105 | 95,501 → 138,208 | 163,811 → 182,119 | 43,911 | 109 / 105 | 1533 / 1498 |

Für den frühesten Aufbau lässt sich zusätzlich die erste Beobachtung fester Anteile der detailreichen Fernproben vergleichen. Hier zählen nur die Zeitreihen der festen Kamera vor der Kamerafahrt. Ein Strich bedeutet, dass die Schwelle in diesem Abschnitt nicht belegt ist.

| Lauf | 25 % in s A → C | 50 % in s A → C | 75 % in s A → C | 90 % in s A → C | 100 % in s A → C |
|---|---:|---:|---:|---:|---:|
| Edge-CA1 | 62,741 → 46,139 | – → – | – → – | – → – | – → – |
| Touch-CA1 | 1,533 → 7,087 | 2,272 → 9,307 | 19,219 → 27,002 | 23,267 → 29,617 | 32,135 → 36,931 |
| WebKit-CA1 | 28,859 → 29,263 | 43,913 → 54,035 | 95,003 → – | – → – | – → – |
| WebKit-CA2 | 20,631 → 31,936 | 32,885 → 55,027 | 83,674 → – | – → – | – → – |

### Auslastung vor dem Start

Die Tabelle zeigt das vom Betriebssystem der virtuellen Maschine gemeldete Lastmittel über eine, fünf und fünfzehn Minuten. Es ist keine Prozentangabe. Eine unterschiedliche Auslastung schränkt die Übertragbarkeit der Laufzeiten ein.

| Lauf | Logische Prozessoren | A | C |
|---|---:|---:|---:|
| WebKit-CA1 | 3 | 9,35 / 18,21 / 13,19 | 44,11 / 30,52 / 13,16 |
| Touch-CA1 | 3 | 9,66 / 17,21 / 11,61 | 40,07 / 26,72 / 11,44 |
| WebKit-CA2 | 3 | 9,17 / 18,48 / 13,36 | 50,58 / 31,67 / 13,42 |

## Kennungen

- Ausgangsstand `4e3e66b67ead1ec0df106d15ee01362df76cabcb`
- Teststand `1b51cb75d44682a361a3b3d6ba05361c360f3570`
- SHA-256 der Testanweisung `c81ca0c7bf570a5c463a2215abe711ec126c68272404a07b9d8a5a950855339e`
