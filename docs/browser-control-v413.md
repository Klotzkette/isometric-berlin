# Berlin im Browser · Zusatzkontrolle A → C für 1.0.293

[Auswertung](roads-v413.md) · [Erste Gruppe](browser-roads-v413.md) · [Beide Reihenfolgen](browser-order-v413.md) · [Daten](measure-browser-control-v413.json)

A steht für 1.0.292 und C für den überarbeiteten Kandidaten von 1.0.293. A lief in dieser gesonderten Kontrollgruppe auf jeder der vier frischen Maschinen zuerst. Die primäre Gruppe mit C an erster Stelle wird getrennt ausgewertet. Die Pfeile zeigen die Vergleichsrichtung A → C. Der unveränderte Messcode bezeichnet C in den Rohdaten weiterhin mit dem Schlüssel B. Ein Strich bedeutet, dass der Browser keinen verwertbaren Wert meldete oder die Messung den Zielwert verfehlte.

[Drei Desktop-Vergleiche und ein Touch-Vergleich](https://github.com/Klotzkette/isometric-berlin/actions/runs/50354358467). 4 von 4 Aufgaben schlossen die Prüfung erfolgreich ab. Die Rohdaten der GitHub-Aktion sind zeitlich befristet.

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
| [WebKit-AC2](https://github.com/Klotzkette/isometric-berlin/actions/runs/50354358467/job/155339648445) | macos-15 | 26.5 | bestanden |
| [Edge-AC1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50354358467/job/155339648792) | windows-2022 | 159.0.4402.55 | bestanden |
| [Touch-AC1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50354358467/job/155339648806) | macos-15 | 26.5 | bestanden |
| [WebKit-AC1](https://github.com/Klotzkette/isometric-berlin/actions/runs/50354358467/job/155339648966) | macos-15 | 26.5 | bestanden |

## Übersicht

Der Kaltstart läuft vom Aufruf der Seite bis zum ersten eingereichten Bild der Nahkamera. Fernsicht beginnt ab dem Wechsel in die höchste Kameraposition. Bei der Bildzeit bedeuten negative Prozentwerte eine kürzere Wartezeit. Für die Prozentangaben werden die Mittelwerte je Fassung auf derselben Plattform verglichen. Als Einzelversuche zählen ausschließlich die vollständig abgeschlossenen Paare. Laufzeiten aus abgebrochenen Versuchen gehen in keine Mittelwerte ein.

| Plattform | Paare | Kaltstart in s | Erster Fernframe in ms | Bildzeit nah | Bildzeit mittel | Bildzeit fern | Abdeckung nach 30 s | Abdeckung nach 90 s |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge | 1 | 24,04 → 23,60 | 41,00 → 47,00 | -5,90 % | -16,86 % | -12,36 % | 17,80 → 17,80 % | 32,50 → 38,50 % |
| WebKit | 2 | 60,30 → 77,41 | 642,50 → 298,00 | 2,64 % | 4,59 % | -51,03 % | 22,90 → 35,50 % | 52,60 → 72,85 % |
| Touch | 1 | 48,41 → 37,21 | 287,00 → 76,00 | -6,92 % | -11,52 % | -8,56 % | 100,00 → 96,20 % | 100,00 → 100,00 % |

## Erster Frame und Bewegung

TTFR ist die Zeit bis zur ersten Abgabe des Szenenbilds an den Grafiktreiber mit der korrekten Kamera. Im Nahbereich zählt die Zeit ab Navigation, danach ab Kamerawechsel. Die Anzeige am Monitor kann später erfolgen. Die nächste Spalte zählt pro Stufe das erste Bild mit der örtlichen Bodenplatte. Weitere Objekte können später eintreffen.

Die erfassten Draw Calls summieren die Three.js-Zähler der Renderer-Aufrufe je Szene einschließlich Nachbearbeitung. Die Bewegungsmessung vergleicht pro Paar nur die gemeinsame Folge von Kameraschritten. Gemessen werden Abstände zwischen abgeschlossenen Renderaufrufen, inklusive etwaiger Wartezeiten. Die Lows in Bildern pro Sekunde ergeben sich aus 1000 geteilt durch den mittleren Abstand der langsamsten 1 bzw. 0,1 Prozent der Intervalle, auf ganze Intervalle aufgerundet. Bei weniger als 100 bzw. 1000 Intervallen ist das nur der Kehrwert des längsten Intervalls. Solche Werte sind für die Abschätzung seltener Ruckler unzureichend.

| Lauf | Sicht | TTFR s | Ziel s | gleiche Intervalle | Mittel ms | 1 % Low | 0,1 % Low | Calls je Bild |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AC1 | Nah | 24,04 → 23,60 | 24,04 → 23,60 | 15 | 2613,8 → 2459,6 | 0,195 → 0,202 | 0,195 → 0,202 | 309,5 → 312,1 |
| Edge-AC1 | Mittel | 0,06 → 0,06 | 1,20 → 0,98 | 63 | 694,0 → 577,0 | 1,256 → 1,420 | 1,256 → 1,420 | 165,5 → 170,1 |
| Edge-AC1 | Fern | 0,04 → 0,05 | 0,04 → 0,05 | 31 | 1442,6 → 1264,3 | 0,648 → 0,756 | 0,648 → 0,756 | 317,6 → 333,0 |
| Touch-AC1 | Nah | 48,41 → 37,21 | 48,41 → 37,21 | 239 | 140,3 → 130,6 | 1,604 → 1,805 | 1,453 → 1,600 | 196,1 → 197,7 |
| Touch-AC1 | Mittel | 0,07 → 0,26 | 2,88 → 2,41 | 559 | 61,2 → 54,1 | 3,061 → 3,563 | 2,141 → 2,288 | 88,4 → 89,4 |
| Touch-AC1 | Fern | 0,29 → 0,08 | 0,29 → 0,08 | 511 | 64,7 → 59,1 | 2,609 → 2,665 | 1,353 → 1,805 | 261,2 → 262,2 |
| WebKit-AC1 | Nah | 62,29 → 69,40 | 62,29 → 69,40 | 191 | 172,2 → 179,4 | 1,232 → 1,262 | 0,971 → 1,142 | 405,2 → 305,6 |
| WebKit-AC1 | Mittel | 0,09 → 0,26 | 2,92 → 3,96 | 335 | 76,4 → 101,2 | 2,307 → 1,614 | 1,835 → 1,337 | 207,4 → 208,0 |
| WebKit-AC1 | Fern | 0,59 → 0,43 | 0,59 → 0,43 | 175 | 189,5 → 105,4 | 0,965 → 1,486 | 0,949 → 1,475 | 372,8 → 430,1 |
| WebKit-AC2 | Nah | 58,30 → 85,41 | 58,30 → 85,41 | 175 | 189,3 → 191,7 | 1,595 → 1,165 | 1,590 → 1,100 | 267,9 → 268,7 |
| WebKit-AC2 | Mittel | 0,09 → 0,10 | 3,22 → 2,03 | 383 | 88,5 → 71,2 | 1,580 → 2,426 | 1,314 → 1,805 | 218,6 → 217,9 |
| WebKit-AC2 | Fern | 0,70 → 0,16 | 0,70 → 0,16 | 191 | 187,2 → 79,1 | 0,770 → 1,986 | 0,693 → 1,859 | 369,7 → 511,3 |

## Geometrie, Speicher und Datentransfer

Die Prozesse werden etwa einmal pro Sekunde abgetastet. Der Spitzenwert summiert die residenten Speicherseiten der WebKit-Prozesse auf dem Mac bzw. der Prozesse des Testlaufs unter Windows. Geteilte Seiten können mehrfach zählen. Das ist eine Näherung. Die Werte für die Bezirksgeometrie sind Maxima der gemeldeten residenten Puffer beim ersten Bild, während der Bewegung und beim Standbild. Der JS-Heap ist browserspezifisch und gerundet.

Die Datenmenge folgt der Resource Timing API. Sie zählt bis zum Ende der Stufe gemeldete Antworten mit Anforderung innerhalb der Stufe, ohne HTTP-Header. Der HTML-Abruf ist in der ersten Stufe enthalten. In einer späteren Stufe beendete Anfragen und nicht gemeldete Abrufe können fehlen. Die Rate ist der Mittelwert über die gesamte jeweilige Stufe. Die Transfermenge hängt auch davon ab, wie viele Details schon eingetroffen sind.

| Lauf | Sicht | RSS MiB | Geometrie MiB | Heap MiB | Dauer s | Anfragen | Daten MiB | MiB/s |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AC1 | Nah | 2454,6 → 2479,4 | 29,9 → 29,9 | 986,7 → 911,7 | 117,7 → 111,2 | 442 → 442 | 132,55 → 132,57 | 1,127 → 1,192 |
| Edge-AC1 | Mittel | 2482,7 → 2487,1 | 5,4 → 5,4 | 972,7 → 951,5 | 73,6 → 66,6 | 85 → 85 | 8,46 → 8,46 | 0,115 → 0,127 |
| Edge-AC1 | Fern | 1990,6 → 2214,7 | 14,0 → 14,0 | 950,3 → 897,4 | 159,3 → 153,7 | 83 → 96 | 4,00 → 5,51 | 0,025 → 0,036 |
| Touch-AC1 | Nah | 2789,5 → 3052,1 | 16,4 → 23,3 | – → – | 99,5 → 91,3 | 437 → 454 | 131,31 → 134,69 | 1,320 → 1,476 |
| Touch-AC1 | Mittel | 2709,2 → 2941,8 | 16,4 → 3,5 | – → – | 61,8 → 61,6 | 179 → 186 | 24,90 → 19,26 | 0,403 → 0,313 |
| Touch-AC1 | Fern | 2684,5 → 2685,3 | 21,5 → 21,5 | – → – | 137,9 → 138,6 | 169 → 167 | 39,41 → 15,87 | 0,286 → 0,115 |
| WebKit-AC1 | Nah | 2899,7 → 2801,9 | 16,4 → 16,4 | – → – | 113,5 → 123,9 | 421 → 421 | 128,84 → 128,85 | 1,135 → 1,040 |
| WebKit-AC1 | Mittel | 2662,6 → 2748,4 | 16,4 → 16,4 | – → – | 60,9 → 61,9 | 89 → 89 | 8,33 → 8,33 | 0,137 → 0,135 |
| WebKit-AC1 | Fern | 2453,8 → 2802,6 | 17,5 → 29,9 | – → – | 138,2 → 139,5 | 116 → 202 | 28,47 → 33,50 | 0,206 → 0,240 |
| WebKit-AC2 | Nah | 2943,0 → 3272,5 | 16,4 → 16,4 | – → – | 109,1 → 136,7 | 421 → 421 | 128,84 → 128,85 | 1,181 → 0,943 |
| WebKit-AC2 | Mittel | 2792,9 → 3164,6 | 16,4 → 16,4 | – → – | 61,9 → 61,5 | 89 → 89 | 8,33 → 8,33 | 0,135 → 0,136 |
| WebKit-AC2 | Fern | 2670,4 → 2752,6 | 16,8 → 43,3 | – → – | 142,1 → 138,4 | 109 → 296 | 28,24 → 40,70 | 0,199 → 0,294 |

## Vordergrund und Zielaufnahme

Der Nahbereich erfordert zusätzlich zur Bodenplatte die speziell modellierte Spielplatzgruppe, die Spielgeräte der beiden angrenzenden Flächengruppen und die Fassaden des nördlich anschließenden Bereichs. Die Zeit bezieht sich auf das erste gemeinsame Auftreten in der Szene. Die letzte Spalte zählt gültige Fernstrahlen zum Zeitpunkt der Aufnahme.

| Lauf | fünf Nahgruppen nach s | fünf im Nahbild A / C | abgedeckte Fernproben A / C |
|---|---:|---|---|
| Edge-AC1 | 56,36 → 53,59 | ja / ja | 869 von 1653 / 869 von 1653 |
| Touch-AC1 | 82,63 → 66,80 | ja / ja | 640 von 640 / 640 von 640 |
| WebKit-AC1 | 95,24 → 105,09 | ja / ja | 1054 von 1653 / 1417 von 1653 |
| WebKit-AC2 | 93,77 → 124,00 | ja / ja | 1036 von 1653 / 1557 von 1653 |

## Aufbau in der Ferne

Während der ersten 90 Sekunden nach dem Herauszoomen wird ein Raster aus 75 × 45 Sichtstrahlen mit der Ebene auf Höhe 3 geschnitten. Gewertet werden gültige Bodenproben mit mindestens einem Kilometer Abstand vom Zielpunkt. Eine Probe zählt als abgedeckt, sobald mindestens eine für ihre Ortsmaske zuständige Fläche in der Renderliste des Hauptbilds steht. Die statische Fernmessung liest diese Liste synchron am Ende der eigentlichen Szenenausgabe. Dazwischenliegende Vorbereitungsbilder zählen nicht. Diese Größe beschreibt verfügbare Geometrie. Sie prüft keine Verdeckung pro Pixel. Die grobe Horizontfläche und die detaillierten Bezirksflächen werden getrennt gezählt. Das 90-s-Mittel gewichtet die erreichte Abdeckung nach Zeit, vor der ersten Beobachtung zählt null. Kurze Veränderungen zwischen Renderbeobachtungen können fehlen.

| Lauf | Fernproben | erste Details s | 25 % s | 50 % s | nach 30 s % | nach 90 s % | Mittel % | Horizontmittel % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge-AC1 | 1653 | 0,04 → 0,05 | 63,57 → 56,27 | – → – | 17,8 → 17,8 | 32,5 → 38,5 | 20,3 → 22,3 | 100,0 → 99,9 |
| Touch-AC1 | 640 | 0,29 → 0,08 | 1,40 → 5,16 | 1,78 → 7,05 | 100,0 → 96,2 | 100,0 → 100,0 | 91,6 → 85,5 | 99,7 → 99,9 |
| WebKit-AC1 | 1653 | 0,59 → 0,43 | 40,21 → 26,18 | 73,27 → 39,41 | 22,9 → 32,5 | 52,6 → 65,5 | 32,4 → 42,5 | 99,3 → 99,5 |
| WebKit-AC2 | 1653 | 0,70 → 0,16 | 44,70 → 22,86 | 77,15 → 34,24 | 22,9 → 38,5 | 52,6 → 80,2 | 30,7 → 50,7 | 99,2 → 99,8 |

## Standbilder und Unterschiede

Die PNG-Aufnahmen stammen direkt aus dem jeweiligen WebGL-Framebuffer. Verglichen werden RGB-Kanäle mit einem Gaußfenster von 11 × 11 Pixeln, Sigma 1,5, Dynamikumfang 255 und ohne Rand. Die Bildmitte umfasst die mittleren 50 Prozent von Höhe und Breite. PSNR bezieht sich auf das volle Bild, identische Bilder ergeben mathematisch einen unendlichen Wert. Ein SSIM unter 0,99 erfordert eine Prüfung. Die beiden Stände können durch neue Gestaltung und asynchrones Laden unterschiedliche Objekte zeigen. Deshalb ist der Gesamtvergleich kein Nachweis pixelgleicher Ausgabe bei identischem Szeneninhalt. Die letzten Spalten zeigen neben der Zahl veränderter Pixel und der maximalen Kanalabweichung die Zahl der nur für A bzw. nur für C zur Aufnahme sichtbaren Objektgruppen und ob weitere Bezirksdaten ausstanden.

| Lauf | Sicht | Framebuffer | Kamera gleich | SSIM voll | SSIM Mitte | PSNR dB | Δ Pixel | Δ max | nur A / nur C | offen A / C |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| Edge-AC1 | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| Edge-AC1 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Edge-AC1 | Fern | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| Touch-AC1 | Nah | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 1 | ja / ja |
| Touch-AC1 | Mittel | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Touch-AC1 | Fern | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-AC1 | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| WebKit-AC1 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-AC1 | Fern | 1280×800 | ja | 0,9127723695 | 1,0000000000 | 24,046 | 103152 | 200 | 0 / 29 | ja / ja |
| WebKit-AC2 | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| WebKit-AC2 | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-AC2 | Fern | 1280×800 | ja | 0,8765247102 | 1,0000000000 | 22,606 | 144768 | 200 | 0 / 64 | ja / ja |

## Zeiten innerhalb und zwischen den Zeichenaufträgen

Der Abstand von einem abgeschlossenen Bildauftrag bis zum nächsten umfasst zwei Phasen. Die innere Zeit läuft vom Aufruf des Three.js-Composers bis zu seiner Rückkehr. Die übrige Zeit reicht vom Ende des vorigen Aufrufs bis zum Beginn des nächsten. Beide können CPU-Arbeit, Browserwartezeiten und Treibersynchronisation enthalten. Die Messung erlaubt keine reine GPU-Zeitangabe. Die Grafikklassifikation beruht auf einer freiwilligen Browserangabe nach Ablauf aller Messungen.

| Lauf | Sicht | Grafikangabe A / C | Im Composer in ms | Dazwischen in ms | Anteil im Composer in % |
|---|---|---|---:|---:|---:|
| Edge-AC1 | Nah | SwiftShader / SwiftShader | 57,71 → 59,23 | 2556,13 → 2400,37 | 2,21 → 2,41 |
| Edge-AC1 | Mittel | SwiftShader / SwiftShader | 41,51 → 42,02 | 652,47 → 534,95 | 5,98 → 7,28 |
| Edge-AC1 | Fern | SwiftShader / SwiftShader | 9,75 → 9,58 | 1432,89 → 1254,74 | 0,68 → 0,76 |
| Touch-AC1 | Nah | Apple/Metal / Apple/Metal | 10,59 → 11,04 | 129,69 → 119,54 | 7,55 → 8,45 |
| Touch-AC1 | Mittel | Apple/Metal / Apple/Metal | 24,82 → 8,53 | 36,36 → 45,60 | 40,58 → 15,75 |
| Touch-AC1 | Fern | Apple/Metal / Apple/Metal | 11,29 → 10,09 | 53,36 → 49,03 | 17,46 → 17,07 |
| WebKit-AC1 | Nah | Apple/Metal / Apple/Metal | 20,58 → 16,05 | 151,58 → 163,32 | 11,96 → 8,95 |
| WebKit-AC1 | Mittel | Apple/Metal / Apple/Metal | 14,02 → 18,75 | 62,34 → 82,42 | 18,36 → 18,53 |
| WebKit-AC1 | Fern | Apple/Metal / Apple/Metal | 37,87 → 20,59 | 151,63 → 84,79 | 19,99 → 19,54 |
| WebKit-AC2 | Nah | Apple/Metal / Apple/Metal | 18,37 → 16,87 | 170,95 → 174,80 | 9,70 → 8,80 |
| WebKit-AC2 | Mittel | Apple/Metal / Apple/Metal | 16,94 → 12,76 | 71,53 → 58,48 | 19,15 → 17,91 |
| WebKit-AC2 | Fern | Apple/Metal / Apple/Metal | 37,37 → 13,72 | 149,81 → 65,35 | 19,96 → 17,35 |

### Takt der Animationsaufrufe und lange Frames

Die folgenden Werte erfassen sämtliche Aufrufe der Kamerabewegung, auch ohne eingereichten Zeichenauftrag. Die Dauer bezeichnet das gesamte Bewegungsfenster der jeweiligen Stufe. Der Strich bei langen Animationsframes bedeutet, dass die Browserangabe fehlt oder der 200 Einträge große Zeitpuffer während dieser Stufe bereits voll war. Die Meldungen sind auf den verfügbaren Zeitpuffer begrenzt. Die Skriptzeit erfasst ausschließlich vom Browser ausgewiesene Skriptanteile langer Frames. Kürzere Aufgaben und Wartezeiten sind darin nur teilweise enthalten.

| Lauf | Sicht | Intervall in ms | Größtes Intervall in ms | Dauer in s | Lange Frames | Darin Skriptzeit in s |
|---|---|---:|---:|---:|---:|---:|
| Edge-AC1 | Nah | 1005,93 → 968,24 | 3269,50 → 3096,00 | 41,24 → 38,73 | 41 → 40 | 4,28 → 4,15 |
| Edge-AC1 | Mittel | 683,96 → 576,94 | 796,10 → 704,20 | 43,77 → 36,92 | – → – | – → – |
| Edge-AC1 | Fern | 1441,72 → 1262,52 | 1543,60 → 1323,10 | 46,14 → 40,40 | – → – | – → – |
| Touch-AC1 | Nah | 42,60 → 38,10 | 642,00 → 560,00 | 33,57 → 36,39 | – → – | – → – |
| Touch-AC1 | Mittel | 28,42 → 22,98 | 461,00 → 438,00 | 34,25 → 33,13 | – → – | – → – |
| Touch-AC1 | Fern | 27,83 → 24,83 | 732,00 → 546,00 | 33,32 → 33,77 | – → – | – → – |
| WebKit-AC1 | Nah | 47,07 → 47,30 | 821,00 → 876,00 | 33,18 → 34,62 | – → – | – → – |
| WebKit-AC1 | Mittel | 31,19 → 37,77 | 554,00 → 730,00 | 33,31 → 33,96 | – → – | – → – |
| WebKit-AC1 | Fern | 69,56 → 37,88 | 991,00 → 619,00 | 33,25 → 33,83 | – → – | – → – |
| WebKit-AC2 | Nah | 49,87 → 49,91 | 618,00 → 872,00 | 33,26 → 33,59 | – → – | – → – |
| WebKit-AC2 | Mittel | 33,77 → 26,59 | 753,00 → 547,00 | 33,94 → 33,43 | – → – | – → – |
| WebKit-AC2 | Fern | 64,18 → 31,69 | 1140,00 → 485,00 | 35,88 → 33,24 | – → – | – → – |

## Zusätzliche Fernaufnahmen

Im Anschluss an sämtliche Zeitmessungen blieb die Desktopkamera für bis zu 55 Sekunden bei Edge und 40 Sekunden bei WebKit in derselben Position. Weitere Standbilder wurden bei festgelegten Fortschritten im Aufbau aufgenommen. Edge beginnt bei 55 Objektgruppen und erhöht die Marke jeweils um drei, WebKit ab 90 jeweils um fünf. Übersprungene Marken liefern ein gemeinsames Bild. Ein abgeschlossener Aufbau ergibt ein letztes Bild. Diese Zusatzbilder ändern keine der oben erhobenen Zeitreihen.

Die ergänzende Prüfung vergleicht Aufnahmen nur dann, wenn Projektion, Bildgröße, Betriebszustand, die sichtbaren Horizontgruppen und jeder einzelne abgedeckte Fernstrahl übereinstimmen. In der Spalte „Listen gleich“ müssen zusätzlich die sichtbaren Objektgruppen, Fernflächen und Horizontgruppen identisch sein. Ein Strich bei einem Lauf bedeutet, dass es kein geeignetes Bildpaar gab. Die primären Vergleiche bleiben oben vollständig ausgewiesen. Die vorletzte Spalte zählt veränderte Pixel. Die letzte Spalte zeigt die größte Änderung eines Farbkanals auf der Skala von 0 bis 255. Ein gerundeter SSIM von 1 bedeutet nur bei null abweichenden Pixeln vollständige Gleichheit.

| Lauf | Gruppen A / C | Fernproben A / C | Listen gleich | SSIM voll | PSNR dB | Δ Pixel | Δ max |
|---|---|---|---|---:|---:|---:|---:|
| Edge-AC1 | 55 / 55 | 869 / 869 | ja | 1,0000000000 | identisch | 0 | 0 |
| Edge-AC1 | 58 / 58 | 922 / 922 | ja | 1,0000000000 | identisch | 0 | 0 |
| Edge-AC1 | 61 / 61 | 1036 / 1036 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit-AC1 | – | – | – | – | – | – | – |
| WebKit-AC2 | – | – | – | – | – | – | – |

### Kontrollaufnahmen auf verschiedenen Maschinen

Für diese Bildkontrolle stammen A und C aus unterschiedlichen Aufträgen mit demselben Browsertyp. Es gelten dieselben Bedingungen für Kamera, Auflösung und den erreichten Aufbau. Aus diesen Paaren werden keine Zeiten verglichen.

| A aus | C aus | Sicht | Fernproben A / C | Gruppen A / C | Listen gleich | SSIM voll | PSNR dB | Δ Pixel | Δ max |
|---|---|---|---|---|---|---:|---:|---:|---:|
| WebKit AC1 | WebKit AC2 | Nah | – | 10 / 10 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit AC1 | WebKit AC2 | Mittel | – | 18 / 18 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit AC2 | WebKit AC1 | Nah | – | 10 / 10 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit AC2 | WebKit AC1 | Mittel | – | 18 / 18 | ja | 1,0000000000 | identisch | 0 | 0 |

## Seitenstabilität und Bildprüfung

Diese Zusatzkontrolle stellt A an die erste Stelle und untersucht die Abhängigkeit von der Reihenfolge. Die ursprüngliche Stabilitätsprüfung mit C an erster Stelle wird nicht ersetzt. Für die Bildqualität gilt die Grenze von 0,99 SSIM. Die Pixelgleichheit wird gesondert ausgewiesen. Die Aufgaben wurden nicht wiederholt.

| Lauf | Fassung | Bilder | Seitenabstürze | WebGL-Ereignisse | JS-Fehler | Abruffehler | Durchgelaufen |
|---|---|---:|---:|---:|---:|---:|---|
| WebKit-AC2 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-AC2 | C | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Edge-AC1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Edge-AC1 | C | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Touch-AC1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| Touch-AC1 | C | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-AC1 | A | 3 / 3 | 0 | 0 | 0 | 0 | ja |
| WebKit-AC1 | C | 3 / 3 | 0 | 0 | 0 | 0 | ja |

C lief auf 2 von 2 WebKit-Desktopmaschinen durch. Der einzelne Touch-Versuch auf macOS kann weder Safari auf dem iPhone noch das Speicherlimit eines Mobilgeräts nachbilden.

### Tatsächlich erfasste Fernansicht

Zum Zeitpunkt der Aufnahme können unterschiedlich viele Bezirksflächen vorhanden sein. Die Tabelle stellt die abgedeckten Fernproben beider Seiten dem SSIM des vollen Bildes gegenüber. Die letzten Spalten betreffen nur die zusätzlichen Aufnahmen bei identischer Kamera, Bildgröße, Betriebszustand, Objektliste und Abdeckung. Ein Strich bezeichnet fehlende Vergleichsbilder. Alle Primärvergleiche bleiben vollständig erhalten.

| Lauf | Fernproben A / C | SSIM primär | Zusätzliche Paare | Davon pixelgleich | Niedrigster zusätzlicher SSIM |
|---|---|---:|---:|---:|---:|
| WebKit-AC2 | 1036 / 1557 von 1653 | 0,8765247102 | 0 | 0 | – |
| Edge-AC1 | 869 / 869 von 1653 | 1,0000000000 | 3 | 3 | 1,0000000000 |
| Touch-AC1 | 640 / 640 von 640 | 1,0000000000 | 0 | 0 | – |
| WebKit-AC1 | 1054 / 1417 von 1653 | 0,9127723695 | 0 | 0 | – |

Unter der Grenze von 0,99 bleiben im Primärvergleich WebKit-AC2 (fern), WebKit-AC1 (fern).

Die Aufnahmen zeigen einzelne Zeitpunkte. Sie erlauben keine Aussage über jedes mögliche Flackern oder einen sprunghaften Übergang zwischen zwei Bildern. Unterschiede im erreichten Ladestand werden weder maskiert noch durch spätere Aufnahmen ersetzt. Der Vergleich mit 1.0.292 prüft die gesamte neue Fassung. Er isoliert keine Laufzeitdifferenz zur ersten Fassung von 1.0.293.

### Zeit bis zu einem vergleichbaren Aufbau der Fernansicht

Die Uhr beginnt beim Wechsel in die Fernansicht. Die Schwellen für diese nachträgliche Auswertung sind 61 sichtbare Objektgruppen bei Edge, 105 bei Desktop-WebKit und 59 bei Touch. Sie beschreiben den gesamten sichtbaren Aufbau in der Fernansicht. Die letzte Spalte zählt die dabei tatsächlich erreichten Fernproben mit detaillierter Bodenfläche. Gleiche Anzahlen allein garantieren keine identische Objektliste.

Die Tabelle nennt die letzte Beobachtung unter der Schwelle und die erste Beobachtung mit mindestens so vielen Gruppen. Dazwischen liegt eine Messlücke. Die Differenz bezieht sich nur auf die ersten Nachweise. Sie ist keine exakte Ladezeitdifferenz. Die Zeitreihe erfasst den frühen Aufbau. Nach der Kamerafahrt belegen das Primärbild und die weiteren Standbilder diskrete Fortschritte. Der frühere Aufbau und die PNG-Aufnahmen können das Timing beeinflussen.

| Lauf | Schwelle | A unterhalb → erreicht in s | C unterhalb → erreicht in s | Δ Nachweis in s | Gruppen A / C | Fernproben A / C |
|---|---:|---|---|---:|---:|---:|
| Edge-AC1 | 61 | 185,087 → 199,553 | 158,900 → 172,639 | -26,914 | 61 / 61 | 1036 / 1036 |
| Touch-AC1 | 59 | 36,112 → 36,245 | 42,430 → 43,554 | 7,309 | 59 / 59 | 640 / 640 |
| WebKit-AC1 | 105 | 138,010 → – | 147,110 → 157,117 | – | – / 105 | – / 1498 |
| WebKit-AC2 | 105 | 141,811 → – | 95,848 → 138,086 | – | – / 125 | – / 1557 |

Für den frühesten Aufbau lässt sich zusätzlich die erste Beobachtung fester Anteile der detailreichen Fernproben vergleichen. Hier zählen nur die Zeitreihen der festen Kamera vor der Kamerafahrt. Ein Strich bedeutet, dass die Schwelle in diesem Abschnitt nicht belegt ist.

| Lauf | 25 % in s A → C | 50 % in s A → C | 75 % in s A → C | 90 % in s A → C | 100 % in s A → C |
|---|---:|---:|---:|---:|---:|
| Edge-AC1 | 63,572 → 56,270 | – → – | – → – | – → – | – → – |
| Touch-AC1 | 1,395 → 5,161 | 1,784 → 7,052 | 15,002 → 22,445 | 18,442 → 25,274 | 27,740 → 33,895 |
| WebKit-AC1 | 40,212 → 26,180 | 73,272 → 39,412 | – → – | – → – | – → – |
| WebKit-AC2 | 44,703 → 22,860 | 77,146 → 34,241 | – → 76,995 | – → – | – → – |

### Auslastung vor dem Start

Die Tabelle zeigt das vom Betriebssystem der virtuellen Maschine gemeldete Lastmittel über eine, fünf und fünfzehn Minuten. Es ist keine Prozentangabe. Eine unterschiedliche Auslastung schränkt die Übertragbarkeit der Laufzeiten ein.

| Lauf | Logische Prozessoren | A | C |
|---|---:|---:|---:|
| WebKit-AC2 | 3 | 39,23 / 30,51 / 13,42 | 25,42 / 25,93 / 16,61 |
| Touch-AC1 | 3 | 37,67 / 24,08 / 10,25 | 7,41 / 14,98 / 10,23 |
| WebKit-AC1 | 3 | 50,05 / 37,82 / 16,56 | 34,87 / 29,34 / 18,73 |

## Kennungen

- Ausgangsstand `4e3e66b67ead1ec0df106d15ee01362df76cabcb`
- Teststand `1b51cb75d44682a361a3b3d6ba05361c360f3570`
- SHA-256 der Testanweisung `3420efc8a6e5617d74202084ce0251f687fb7179a04ee3b93220058ed389cbf2`
