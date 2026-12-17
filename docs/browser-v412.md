# Berlin im Browser · Vergleich 1.0.291 mit 1.0.292

A steht für 1.0.291, B für den getesteten Stand 1.0.292. Die Pfeile zeigen immer A → B, auch wenn auf der Maschine zuerst B lief. Ein Strich bedeutet, dass der Browser keinen verwertbaren Wert meldete oder die Messung den Zielwert verfehlte.

[Rohmessungen und Bildschirmaufnahmen auf GitHub](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408). Ausgewertet wurden 5 Aufgaben nach Wiederholungen mit erfolgreicher Szenen- und Laufzeitprüfung. Die Rohdaten der GitHub-Aktion sind zeitlich befristet.

Die Tests laufen auf virtuellen Maschinen. Ein Paar nutzt je dieselbe Maschine, zwei frische Browser und den jeweiligen lokalen HTTP-Server. Jede Plattform hat ihre eigene Auslastung und Grafiktreiber. Der Touch-Test simuliert eine mobile Ansicht auf dem Mac. Er misst kein echtes iPhone. Die Laufzeiten enthalten keine Verbindung zu GitHub Pages. Diese Messung prüft die Kombination der Änderungen. Eine einzelne Messreihe kann kleine Unterschiede im Bereich von drei Prozent nicht sicher vom Messrauschen trennen.

Alle Läufe verwenden den Tagmodus und dieselben Kamerapositionen. Die Nahansicht beginnt mit einem Kaltstart am Blauen Spielplatz im Weinbergspark. Die Mittelansicht wechselt nach Nordosten, die Fernansicht sieht auf dasselbe Gelände aus größerer Höhe. Ein Umlauf verändert den Blickwinkel in 16 Sinusschritten. Die Bewegung läuft mindestens 33 Sekunden, bis ein Umlauf endet. Die Obergrenzen sind 82 Sekunden oder 1056 Bilder. Für die Standbilder kehrt die Kamera an die Ausgangsposition zurück und wartet mindestens 8,5 Sekunden.

Alle drei Perspektiven haben ein Sichtfeld von 47 Grad. Die Desktopansichten verwenden 1280 × 800 CSS-Pixel mit Pixelfaktor 1. Das Touchfenster umfasst 393 × 852 CSS-Pixel mit Pixelfaktor 3. Tatsächliche Renderauflösungen stehen unten in der Bildtabelle.

| Sicht | Kamera (x / y / z) | Zielpunkt (x / y / z) | maximale Schwenkung |
|---|---|---|---:|
| Nah | 2200 / 28,5 / −1500 | 2188 / 21,3 / −1515 | 0,045 rad |
| Mittel | 5457,9 / 324,3 / −2052,6 | 5250 / 3 / −2250 | 0,025 rad |
| Fern | 6240 / 1533 / −1310 | 5250 / 3 / −2250 | 0,025 rad |

| Lauf | Plattform | Browser | Ergebnis |
|---|---|---|---|
| [Edge-AB](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408/job/154554907974) | windows-2022 | 159.0.4402.55 | bestanden |
| [Edge-BA](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408/job/154544650156) | windows-2022 | 159.0.4402.55 | bestanden |
| [Touch-BA](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408/job/154544650572) | macos-15 | 26.5 | bestanden |
| [WebKit-AB](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408/job/154544650344) | macos-15 | 26.5 | bestanden |
| [WebKit-BA](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408/job/154554908323) | macos-15 | 26.5 | bestanden |

## Ergebnisse und Grenzen

[Verfahren und Einzelversuche](performance-v412.md) · [Messdaten mit beiden Versuchsständen](measurements-v412.json)

Die Desktopwerte sind das arithmetische Mittel der beiden vollständigen Paare mit umgekehrter Startreihenfolge. Für Touch liegt ein Paar vor. Die Spalten Nah, Mittel und Fern zeigen die Veränderung der mittleren Bildzeit. Negative Werte bedeuten kürzere Bildabstände.

| Plattform | Kaltstart in s | Erster Fernframe in ms | Nah | Mittel | Fern | Sichtbare Ferndetails im 90-s-Mittel |
|---|---:|---:|---:|---:|---:|---:|
| Edge auf Windows | 23,70 → 24,78 | 49,55 → 38,20 | −3,83 % | −1,01 % | −2,81 % | 20,3 → 22,4 % |
| WebKit auf macOS | 54,13 → 55,77 | 216 → 231 | −12,07 % | −29,87 % | −27,15 % | 43,55 → 44,10 % |
| Touch auf macOS | 57,32 → 53,59 | 108 → 355 | −3,15 % | −26,92 % | −12,37 % | 77,6 → 84,9 % |

Die isolierten Beschleunigungen betreffen das Nachladen. Der Kaltstart auf beiden Desktop-Plattformen dauerte länger. Der erste Fernframe auf Windows kam früher. Die mittlere Bildzeit auf Windows blieb beim mittleren und weiten Blick unter dem Ziel von 3 % Verbesserung. Ein allgemeiner Gewinn für Start, Bildrate oder Speicherverbrauch lässt sich daraus nicht ableiten. Die Windows-Läufe verwenden eine virtuelle Umgebung mit sehr langsamer Grafik. Auf den beiden Windows-Maschinen blieb die Fernabdeckung nach 90 s bei 38,5 %. Der nächste Prüfpunkt ist die Wartezeit zwischen den Zeichenaufträgen bei großer Dreieckszahl.

**Bildprüfung.** Alle Nah- und Mittelbilder der vollständigen Paare liegen über der Grenze von 0,99 SSIM. Die fünf Nahgruppen sind jeweils im Bild. Die vollständige Touch-Fernaufnahme erreicht 0,999973. In vier noch ladenden Desktop-Fernansichten liegt die Ähnlichkeit unter 0,99. In beiden Richtungen kommt das vor. Die beiden Edge-Vergleiche mit exakt gleicher Objektliste über die Maschinen hinweg ergeben jeweils 0,999572. Bei WebKit mit gleich vielen abgedeckten Fernproben ergeben sich 0,999574 bei einer zusätzlichen Fassadengruppe in B. Diese Vergleiche sind ergänzende Kontrollen. Die Zwischenbilder bei laufender Übertragung bleiben verschieden.

**Fehlgeschlagene Versuche.** Die Tabelle der Bewegungstests enthält alle fünf abgeschlossenen Paare nach zwei Wiederholungen. Im [ersten Edge-AB-Lauf](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408/job/154544649770) verlor A vor dem ersten Bild den WebGL-Kontext und stellte ihn wieder her. Beim [ersten WebKit-BA-Lauf](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408/job/154544650466) stürzte B während der Fernbewegung ab. Der [separate WebKit-Funktionstest](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121523868/job/154544662953) stürzte nach dem Ortswechsel zu Zur letzten Instanz ab. Seine [Wiederholung](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121523868/job/154552652024) schloss alle acht Aufnahmen ab. Die fehlgeschlagenen Messungen sind aus den Zeitmitteln ausgeschlossen. Die Prüfungen zeigen keine allgemeine Absturzsicherheit.

## Erster Frame und Bewegung

TTFR ist die Zeit bis zur ersten Abgabe des Szenenbilds an den Grafiktreiber mit der korrekten Kamera. Im Nahbereich zählt die Zeit ab Navigation, danach ab Kamerawechsel. Die Anzeige am Monitor kann später erfolgen. Die nächste Spalte zählt pro Stufe das erste Bild mit der örtlichen Bodenplatte. Weitere Objekte können später eintreffen.

Die erfassten Draw Calls summieren die Three.js-Zähler der Renderer-Aufrufe je Szene einschließlich Nachbearbeitung. Die Bewegungsmessung vergleicht pro Paar nur die gemeinsame Folge von Kameraschritten. Gemessen werden Abstände zwischen abgeschlossenen Renderaufrufen, inklusive etwaiger Wartezeiten. Die Lows in Bildern pro Sekunde ergeben sich aus 1000 geteilt durch den mittleren Abstand der langsamsten 1 bzw. 0,1 Prozent der Intervalle, auf ganze Intervalle aufgerundet. Bei weniger als 100 bzw. 1000 Intervallen ist das nur der Kehrwert des längsten Intervalls. Solche Werte sind für die Abschätzung seltener Ruckler unzureichend.

| Lauf | Sicht | TTFR s | Ziel s | gleiche Intervalle | Mittel ms | 1 % Low | 0,1 % Low | Calls je Bild |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AB | Nah | 23,84 → 24,74 | 23,84 → 24,74 | 15 | 2676,1 → 2642,1 | 0,185 → 0,166 | 0,185 → 0,166 | 319,0 → 309,5 |
| Edge-AB | Mittel | 0,07 → 0,07 | 1,22 → 1,24 | 47 | 767,9 → 772,3 | 1,182 → 1,127 | 1,182 → 1,127 | 153,5 → 157,7 |
| Edge-AB | Fern | 0,04 → 0,04 | 0,04 → 0,04 | 31 | 1391,2 → 1343,4 | 0,656 → 0,710 | 0,656 → 0,710 | 338,9 → 327,4 |
| Edge-BA | Nah | 23,56 → 24,81 | 23,56 → 24,81 | 15 | 2685,9 → 2514,5 | 0,204 → 0,190 | 0,204 → 0,190 | 313,1 → 309,5 |
| Edge-BA | Mittel | 0,09 → 0,08 | 1,31 → 1,35 | 47 | 769,7 → 749,7 | 1,142 → 1,204 | 1,142 → 1,204 | 154,2 → 162,3 |
| Edge-BA | Fern | 0,06 → 0,04 | 0,06 → 0,04 | 31 | 1365,7 → 1336,2 | 0,676 → 0,709 | 0,676 → 0,709 | 326,8 → 334,4 |
| Touch-BA | Nah | 57,32 → 53,59 | 57,32 → 53,59 | 207 | 163,7 → 158,5 | 1,435 → 1,379 | 1,253 → 0,938 | 175,5 → 180,1 |
| Touch-BA | Mittel | 0,30 → 0,02 | 3,81 → 1,66 | 351 | 96,1 → 70,2 | 1,726 → 1,912 | 1,332 → 1,481 | 86,9 → 88,4 |
| Touch-BA | Fern | 0,11 → 0,35 | 0,11 → 0,35 | 399 | 84,1 → 73,7 | 1,661 → 1,611 | 1,484 → 1,524 | 261,2 → 261,2 |
| WebKit-AB | Nah | 48,98 → 55,36 | 48,98 → 55,36 | 175 | 194,6 → 180,2 | 1,227 → 1,380 | 1,086 → 1,379 | 320,3 → 326,3 |
| WebKit-AB | Mittel | 0,18 → 0,26 | 4,09 → 2,98 | 335 | 100,7 → 65,2 | 2,074 → 3,367 | 1,972 → 2,392 | 204,6 → 214,8 |
| WebKit-AB | Fern | 0,23 → 0,19 | 0,23 → 0,19 | 223 | 149,5 → 85,1 | 0,935 → 2,483 | 0,670 → 1,312 | 461,6 → 449,2 |
| WebKit-BA | Nah | 59,28 → 56,17 | 59,28 → 56,17 | 143 | 235,5 → 198,0 | 1,137 → 1,328 | 0,949 → 1,089 | 260,1 → 262,3 |
| WebKit-BA | Mittel | 0,08 → 0,14 | 4,05 → 3,90 | 271 | 127,9 → 95,1 | 1,539 → 1,913 | 1,335 → 1,577 | 177,8 → 202,4 |
| WebKit-BA | Fern | 0,21 → 0,27 | 0,21 → 0,27 | 271 | 123,9 → 114,0 | 1,302 → 1,280 | 1,011 → 1,217 | 468,6 → 440,9 |

## Geometrie, Speicher und Datentransfer

Die Prozesse werden etwa einmal pro Sekunde abgetastet. Der Spitzenwert summiert die residenten Speicherseiten der WebKit-Prozesse auf dem Mac bzw. der Prozesse des Testlaufs unter Windows. Geteilte Seiten können mehrfach zählen. Das ist eine Näherung. Die Werte für die Bezirksgeometrie sind Maxima der gemeldeten residenten Puffer beim ersten Bild, während der Bewegung und beim Standbild. Der JS-Heap ist browserspezifisch und gerundet.

Die Datenmenge folgt der Resource Timing API. Sie zählt bis zum Ende der Stufe gemeldete Antworten mit Anforderung innerhalb der Stufe, ohne HTTP-Header. Der HTML-Abruf ist in der ersten Stufe enthalten. In einer späteren Stufe beendete Anfragen und nicht gemeldete Abrufe können fehlen. Die Rate ist der Mittelwert über die gesamte jeweilige Stufe. Die Transfermenge hängt auch davon ab, wie viele Details schon eingetroffen sind.

| Lauf | Sicht | RSS MiB | Geometrie MiB | Heap MiB | Dauer s | Anfragen | Daten MiB | MiB/s |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AB | Nah | 2455,5 → 2481,9 | 23,3 → 29,9 | 999,9 → 990,9 | 117,0 → 118,6 | 433 → 439 | 132,09 → 132,57 | 1,129 → 1,117 |
| Edge-AB | Mittel | 2439,3 → 2419,1 | 5,4 → 5,4 | 968,8 → 978,0 | 66,9 → 66,3 | 86 → 86 | 8,49 → 8,49 | 0,127 → 0,128 |
| Edge-AB | Fern | 1930,8 → 2084,1 | 14,8 → 14,0 | 999,8 → 946,5 | 159,1 → 154,0 | 97 → 93 | 12,39 → 5,29 | 0,078 → 0,034 |
| Edge-BA | Nah | 2402,4 → 2460,2 | 23,3 → 29,9 | 975,1 → 989,6 | 119,3 → 115,7 | 433 → 440 | 132,09 → 132,60 | 1,107 → 1,146 |
| Edge-BA | Mittel | 2503,0 → 2468,2 | 5,4 → 5,4 | 1031,7 → 955,7 | 67,7 → 66,9 | 86 → 86 | 8,49 → 8,49 | 0,125 → 0,127 |
| Edge-BA | Fern | 2071,0 → 2053,6 | 14,0 → 14,8 | 930,2 → 939,7 | 158,2 → 157,2 | 93 → 98 | 4,98 → 12,55 | 0,032 → 0,080 |
| Touch-BA | Nah | 2670,6 → 2664,5 | 16,4 → 16,4 | – → – | 109,2 → 104,1 | 430 → 435 | 123,00 → 131,29 | 1,127 → 1,261 |
| Touch-BA | Mittel | 2576,0 → 2536,2 | 3,5 → 16,4 | – → – | 62,0 → 61,4 | 129 → 167 | 23,61 → 24,38 | 0,381 → 0,397 |
| Touch-BA | Fern | 2929,7 → 2484,6 | 21,5 → 21,5 | – → – | 138,8 → 137,5 | 168 → 170 | 38,89 → 39,41 | 0,280 → 0,287 |
| WebKit-AB | Nah | 2912,2 → 2979,5 | 16,4 → 16,4 | – → – | 100,6 → 106,2 | 418 → 421 | 128,65 → 128,84 | 1,279 → 1,213 |
| WebKit-AB | Mittel | 2869,1 → 2986,9 | 16,4 → 16,4 | – → – | 61,7 → 62,1 | 88 → 89 | 8,33 → 8,33 | 0,135 → 0,134 |
| WebKit-AB | Fern | 2690,6 → 3052,2 | 28,9 → 33,5 | – → – | 139,0 → 141,0 | 198 → 228 | 33,48 → 35,57 | 0,241 → 0,252 |
| WebKit-BA | Nah | 2835,0 → 2877,9 | 16,4 → 16,4 | – → – | 111,3 → 108,2 | 418 → 421 | 128,65 → 128,84 | 1,156 → 1,191 |
| WebKit-BA | Mittel | 2818,7 → 2744,6 | 16,4 → 16,4 | – → – | 63,1 → 62,8 | 88 → 89 | 8,33 → 8,33 | 0,132 → 0,133 |
| WebKit-BA | Fern | 2827,8 → 2510,7 | 33,3 → 27,2 | – → – | 139,7 → 138,8 | 218 → 189 | 34,71 → 33,21 | 0,248 → 0,239 |

## Vordergrund und Zielaufnahme

Der Nahbereich erfordert zusätzlich zur Bodenplatte die speziell modellierte Spielplatzgruppe, die Spielgeräte der beiden angrenzenden Flächengruppen und die Fassaden des nördlich anschließenden Bereichs. Die Zeit bezieht sich auf das erste gemeinsame Auftreten in der Szene. Die letzte Spalte zählt gültige Fernstrahlen zum Zeitpunkt der Aufnahme.

| Lauf | fünf Nahgruppen nach s | fünf im Nahbild A / B | abgedeckte Fernproben A / B |
|---|---:|---|---|
| Edge-AB | 59,96 → 57,29 | ja / ja | 922 von 1653 / 869 von 1653 |
| Edge-BA | 57,89 → 57,05 | ja / ja | 869 von 1653 / 922 von 1653 |
| Touch-BA | 101,70 → 93,21 | ja / ja | 640 von 640 / 640 von 640 |
| WebKit-AB | 85,83 → 90,86 | ja / ja | 1417 von 1653 / 1451 von 1653 |
| WebKit-BA | 100,28 → 97,37 | ja / ja | 1451 von 1653 / 1366 von 1653 |

## Aufbau in der Ferne

Während der ersten 90 Sekunden nach dem Herauszoomen wird ein Raster aus 75 × 45 Sichtstrahlen mit der Ebene auf Höhe 3 geschnitten. Gewertet werden gültige Bodenproben mit mindestens einem Kilometer Abstand vom Zielpunkt. Eine Probe zählt als abgedeckt, sobald mindestens eine für ihre Ortsmaske zuständige Fläche in der Renderliste des Hauptbilds steht. Die statische Fernmessung liest diese Liste synchron am Ende der eigentlichen Szenenausgabe. Dazwischenliegende Vorbereitungsbilder zählen nicht. Diese Größe beschreibt verfügbare Geometrie. Sie prüft keine Verdeckung pro Pixel. Die grobe Horizontfläche und die detaillierten Bezirksflächen werden getrennt gezählt. Das 90-s-Mittel gewichtet die erreichte Abdeckung nach Zeit, vor der ersten Beobachtung zählt null. Kurze Veränderungen zwischen Renderbeobachtungen können fehlen.

| Lauf | Fernproben | erste Details s | 25 % s | 50 % s | nach 30 s % | nach 90 s % | Mittel % | Horizontmittel % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge-AB | 1653 | 0,04 → 0,04 | 50,84 → 58,69 | – → – | 11,1 → 17,8 | 38,5 → 38,5 | 21,3 → 21,8 | 100,0 → 100,0 |
| Edge-BA | 1653 | 0,06 → 0,04 | 60,51 → 53,21 | – → – | 11,1 → 17,8 | 38,5 → 38,5 | 19,3 → 23,0 | 99,9 → 100,0 |
| Touch-BA | 640 | 0,11 → 0,35 | 14,09 → 2,07 | 16,49 → 2,80 | 83,1 → 83,1 | 100,0 → 100,0 | 77,6 → 84,9 | 99,9 → 99,6 |
| WebKit-AB | 1653 | 0,23 → 0,19 | 30,55 → 28,69 | 39,64 → 43,07 | 23,5 → 32,5 | 73,3 → 71,4 | 43,7 → 43,0 | 99,8 → 99,8 |
| WebKit-BA | 1653 | 0,21 → 0,27 | 29,59 → 25,23 | 43,41 → 35,01 | 25,4 → 32,5 | 76,6 → 71,4 | 43,4 → 45,2 | 99,8 → 99,7 |

## Standbilder und Unterschiede

Die PNG-Aufnahmen stammen direkt aus dem jeweiligen WebGL-Framebuffer. Verglichen werden RGB-Kanäle mit einem Gaußfenster von 11 × 11 Pixeln, Sigma 1,5, Dynamikumfang 255 und ohne Rand. Die Bildmitte umfasst die mittleren 50 Prozent von Höhe und Breite. PSNR bezieht sich auf das volle Bild, identische Bilder ergeben mathematisch einen unendlichen Wert. Ein SSIM unter 0,99 erfordert eine Prüfung. Die beiden Stände können durch neue Gestaltung und asynchrones Laden unterschiedliche Objekte zeigen. Deshalb ist der Gesamtvergleich kein Nachweis pixelgleicher Ausgabe bei identischem Szeneninhalt. Die letzten Spalten zeigen die Zahl der nur für A bzw. nur für B zur Aufnahme sichtbaren Objektgruppen und ob weitere Bezirksdaten ausstanden.

| Lauf | Sicht | Framebuffer | Kamera gleich | SSIM voll | SSIM Mitte | PSNR dB | nur A / nur B | offen A / B |
|---|---|---|---|---:|---:|---:|---:|---|
| Edge-AB | Nah | 1280×800 | ja | 0,999980 | 1,000000 | 63,236 | 0 / 1 | ja / ja |
| Edge-AB | Mittel | 1280×800 | ja | 1,000000 | 1,000000 | identisch | 0 / 0 | nein / nein |
| Edge-AB | Fern | 1280×800 | ja | 0,985908 | 1,000000 | 32,892 | 2 / 0 | ja / ja |
| Edge-BA | Nah | 1280×800 | ja | 0,999974 | 0,999995 | 63,085 | 0 / 1 | ja / ja |
| Edge-BA | Mittel | 1280×800 | ja | 1,000000 | 1,000000 | identisch | 0 / 0 | nein / nein |
| Edge-BA | Fern | 1280×800 | ja | 0,985908 | 1,000000 | 32,892 | 0 / 2 | ja / ja |
| Touch-BA | Nah | 530×1150 | ja | 1,000000 | 1,000000 | identisch | 0 / 0 | ja / ja |
| Touch-BA | Mittel | 530×1150 | ja | 1,000000 | 1,000000 | identisch | 0 / 0 | nein / nein |
| Touch-BA | Fern | 530×1150 | ja | 0,999973 | 1,000000 | 61,598 | 0 / 0 | nein / nein |
| WebKit-AB | Nah | 1280×800 | ja | 1,000000 | 1,000000 | identisch | 0 / 0 | ja / ja |
| WebKit-AB | Mittel | 1280×800 | ja | 1,000000 | 1,000000 | identisch | 0 / 0 | nein / nein |
| WebKit-AB | Fern | 1280×800 | ja | 0,989747 | 1,000000 | 32,797 | 0 / 10 | ja / ja |
| WebKit-BA | Nah | 1280×800 | ja | 1,000000 | 1,000000 | identisch | 0 / 0 | ja / ja |
| WebKit-BA | Mittel | 1280×800 | ja | 1,000000 | 1,000000 | identisch | 0 / 0 | nein / nein |
| WebKit-BA | Fern | 1280×800 | ja | 0,977159 | 1,000000 | 29,610 | 11 / 0 | ja / ja |

### Ergänzende Vollbildpaare bei gleichem Aufbau

Diese Kontrolle kombiniert Bilder verschiedener Maschinen gleicher Browserart mit identischer Kamera, Auflösung und gleichem Ladestatus. Verglichen werden gleiche sichtbare Objektlisten oder dieselbe Belegung der Fernstrahlen. Die ursprünglichen Zeit- und Bildvergleiche bleiben vollständig erhalten. Die nachstehende zusätzliche Prüfung bewertet allein das Bild. Beim WebKit-Paar mit 1451 abgedeckten Strahlen hat B zusätzlich die Fassadengruppe `outerfacade230-north190-7_-8`. Alle 1653 einzelnen Fernstrahlen haben im jeweiligen Paar die gleiche Abdeckung.

| A aus | B aus | Sicht | Fernproben A / B | Gruppen A / B | Listen gleich | SSIM voll | PSNR dB |
|---|---|---|---|---|---|---:|---:|
| Edge AB | Edge BA | Mittel | – | 18 / 18 | ja | 1,0000000 | identisch |
| Edge AB | Edge BA | Fern | 922 / 922 | 57 / 57 | ja | 0,9995720 | 51,4500 |
| Edge BA | Edge AB | Mittel | – | 18 / 18 | ja | 1,0000000 | identisch |
| Edge BA | Edge AB | Fern | 869 / 869 | 55 / 55 | ja | 0,9995720 | 51,4500 |
| WebKit AB | WebKit BA | Nah | – | 10 / 10 | ja | 1,0000000 | identisch |
| WebKit AB | WebKit BA | Mittel | – | 18 / 18 | ja | 1,0000000 | identisch |
| WebKit BA | WebKit AB | Nah | – | 10 / 10 | ja | 1,0000000 | identisch |
| WebKit BA | WebKit AB | Mittel | – | 18 / 18 | ja | 1,0000000 | identisch |
| WebKit BA | WebKit AB | Fern | 1451 / 1451 | 101 / 102 | nein | 0,9995736 | 51,1479 |

## Zusätzliche WebKit-Prüfung mit ruhender Kamera

Die [stationäre Prüfung](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121532536) nutzt denselben lokalen Viewer und je Perspektive einen frischen Browser. Eine vollständig geladene Aufnahme erfordert die erwarteten sichtbaren Gruppen, einen abgeschlossenen Hintergrundaufbau, eine leere örtliche Warteschlange und mindestens zwölf Sekunden unveränderte Objektlisten. Die Uhr läuft für Nah ab Navigation und für die beiden anderen Stufen ab Kamerasprung.

| Ansicht | Erstversuch | Wiederholung | Vergleich |
|---|---|---|---|
| Nah | A vollständig, B vor dem vollständigen Aufbau abgestürzt. Das Zwischenbild mit 385 gegenüber 10 Gruppen hatte 0,98362 SSIM. | Beide vollständig, 442,66 → 327,61 s | Je 385 sichtbare Gruppen, 1.280 × 800 Pixel, RGB identisch |
| Mittel | A nach örtlicher Ruhe abgestürzt, B vollständig | Gleicher Ausgang | Alle lokal ruhenden Aufnahmen mit je 18 Gruppen pixelgleich. Keine abschließende Aufnahme beider vollständigen Welten |
| Fern | Beide Seiten abgestürzt | Beide Seiten erneut abgestürzt | Kein gültiges abgeschlossenes Fernpaar dieses Desktop-Tests |

Die stationäre Fernprüfung ist fehlgeschlagen. Die beobachteten Abstürze traten auch im unveränderten Ausgangsstand auf. WebKit meldete einen ungültigen Speicherzugriff im WebContent-Prozess (`EXC_BAD_ACCESS`, `SIGSEGV`). Ein Betriebssystem-Speicherlimit oder ein konkreter Auslöser im JavaScript ist damit nicht bewiesen. Bei beiden vollständig geladenen Nahbildern und beim abgeschlossenen Mittelbild von B erschien auch die im [Leistungsbericht](performance-v412.md) beschriebene Warnung zum nördlichen Gelände.

Ein [dritter Fernversuch mit Prozessdiagnose](https://github.com/Klotzkette/isometric-berlin/actions/runs/50128615883) scheiterte bei 1.0.291. Die ersten protokollierten Funktionen des abgestürzten WebContent-Prozesses waren `JSC::CodeBlock::baselineVersion`, `JSC::ScriptExecutable::newReplacementCodeBlockFor` und `operationOptimize`. Dieser Ausfall lag im Optimierungspfad von JavaScriptCore. Auf derselben Maschine erreichte 1.0.292 diesmal nach rund 450 Sekunden den vollständigen Aufbau. Für die früheren Abstürze von 1.0.292 fehlt ein vergleichbarer Aufrufstapel. Weder eine gemeinsame Ursache noch eine Behebung ist nachgewiesen. Auch dieser Lauf liefert kein vollständiges Bildpaar.

Die übereinstimmenden Einzelbilder, Prüfsummen und Kamerafahrten belegen die Bildtreue der geprüften vollständig vergleichbaren Szenen. Sie können weder alle möglichen Übergänge noch die Stabilität des Desktop-WebKit bei dauerhaft laufendem Fernaufbau bestätigen.

## Kennungen

- Ausgangsstand `b5aca0e2e7bc48e39db3513a11f57ca44206d290`
- Teststand `4e3e66b67ead1ec0df106d15ee01362df76cabcb`
- SHA-256 der Testanweisung `484ecff9a82322ded9e85aab4e7ccd8dbb39fa901e04c081cb4b74008efcb449`
