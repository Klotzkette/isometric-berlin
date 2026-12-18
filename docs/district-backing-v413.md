# Speicher der geladenen Stadtteile · 1.0.293

Beim Nachladen speichert der Viewer eine komprimierte Kopie fertiger Geometrie im Arbeitsspeicher. Wenn der Grafiktreiber die Daten erneut braucht, stellt der Viewer die ursprünglichen Bytes wieder her. Die Messung betrifft genau diese beiden Schritte im [Speichermodul](../src/app/src/losslessStaticStorage.ts).

## Engpass und Versuch

Im vorhandenen Chromium-Startprofil von 1.0.291 entfielen von 2.682 ms im synchronen Deflate-Kompressor 1.749 ms auf den Aufbau der nachgeladenen Stadtteile. Bei der Wiederholung der Kamerafahrten aus dem [vorigen Vergleich](performance-v412.md) mit 1.0.292 beanspruchten die gemeinsamen Puffer für Position und Farbe 21,01 von 30,00 Sekunden der beobachteten synchronen Kompressionszeit. Damit entfielen rund 70 % dieser Arbeit auf die 404 Blöcke der beiden Attribute. Die Messung unter Last zählt sechs getrennte Anfahrten zusammen.

**Hypothese.** Bei den wiederkehrenden Koordinaten und Farben kann Deflate schneller arbeiten, wenn gleichartige Bytes und kleine Differenzen beieinanderliegen. Im Vorversuch mit 10 MiB neu aufgeteilter Eingabedaten sank die Größe des komprimierten Ergebnisses von 3.719.999 auf 3.712.147 Byte allein durch die kleinere Hashtabelle, auf 1.246.961 Byte nach der zusätzlichen Sortierung und auf 893.506 Byte mit Differenzen innerhalb jeder Spalte. Die Einzelvarianten wurden für den Hauptversuch zugunsten der vollständigen Umordnung verworfen. Für die Entscheidung zählen die tatsächlichen Puffergrenzen und der vollständige Zyklus aus Packen und Wiederherstellen.

Nur exklusiv gehaltene, statische Puffer mit sechs 16-Bit-Werten pro Punkt werden beim synchronen Komprimieren umgeordnet. Für jeden Block ab 64 KiB werden zwölf Bytefolgen gebildet. Je Folge wird die Differenz zum vorigen Byte modulo 256 gespeichert. Ein Block darf mitten in einem Punkt enden. Der nächste Block beginnt mit eigener Zählung und eigenen Ausgangswerten. Kleinere Restblöcke behalten das alte Verfahren. Das unveränderte Deflate-Verfahren auf Stufe 1 verwendet für die umgeordneten Blöcke eine kleinere Hashtabelle. Die Reihenfolge und der Inhalt der Grafikdaten, die 256-KiB-Blockgrenze, alle Unterbrechungspunkte und die Freigabe nach erfolgreicher Übertragung bleiben erhalten.

## Kontrollierter Vergleich

Je Entfernung wurden an zwei Orten die ersten beiden passenden Puffer der tatsächlich geladenen Stadtteile ausgewählt. Ein Aufwärmpaar und sechs zeitlich abwechselnde Paare liefen pro Entfernung unter Node 24.22.3 mit V8 auf dem gemeinsamen Linux-Testrechner. A ist die [veröffentlichte Ausgangsfassung](https://github.com/Klotzkette/isometric-berlin/blob/v1.0.292/src/app/src/losslessStaticStorage.ts), B die neue Anordnung. Beide erhielten jeweils eine eigene Kopie der identischen Eingabe. Gemessen wurde vom Aufruf von `parkStaticAttribute` bis zum Abschluss der Kompression einschließlich des Freigebens der Originaldaten. Anschließend wurde das Feld `array` erneut gelesen und damit die Wiederherstellung erzwungen. Der byteweise Vergleich erfolgte außerhalb der Messzeit.

| Entfernung | Eingabe in Byte | Komprimieren in ms | Wiederherstellen in ms | Zusammen in ms | Zeitersparnis |
|---|---:|---:|---:|---:|---:|
| Nah | 3.713.952 | 329,78 → 171,23 | 80,84 → 65,95 | 411,59 → 221,39 | 46,2 % |
| Mittel | 4.871.496 | 195,86 → 148,17 | 50,04 → 32,52 | 243,39 → 180,69 | 25,8 % |
| Fern | 5.292.348 | 207,92 → 109,60 | 71,17 → 46,83 | 285,22 → 158,03 | 44,6 % |

**Entscheidung.** Die Änderung bleibt erhalten. Der Median der Gesamtzeit sank in allen drei Entfernungen um mehr als die vorgegebenen 3 %. In 17 von 18 Paaren war B schneller. Die Einzelschritte und die Gesamtzeit haben jeweils ihren eigenen Median. Die Last des Testrechners schwankte erheblich, insbesondere im ersten mittleren Durchlauf. Die absoluten Zeiten lassen sich nur innerhalb einer Messreihe vergleichen.

## Speicher und Bildtreue

Zusätzlich wurden die ersten 40 eintreffenden Pakete pro Blickrichtung erfasst. Alle 110 betroffenen Positions- und Farbpuffer aus diesen sechs Messungen durchliefen beide Verfahren. Die Summen enthalten Wiederholungen zwischen den Ansichten.

| Entfernung | Puffer | Originalbytes | Gespeicherte Bytes A | Gespeicherte Bytes B |
|---|---:|---:|---:|---:|
| Nah | 34 | 29.727.024 | 10.993.587 | 3.422.829 |
| Mittel | 37 | 31.274.088 | 11.662.536 | 3.431.730 |
| Fern | 39 | 30.670.212 | 11.333.922 | 3.480.200 |
| Summe | 110 | 91.671.324 | 33.990.045 | 10.334.759 |

Die gespeicherten Nutzdaten dieser Puffer nahmen **69,6 % weniger Platz** ein. Ein unabhängiger Durchgang unter Bun 1.3.10 prüfte für jeden komprimierten Block zusätzlich, dass die zugehörige Speicherzuweisung exakt so lang wie der verwendete Byteausschnitt war. V8 und Bun ergaben dieselben Bytezahlen und Prüfsummen. Beim Packen schafft die kleinere Deflate-Hashtabelle Platz für die Umordnung. Beim Wiederherstellen kommt je Block ein temporärer Puffer von höchstens 256 KiB hinzu. Die Zählung umfasst weder Objektverwaltung noch Treiberspeicher. Aus den Summen folgen keine Aussagen zum gesamten Arbeitsspeicher des Browsers, zur Bildrate oder zur Downloadgröße.

Alle wiederhergestellten Positionen und Farben stimmten bytegenau mit der jeweiligen Eingabe überein. Beide Versionen hielten dieselben 404 Unterbrechungspunkte ein. Die [Tests zu Blockgrenzen und Lebensdauer](../src/app/tests/district-backing-v413.test.ts) prüfen mehrfache Wiederherstellung, spätere Änderungen, Abbruch und Aktualisierung während der Arbeit.

Die [Rohdaten](district-backing-v413.json) nennen die Kameras, die 40 Paketkennungen pro Ansicht, die Eingabeprüfsummen und die Einzelzeiten. `ms` steht für Kompression, `upload` für die CPU-Wiederherstellung vor einer möglichen Übertragung an die Grafik und `total` für ihre Summe. Die Kontrollläufe über sämtliche Puffer dienen der Speicher- und Gleichheitsprüfung. Als nächster Prüfpunkt bleiben große Indexpuffer im unveränderten Verfahren und die Wartezeit des eigentlichen Grafiktreibers.
