# Wohnflügel der DZ Bank an der Behrenstraße 73

Vom Denkmal für die ermordeten Juden Europas sieht man östlich der
[US-Botschaft](us-embassy-v412.md) die Wohnseite von Frank Gehrys
[DZ Bank](https://www.berlin.de/sehenswuerdigkeiten/3561052-3558930-dz-bank-ehemals-dg-bank.html).
An der Behrenstraße falten sich helle Steinflächen um die Fenster. Die
Bürofassade am Pariser Platz zeigt ein anderes Raster. Sie bleibt ebenso
erhalten wie die Dachlandschaft, die Nachbarhäuser und die gemeinsamen
Brandwände.

| 1.0.292 · Bestehender Baukörper | 1.0.293 · Wohnfassade |
| --- | --- |
| [![Bisherige Außenwand](screenshots/dz-bank-behrenstrasse-v412.png)](screenshots/dz-bank-behrenstrasse-v412.png) | [![Falten, Erker und Eingänge](screenshots/dz-bank-behrenstrasse-v413.png)](screenshots/dz-bank-behrenstrasse-v413.png) |

Beide Aufnahmen stammen aus WebKit auf macOS. Kamera, Blickziel und Öffnungswinkel sind identisch. Ein Klick öffnet das jeweilige Bild in voller Größe.

[Blick vom Mahnmal in 1.0.292](screenshots/us-behrenstrasse-v412.png) · [Derselbe Blick in 1.0.293](screenshots/us-dz-bank-v413.png) · [Frontalansicht](screenshots/dz-bank-behrenstrasse-v413.png) · [Ansicht von Westen](screenshots/dz-bank-von-westen-v413.png)

![Wohnfassade rechts neben der US-Botschaft im Webviewer](screenshots/us-dz-bank-v413.png)

Die dünne rote Linie in den beiden näheren Bildern gehört zur Karte der Berliner Mauer von 1989. [Kamerapositionen und Prüfung](performance-v413.md#gestaltung-an-der-behrenstraße)

© OpenStreetMap contributors · 3D building models: Geoportal Berlin (dl-de/zero-2-0) · Visual references: Wikimedia Commons/Wikipedia

## Vorbild und Umsetzung

Die beiden Ansichten von 2025 zeigen 13 Fensterachsen, sechs Reihen mit
vorspringenden Fenstern und darüber drei zurückgesetzte Geschosse. Auf den
obersten beiden Ebenen folgen Geländer den vier Falten der Fassade. Am
Straßenniveau liegen der verglaste Eingang und unterschiedlich breite Tore.

- [Gunnar Klack, 13. Dezember 2025, Frontalansicht](https://commons.wikimedia.org/wiki/File:2025-12-13-Behrenstr-Bank-Gehry.jpg)
- [Raimond Spekking, 19. September 2025, Ansicht der Rückseite](https://commons.wikimedia.org/wiki/File:DZ-Bank-Geb%C3%A4ude_am_Pariser_Platz,_Ansicht_R%C3%BCckseite_Behrenstra%C3%9Fe-3868.jpg)

Beide Aufnahmen stehen auf Wikimedia Commons unter
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
Die Einzelbelege stehen in der im Viewer verlinkten Datei
`dzi/regierungsviertel/wikimedia_attribution.json`. Der Viewer lädt keine
Bilddateien dieser Aufnahmen.

Die gezeichnete Fassade folgt den vorhandenen Kanten der Alt-Mitte-Pakete
014 und 030 von X/Z = 490,84 / 457,99 bis 532,37 / 454,53 m. Die Paketgrenze
liegt bei X = 512 m. Im vorhandenen Gebäudemodell steigt eine Dachschräge im
mittleren Teil bis Y = 22,30 m. Ein erster Entwurf mit einem Rücksprung bei
19,78 m verdeckte dort Teile der fünften Fensterreihe. Die ausgeführte Variante
führt diese Reihe vor der Schräge weiter. Ab 22,595 m staffelt sich die
Steinverkleidung nach hinten. Die Blockvariante folgt den tatsächlichen
Zwei-Meter-Stufen der Pakete 017 und 041 in der Minecraft-Geometrie.

Fenstermaße, Farbwahl, Tiefenstaffelung, Brüstungen und Torteilung sind
gestalterische Annäherungen. Bestehende grobe Fensterhinweise bleiben hinter
der neuen Verkleidung erhalten. Die Tore öffnen keine Durchgänge im Bestandsmodell.

## Prüfung und Aufwand

`src/app/tests/dz-bank-south-v413.test.ts` prüft an allen 117 Fenstern die
Sicht beiderseits des Mittelpfostens gegen die Dreiecke der ausgelieferten
Alt-Mitte-Geometrie. In Minecraft vergleicht der Test die Steinverkleidung an
21 Positionen und elf Höhen mit den vorhandenen Wandstufen. Weitere Prüfungen
gelten den Materialien, der Farbpalette, der Ausrichtung und dem Speicherbedarf.

Die neue Fassade verwendet je aktiver Variante einen statischen, texturfreien
Zeichenaufruf pro sichtbarem Farbdurchgang. Touch und Desktop erhalten dieselben
Details. Die Größen umfassen Instanzmatrizen, Farben und die Geometriepuffer
des Einheitswürfels.

| Variante | Instanzen | Byte |
| --- | ---: | ---: |
| Gezeichnet | 1.044 | 79.992 |
| Minecraft | 829 | 63.652 |
