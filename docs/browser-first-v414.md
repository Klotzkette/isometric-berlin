# Berlin im Browser · Überprüfung des Kandidaten D für 1.0.294

A steht für 1.0.292 und D für den Prüfstand von 1.0.294. D lief auf jeder der vier frischen Maschinen zuerst. Die Pfeile zeigen die Vergleichsrichtung A → D. Der Messcode bezeichnet D in den Rohdaten weiterhin mit dem Schlüssel B. Ein Strich bedeutet, dass der Browser keinen verwertbaren Wert meldete oder die Messung den Zielwert verfehlte.

[Drei Desktop-Vergleiche und ein Touch-Vergleich](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258951). 4 von 4 Aufgaben schlossen die Prüfung erfolgreich ab. Die Rohdaten der GitHub-Aktion sind zeitlich befristet.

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
| [WebKit-DA1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258951/job/156674254114) | macos-15 | 26.5 | bestanden |
| [Edge-DA1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258951/job/156674254701) | windows-2022 | 159.0.4402.55 | bestanden |
| [WebKit-DA2](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258951/job/156674254733) | macos-15 | 26.5 | bestanden |
| [Touch-DA1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771258951/job/156674254796) | macos-15 | 26.5 | bestanden |

## Übersicht

Der Kaltstart läuft vom Aufruf der Seite bis zum ersten eingereichten Bild der Nahkamera. Fernsicht beginnt ab dem Wechsel in die höchste Kameraposition. Bei der Bildzeit bedeuten negative Prozentwerte eine kürzere Wartezeit. Für die Prozentangaben werden die Mittelwerte je Fassung auf derselben Plattform verglichen. Als Einzelversuche zählen ausschließlich die vollständig abgeschlossenen Paare. Laufzeiten aus abgebrochenen Versuchen gehen in keine Mittelwerte ein.

| Plattform | Paare | Kaltstart in s | Erster Fernframe in ms | Bildzeit nah | Bildzeit mittel | Bildzeit fern | Abdeckung nach 30 s | Abdeckung nach 90 s |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge | 1 | 19,47 → 19,84 | 42,20 → 43,80 | -2,96 % | -10,46 % | 1,68 % | 22,90 → 36,40 % | 50,00 → 66,50 % |
| WebKit | 2 | 37,97 → 46,45 | 147,00 → 289,00 | 8,46 % | 8,38 % | -0,83 % | 42,15 → 48,00 % | 79,60 → 86,30 % |
| Touch | 1 | 40,58 → 53,71 | 49,00 → 326,00 | 11,03 % | 26,33 % | 39,50 % | 100,00 → 98,00 % | 100,00 → 100,00 % |

## Erster Frame und Bewegung

TTFR ist die Zeit bis zur ersten Abgabe des Szenenbilds an den Grafiktreiber mit der korrekten Kamera. Im Nahbereich zählt die Zeit ab Navigation, danach ab Kamerawechsel. Die Anzeige am Monitor kann später erfolgen. Die nächste Spalte zählt pro Stufe das erste Bild mit der örtlichen Bodenplatte. Weitere Objekte können später eintreffen.

Die erfassten Draw Calls summieren die Three.js-Zähler der Renderer-Aufrufe je Szene einschließlich Nachbearbeitung. Die Bewegungsmessung vergleicht pro Paar nur die gemeinsame Folge von Kameraschritten. Gemessen werden Abstände zwischen abgeschlossenen Renderaufrufen, inklusive etwaiger Wartezeiten. Die Lows in Bildern pro Sekunde ergeben sich aus 1000 geteilt durch den mittleren Abstand der langsamsten 1 bzw. 0,1 Prozent der Intervalle, auf ganze Intervalle aufgerundet. Bei weniger als 100 bzw. 1000 Intervallen ist das nur der Kehrwert des längsten Intervalls. Solche Werte sind für die Abschätzung seltener Ruckler unzureichend.

| Lauf | Sicht | TTFR s | Ziel s | gleiche Intervalle | Mittel ms | 1 % Low | 0,1 % Low | Calls je Bild |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-DA1 | Nah | 19,47 → 19,84 | 19,47 → 19,84 | 31 | 2127,5 → 2064,6 | 0,261 → 0,266 | 0,261 → 0,266 | 343,1 → 345,3 |
| Edge-DA1 | Mittel | 0,07 → 0,06 | 1,28 → 1,14 | 63 | 545,1 → 488,1 | 1,612 → 1,768 | 1,612 → 1,768 | 172,1 → 172,1 |
| Edge-DA1 | Fern | 0,04 → 0,04 | 0,04 → 0,04 | 31 | 1049,5 → 1067,1 | 0,861 → 0,854 | 0,861 → 0,854 | 347,9 → 350,8 |
| Touch-DA1 | Nah | 40,58 → 53,71 | 40,58 → 53,71 | 239 | 126,1 → 140,0 | 2,530 → 1,597 | 2,146 → 1,359 | 202,4 → 192,9 |
| Touch-DA1 | Mittel | 0,02 → 0,23 | 1,90 → 2,76 | 543 | 48,9 → 61,7 | 4,934 → 2,425 | 3,012 → 1,727 | 88,4 → 89,4 |
| Touch-DA1 | Fern | 0,05 → 0,33 | 0,05 → 0,33 | 447 | 53,0 → 74,0 | 4,541 → 1,545 | 4,065 → 1,178 | 261,2 → 262,2 |
| WebKit-DA1 | Nah | 36,03 → 45,41 | 36,03 → 45,41 | 223 | 133,2 → 150,6 | 2,211 → 1,575 | 1,650 → 1,425 | 619,2 → 585,8 |
| WebKit-DA1 | Mittel | 0,09 → 0,12 | 1,00 → 1,64 | 543 | 55,1 → 61,5 | 3,871 → 3,038 | 2,924 → 2,564 | 221,5 → 225,5 |
| WebKit-DA1 | Fern | 0,11 → 0,30 | 0,11 → 0,30 | 383 | 85,9 → 72,5 | 1,862 → 3,503 | 1,307 → 3,289 | 542,5 → 561,9 |
| WebKit-DA2 | Nah | 39,90 → 47,48 | 39,90 → 47,48 | 223 | 156,4 → 163,4 | 1,875 → 1,496 | 1,733 → 0,895 | 577,7 → 501,9 |
| WebKit-DA2 | Mittel | 0,13 → 0,11 | 2,27 → 3,83 | 447 | 71,8 → 76,1 | 2,047 → 2,811 | 1,497 → 2,160 | 222,2 → 214,9 |
| WebKit-DA2 | Fern | 0,18 → 0,28 | 0,18 → 0,28 | 351 | 82,1 → 94,1 | 1,938 → 1,409 | 1,495 → 1,259 | 483,4 → 414,9 |

## Geometrie, Speicher und Datentransfer

Die Prozesse werden etwa einmal pro Sekunde abgetastet. Der Spitzenwert summiert die residenten Speicherseiten der WebKit-Prozesse auf dem Mac bzw. der Prozesse des Testlaufs unter Windows. Geteilte Seiten können mehrfach zählen. Das ist eine Näherung. Die Werte für die Bezirksgeometrie sind Maxima der gemeldeten residenten Puffer beim ersten Bild, während der Bewegung und beim Standbild. Der JS-Heap ist browserspezifisch und gerundet.

Die Datenmenge folgt der Resource Timing API. Sie zählt bis zum Ende der Stufe gemeldete Antworten mit Anforderung innerhalb der Stufe, ohne HTTP-Header. Der HTML-Abruf ist in der ersten Stufe enthalten. In einer späteren Stufe beendete Anfragen und nicht gemeldete Abrufe können fehlen. Die Rate ist der Mittelwert über die gesamte jeweilige Stufe. Die Transfermenge hängt auch davon ab, wie viele Details schon eingetroffen sind.

| Lauf | Sicht | RSS MiB | Geometrie MiB | Heap MiB | Dauer s | Anfragen | Daten MiB | MiB/s |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-DA1 | Nah | 2581,6 → 2539,4 | 31,2 → 31,2 | 999,3 → 1011,5 | 129,4 → 126,4 | 450 → 451 | 135,15 → 135,17 | 1,044 → 1,069 |
| Edge-DA1 | Mittel | 2494,8 → 2499,3 | 34,8 → 34,8 | 1002,1 → 984,1 | 64,3 → 68,2 | 83 → 83 | 8,44 → 8,44 | 0,131 → 0,124 |
| Edge-DA1 | Fern | 2086,4 → 2032,8 | 17,5 → 20,3 | 989,0 → 980,0 | 144,0 → 146,5 | 110 → 127 | 5,66 → 6,53 | 0,039 → 0,045 |
| Touch-DA1 | Nah | 2928,5 → 2799,3 | 23,3 → 16,4 | – → – | 90,9 → 104,3 | 455 → 439 | 163,61 → 131,34 | 1,800 → 1,259 |
| Touch-DA1 | Mittel | 3069,9 → 2786,2 | 23,3 → 3,5 | – → – | 60,9 → 61,4 | 201 → 179 | 19,91 → 24,90 | 0,327 → 0,405 |
| Touch-DA1 | Fern | 3057,6 → 2817,4 | 21,5 → 21,5 | – → – | 137,6 → 138,1 | 167 → 169 | 15,87 → 39,41 | 0,115 → 0,285 |
| WebKit-DA1 | Nah | 2949,3 → 2755,4 | 23,3 → 23,3 | – → – | 86,3 → 96,4 | 437 → 438 | 132,21 → 132,22 | 1,532 → 1,371 |
| WebKit-DA1 | Mittel | 2961,7 → 2710,0 | 23,3 → 23,3 | – → – | 60,6 → 61,0 | 86 → 86 | 31,11 → 31,11 | 0,513 → 0,510 |
| WebKit-DA1 | Fern | 2791,8 → 2611,2 | 42,0 → 49,5 | – → – | 138,1 → 138,5 | 291 → 339 | 17,75 → 20,42 | 0,129 → 0,147 |
| WebKit-DA2 | Nah | 3315,4 → 2803,0 | 23,3 → 22,5 | – → – | 92,4 → 101,6 | 437 → 423 | 132,21 → 129,01 | 1,431 → 1,270 |
| WebKit-DA2 | Mittel | 2922,1 → 2670,4 | 23,3 → 22,7 | – → – | 61,8 → 62,1 | 85 → 89 | 8,00 → 8,33 | 0,129 → 0,134 |
| WebKit-DA2 | Fern | 3049,5 → 2741,9 | 35,3 → 27,7 | – → – | 138,1 → 137,9 | 252 → 193 | 37,86 → 32,82 | 0,274 → 0,238 |

## Vordergrund und Zielaufnahme

Der Nahbereich erfordert zusätzlich zur Bodenplatte die speziell modellierte Spielplatzgruppe, die Spielgeräte der beiden angrenzenden Flächengruppen und die Fassaden des nördlich anschließenden Bereichs. Die Zeit bezieht sich auf das erste gemeinsame Auftreten in der Szene. Die letzte Spalte zählt gültige Fernstrahlen zum Zeitpunkt der Aufnahme.

| Lauf | fünf Nahgruppen nach s | fünf im Nahbild A / D | abgedeckte Fernproben A / D |
|---|---:|---|---|
| Edge-DA1 | 43,20 → 42,69 | ja / ja | 1054 von 1653 / 1370 von 1653 |
| Touch-DA1 | 64,78 → 86,96 | ja / ja | 640 von 640 / 640 von 640 |
| WebKit-DA1 | 61,61 → 72,06 | ja / ja | 1557 von 1653 / 1639 von 1653 |
| WebKit-DA2 | 66,96 → 75,31 | ja / ja | 1530 von 1653 / 1574 von 1653 |

## Aufbau in der Ferne

Während der ersten 90 Sekunden nach dem Herauszoomen wird ein Raster aus 75 × 45 Sichtstrahlen mit der Ebene auf Höhe 3 geschnitten. Gewertet werden gültige Bodenproben mit mindestens einem Kilometer Abstand vom Zielpunkt. Eine Probe zählt als abgedeckt, sobald mindestens eine für ihre Ortsmaske zuständige Fläche in der Renderliste des Hauptbilds steht. Die statische Fernmessung liest diese Liste synchron am Ende der eigentlichen Szenenausgabe. Dazwischenliegende Vorbereitungsbilder zählen nicht. Diese Größe beschreibt verfügbare Geometrie. Sie prüft keine Verdeckung pro Pixel. Die grobe Horizontfläche und die detaillierten Bezirksflächen werden getrennt gezählt. Das 90-s-Mittel gewichtet die erreichte Abdeckung nach Zeit, vor der ersten Beobachtung zählt null. Kurze Veränderungen zwischen Renderbeobachtungen können fehlen.

| Lauf | Fernproben | erste Details s | 25 % s | 50 % s | nach 30 s % | nach 90 s % | Mittel % | Horizontmittel % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge-DA1 | 1653 | 0,04 → 0,04 | 41,51 → 23,80 | 84,02 → 41,48 | 22,9 → 36,4 | 50,0 → 66,5 | 28,5 → 43,4 | 100,0 → 100,0 |
| Touch-DA1 | 640 | 0,05 → 0,33 | 4,09 → 1,89 | 5,56 → 2,26 | 100,0 → 98,0 | 100,0 → 100,0 | 87,8 → 93,3 | 99,9 → 99,6 |
| WebKit-DA1 | 1653 | 0,11 → 0,30 | 15,86 → 10,32 | 27,68 → 26,13 | 51,8 → 54,4 | 82,6 → 94,1 | 55,5 → 62,2 | 99,9 → 99,7 |
| WebKit-DA2 | 1653 | 0,18 → 0,28 | 27,91 → 21,02 | 43,32 → 45,47 | 32,5 → 41,6 | 76,6 → 78,5 | 44,4 → 45,9 | 99,8 → 99,7 |

## Standbilder und Unterschiede

Die PNG-Aufnahmen stammen direkt aus dem jeweiligen WebGL-Framebuffer. Verglichen werden RGB-Kanäle mit einem Gaußfenster von 11 × 11 Pixeln, Sigma 1,5, Dynamikumfang 255 und ohne Rand. Die Bildmitte umfasst die mittleren 50 Prozent von Höhe und Breite. PSNR bezieht sich auf das volle Bild, identische Bilder ergeben mathematisch einen unendlichen Wert. Ein SSIM unter 0,99 erfordert eine Prüfung. Die beiden Stände können durch neue Gestaltung und asynchrones Laden unterschiedliche Objekte zeigen. Deshalb ist der Gesamtvergleich kein Nachweis pixelgleicher Ausgabe bei identischem Szeneninhalt. Die letzten Spalten zeigen neben der Zahl veränderter Pixel und der maximalen Kanalabweichung die Zahl der nur für A bzw. nur für D zur Aufnahme sichtbaren Objektgruppen und ob weitere Bezirksdaten ausstanden.

| Lauf | Sicht | Framebuffer | Kamera gleich | SSIM voll | SSIM Mitte | PSNR dB | Δ Pixel | Δ max | nur A / nur D | offen A / D |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| Edge-DA1 | Nah | 1280×800 | ja | 0,9999934183 | 0,9999944661 | 77,730 | 56 | 20 | 0 / 0 | ja / ja |
| Edge-DA1 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Edge-DA1 | Fern | 1280×800 | ja | 0,9045463247 | 1,0000000000 | 23,962 | 117606 | 200 | 14 / 8 | ja / ja |
| Touch-DA1 | Nah | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 1 / 0 | ja / ja |
| Touch-DA1 | Mittel | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Touch-DA1 | Fern | 530×1150 | ja | 0,9999911310 | 1,0000000000 | 63,536 | 22 | 109 | 0 / 0 | nein / nein |
| WebKit-DA1 | Nah | 1280×800 | ja | 0,9836426874 | 1,0000000000 | 36,350 | 9962 | 165 | 0 / 0 | ja / ja |
| WebKit-DA1 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-DA1 | Fern | 1280×800 | ja | 0,9813008612 | 1,0000000000 | 31,409 | 19586 | 157 | 0 / 24 | ja / ja |
| WebKit-DA2 | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 2 / 0 | ja / ja |
| WebKit-DA2 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-DA2 | Fern | 1280×800 | ja | 0,9687630804 | 1,0000000000 | 29,030 | 40887 | 179 | 34 / 3 | ja / ja |

## Zeiten innerhalb und zwischen den Zeichenaufträgen

Der Abstand von einem abgeschlossenen Bildauftrag bis zum nächsten umfasst zwei Phasen. Die innere Zeit läuft vom Aufruf des Three.js-Composers bis zu seiner Rückkehr. Die übrige Zeit reicht vom Ende des vorigen Aufrufs bis zum Beginn des nächsten. Beide können CPU-Arbeit, Browserwartezeiten und Treibersynchronisation enthalten. Die Messung erlaubt keine reine GPU-Zeitangabe. Die Grafikklassifikation beruht auf einer freiwilligen Browserangabe nach Ablauf aller Messungen.

| Lauf | Sicht | Grafikangabe A / D | Im Composer in ms | Dazwischen in ms | Anteil im Composer in % |
|---|---|---|---:|---:|---:|
| Edge-DA1 | Nah | SwiftShader / SwiftShader | 47,19 → 44,55 | 2080,33 → 2020,10 | 2,22 → 2,16 |
| Edge-DA1 | Mittel | SwiftShader / SwiftShader | 33,14 → 34,12 | 512,00 → 454,03 | 6,08 → 6,99 |
| Edge-DA1 | Fern | SwiftShader / SwiftShader | 8,64 → 10,69 | 1040,85 → 1056,39 | 0,82 → 1,00 |
| Touch-DA1 | Nah | Apple/Metal / Apple/Metal | 8,16 → 11,89 | 117,97 → 128,14 | 6,47 → 8,49 |
| Touch-DA1 | Mittel | Apple/Metal / Apple/Metal | 7,61 → 20,16 | 41,26 → 41,58 | 15,57 → 32,65 |
| Touch-DA1 | Fern | Apple/Metal / Apple/Metal | 8,90 → 12,72 | 44,12 → 61,26 | 16,78 → 17,19 |
| WebKit-DA1 | Nah | Apple/Metal / Apple/Metal | 11,75 → 17,02 | 121,40 → 133,56 | 8,82 → 11,30 |
| WebKit-DA1 | Mittel | Apple/Metal / Apple/Metal | 14,87 → 17,65 | 40,24 → 43,80 | 26,98 → 28,72 |
| WebKit-DA1 | Fern | Apple/Metal / Apple/Metal | 15,24 → 13,58 | 70,65 → 58,93 | 17,74 → 18,73 |
| WebKit-DA2 | Nah | Apple/Metal / Apple/Metal | 14,45 → 20,44 | 141,91 → 142,98 | 9,24 → 12,51 |
| WebKit-DA2 | Mittel | Apple/Metal / Apple/Metal | 15,61 → 15,09 | 56,20 → 61,02 | 21,74 → 19,82 |
| WebKit-DA2 | Fern | Apple/Metal / Apple/Metal | 14,91 → 16,65 | 67,16 → 77,41 | 18,16 → 17,70 |

### Takt der Animationsaufrufe und lange Frames

Die folgenden Werte erfassen sämtliche Aufrufe der Kamerabewegung, auch ohne eingereichten Zeichenauftrag. Die Dauer bezeichnet das gesamte Bewegungsfenster der jeweiligen Stufe. Der Strich bei langen Animationsframes bedeutet, dass die Browserangabe fehlt oder der 200 Einträge große Zeitpuffer während dieser Stufe bereits voll war. Die Meldungen sind auf den verfügbaren Zeitpuffer begrenzt. Die Skriptzeit erfasst ausschließlich vom Browser ausgewiesene Skriptanteile langer Frames. Kürzere Aufgaben und Wartezeiten sind darin nur teilweise enthalten.

| Lauf | Sicht | Intervall in ms | Größtes Intervall in ms | Dauer in s | Lange Frames | Darin Skriptzeit in s |
|---|---|---:|---:|---:|---:|---:|
| Edge-DA1 | Nah | 1162,24 → 1108,53 | 2559,00 → 2469,80 | 67,41 → 65,40 | 45 → 45 | 4,52 → 4,08 |
| Edge-DA1 | Mittel | 537,26 → 483,60 | 620,40 → 565,70 | 34,38 → 38,69 | – → – | – → – |
| Edge-DA1 | Fern | 1048,72 → 1064,95 | 1161,80 → 1170,80 | 33,56 → 34,08 | – → – | – → – |
| Touch-DA1 | Nah | 36,48 → 43,01 | 259,00 → 675,00 | 33,16 → 33,63 | – → – | – → – |
| Touch-DA1 | Mittel | 21,35 → 27,52 | 171,00 → 528,00 | 33,67 → 33,55 | – → – | – → – |
| Touch-DA1 | Fern | 22,43 → 31,89 | 213,00 → 790,00 | 33,53 → 33,30 | – → – | – → – |
| WebKit-DA1 | Nah | 37,97 → 40,22 | 389,00 → 659,00 | 33,30 → 33,71 | – → – | – → – |
| WebKit-DA1 | Mittel | 24,62 → 26,43 | 336,00 → 383,00 | 33,07 → 33,38 | – → – | – → – |
| WebKit-DA1 | Fern | 31,96 → 29,44 | 765,00 → 272,00 | 32,98 → 34,00 | – → – | – → – |
| WebKit-DA2 | Nah | 47,09 → 42,54 | 474,00 → 1075,00 | 34,94 → 36,54 | – → – | – → – |
| WebKit-DA2 | Mittel | 30,18 → 29,59 | 668,00 → 424,00 | 33,74 → 34,11 | – → – | – → – |
| WebKit-DA2 | Fern | 31,22 → 35,70 | 541,00 → 794,00 | 33,56 → 33,05 | – → – | – → – |

## Zusätzliche Fernaufnahmen

Im Anschluss an sämtliche Zeitmessungen blieb die Desktopkamera für bis zu 55 Sekunden bei Edge und 40 Sekunden bei WebKit in derselben Position. Weitere Standbilder wurden bei festgelegten Fortschritten im Aufbau aufgenommen. Edge beginnt bei 55 Objektgruppen und erhöht die Marke jeweils um drei, WebKit ab 90 jeweils um fünf. Übersprungene Marken liefern ein gemeinsames Bild. Ein abgeschlossener Aufbau ergibt ein letztes Bild. Diese Zusatzbilder ändern keine der oben erhobenen Zeitreihen.

Die ergänzende Prüfung vergleicht Aufnahmen nur dann, wenn Projektion, Bildgröße, Betriebszustand, die sichtbaren Horizontgruppen und jeder einzelne abgedeckte Fernstrahl übereinstimmen. In der Spalte „Listen gleich“ müssen zusätzlich die sichtbaren Objektgruppen, Fernflächen und Horizontgruppen identisch sein. Ein Strich bei einem Lauf bedeutet, dass es kein geeignetes Bildpaar gab. Die primären Vergleiche bleiben oben vollständig ausgewiesen. Die vorletzte Spalte zählt veränderte Pixel. Die letzte Spalte zeigt die größte Änderung eines Farbkanals auf der Skala von 0 bis 255. Ein gerundeter SSIM von 1 bedeutet nur bei null abweichenden Pixeln vollständige Gleichheit.

| Lauf | Gruppen A / D | Fernproben A / D | Listen gleich | SSIM voll | PSNR dB | Δ Pixel | Δ max |
|---|---|---|---|---:|---:|---:|---:|
| Edge-DA1 | – | – | – | – | – | – | – |
| WebKit-DA1 | 150 / 150 | 1644 / 1644 | ja | 0,9999848158 | 62,8285 | 71 | 94 |
| WebKit-DA2 | – | – | – | – | – | – | – |

### Kontrollaufnahmen auf verschiedenen Maschinen

Für diese Bildkontrolle stammen A und D aus unterschiedlichen Aufträgen mit demselben Browsertyp. Es gelten dieselben Bedingungen für Kamera, Auflösung und den erreichten Aufbau. Aus diesen Paaren werden keine Zeiten verglichen.

| A aus | D aus | Sicht | Fernproben A / D | Gruppen A / D | Listen gleich | SSIM voll | PSNR dB | Δ Pixel | Δ max |
|---|---|---|---|---|---|---:|---:|---:|---:|
| WebKit DA2 | WebKit DA1 | Nah | – | 13 / 13 | ja | 1,0000000000 | identisch | 0 | 0 |

## Seitenstabilität und Bildprüfung

Die Stabilitätsprüfung umfasst zwei Desktop-WebKit-Paare mit D an erster Stelle. Für die Bildqualität gilt die Grenze von 0,99 SSIM. Die Pixelgleichheit wird gesondert ausgewiesen. Die Aufgaben wurden nicht wiederholt.

| Lauf | Fassung | Bilder | Seitenabstürze | WebGL-Ereignisse | JS-Fehler | Abruffehler | Durchgelaufen |
|---|---|---:|---:|---:|---:|---:|---|
| WebKit-DA1 | D | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-DA1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Edge-DA1 | D | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Edge-DA1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-DA2 | D | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-DA2 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Touch-DA1 | D | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Touch-DA1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |

D lief auf 2 von 2 WebKit-Desktopmaschinen durch. Der einzelne Touch-Versuch auf macOS kann weder Safari auf dem iPhone noch das Speicherlimit eines Mobilgeräts nachbilden.

### Tatsächlich erfasste Fernansicht

Zum Zeitpunkt der Aufnahme können unterschiedlich viele Bezirksflächen vorhanden sein. Die Tabelle stellt die abgedeckten Fernproben beider Seiten dem SSIM des vollen Bildes gegenüber. Die letzten Spalten betreffen nur die zusätzlichen Aufnahmen bei identischer Kamera, Bildgröße, Betriebszustand, Objektliste und Abdeckung. Ein Strich bezeichnet fehlende Vergleichsbilder. Alle Primärvergleiche bleiben vollständig erhalten.

| Lauf | Fernproben A / D | SSIM primär | Zusätzliche Paare | Davon pixelgleich | Niedrigster zusätzlicher SSIM |
|---|---|---:|---:|---:|---:|
| WebKit-DA1 | 1557 / 1639 von 1653 | 0,9813008612 | 1 | 0 | 0,9999848158 |
| Edge-DA1 | 1054 / 1370 von 1653 | 0,9045463247 | 0 | 0 | – |
| WebKit-DA2 | 1530 / 1574 von 1653 | 0,9687630804 | 0 | 0 | – |
| Touch-DA1 | 640 / 640 von 640 | 0,9999911310 | 0 | 0 | – |

Unter der Grenze von 0,99 bleiben im Primärvergleich WebKit-DA1 (nah), WebKit-DA1 (fern), Edge-DA1 (fern), WebKit-DA2 (fern).

Die Aufnahmen zeigen einzelne Zeitpunkte. Sie erlauben keine Aussage über jedes mögliche Flackern oder einen sprunghaften Übergang zwischen zwei Bildern. Unterschiede im erreichten Ladestand werden weder maskiert noch durch spätere Aufnahmen ersetzt. Der Vergleich mit 1.0.292 prüft die gesamte neue Fassung. Einzelne Optimierungen sind an diesem Vergleich der Gesamtfassung nicht separat ablesbar.

### Zeit bis zu einem vergleichbaren Aufbau der Fernansicht

Die Uhr beginnt beim Wechsel in die Fernansicht. Die Schwellen für den Vergleich mit den vorherigen Versuchen sind 61 sichtbare Objektgruppen bei Edge, 105 bei Desktop-WebKit und 59 bei Touch. Sie beschreiben den gesamten sichtbaren Aufbau in der Fernansicht. Die letzte Spalte zählt die dabei tatsächlich erreichten Fernproben mit detaillierter Bodenfläche. Gleiche Anzahlen allein garantieren keine identische Objektliste.

Die Tabelle nennt die letzte Beobachtung unter der Schwelle und die erste Beobachtung mit mindestens so vielen Gruppen. Dazwischen liegt eine Messlücke. Die Differenz bezieht sich nur auf die ersten Nachweise. Sie ist keine exakte Ladezeitdifferenz. Die Zeitreihe erfasst den frühen Aufbau. Nach der Kamerafahrt belegen das Primärbild und die weiteren Standbilder diskrete Fortschritte. Der frühere Aufbau und die PNG-Aufnahmen können das Timing beeinflussen.

| Lauf | Schwelle | A unterhalb → erreicht in s | D unterhalb → erreicht in s | Δ Nachweis in s | Gruppen A / D | Fernproben A / D |
|---|---:|---|---|---:|---:|---:|
| Edge-DA1 | 61 | 95,096 → 140,680 | 153,113 → 169,087 | 28,407 | 62 / 61 | 1054 / 1454 |
| Touch-DA1 | 59 | 37,579 → 37,682 | 44,739 → 44,934 | 7,252 | 59 / 59 | 640 / 640 |
| WebKit-DA1 | 105 | 96,090 → 137,965 | 95,390 → 138,266 | 0,301 | 121 / 145 | 1557 / 1639 |
| WebKit-DA2 | 105 | 95,154 → 137,805 | 154,398 → 155,600 | 17,795 | 108 / 105 | 1530 / 1602 |

Für den frühesten Aufbau lässt sich zusätzlich die erste Beobachtung fester Anteile der detailreichen Fernproben vergleichen. Hier zählen nur die Zeitreihen der festen Kamera vor der Kamerafahrt. Ein Strich bedeutet, dass die Schwelle in diesem Abschnitt nicht belegt ist.

| Lauf | 25 % in s A → D | 50 % in s A → D | 75 % in s A → D | 90 % in s A → D | 100 % in s A → D |
|---|---:|---:|---:|---:|---:|
| Edge-DA1 | 41,512 → 23,801 | 84,015 → 41,479 | – → – | – → – | – → – |
| Touch-DA1 | 4,089 → 1,892 | 5,561 → 2,263 | 19,156 → 7,757 | 21,712 → 12,333 | 28,957 → 33,550 |
| WebKit-DA1 | 15,859 → 10,318 | 27,680 → 26,127 | 65,092 → 57,844 | – → 78,188 | – → – |
| WebKit-DA2 | 27,911 → 21,021 | 43,323 → 45,472 | 87,915 → 84,625 | – → – | – → – |

### Auslastung vor dem Start

Die Tabelle zeigt das vom Betriebssystem der virtuellen Maschine gemeldete Lastmittel über eine, fünf und fünfzehn Minuten. Es ist keine Prozentangabe. Eine unterschiedliche Auslastung schränkt die Übertragbarkeit der Laufzeiten ein.

| Lauf | Logische Prozessoren | A | D |
|---|---:|---:|---:|
| WebKit-DA1 | 3 | 5,00 / 12,41 / 9,27 | 23,43 / 20,93 / 9,47 |
| WebKit-DA2 | 3 | 5,06 / 15,31 / 11,65 | 34,62 / 26,88 / 11,84 |
| Touch-DA1 | 3 | 9,24 / 19,02 / 13,73 | 39,01 / 32,73 / 14,62 |

## Kennungen

- Ausgangsstand `4e3e66b67ead1ec0df106d15ee01362df76cabcb`
- Teststand `35faf68737ba5085043347aa01c4cbfd01679cfc`
- SHA-256 der Testanweisung `c6b3d04303a12b20478fd8b4f3252815cc7cde341e907ac633024062a2d55143`
