# Wilhelmstraße · Prüfung der Fassaden beim Start

[Messpaare und Prüfsummen](wilhelm-measurements-v413.json) · [Wohnhäuser und weitere Straßenfronten](wilhelmstrasse-georg-elser-v325.md)

Beim Start prüft der Viewer wiederholt, ob die Fassaden für die Wohnhäuser am Holocaust-Mahnmal und die weiteren Wilhelmstraßen-Fronten vollständig und unverändert vorliegen. Nur dann darf die neue Fassade die alten Bauteile verdecken. Eine Änderung am Modell, an seinen Quellen oder an der aktuellen Zuordnung muss auch nach dem ersten Aufbau erkannt werden.

## Engpass und Entscheidung

Im Chromium-Profil von 1.0.292 entfielen von 7,323 Sekunden Eigenzeit im Modul `WilhelmStreetFrontsV325Runtime-3ggWa90C.js` rund 4,719 Sekunden auf vier innere Funktionen der Metadatenprüfung. Das sind 64,4 % der Eigenzeit dieses Moduls. Der vollständige Lauf mit Softwaregrafik einschließlich Kamerasprüngen dauerte rund 472 Sekunden. Diese Stichproben erlauben keine direkte Umrechnung in Sekunden beim Start eines bestimmten PCs.

1. Der erste Versuch ersetzte die verschachtelten Aufrufe von `every` durch Schleifen. Varianten mit numerischen Schlüsseln oder getrennter Zählung von Namen und Symbolen brachten über beide Laufzeiten keinen verlässlichen Vorteil. Die Varianten wurden verworfen. Auch das Zusammenlegen nacheinander aufgerufener Modellprüfungen schied vor dem Einbau aus. Dazwischen könnten externe Aufrufe oder Änderungen liegen.
2. Im zweiten Versuch erhielten beide Modelle dieselbe Prüfroutine. Sie speichert Schlüssel, Referenz oder Wert und die Merkmale jeder Eigenschaft in einem einzigen privaten Eintrag. Bei der Kontrolle läuft sie diese Einträge in ihrer bisherigen Reihenfolge ohne innere Rückruffunktion ab. Die Prüfung umfasst 5.261 Objekte mit 20.078 Eigenschaften. Für die gespeicherten Eigenschaftsnachweise entfallen damit 20.078 separate Zweierlisten. Das ist keine Messung der gesamten Speicherersparnis des Viewers.

Entscheidend war eine um mindestens drei Prozent kürzere mediane CPU-Zeit für die Prüfung der Metadaten beider Modelle zusammen. Dieser Versuch erfüllt das Kriterium in beiden Laufzeiten. Der vollständige Modelltest in Bun prüft zusätzlich die Eingabedaten, Geometrie, Materialien und die aktuelle Zugehörigkeit. Die CPU-Zeiten in der Tabelle sind Millisekunden pro Prüfung beider Fassadengruppen zusammen.

| Prüfung | CPU bisher | CPU neu | Ersparnis | Schnellere Paare | Verstrichene Zeit in ms |
|---|---:|---:|---:|---:|---:|
| Metadaten in V8 | 4,882 | 4,652 | 4,7 % | 16/24 | 5,299 → 4,950 |
| Metadaten in JavaScriptCore | 4,299 | 3,232 | 24,8 % | 21/24 | 5,009 → 3,237 |
| Vollständige Prüfung mit geladenen Quelldaten, gezeichnete Fassung | 7,836 | 7,206 | 8,0 % | 16/24 | 20,006 → 18,953 |
| Vollständige Prüfung mit geladenen Quelldaten, Blockansicht | 16,105 | 15,548 | 3,5 % | 12/24 | 23,832 → 22,520 |
| Kontrollfall mit veränderbaren Quelldaten, gezeichnete Fassung | 8,902 | 8,645 | 2,9 % | 13/24 | 9,385 → 9,900 |
| Kontrollfall mit veränderbaren Quelldaten, Blockansicht | 15,578 | 15,120 | 2,9 % | 16/24 | 19,608 → 19,254 |

## Messverfahren und Grenzen

Die Vergleichspaare liefen unter Linux auf demselben Prozessorkern mit wechselnder Reihenfolge, sechs Aufwärmpaaren und 24 gemessenen Paaren. Eine Einzelmessung umfasst sechs Wiederholungen für die Metadaten und vier für das vollständige Modell. Node 24.22.3 misst für V8 die CPU-Zeit des Ausführungsthreads. Bun 1.3.10 misst für JavaScriptCore die Prozesszeit. Die Spalte zur verstrichenen Zeit enthält den Median einschließlich der Wartezeit auf parallel laufende Aufgaben. Die Zeiten sind zwischen den Laufzeiten nur eingeschränkt vergleichbar.

Die Metadaten stammen aus den beiden vollständigen JSON-Profilen. Der vollständige Modelltest lädt die echten Gebäude über `fetchCityPrismsV383` aus der lokalen Datei und überprüft die Herkunft mit `isFetchedCityBuildingList`. Die geladene Gebäudeliste ist wie im Viewer rekursiv eingefroren. Im getrennten Kontrollfall wurde die JSON-Datei direkt eingelesen. Dort muss der Viewer zusätzliche veränderbare Gebäudedaten bei jedem Aufruf erneut prüfen. In diesem Fall blieb die Verbesserung unter 3 % und eine der verstrichenen Zeiten stieg. Bei der geladenen Blockansicht war nur die Hälfte der Einzelpaare schneller. Die Streuung begrenzt die Aussagekraft des kleinen Unterschieds. Der Test misst keine Bildrate und keine Netzwerkzeit.

Bei beiden Fassadengruppen stimmten die SHA-256-Werte der Instanzmatrizen, Farben, Geometrieattribute und Indizes jeweils vor und nach der Umstellung überein. Das wurde in der gezeichneten und der Blockansicht jeweils mit und ohne Touchprofil geprüft. Der Viewer prüft weiterhin bei jedem Aufruf Prototyp, Anzahl der eigenen Eigenschaften einschließlich verdeckter und symbolischer Schlüssel, Eigenschaftenmerkmale und die exakten Werte mit `Object.is`. Unterschiede bei negativem Nullwert bleiben erkennbar. Getter für die jeweils ungenutzte Darstellungsform werden dabei nicht ausgelöst. Es gibt keine zeitliche Zwischenspeicherung einer gültigen Prüfung.

Der nächste messbare Anteil innerhalb dieser Prüfung ist der unveränderte Prüfsummenlauf über die Geometriepuffer. Für dessen zwei Funktionen wurden im Ausgangsprofil rund 1,135 Sekunden Eigenzeit erfasst.
