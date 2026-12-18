# Straßenpakete der Version 1.0.293 nachprüfen

Der Versuch vergleicht den Straßenleser von `c56d0d40` mit der überarbeiteten Fassung im Checkout der Version 1.0.293. Das [Messprotokoll](../../roads-data-v413.json) enthält die Referenzwerte für alle 425 Pakete.

Gemessen wurde unter Linux mit Bun 1.3.10. Vor dem Start müssen der Git-Stand `c56d0d40`, die Abhängigkeiten und der Produktionsbuild unter `src/app/dist` verfügbar sein. Im Stammverzeichnis des Repositorys lassen sich bei Bedarf die Abhängigkeiten und der Build vorbereiten.

```sh
(cd src/app && bun install --frozen-lockfile && bun run build)
```

Der kurze Probelauf führt beide Reihenfolgen einmal aus und prüft sämtliche Pakete. Seine Zeitwerte eignen sich nur zur Funktionskontrolle.

```sh
bun docs/replay-v413/roads/replay.ts --quick
```

Für den vollständigen Vergleich vier Aufwärmpaare und 24 Messpaare mit wechselnder Reihenfolge ausführen.

```sh
bun docs/replay-v413/roads/replay.ts
```

Bei beiden Aufrufen kann als letztes Argument ein anderer Build-Ordner mit `assets` und `mesh` angegeben werden. Das Programm liest die beiden früheren Quelldateien mit `git show`, prüft beide Versionen des Workers und des Lesers gegen die hinterlegten Prüfsummen und lädt den alten Leser aus einem temporären Verzeichnis. Die übrigen Module stammen aus der Arbeitskopie. Dazu muss Bun dort symbolische Dateilinks anlegen können.

Die JSON-Ausgabe enthält jeweils die Zeit in Millisekunden pro vollständigem Datenstrom. Die Spalten in `pairs` stehen immer für die frühere und die neue Fassung. Der reine Leseversuch mittelt in jeder Probe 20 Durchläufe, die Dekodierung jeweils einen. Beide beziehen die Daten aus dem Speicher in 64-KiB-Stücken. Bei `medianDeltaPct` werden die beiden Mediane verglichen, bei `pairedMedianPct` die relativen Änderungen pro Paar zusammengefasst. Positive Werte bedeuten kürzere Laufzeiten.

Außerhalb der Zeitmessung überprüft das Programm die Reihenfolge, die Übergabe vor dem nächsten Lesezugriff, Wiederaufnahme und Fehlerfälle. Es erzeugt die Geometrie auf dem ausgelieferten Gelände und vergleicht alle Puffer mit den gespeicherten SHA-256-Werten. Die Materialkennungen werden einmal mit identischem Zufallsstart und einmal nach ihrer Auftretensreihenfolge verglichen. Bei einer Abweichung bricht der Versuch ab. Diese Messung erfasst weder Netzwartezeit noch den Austausch zwischen Browser und Worker oder das Zeichnen auf der GPU.
