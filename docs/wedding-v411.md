# Brunnenplatz, Schönstedtstraße und Domfriedhof

## Zwei Standorte des Amtsgerichts Wedding

Beim Abgleich der beiden Berliner Gebäudefamilien fiel eine vertauschte
Zuordnung auf. Die alten internen Schlüssel `wedding` und `wedding-mahn`
bleiben für die gespeicherten Gebäudedaten erhalten. Für die Orientierung
im Viewer gelten die tatsächlichen Fassaden und Zugänge.

| Ziel | Ortsbeleg | Bezugspunkt im Modell (x, z) |
| --- | --- | --- |
| [Amtsgericht Wedding, Brunnenplatz 1](https://service.berlin.de/standort/123226/) | [Gebäude 27100650](https://www.openstreetmap.org/way/27100650), Berliner LoD2 `DEBE01YYK0003t80` mit Namen „Amtsgericht Wedding“ | 364,98 und −3541,95 |
| [Zentrales Mahngericht, Schönstedtstraße 5](https://service.berlin.de/standort/326331/) | [Adress- und Eingangspunkt 427152483](https://www.openstreetmap.org/node/427152483) an der Nordostwand von `DEBE01YYK00041Iw` („Amts- und Finanzgericht“) | 289,04 und −3457,52 |

Der Eintrag [10866947388](https://www.openstreetmap.org/node/10866947388)
führt auch „Zentrales Mahngericht“ als Alternativnamen des Hauptgerichts.
Für den zweiten Eingang ist der Adresspunkt an der Schönstedtstraße
aussagekräftiger. Er liegt direkt auf der Strecke von (258,127 / −3489,446)
bis (294,446 / −3451,939) des erhaltenen Gebäudes. Die Schrift am
Mahngericht dient der Orientierung.

Das historische Hauptportal öffnet sich nach Südosten. Die gerichtete
Fassadenachse im Modell läuft mit (0,718 / −0,696) von Südwest nach
Nordost. Das Landesdenkmalamt beschreibt den
[Gerichtsbau unter der Nummer 09030361](https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09030361).
Das Modell übernimmt das Maßwerk und die beiden Portalbögen aus
[V333](wedding-court-v333.md) an die neue Position. Die Fensterreihen am
früheren Ort sind wieder durchgängig. Der Katalog behält auch nach dem
Nachladen beide verschiedenen Ziele.

Die etwa 119 Meter breite Platzseite ist nach ihren unterschiedlich tiefen
Wandabschnitten aufgebaut. In lokalen Metern liegen die Flügel knapp
5,9 Meter hinter der Mitte, die beiden äußeren Giebelfronten etwa
4 Meter davor. Zwei kleine kupfergrüne Spitzen fassen den Mittelbau
ein. Größere Türme stehen an den Übergängen zu den äußeren Flügeln.
Die abgestuften Giebel, Durchbrüche, Fensterteilungen, Figur am
Mittelpfeiler und roten Dächer sind nach
[Gesamtansicht](https://commons.wikimedia.org/wiki/File:Amtsgericht_Wedding.jpg)
und [Portalansicht](https://commons.wikimedia.org/wiki/File:Amtsgericht_Berlin-Wedding.jpg)
modelliert. Die Zierformen, Farbwerte, Fensterachsen und Höhen der
Dachaufbauten sind gestalterische Annäherungen. Das Modell ergänzt die
Straßenfront auf den vorhandenen Baukörpern. Die Innenhöfe und
Kollisionsflächen der beiden Bestandsgebäude bleiben erhalten.

## Das abgenommene goldene Kuppelkreuz

Das alte Kreuz steht auf dem [Friedhof I der Domgemeinde](https://www.openstreetmap.org/way/25193760)
an der Liesenstraße. Der [Kreuzpunkt 4770002459](https://www.openstreetmap.org/node/4770002459)
bei 52,5380145° N und 13,3766460° E liegt innerhalb der Friedhofsfläche
und etwa 20 Meter außerhalb des benachbarten
[Französisch-Reformierten Friedhofs II](https://www.openstreetmap.org/way/25200555).
Die Zuordnung stützt sich außerdem auf die Beschreibungen der
[Liesenstraße](https://de.wikipedia.org/wiki/Liesenstra%C3%9Fe_(Berlin))
und des [Berliner Doms](https://de.wikipedia.org/wiki/Berliner_Dom#Kuppelkreuz).

Die [Aufnahme vom 6. April 2009](https://de.wikipedia.org/wiki/Datei:Domkreuz_im_Friedhof_Liesenstra%C3%9Fe.jpg)
zeigt die Aufstellung auf dem Rasen. Hierzu gehören ein quadratischer
Sockel, vier Pfosten mit durchhängenden Ketten, die dunkle Schaftstütze,
die Goldkugel und das beidseitige Pyramidenrelief. Die ehemalige
Laternenbekrönung auf dem Dom war als Ganzes erheblich höher. Die
heute ausgestellte Form ist nach Fotoproportionen auf rund 8,2 Meter
einschließlich Sockel geschätzt. Die aktuelle Domspitze bleibt erhalten.

## Quellen und Prüfung

- [Geoportal Berlin, 3D-Gebäudemodelle LoD2](https://gdi.berlin.de/data/a_lod2/atom/LoD2_389_5823.zip),
  Kachel 389/5823, Datei `LoD2_33_389_5823_1_BE.xml`, Stand März 2026,
  SHA-256 `3d181853fc865b7aa37936430400c6555676bbe62a7fb9ffd827280a7ceb8131`.
- © [OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright),
  ODbL 1.0, [Geofabrik Berlin](https://download.geofabrik.de/europe/germany/berlin.html),
  SHA-256 `057aba02231af8fb9281ac388ca59525bdab1fdb228b16559f50c033842db7c1`.
  Aus EPSG:25833 folgen x = Ostwert − 389500 und z = 5820000 − Nordwert.
  Das Kreuz sitzt bei (400,639 / −2118,641) auf dem Geländeniveau 5,20
  des ausgelieferten Geländerasters. Die Bilder dienen als Referenz.
  Der Viewer enthält keine Fototexturen dieser Quellen.

Die neuen Ortsgruppen werden separat nachgeladen. Je Standort entstehen
zwei lokale Zeichenaufrufe in der gezeichneten Ansicht und einer in der
Blockansicht. Die erfassten Geometriepuffer für den Brunnenplatz belegen
500.928 beziehungsweise 1.293.176 Byte. Beim Kreuz sind es 88.168
beziehungsweise 20.404 Byte. Die Zahlen beziehen sich auf die neuen
Gruppen und schließen die bestehende Stadt und Browserkosten aus.

Die Tests in `src/app/tests/wedding-v411.test.ts` prüfen Adressziele,
Ortsgrenzen, Abbruch, Puffer, Beleuchtungsmaterialien, die
Sockelkollision und das Freigeben der Geometrie. Die drei neuen
Ortsansichten wurden isoliert in Chromium mit WebGL in beiden
Geometrievarianten geprüft.
