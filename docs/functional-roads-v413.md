# Funktionstest der Straßenvariante C

Alle drei [Browserläufe für C](https://github.com/Klotzkette/isometric-berlin/actions/runs/50353946187) schlossen die vorgegebenen Ortswechsel ab. Bei 19 Aufnahmen registrierte die Prüfung keine Seitenabstürze, JavaScript-Fehler oder fehlgeschlagenen Dateiabrufe. Die Rückkehr nach absichtlich ausgelöstem WebGL-Kontextverlust gelang im Touchprofil. **Der Test belegt weder dauerhaft stabile Bildraten noch identische Bilder während des Nachladens.**

## Prüfstände und Ablauf

- Die [Webfassung C](https://github.com/Klotzkette/isometric-berlin/tree/1b51cb75d44682a361a3b3d6ba05361c360f3570) stammt aus dem Quellstand `d2ea5372b5f61c748d876c3289920581f9d5f704`. Die [Webfassung B](https://github.com/Klotzkette/isometric-berlin/tree/1bdbb14617885003b58d05c34bab9aa3ef8d1cc3) war der [Vergleichslauf](https://github.com/Klotzkette/isometric-berlin/actions/runs/50342083593). Beide Testfassungen tragen die Versionsnummer 1.0.293. Die Git-Kennungen unterscheiden sie eindeutig.
- Die Läufe öffneten die unveränderten Dateien über den lokalen Python-Server auf GitHub-Testmaschinen. Auf den Start am Blauen Spielplatz im Weinbergspark und das Zoomen folgte jeweils eine feste Route. Die Prüfung kontrollierte die Zielposition, geladene und sichtbare Geometrie, die aktive Viewer-Instanz und den WebGL-Zustand. Die 19 PNG-Dateien wurden anhand ihrer Prüfsummen, Bildmaße und sichtbaren Inhalte geprüft.
- Für den Vergleich wurden die vollständigen RGB-Bilder einschließlich der Bedienoberfläche ohne Skalierung verwendet. Die Unterschiede zwischen Kamera- und Zielpositionen der jeweiligen Bildpaare lagen unter 0,001 Metern. Die Bildwinkel stimmten überein. Nach Erreichen des Zieles konnten weitere Stadtteile und Straßen noch laden.

| Testprofil | Aufnahmen | Weitere Stationen | Beobachtungen |
|---|---:|---|---|
| [Edge 159.0.4402.55 auf Windows 2022](https://github.com/Klotzkette/isometric-berlin/actions/runs/50353946187/job/155338194489) | 5 | Amtsgericht Wedding, Mauer am Gropius Bau, Hof der Kastanienbaum-Grundschule | Vier Wartehinweise des Grafiktreibers beim Auslesen von Pixeln. |
| [WebKit 26.5 auf macOS 15](https://github.com/Klotzkette/isometric-berlin/actions/runs/50353946187/job/155338194948) | 8 | Pergamonmuseum, Zur letzten Instanz, altes Kuppelkreuz, US-Botschaft und zwei Blickwinkel auf die DZ Bank | Beide Ansichten der Bank enthielten die neue Instanzgruppe mit 1.044 Fassadenteilen im Sichtbereich. |
| [WebKit 26.5 mit Touchsimulation auf macOS 15](https://github.com/Klotzkette/isometric-berlin/actions/runs/50353946187/job/155338195045) | 6 | Heine, Brecht, Bode-Museum vor und nach WebGL-Wiederherstellung | Die Ansicht kehrte nach dem erzwungenen Kontextverlust ohne Neuladen zurück. WebKit meldete einen Löschversuch für ein Objekt eines anderen Kontexts. |

In beiden WebKit-Profilen blieb die Browseroption `interactive-widget` unbeachtet. Die Geländeprüfung für den Berliner Norden meldete in C auf dem Desktop 80 und im Touchprofil 36 Abweichungen. In B waren es 0 und 49. Diese Angaben zählen wiederholte Meldungen, keine verschiedenen Orte. Die Ursache bleibt offen.

## Bildvergleich mit B

Zehn von 19 Bildpaaren waren in jedem RGB-Kanal identisch. Dazu gehörten alle sechs Touchaufnahmen, zwei Edge-Aufnahmen, die Gaststätte Zur letzten Instanz und die frontale Ansicht der DZ Bank. Bei den übrigen drei Edge-Aufnahmen änderten sich jeweils zehn Pixel im oberen Bedienbereich um höchstens drei Tonwerte je Kanal. Die Desktop-Aufnahmen hatten 1.280 × 800 Pixel, die Touchaufnahmen 393 × 852 Pixel.

Die sechs übrigen WebKit-Aufnahmen vom Desktop entstanden in beiden Fassungen während des Nachladens. Die Zahl der verfügbaren Stadtteile konnte dabei voneinander abweichen. Die Tabelle zählt jeden Pixel mit mindestens einem geänderten RGB-Kanal. Das Spitzen-Signal-Rausch-Verhältnis (PSNR) bezieht sich auf den mittleren quadratischen Fehler aller RGB-Kanäle bei einem Höchstwert von 255.

| Desktop-WebKit | Abweichende Pixel | Anteil | PSNR |
|---|---:|---:|---:|
| Spielplatz beim Start | 8.862 | 0,865 % | 44,33 dB |
| Spielplatz nach Zoom | 8.737 | 0,853 % | 43,87 dB |
| Pergamonmuseum | 50.332 | 4,915 % | 52,31 dB |
| Altes Kuppelkreuz | 8.737 | 0,853 % | 30,42 dB |
| US-Botschaft | 3.114 | 0,304 % | 42,05 dB |
| DZ Bank von Westen | 4.556 | 0,445 % | 38,83 dB |

Beim Pergamonmuseum betrug die höchste Änderung je Kanal acht Tonwerte. Bei der westlichen Ansicht der DZ Bank lagen alle Abweichungen ab Bildspalte 928 auf der Straßenseite. Die frontale Kamera behielt das Ziel `[511, 19, 455]` und den Bildwinkel von 47 Grad. Die reguläre Neigungsgrenze von 87 Grad zur Senkrechten verschob die angeforderte Position `[515, 12, 499]` in beiden Fassungen auf etwa `[515.044, 21.341, 499.488]`.

Zur Kontrolle der dunklen Straßenlinien wurden die vorhandenen Bordsteinkanten aus der unveränderten Datei `restoredRoadSurfaces-v376-mJsMxulH.bin` mit den Geländehöhen der Szene in die beiden Kamerabilder projiziert. Bei der US-Botschaft lagen 242 von 248 stark verdunkelten Pixeln höchstens 1,5 Pixel von diesen Kanten entfernt, beim Blick von Westen 907 von 916. Als stark verdunkelt zählten Pixel, deren drei Farbkanäle gegenüber B jeweils um mehr als 45 Tonwerte abnahmen. Die vorhandenen Kanten erklären damit den Großteil dieser dunklen Linien. Das Verfahren prüft keine vollständige Übereinstimmung der fertig geladenen Straße.

## Lokaler Start und Grenzen

Das [GitHub-ZIP von C](https://github.com/Klotzkette/isometric-berlin/archive/1b51cb75d44682a361a3b3d6ba05361c360f3570.zip) ließ sich ohne Anmeldung herunterladen. Alle 11.664 Dateien einschließlich `.nojekyll` stimmten bytegenau mit dem Git-Stand überein. Der Download hatte im Test 762.101.179 Byte und der entpackte Inhalt 933.344.079 Byte. GitHub kann die äußere ZIP-Komprimierung später ändern. Der lokale Start mit `serve-local.py` und alle 14 geprüften Bereichsabrufe gelangen. Der Code von `OPEN-3D-WINDOWS.bat` wurde kontrolliert. Der Windows-Test startete den Python-Server direkt.

Die Profile liefen auf virtuellen Maschinen mit automatisierter Browsersteuerung. Ein physisches iPhone, ein typischer privater Laptop, die Dauerbelastung und die öffentliche GitHub-Pages-Auslieferung wurden in diesen drei Läufen nicht geprüft. Einzelne Bildschirmaufnahmen können Flackern, Nachladen oder Verzögerungen zwischen den Aufnahmen nicht ausschließen. Der Funktionslauf allein erlaubt keine Freigabeentscheidung über Fernaufbau oder Geschwindigkeit.
