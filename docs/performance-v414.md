# Step 10 · Fernaufbau und Bildprüfung 1.0.294 D

**Entscheidung.** Der öffentliche Viewer bleibt auf 1.0.292. Die neue Warteschlange erfüllt die Vorgabe im Einzelversuch und ist im separaten Prüfstand enthalten. Eine verlässlich kürzere Startzeit, gleichmäßigere Bewegung und eine durchgängig gleichwertige Darstellung des gesamten Builds sind bisher nicht belegt. Der Prüfstand wird deshalb weder mit der Hauptfassung zusammengeführt noch als Release veröffentlicht.

- [Beide Startreihenfolgen mit den ersten 30 Sekunden nach dem Aufstieg](browser-order-v414.md)
- [Prüfstand zuerst, Messwerte aller drei Entfernungen](browser-first-v414.md)
- [Öffentliche Fassung zuerst, dieselben Messgrößen](browser-control-v414.md)
- [Wiederholbarkeit der Standbilder](browser-stills-v414.md)

## Was sich beim Aufsteigen ändert

Im **ersten Fernbild** waren in A und D schon alle Stichproben des groben Hintergrunds belegt. Detaillierte Bodenflächen deckten zu diesem Zeitpunkt auf beiden Desktops erst 4,4 Prozent und bei Touch 0,2 Prozent der separaten Fernproben ab. Die neue Reihenfolge setzt nach der anfänglichen Belegung ein. Sofortige volle Detailabdeckung bleibt ein offenes Ziel.

Bei Edge auf Windows Server mit Softwaregrafik stieg der Anteil der entfernten Messpunkte mit detailliertem Gelände nach 30 Sekunden von 22,9 auf 36,4 Prozent bzw. von 17,8 auf 24,1 Prozent. Nach 90 Sekunden waren es 50,0 → 66,5 bzw. 38,5 → 60,2 Prozent. Die erste Zahl gehört jeweils zu A. Die mittlere Bildzeit der Fernkamera änderte sich um +1,68 bzw. −0,25 Prozent. Bei der mittleren Kamera sank sie um 10,46 bzw. 9,12 Prozent. Die absoluten Bildzeiten mit SwiftShader lassen sich nicht auf einen PC mit Hardwarebeschleunigung übertragen. Die Server liefen auf derselben Maschine wie der Browser. Ein möglicher Einfluss von GitHub Pages wurde hier nicht gemessen.

Bei WebKit auf dem Mac verringerte sich die mittlere Bildzeit der Fernkamera in den beiden Testreihen um 0,83 bzw. 18,04 Prozent. Beim simulierten Touchgerät stieg sie in der ersten Reihe von 53,02 auf 73,97 ms (+39,5 %), in der zweiten sank sie von 57,27 auf 55,74 ms (−2,68 %). Der Kaltstart mit Touch dauerte 40,58 → 53,71 bzw. 44,94 → 36,02 s. Der zuerst geprüfte Stand brauchte auf dem Mac in beiden Gruppen länger. Die Reihenfolge und die wechselnde Maschinenlast schränken die Vergleichbarkeit ein.

In **allen acht Paaren** war während der ersten 30 Sekunden nach dem Aufstieg im zeitgewichteten Mittel ein größerer Teil der Fernproben mit Detailflächen abgedeckt. Im Mittel der ersten zehn Sekunden lag D in vier Paaren zurück, darunter in beiden Windows-Läufen. Auch der Zeitpunkt bei genau 30 Sekunden ist gesondert zu betrachten. Bei Touch in der ersten Reihe erreichte A zu diesem Zeitpunkt 100 Prozent und D 98 Prozent. Alle vier Touchfahrten endeten bereits nach rund 36 bis 53 Sekunden mit 100 Prozent. Die Tabelle zum Zeitpunkt 90 Sekunden schreibt diesen letzten Stand fort.

| Plattform | Mittlere Detailabdeckung 0–30 s | Fernbildzeit | Prozessspeicher in der Ferne | Gemeldete Datenmenge in der Fernstufe |
|---|---:|---:|---:|---:|
| Edge | 12,88 → 14,85 % | +0,71 % | −3,67 % | +61,53 % |
| Desktop-WebKit | 19,57 → 27,45 % | −9,84 % | −0,14 % | −15,26 % |
| WebKit mit Touchsimulation | 67,99 → 77,24 % | +16,52 % | −2,08 % | ±0,00 % |

Die Abdeckung mittelt die Anteile der Einzelpaare, die übrigen Spalten gewichten die Verhältnisse beider Startreihenfolgen geometrisch gleich. Die vollständige Browserfahrt misst alle in der jeweiligen Zeitspanne gemeldeten Antworten. Der Einzelversuch am Lader endet dagegen bei einer festen Geländeabdeckung. Die dort gemessene Datenersparnis von 9,5 Prozent lässt sich deshalb nicht auf den gesamten Datenverbrauch des Viewers übertragen.

## Bildqualität und Stabilität

Die Grenze für vergleichbare Standbilder beträgt 0,99 SSIM über das gesamte Bild. Alle ersten Aufnahmen bleiben im Bericht, auch bei unterschiedlichem Ladestand. Nach dem Wechsel in die Ferne können die beiden Ansichten zum selben Zeitpunkt unterschiedliche Gebäude und Geländeabschnitte enthalten. Ein zweiter Abgleich verwendet Objektlisten und Kameraposen, um diesen Effekt einzugrenzen.

Bei 17 der 24 ersten Bildpaare liegt die Übereinstimmung innerhalb der vorab festgelegten Grenze. In sechs Fernaufnahmen unterscheiden sich die geladenen Objektlisten. Bei der siebten Abweichung, WebKit-DA1 nah, sind die regionalen Listen gleich. Allerdings wurden 6.621.974 gegenüber 5.703.806 Dreiecken gezeichnet. Der Unterschied liegt vollständig in den Pixelzeilen 44 bis 127 am oberen Bildrand. D stimmt dort und im vollständigen Bild pixelgenau mit den drei übrigen A-Aufnahmen derselben Mac-Kamera überein. Alle Aufnahmen befanden sich noch im Ladezustand.

Vier ergänzende Fernvergleiche mit gleichen Listen, Kamera und Geländebelegung erreichten mindestens 0,9999848 SSIM. Sie differieren um 22 bis 71 Pixel. Für Edge war kein solcher Zusatzvergleich möglich. Weder eine identische zeitliche Abfolge noch die vollständige Bildgleichheit des fertig geladenen Viewers ist belegt.

Alle acht Vergleiche mit insgesamt 16 Seiten liefen ohne gemeldeten Absturz durch. Die Messung schließt auch bei kleinem Speicherbedarf eine Beendigung durch das Betriebssystem auf einem Mobilgerät nicht aus.

Die Tests erfassen Standbilder und Zeitreihen von Objektgruppen. Die Zeitreihen können verdeckte Bildfehler, kurzzeitiges Flimmern und sprunghafte Wechsel zwischen zwei Aufnahmen nicht ausschließen. Die Aufnahmen zur Leistungsmessung betreffen andere Kameraorte als die absichtlich umgestalteten Modelle. Für diese gibt es eigene Geometrieprüfungen und Ansichten.

## Nächster Messschritt

Der größte gemessene Zeitblock bei der Kamerabewegung liegt außerhalb des direkten Aufrufs des Three.js-Composers. In der fernen Ansicht mit D lagen im ersten Versuch bei Edge 1.056,39 ms zwischen den Aufrufen und 10,69 ms im Aufruf. Auf Desktop-WebKit waren es 58,93 und 77,41 ms dazwischen, gegenüber 13,58 und 16,65 ms darin. In diese Wartezeit können asynchrone Grafikarbeit, CPU-Arbeit im Viewer und die Taktung des Browsers fallen. Als Nächstes sollten Paketübergabe und Wartezeit auf den nächsten Animationsaufruf in der dichten Innenstadt getrennt gemessen werden. Eine Senkung der Renderauflösung, der Sichtweite oder der Objektdichte wurde nicht erprobt.

## Was verglichen wurde

| Stand | Programm | Statisches Paket | Zweck |
|---|---|---|---|
| A · 1.0.292 | [2dcd36b4](https://github.com/Klotzkette/isometric-berlin/commit/2dcd36b493824acfaf204aa8f004673844598113) | [4e3e66b6](https://github.com/Klotzkette/isometric-berlin/commit/4e3e66b67ead1ec0df106d15ee01362df76cabcb) | Öffentliche Referenz |
| C · 1.0.293 | [688c2e38](https://github.com/Klotzkette/isometric-berlin/commit/688c2e38d41bd65a4d33488d0380ee42a1975c1d) | [1b51cb75](https://github.com/Klotzkette/isometric-berlin/commit/1b51cb75d44682a361a3b3d6ba05361c360f3570) | Vorheriger Prüfstand mit den [Änderungen an den Straßenpaketen](roads-v413.md) |
| D · 1.0.294 | [c7d7b59d](https://github.com/Klotzkette/isometric-berlin/commit/c7d7b59dcf242d383a2ba8879923723aa32ba248) | [35faf687](https://github.com/Klotzkette/isometric-berlin/commit/35faf68737ba5085043347aa01c4cbfd01679cfc) | Neuer Prüfstand mit Fernpriorität und neuen Stadtmodellen |

**Einzelmaßnahme im Lader.** Der [Versuch mit 36 Kamerapositionen und Gegenprobe](aufstieg-v414.md) hält den gesamten Quellstand C bis auf die Priorisierung konstant. Bis 75 Prozent der abbildbaren Fernpunkte belegt sind, braucht D bei den zwölf hohen Kameras 25,9 Prozent weniger veröffentlichte Pakete. Im Mittel beider Startreihenfolgen vergehen 7,8 Prozent weniger Zeit, die übertragenen Nutzdaten sinken um 9,5 Prozent. Die erste Fernkachel und der rohe Durchsatz in MB/s verbessern sich dabei nicht. Die Maßnahme erfüllt die Schwelle von drei Prozent für die Arbeit im Lader.

**Gesamtprogramm.** Der Browservergleich nutzt A und D. Er erfasst damit zusätzlich die Unterschiede des vorherigen Prüfstands C sowie die neuen Modellierungen in den [beiden Zoos](zoos-v414.md), am [Europa-Center](europa-v414.md), im [Großen Tiergarten](tiergarten-v414.md) und in [Mitte](mitte-v414.md). Die Ergebnisse dieses Vergleichs messen die gemeinsame Wirkung. Die Kamera im Browsertest deckt nur eine Teilmenge der 36 Einzelansichten ab. Die simulierte Touchansicht auf einem virtuellen Mac hat keinen Aussagewert über die tatsächliche Speichergrenze eines iPhone 16.

## Auslieferung

Die drei Zeilen zu JavaScript geben die Summe der jeweils statisch importierten Module in Byte und in Klammern deren Gzip-Größe an. Die Modulgruppen überschneiden sich. Die Größen beschreiben weder die tatsächliche HTTP-Kompression des Webservers noch alle erst später nachgeladenen Daten.

| Umfang | A | C | D |
|---|---:|---:|---:|
| Startauswahl | 264.721 (86.035) | 264.721 (86.036) | 264.763 (86.045) |
| Ausgewählte 3D-Ansicht | 39.103.908 (25.311.212) | 39.109.549 (25.313.257) | 39.111.314 (25.314.405) |
| Regionalübersicht inklusive gemeinsamem Index | 33.172.190 (24.009.050) | 33.172.756 (24.009.281) | 33.172.798 (24.009.283) |
| Paket entpackt | 933.337.425 | 933.344.079 | 933.422.093 |

Im [Produktionslauf](https://github.com/Klotzkette/isometric-berlin/actions/runs/50768331852/job/156664507939) stimmen 5.350 von 5.443 erzeugten Dateien bytegenau mit C überein. 93 Dateien sind neu oder geändert. 89 frühere Ausgaben wurden entfernt. Alle 1.421 JavaScript-Module sind über relative Importe erreichbar. Die 6.197 vorhandenen regionalen Dateien bleiben gleich. Die anonyme [ZIP-Datei von D](https://github.com/Klotzkette/isometric-berlin/archive/35faf68737ba5085043347aa01c4cbfd01679cfc.zip) enthält einen lokalen Server und Startdateien. Die lokale Prüfung umfasst Start, 14 gezielte Bereichsabrufe und die statischen Importe.

## Korrektheit

Im ersten Durchlauf erkannte die Quellprüfung wegen einer fehlenden `.gitignore` im isolierten Checkout auch installierte Pakete als neue Projektdateien. Der ältere Fassadenvergleich setzte die Ausgabe einer anderen Rechenumgebung voraus und enthielt die frühere Orientierung der Eingangsschrift. Zur Gegenprüfung wurden alle vier betroffenen Geometriefolgen mit den Originalkonstruktoren von [1.0.220](https://github.com/Klotzkette/isometric-berlin/commit/d8cda5eec906a0567584dcc505991fb1468e339b) auf derselben Plattform erzeugt. Die vier alten Folgen stimmen nach Rückprojektion der beschriebenen Korrektur über alle 4.043.235 JSON-Byte überein. Die [Erklärung zur historischen Prüfung](mitte-v414.md) dokumentiert den separaten Test des aktuellen Modells.

In der [Wiederholung](https://github.com/Klotzkette/isometric-berlin/actions/runs/50771017026/job/156673446060) bestanden 78 Tests aus 21 Dateien mit 448.003 Prüfungen. Die gesonderte TypeScript-Prüfung verwendete für 516 große bestehende JSON-Module strukturelle Stichproben. Beide neuen Datenmodule und der Produktionscode wurden vollständig typgeprüft. Der Produktionsbuild verarbeitet die Originaldaten.

71 ergänzende Tests in neun Dateien prüften unter anderem das Warten bei einem Verlust des WebGL-Kontexts, die Wiederaufnahme einer Sitzung, den Umgang mit abgebrochenen Vorababrufen und die bytegleiche Rückkehr ausgelagerter Grafikpuffer. Alle bestanden. Der Test simuliert auch längere Wartezeiten und mehrere aufeinanderfolgende Kontextverluste. Er bildet kein durch Speichermangel vom Betriebssystem beendetes Safari-Fenster nach.

Die inkrementelle Übertragung setzt einen lokal entpackten, unveränderten Stand A oder C voraus. Sie enthält die fehlenden Dateien samt Prüfsummen und einem Python-Werkzeug zum Erzeugen eines separaten Zielordners. Das Testarchiv umfasst 61.010.240 Byte statt der 762.132.726 Byte des vollständigen GitHub-Downloads (−92,0 %). Das entpackte Ergebnis beansprucht in beiden Fällen 933.422.093 Byte. Die Ausgangsfassung bleibt erhalten. Der Abgleich aller 11.667 Git-Dateien und Dateimodi gelang aus beiden Versionen unter Linux im Arbeitsspeicher. Tests auf dem Datenträger umfassten kleine Pakete, falsche Ausgangsstände, abweichende Daten, Verknüpfungen und das Entfernen eines unvollständigen neuen Ordners. Das Werkzeug wurde auf keinem physischen Windows-PC oder Mac ausgeführt.

| Geprüfter Download | SHA-256 |
|---|---|
| Vollständiges GitHub-Archiv vom 21. Dezember 2026 | `ac0226e2ed102460f616c8e3b9faf139e6796c57b02993e1bda0d996018573b8` |
| Berlin-294-Offline-Delta.zip | `3c05a0d4694df0bd89012b71e188c3f875fb386a0bfefd82892c091fc2867164` |

GitHub kann das äußere Archiv zu einem späteren Zeitpunkt erneut komprimieren. Maßgeblich für den Inhalt ist der Vergleich mit dem Git-Baum von 35faf687. Der gesamte anonyme Download wurde gegen diesen Stand geprüft. Der lokale Server bestand auch nach dem Download alle 14 Bereichsabrufe.

## Reproduzierbare Tests

Die Tests für den Quellverlauf benötigen die verlinkten Git-Vorgänger und einen Checkout mit der ursprünglichen `.gitignore`. Die Tests der Modellquellen verwenden zusätzlich die Daten unter `geo_data/regierungsviertel`. Aus dem Verzeichnis `src/app` unter Linux x64 mit Bun 1.3.10 ausführen.

```sh
bun test --isolate --max-concurrency 1 --timeout 120000 \
  tests/*-v414.test.ts tests/source-history-v413.test.ts tests/surrounding-stream-v255.test.ts \
  tests/horizon-plan-v412.test.ts tests/surrounding-view-v379.test.ts tests/gendarmenSecondRowV344.test.ts \
  tests/zoo-animal-shapes-v282.test.ts tests/zoo-animal-scene-v282.test.ts tests/zoo-west-v379.test.ts \
  tests/tierpark-east-v379.test.ts tests/tiergarten-tree-arrival-v379.test.ts tests/wittenberg-quartier-v383.test.ts \
  tests/alexander-recognition-v257.test.ts tests/eastern-fine-detail-v341.test.ts tests/alexander-public-realm.test.ts
bun test --isolate --max-concurrency 1 --timeout 120000 \
  tests/regional-prefetch-v412.test.ts tests/viewer-context-recovery.test.ts tests/viewer-residency.test.ts \
  tests/viewer-session-recovery.test.ts tests/preload-recovery.test.ts tests/scene-gpu-residency-policy.test.ts \
  tests/scene-geometry-gpu-residency.test.ts tests/building-detail-residency.test.ts tests/pedestrian-flight-recovery.test.ts
```
