# Berlin im Browser · Vergleich 1.0.292 mit 1.0.293

[Leistungsbericht und Einzelversuche](performance-v413.md) · [Messdaten aus dem Browser](measure-browser-v413.json)

A steht für 1.0.292, B für den getesteten Stand 1.0.293. Die Pfeile zeigen immer A → B, auch wenn auf der Maschine zuerst B lief. Ein Strich bedeutet, dass der Browser keinen verwertbaren Wert meldete oder die Messung den Zielwert verfehlte.

[Erste vier Paare](https://github.com/Klotzkette/isometric-berlin/actions/runs/50342143364), [zwei Gegenprüfungen in umgekehrter Reihenfolge](https://github.com/Klotzkette/isometric-berlin/actions/runs/50344721074) und [eine Wiederholung auf WebKit](https://github.com/Klotzkette/isometric-berlin/actions/runs/50347084384). Ausgewertet wurden 5 von 7 Bewegungstests mit erfolgreicher Szenen- und Laufzeitprüfung. Die Rohdaten der GitHub-Aktion sind zeitlich befristet.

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
| [Edge-AB](https://github.com/Klotzkette/isometric-berlin/actions/runs/50342143364/job/155297228660) | windows-2022 | 159.0.4402.55 | bestanden |
| [Edge-BA](https://github.com/Klotzkette/isometric-berlin/actions/runs/50342143364/job/155297228617) | windows-2022 | 159.0.4402.55 | bestanden |
| [Touch-AB](https://github.com/Klotzkette/isometric-berlin/actions/runs/50344721074/job/155306190941) | macos-15 | 26.5 | bestanden |
| [Touch-BA](https://github.com/Klotzkette/isometric-berlin/actions/runs/50342143364/job/155297227994) | macos-15 | 26.5 | bestanden |
| [WebKit-AB](https://github.com/Klotzkette/isometric-berlin/actions/runs/50342143364/job/155297228320) | macos-15 | 26.5 | bestanden |
| [WebKit-BA](https://github.com/Klotzkette/isometric-berlin/actions/runs/50347084384/job/155314395937) | macos-15 | 26.5 | abgebrochen |

## Übersicht

Der Kaltstart läuft vom Aufruf der Seite bis zum ersten eingereichten Bild der Nahkamera. Fernsicht beginnt ab dem Wechsel in die höchste Kameraposition. Bei der Bildzeit bedeuten negative Prozentwerte eine kürzere Wartezeit. Für die Prozentangaben werden die Mittelwerte je Fassung auf derselben Plattform verglichen. Als Einzelversuche zählen ausschließlich die vollständig abgeschlossenen Paare. Laufzeiten aus abgebrochenen Versuchen gehen in keine Mittelwerte ein.

| Plattform | Paare | Kaltstart in s | Erster Fernframe in ms | Bildzeit nah | Bildzeit mittel | Bildzeit fern | Abdeckung nach 30 s | Abdeckung nach 90 s |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge | 2 | 23,16 → 23,65 | 46,45 → 59,30 | -5,73 % | -11,31 % | -6,77 % | 19,35 → 20,35 % | 45,15 → 48,70 % |
| WebKit | 1 | 63,98 → 50,66 | 428,00 → 471,00 | -11,05 % | -24,35 % | -3,57 % | 32,50 → 32,50 % | 63,80 → 76,60 % |
| Touch | 2 | 48,15 → 51,40 | 200,00 → 236,00 | 1,33 % | 8,61 % | 19,90 % | 99,00 → 97,80 % | 100,00 → 100,00 % |

### Abgebrochene Durchläufe

- [WebKit-BA](https://github.com/Klotzkette/isometric-berlin/actions/runs/50344721074/job/155306191290) mit A Bildstufen 3 / B Tab-Absturz.
- [WebKit-BA](https://github.com/Klotzkette/isometric-berlin/actions/runs/50347084384/job/155314395937) mit A Bildstufen 3 / B Tab-Absturz.

## Erster Frame und Bewegung

TTFR ist die Zeit bis zur ersten Abgabe des Szenenbilds an den Grafiktreiber mit der korrekten Kamera. Im Nahbereich zählt die Zeit ab Navigation, danach ab Kamerawechsel. Die Anzeige am Monitor kann später erfolgen. Die nächste Spalte zählt pro Stufe das erste Bild mit der örtlichen Bodenplatte. Weitere Objekte können später eintreffen.

Die erfassten Draw Calls summieren die Three.js-Zähler der Renderer-Aufrufe je Szene einschließlich Nachbearbeitung. Die Bewegungsmessung vergleicht pro Paar nur die gemeinsame Folge von Kameraschritten. Gemessen werden Abstände zwischen abgeschlossenen Renderaufrufen, inklusive etwaiger Wartezeiten. Die Lows in Bildern pro Sekunde ergeben sich aus 1000 geteilt durch den mittleren Abstand der langsamsten 1 bzw. 0,1 Prozent der Intervalle, auf ganze Intervalle aufgerundet. Bei weniger als 100 bzw. 1000 Intervallen ist das nur der Kehrwert des längsten Intervalls. Solche Werte sind für die Abschätzung seltener Ruckler unzureichend.

| Lauf | Sicht | TTFR s | Ziel s | gleiche Intervalle | Mittel ms | 1 % Low | 0,1 % Low | Calls je Bild |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AB | Nah | 22,22 → 22,25 | 22,22 → 22,25 | 31 | 2137,1 → 2080,8 | 0,257 → 0,252 | 0,257 → 0,252 | 339,9 → 345,1 |
| Edge-AB | Mittel | 0,05 → 0,06 | 0,94 → 1,20 | 63 | 554,4 → 494,4 | 1,498 → 1,719 | 1,498 → 1,719 | 170,8 → 172,8 |
| Edge-AB | Fern | 0,05 → 0,07 | 0,05 → 0,07 | 31 | 1081,2 → 1002,4 | 0,842 → 0,900 | 0,842 → 0,900 | 350,6 → 363,4 |
| Edge-BA | Nah | 24,11 → 25,04 | 24,11 → 25,04 | 15 | 2655,9 → 2437,5 | 0,176 → 0,185 | 0,176 → 0,185 | 315,1 → 306,4 |
| Edge-BA | Mittel | 0,07 → 0,06 | 1,22 → 1,01 | 47 | 767,3 → 677,7 | 1,160 → 1,312 | 1,160 → 1,312 | 162,8 → 165,0 |
| Edge-BA | Fern | 0,05 → 0,04 | 0,05 → 0,04 | 31 | 1332,7 → 1248,1 | 0,710 → 0,753 | 0,710 → 0,753 | 327,0 → 339,8 |
| Touch-AB | Nah | 34,94 → 29,78 | 34,94 → 29,78 | 303 | 110,3 → 93,9 | 2,892 → 3,187 | 2,755 → 2,717 | 227,3 → 227,6 |
| Touch-AB | Mittel | 0,09 → 0,02 | 0,97 → 0,77 | 719 | 46,3 → 43,5 | 5,540 → 6,163 | 3,937 → 5,208 | 88,4 → 89,4 |
| Touch-AB | Fern | 0,20 → 0,04 | 0,20 → 0,04 | 719 | 46,4 → 44,6 | 5,739 → 6,231 | 4,902 → 4,202 | 261,2 → 262,2 |
| Touch-BA | Nah | 61,36 → 73,02 | 61,36 → 73,02 | 191 | 156,1 → 176,0 | 1,637 → 1,301 | 1,616 → 1,259 | 183,1 → 180,4 |
| Touch-BA | Mittel | 0,55 → 0,03 | 2,25 → 3,56 | 447 | 64,1 → 76,4 | 2,239 → 2,125 | 1,698 → 1,675 | 88,4 → 89,3 |
| Touch-BA | Fern | 0,20 → 0,43 | 0,20 → 0,43 | 351 | 68,2 → 92,9 | 2,046 → 1,379 | 1,340 → 1,136 | 261,2 → 262,2 |
| WebKit-AB | Nah | 63,98 → 50,66 | 63,98 → 50,66 | 175 | 189,1 → 168,2 | 1,211 → 1,857 | 1,002 → 1,805 | 274,6 → 444,7 |
| WebKit-AB | Mittel | 0,15 → 0,08 | 4,78 → 3,74 | 367 | 94,2 → 71,2 | 1,766 → 2,101 | 1,692 → 1,464 | 209,4 → 215,8 |
| WebKit-AB | Fern | 0,43 → 0,47 | 0,43 → 0,47 | 383 | 90,6 → 87,4 | 1,440 → 1,854 | 1,259 → 1,497 | 430,8 → 478,1 |

## Geometrie, Speicher und Datentransfer

Die Prozesse werden etwa einmal pro Sekunde abgetastet. Der Spitzenwert summiert die residenten Speicherseiten der WebKit-Prozesse auf dem Mac bzw. der Prozesse des Testlaufs unter Windows. Geteilte Seiten können mehrfach zählen. Das ist eine Näherung. Die Werte für die Bezirksgeometrie sind Maxima der gemeldeten residenten Puffer beim ersten Bild, während der Bewegung und beim Standbild. Der JS-Heap ist browserspezifisch und gerundet.

Die Datenmenge folgt der Resource Timing API. Sie zählt bis zum Ende der Stufe gemeldete Antworten mit Anforderung innerhalb der Stufe, ohne HTTP-Header. Der HTML-Abruf ist in der ersten Stufe enthalten. In einer späteren Stufe beendete Anfragen und nicht gemeldete Abrufe können fehlen. Die Rate ist der Mittelwert über die gesamte jeweilige Stufe. Die Transfermenge hängt auch davon ab, wie viele Details schon eingetroffen sind.

| Lauf | Sicht | RSS MiB | Geometrie MiB | Heap MiB | Dauer s | Anfragen | Daten MiB | MiB/s |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Edge-AB | Nah | 2574,9 → 2482,1 | 31,2 → 31,2 | 977,4 → 1021,9 | 132,1 → 130,7 | 450 → 450 | 135,16 → 135,14 | 1,024 → 1,034 |
| Edge-AB | Mittel | 2523,6 → 2494,8 | 5,4 → 34,8 | 964,5 → 989,7 | 64,4 → 69,3 | 83 → 83 | 8,44 → 8,44 | 0,131 → 0,122 |
| Edge-AB | Fern | 2049,1 → 2119,0 | 17,5 → 20,5 | 981,1 → 980,3 | 146,8 → 160,5 | 113 → 136 | 5,69 → 8,07 | 0,039 → 0,050 |
| Edge-BA | Nah | 2434,7 → 2456,3 | 30,9 → 23,3 | 1007,7 → 995,7 | 118,3 → 112,2 | 443 → 437 | 132,58 → 132,29 | 1,121 → 1,179 |
| Edge-BA | Mittel | 2507,9 → 2478,9 | 5,4 → 5,4 | 967,6 → 982,8 | 67,3 → 72,2 | 85 → 86 | 8,46 → 8,49 | 0,126 → 0,118 |
| Edge-BA | Fern | 2173,6 → 2000,3 | 14,0 → 16,0 | 945,5 → 946,6 | 157,5 → 152,7 | 93 → 106 | 5,29 → 12,99 | 0,034 → 0,085 |
| Touch-AB | Nah | 2987,9 → 2929,0 | 23,3 → 31,2 | – → – | 85,5 → 80,3 | 455 → 467 | 163,61 → 166,48 | 1,913 → 2,073 |
| Touch-AB | Mittel | 2727,9 → 2724,6 | 3,5 → 3,5 | – → – | 60,8 → 60,5 | 204 → 216 | 20,05 → 20,57 | 0,330 → 0,340 |
| Touch-AB | Fern | 2663,8 → 2616,4 | 21,5 → 21,5 | – → – | 138,3 → 137,9 | 167 → 165 | 15,87 → 15,64 | 0,115 → 0,114 |
| Touch-BA | Nah | 2826,4 → 2842,6 | 16,4 → 16,4 | – → – | 111,7 → 124,2 | 437 → 435 | 131,31 → 131,29 | 1,176 → 1,058 |
| Touch-BA | Mittel | 2655,1 → 2888,4 | 3,5 → 16,4 | – → – | 61,7 → 61,6 | 176 → 157 | 24,77 → 24,09 | 0,401 → 0,391 |
| Touch-BA | Fern | 2963,8 → 2684,8 | 21,5 → 21,5 | – → – | 138,7 → 138,5 | 168 → 169 | 38,98 → 39,41 | 0,281 → 0,284 |
| WebKit-AB | Nah | 2961,7 → 3165,1 | 16,4 → 16,4 | – → – | 114,8 → 102,3 | 421 → 421 | 128,84 → 128,84 | 1,122 → 1,260 |
| WebKit-AB | Mittel | 3011,4 → 2939,6 | 16,4 → 16,4 | – → – | 63,1 → 61,0 | 89 → 89 | 8,33 → 8,33 | 0,132 → 0,137 |
| WebKit-AB | Fern | 2668,6 → 3103,3 | 27,2 → 33,5 | – → – | 140,4 → 139,0 | 194 → 232 | 33,28 → 36,35 | 0,237 → 0,262 |

## Vordergrund und Zielaufnahme

Der Nahbereich erfordert zusätzlich zur Bodenplatte die speziell modellierte Spielplatzgruppe, die Spielgeräte der beiden angrenzenden Flächengruppen und die Fassaden des nördlich anschließenden Bereichs. Die Zeit bezieht sich auf das erste gemeinsame Auftreten in der Szene. Die letzte Spalte zählt gültige Fernstrahlen zum Zeitpunkt der Aufnahme.

| Lauf | fünf Nahgruppen nach s | fünf im Nahbild A / B | abgedeckte Fernproben A / B |
|---|---:|---|---|
| Edge-AB | 46,62 → 47,83 | ja / ja | 1054 von 1653 / 1181 von 1653 |
| Edge-BA | 56,34 → 58,22 | ja / ja | 869 von 1653 / 993 von 1653 |
| Touch-AB | 55,31 → 47,98 | ja / ja | 640 von 640 / 640 von 640 |
| Touch-BA | 99,19 → 116,25 | ja / ja | 640 von 640 / 640 von 640 |
| WebKit-AB | 99,59 → 81,99 | ja / ja | 1366 von 1653 / 1451 von 1653 |

## Aufbau in der Ferne

Während der ersten 90 Sekunden nach dem Herauszoomen wird ein Raster aus 75 × 45 Sichtstrahlen mit der Ebene auf Höhe 3 geschnitten. Gewertet werden gültige Bodenproben mit mindestens einem Kilometer Abstand vom Zielpunkt. Eine Probe zählt als abgedeckt, sobald mindestens eine für ihre Ortsmaske zuständige Fläche in der Renderliste des Hauptbilds steht. Die statische Fernmessung liest diese Liste synchron am Ende der eigentlichen Szenenausgabe. Dazwischenliegende Vorbereitungsbilder zählen nicht. Diese Größe beschreibt verfügbare Geometrie. Sie prüft keine Verdeckung pro Pixel. Die grobe Horizontfläche und die detaillierten Bezirksflächen werden getrennt gezählt. Das 90-s-Mittel gewichtet die erreichte Abdeckung nach Zeit, vor der ersten Beobachtung zählt null. Kurze Veränderungen zwischen Renderbeobachtungen können fehlen.

| Lauf | Fernproben | erste Details s | 25 % s | 50 % s | nach 30 s % | nach 90 s % | Mittel % | Horizontmittel % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Edge-AB | 1653 | 0,05 → 0,07 | 42,91 → 37,22 | 81,28 → 70,52 | 20,9 → 22,9 | 51,8 → 52,6 | 28,5 → 31,6 | 99,9 → 99,9 |
| Edge-BA | 1653 | 0,05 → 0,04 | 62,45 → 51,32 | – → – | 17,8 → 17,8 | 38,5 → 44,8 | 21,4 → 24,3 | 99,9 → 100,0 |
| Touch-AB | 640 | 0,20 → 0,04 | 4,07 → 3,01 | 5,41 → 4,19 | 100,0 → 100,0 | 100,0 → 100,0 | 89,1 → 90,5 | 99,8 → 100,0 |
| Touch-BA | 640 | 0,20 → 0,43 | 1,70 → 2,09 | 2,40 → 2,63 | 98,0 → 95,6 | 100,0 → 100,0 | 88,4 → 86,7 | 99,8 → 99,5 |
| WebKit-AB | 1653 | 0,43 → 0,47 | 28,41 → 28,43 | 52,53 → 42,12 | 32,5 → 32,5 | 63,8 → 76,6 | 38,6 → 44,9 | 99,5 → 99,5 |

## Standbilder und Unterschiede

Die PNG-Aufnahmen stammen direkt aus dem jeweiligen WebGL-Framebuffer. Verglichen werden RGB-Kanäle mit einem Gaußfenster von 11 × 11 Pixeln, Sigma 1,5, Dynamikumfang 255 und ohne Rand. Die Bildmitte umfasst die mittleren 50 Prozent von Höhe und Breite. PSNR bezieht sich auf das volle Bild, identische Bilder ergeben mathematisch einen unendlichen Wert. Ein SSIM unter 0,99 erfordert eine Prüfung. Die beiden Stände können durch neue Gestaltung und asynchrones Laden unterschiedliche Objekte zeigen. Deshalb ist der Gesamtvergleich kein Nachweis pixelgleicher Ausgabe bei identischem Szeneninhalt. Die letzten Spalten zeigen neben der Zahl veränderter Pixel und der maximalen Kanalabweichung die Zahl der nur für A bzw. nur für B zur Aufnahme sichtbaren Objektgruppen und ob weitere Bezirksdaten ausstanden.

| Lauf | Sicht | Framebuffer | Kamera gleich | SSIM voll | SSIM Mitte | PSNR dB | Δ Pixel | Δ max | nur A / nur B | offen A / B |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| Edge-AB | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| Edge-AB | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Edge-AB | Fern | 1280×800 | ja | 0,9729815076 | 1,0000000000 | 29,434 | 34865 | 161 | 0 / 6 | ja / ja |
| Edge-BA | Nah | 1280×800 | ja | 0,9999736944 | 0,9999944661 | 63,085 | 60 | 114 | 2 / 0 | ja / ja |
| Edge-BA | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Edge-BA | Fern | 1280×800 | ja | 0,9657488173 | 1,0000000000 | 28,488 | 38338 | 158 | 0 / 5 | ja / ja |
| Touch-AB | Nah | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 3 | ja / ja |
| Touch-AB | Mittel | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Touch-AB | Fern | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Touch-BA | Nah | 530×1150 | ja | 0,9883354515 | 1,0000000000 | 38,732 | 4022 | 128 | 0 / 0 | ja / ja |
| Touch-BA | Mittel | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| Touch-BA | Fern | 530×1150 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-AB | Nah | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | ja / ja |
| WebKit-AB | Mittel | 1280×800 | ja | 1,0000000000 | 1,0000000000 | identisch | 0 | 0 | 0 / 0 | nein / nein |
| WebKit-AB | Fern | 1280×800 | ja | 0,9775788348 | 1,0000000000 | 29,638 | 26210 | 200 | 0 / 12 | ja / ja |

## Zeiten innerhalb und zwischen den Zeichenaufträgen

Der Abstand von einem abgeschlossenen Bildauftrag bis zum nächsten umfasst zwei Phasen. Die innere Zeit läuft vom Aufruf des Three.js-Composers bis zu seiner Rückkehr. Die übrige Zeit reicht vom Ende des vorigen Aufrufs bis zum Beginn des nächsten. Beide können CPU-Arbeit, Browserwartezeiten und Treibersynchronisation enthalten. Die Messung erlaubt keine reine GPU-Zeitangabe. Die Grafikklassifikation beruht auf einer freiwilligen Browserangabe nach Ablauf aller Messungen.

| Lauf | Sicht | Grafikangabe A / B | Im Composer in ms | Dazwischen in ms | Anteil im Composer in % |
|---|---|---|---:|---:|---:|
| Edge-AB | Nah | SwiftShader / SwiftShader | 48,32 → 49,56 | 2088,76 → 2031,21 | 2,26 → 2,38 |
| Edge-AB | Mittel | SwiftShader / SwiftShader | 35,86 → 36,71 | 518,50 → 457,74 | 6,47 → 7,42 |
| Edge-AB | Fern | SwiftShader / SwiftShader | 9,67 → 9,98 | 1071,53 → 992,41 | 0,90 → 1,00 |
| Edge-BA | Nah | SwiftShader / SwiftShader | 69,83 → 53,24 | 2586,09 → 2384,23 | 2,63 → 2,18 |
| Edge-BA | Mittel | SwiftShader / SwiftShader | 45,45 → 38,90 | 721,82 → 638,79 | 5,92 → 5,74 |
| Edge-BA | Fern | SwiftShader / SwiftShader | 9,56 → 9,63 | 1323,18 → 1238,48 | 0,72 → 0,77 |
| Touch-AB | Nah | Apple/Metal / Apple/Metal | 6,72 → 6,07 | 103,55 → 87,81 | 6,09 → 6,47 |
| Touch-AB | Mittel | Apple/Metal / Apple/Metal | 6,58 → 5,79 | 39,72 → 37,69 | 14,21 → 13,32 |
| Touch-AB | Fern | Apple/Metal / Apple/Metal | 7,13 → 6,84 | 39,31 → 37,73 | 15,36 → 15,35 |
| Touch-BA | Nah | Apple/Metal / Apple/Metal | 12,79 → 17,70 | 143,32 → 158,34 | 8,19 → 10,05 |
| Touch-BA | Mittel | Apple/Metal / Apple/Metal | 10,93 → 12,17 | 53,15 → 64,22 | 17,06 → 15,93 |
| Touch-BA | Fern | Apple/Metal / Apple/Metal | 12,27 → 17,12 | 55,91 → 75,74 | 18,00 → 18,44 |
| WebKit-AB | Nah | Apple/Metal / Apple/Metal | 23,43 → 17,10 | 165,64 → 151,08 | 12,39 → 10,17 |
| WebKit-AB | Mittel | Apple/Metal / Apple/Metal | 17,76 → 13,48 | 76,40 → 57,75 | 18,86 → 18,92 |
| WebKit-AB | Fern | Apple/Metal / Apple/Metal | 16,77 → 17,32 | 73,87 → 70,09 | 18,50 → 19,81 |

### Takt der Animationsaufrufe und lange Frames

Die folgenden Werte erfassen sämtliche Aufrufe der Kamerabewegung, auch ohne eingereichten Zeichenauftrag. Die Dauer bezeichnet das gesamte Bewegungsfenster der jeweiligen Stufe. Der Strich bei langen Animationsframes bedeutet, dass die Browserangabe fehlt oder der 200 Einträge große Zeitpuffer während dieser Stufe bereits voll war. Die Meldungen sind auf den verfügbaren Zeitpuffer begrenzt. Die Skriptzeit erfasst ausschließlich vom Browser ausgewiesene Skriptanteile langer Frames. Kürzere Aufgaben und Wartezeiten sind darin nur teilweise enthalten.

| Lauf | Sicht | Intervall in ms | Größtes Intervall in ms | Dauer in s | Lange Frames | Darin Skriptzeit in s |
|---|---|---:|---:|---:|---:|---:|
| Edge-AB | Nah | 1147,81 → 1177,84 | 2614,90 → 2492,70 | 67,72 → 65,96 | 47 → – | 4,60 → – |
| Edge-AB | Mittel | 546,35 → 496,06 | 667,60 → 581,50 | 34,97 → 39,69 | – → – | – → – |
| Edge-AB | Fern | 1079,66 → 1010,00 | 1187,50 → 1111,80 | 34,55 → 48,48 | – → – | – → – |
| Edge-BA | Nah | 930,78 → 946,73 | 2919,10 → 2772,70 | 41,89 → 38,82 | – → – | – → – |
| Edge-BA | Mittel | 767,49 → 664,74 | 862,40 → 762,30 | 36,84 → 42,54 | – → – | – → – |
| Edge-BA | Fern | 1332,12 → 1248,80 | 1409,40 → 1327,90 | 42,63 → 39,96 | – → – | – → – |
| Touch-AB | Nah | 33,91 → 29,15 | 278,00 → 238,00 | 33,47 → 33,70 | – → – | – → – |
| Touch-AB | Mittel | 20,78 → 20,27 | 166,00 → 174,00 | 33,33 → 33,24 | – → – | – → – |
| Touch-AB | Fern | 21,15 → 20,86 | 181,00 → 179,00 | 33,51 → 33,14 | – → – | – → – |
| Touch-BA | Nah | 41,25 → 49,83 | 512,00 → 779,00 | 33,04 → 33,93 | – → – | – → – |
| Touch-BA | Mittel | 28,92 → 32,14 | 583,00 → 541,00 | 33,54 → 34,17 | – → – | – → – |
| Touch-BA | Fern | 27,85 → 39,55 | 705,00 → 857,00 | 33,75 → 33,02 | – → – | – → – |
| WebKit-AB | Nah | 46,20 → 46,21 | 998,00 → 498,00 | 33,12 → 33,64 | – → – | – → – |
| WebKit-AB | Mittel | 36,19 → 27,35 | 566,00 → 629,00 | 34,63 → 33,48 | – → – | – → – |
| WebKit-AB | Fern | 35,97 → 33,91 | 748,00 → 577,00 | 34,82 → 33,54 | – → – | – → – |

## Zusätzliche Fernaufnahmen

Im Anschluss an sämtliche Zeitmessungen blieb die Desktopkamera für bis zu 55 Sekunden bei Edge und 40 Sekunden bei WebKit in derselben Position. Weitere Standbilder wurden bei festgelegten Fortschritten im Aufbau aufgenommen. Edge beginnt bei 55 Objektgruppen und erhöht die Marke jeweils um drei, WebKit ab 90 jeweils um fünf. Übersprungene Marken liefern ein gemeinsames Bild. Ein abgeschlossener Aufbau ergibt ein letztes Bild. Diese Zusatzbilder ändern keine der oben erhobenen Zeitreihen.

Die ergänzende Prüfung vergleicht Aufnahmen nur dann, wenn Projektion, Bildgröße, Betriebszustand, die sichtbaren Horizontgruppen und jeder einzelne abgedeckte Fernstrahl übereinstimmen. In der Spalte „Listen gleich“ müssen zusätzlich die sichtbaren Objektgruppen, Fernflächen und Horizontgruppen identisch sein. Ein Strich bei einem Lauf bedeutet, dass es kein geeignetes Bildpaar gab. Die primären Vergleiche bleiben oben vollständig ausgewiesen. Die vorletzte Spalte zählt veränderte Pixel. Die letzte Spalte zeigt die größte Änderung eines Farbkanals auf der Skala von 0 bis 255. Ein gerundeter SSIM von 1 bedeutet nur bei null abweichenden Pixeln vollständige Gleichheit.

| Lauf | Gruppen A / B | Fernproben A / B | Listen gleich | SSIM voll | PSNR dB | Δ Pixel | Δ max |
|---|---|---|---|---:|---:|---:|---:|
| Edge-AB | 70 / 70 | 1266 / 1266 | ja | 1,0000000000 | identisch | 0 | 0 |
| Edge-AB | 70 / 74 | 1266 / 1266 | nein | 0,9999617018 | 62,4654 | 101 | 65 |
| Edge-AB | 70 / 76 | 1266 / 1266 | nein | 0,9999617018 | 62,4654 | 101 | 65 |
| Edge-AB | 74 / 70 | 1266 / 1266 | nein | 0,9999617018 | 62,4654 | 101 | 65 |
| Edge-AB | 74 / 74 | 1266 / 1266 | ja | 1,0000000000 | identisch | 0 | 0 |
| Edge-AB | 74 / 76 | 1266 / 1266 | nein | 1,0000000000 | identisch | 0 | 0 |
| Edge-BA | 61 / 61 | 1036 / 1036 | ja | 1,0000000000 | identisch | 0 | 0 |
| Edge-BA | 64 / 64 | 1068 / 1068 | ja | 1,0000000000 | identisch | 0 | 0 |
| WebKit-AB | 105 / 105 | 1498 / 1498 | ja | 0,9999999750 | 95,8450 | 14 | 2 |

### Kontrollaufnahmen auf verschiedenen Maschinen

Für diese Bildkontrolle stammen A und B aus unterschiedlichen Aufträgen mit demselben Browsertyp. Es gelten dieselben Bedingungen für Kamera, Auflösung und den erreichten Aufbau. Aus diesen Paaren werden keine Zeiten verglichen.

| A aus | B aus | Sicht | Fernproben A / B | Gruppen A / B | Listen gleich | SSIM voll | PSNR dB |
|---|---|---|---|---|---|---:|---:|
| Edge AB | Edge BA | Mittel | – | 18 / 18 | ja | 1,0000000 | identisch |
| Edge BA | Edge AB | Mittel | – | 18 / 18 | ja | 1,0000000 | identisch |
| WebKit AB | WebKit BA | Nah | – | 10 / 10 | ja | 1,0000000 | identisch |
| WebKit BA | WebKit AB | Nah | – | 10 / 10 | ja | 1,0000000 | identisch |
| WebKit BA | WebKit AB | Mittel | – | 18 / 18 | ja | 1,0000000 | identisch |
| WebKit BA | WebKit AB | Fern | 1451 / 1451 | 102 / 102 | ja | 1,0000000 | 96,4729 |

## Zeitversetzter Aufbau und Bildtreue

Bei 4 von 15 primären Standbildpaaren liegt der SSIM unter 0,99. Betroffen sind Edge-AB (fern), Edge-BA (fern), Touch-BA (nah), WebKit-AB (fern). Der direkte Vergleich enthält alle Bildpunkte beider Fassungen. Kein Bild wurde für eine höhere Übereinstimmung maskiert oder nachträglich ausgetauscht.

Die Zahl der Fernproben mit detailliertem Gelände zum Zeitpunkt der Aufnahme unterscheidet sich teilweise. Daher sind Laufzeit und Bildtreue getrennt zu bewerten. Der folgende Vergleich nutzt die tatsächlich erreichte Abdeckung beim Bild, unabhängig von den oben festgelegten Zeitpunkten.

| Lauf | Proben gesamt | A | B | Differenz | SSIM bei Aufnahme |
|---|---:|---:|---:|---:|---:|
| Edge-AB | 1653 | 1054 | 1181 | +127 | 0,9729815076 |
| Edge-BA | 1653 | 869 | 993 | +124 | 0,9657488173 |
| Touch-AB | 640 | 640 | 640 | +0 | 1,0000000000 |
| Touch-BA | 640 | 640 | 640 | +0 | 1,0000000000 |
| WebKit-AB | 1653 | 1366 | 1451 | +85 | 0,9775788348 |

Die zusätzlichen Desktopaufnahmen liefern 5 Paare mit übereinstimmenden Gruppenlisten und identischer Geländeabdeckung. Davon erreichen 5 mindestens 0,99 SSIM und 4 stimmen in jedem RGB-Pixel überein. Die Aufnahmen erfassen mehrere Ladezustände auf denselben Maschinen und sind keine unabhängigen Geschwindigkeitsmessungen.

### Nahansicht bei stillstehender Kamera

In Touch-BA standen beim Primärbild auf beiden Seiten noch Daten aus. Alle 4022 abweichenden Pixel befinden sich zwischen den Zeilen 66 und 140 einschließlich, gezählt ab null. Der zentrale Ausschnitt stimmt vollständig überein. Die Unterschiede befinden sich im Bereich der eingeblendeten Linien.

Das früh aufgenommene Bild von B stimmt in sämtlichen RGB-Pixeln mit der Nahansicht beider Fassungen im [früheren Test von 1.0.291 und 1.0.292](https://github.com/Klotzkette/isometric-berlin/actions/runs/50121521408) überein. Damit ist dieser Zwischenstand auch für die früheren Fassungen belegt.

Der Gegenlauf Touch-AB liefert in beiden Versionen exakt dieselben RGB-Pixel wie A in Touch-BA. Dieser Bildzustand ist damit für beide Versionen belegt. Auch der Mittel- und Fernvergleich stimmt in beiden Touchläufen in jedem RGB-Pixel überein.

Der [Zusatzversuch auf WebKit mit Touchsimulation](https://github.com/Klotzkette/isometric-berlin/actions/runs/50345087244) wartet bei unveränderter Nahkamera auf alle vorgesehenen Vordergrundgruppen. Zum Abschluss müssen die sichtbaren Gruppen, die geladenen Bezirke und die untersuchten Linien mindestens zwölf Sekunden gleich bleiben. Der Viewer muss den Aufbau als vollständig melden. Die Geometrien für Mauerverlauf, Landesgrenze, Ringbahn und Stadtbahn müssen vorhanden sein. Mauerverlauf und Landesgrenze müssen zudem in der Zeichenliste der Kamera stehen.

| Fassung | Zeitpunkt der letzten Aufnahme in s | Lokale Gruppen stabil | Alle Kriterien erfüllt |
|---|---:|---|---|
| A | 534,139 | ja | nein |
| B | 526,601 | ja | nein |

Beide Aufrufe erreichten einen stabilen lokalen Zustand und verfehlten die kombinierte Abschlussbedingung. Die Sicherung dieses Zusatztests speicherte nur die technischen Statusmeldungen und die zusammengefassten Zustände im Laufprotokoll. Die acht Aufnahmen selbst und die getrennten Listen der vier Liniengruppen wurden nicht ins Archiv geschrieben. Daher ist kein eigener SSIM für den Endzustand und kein direkter Nachweis einzelner Linien aus diesem Versuch möglich. Die erfolgreichen Bildvergleiche oben stammen aus den Bewegungstests. Der Zusatzversuch geht nicht in die Laufzeitmittel ein.

### Absturz bei der WebKit-Fernaufnahme

Im [ersten WebKit-Lauf in der Reihenfolge BA](https://github.com/Klotzkette/isometric-berlin/actions/runs/50344721074/job/155306191290) stürzte der Seitenprozess bei B nach der Nah- und Mittelansicht ab. A lief danach auf derselben Maschine durch. Das gesamte Paar bleibt bei den Laufzeitmitteln unberücksichtigt.

Das letzte gespeicherte Bildprotokoll von B stammt aus der Fernstufe, 49,331 Sekunden nach dem Wechsel. Es meldet 827 von 1.653 fernen Bodenproben mit Detailfläche und 53 Objektgruppen. Die letzte Protokollierung war bei 49,343 Sekunden. Der Zeitpunkt des Absturzes selbst ist nicht genauer erfasst. Der gemessene Prozessspeicher erreichte 2782 MiB. Die kleinste gemeldete verfügbare Speichermenge des Systems lag bei 2491 MiB.

Der native Fehlerbericht des WebContent-Prozesses nennt EXC_BAD_ACCESS und SIGSEGV. Die ersten Funktionen gehören zu JavaScriptCore, beginnend mit JSC::LLInt::entryOSR. Darunter erscheinen wiederholt JSC::asyncGeneratorBodyCall und JSC::asyncIteratorNextWithDriver. Das Protokoll verzeichnet zuvor weder JavaScript-Fehler noch fehlgeschlagene Abrufe. Ein [früherer Versuch mit 1.0.291](https://github.com/Klotzkette/isometric-berlin/actions/runs/50128615883) zeigte dieselbe Fehlerklasse in JavaScriptCore mit abweichenden nativen Funktionsnamen. Die Berichte belegen weder eine gemeinsame Ursache noch einen Speichermangel.

Auch bei der [Wiederholung mit denselben Builds und derselben Reihenfolge](https://github.com/Klotzkette/isometric-berlin/actions/runs/50347084384/job/155314395937) auf einer frischen Maschine stürzte B ab, diesmal während der Mittelansicht. A absolvierte alle drei Ansichten. Der zweite native Bericht nennt EXC_BREAKPOINT und SIGKILL. Er beginnt in JavaScriptCore mit WTFCrashWithInfoImpl, JSC::CodeBlock::setOptimizationThresholdBasedOnCompilationResult und JSC::JITToDFGDeferredCompilationCallback::compilationDidComplete. Weiter unten nennen beide Berichte JSC::LLInt::entryOSR und JSC::asyncGeneratorBodyCall. Die gemessene Prozessspitze betrug 2.767 MiB, die kleinste gemeldete verfügbare Speichermenge 2.551 MiB.

Zwei von drei Desktop-WebKit-Versuchen mit B stürzten ab, jeweils beim ersten Aufruf des Paares. Bei A liefen alle drei durch. Die Zeiten aus dem vollständigen WebKit-AB-Lauf beschreiben daher nur einen Versuch. Eine gleichbleibende Stabilität von B ist hier nicht belegt.

### Grenzen der Messung

Die Auslastung der virtuellen Macs schwankt bereits vor dem Aufruf. Die Tabelle zeigt das vom Betriebssystem gemeldete Lastmittel über eine, fünf und fünfzehn Minuten. Es ist keine Prozentangabe. Die Unterschiede schränken die Vergleichbarkeit der Laufzeitwerte ein. Sie beweisen keine bestimmte Ursache für eine längere oder kürzere Wartezeit.

| Lauf | Logische Prozessoren | A | B |
|---|---:|---:|---:|
| Touch-AB | 3 | 26,73 / 15,77 / 6,61 | 5,42 / 10,82 / 7,04 |
| Touch-BA | 3 | 9,08 / 22,08 / 17,72 | 43,91 / 44,29 / 20,55 |
| WebKit-AB | 3 | 18,98 / 28,37 / 14,16 | 7,31 / 15,00 / 12,80 |

Die Prüfung umfasst Standbilder und zeitliche Messreihen für einen Kamerapfad. Sie kann weder jedes vorübergehende Artefakt bei Bewegung noch Abstürze in anderen Szenen oder auf echten Mobilgeräten ausschließen. Die Standbildprüfung unter identischen Bedingungen ergänzt die zeitgebundene Prüfung. Sie ersetzt sie nicht.

## Kennungen

- Ausgangsstand `4e3e66b67ead1ec0df106d15ee01362df76cabcb`
- Teststand `1bdbb14617885003b58d05c34bab9aa3ef8d1cc3`
- SHA-256 der Testanweisung `449e89628017a0610200532cee633a02d3392544d08065ed6498e49864c081fa`
- SHA-256 der Wiederholung in umgekehrter Reihenfolge `54967013fe58a8499fe576532c06a18255cdd326bea3f473a3a858771269c1f2`
