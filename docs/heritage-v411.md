# Berlin vor Ort · Version 1.0.291

[Verzeichnis mit 227 Direktansichten](heritage-views-v411.md) · [Veröffentlichung](https://github.com/Klotzkette/isometric-berlin/releases/tag/v1.0.291)

## Was ist neu?

Am Weinbergspark folgt der blaue Gummibelag sanften Wellen. Die Wölbungen sind auch beim Gehen zu spüren. In der Gipsstraße blickt die Hofkamera jetzt an der Westseite des historischen Schulhauses vorbei auf die vier Stockwerke der Hoffassade. An der Waisenstraße stehen auf beiden Seiten der Gaststätte Reste der mittelalterlichen Stadtmauer. Die Betonwände an der Niederkirchnerstraße, am Nordbahnhof und an den anderen Mauerorten stammen aus einer anderen Epoche.

Im Wedding hatte das Modell den historischen Haupteingang und einen rund 150 Meter entfernten Gebäudeteil verwechselt. Die neue Ansicht zeigt die Platzfassade am Brunnenplatz 1. Das Zentrale Mahngericht bleibt unter seiner eigenen Anschrift Schönstedtstraße 5 erreichbar. An der Liesenstraße steht das frühere Kuppelkreuz des Berliner Doms auf dem Friedhof I der Domgemeinde. Der Französische Friedhof liegt daneben.

| Bereich | Was die Ansicht zeigt | Belege |
| --- | --- | --- |
| Kastanienbaum-Grundschule und Weinbergspark | Hoffassade, ergänzter Dachanschluss, blaue Spielfläche, Schaukeln, Rutsche und Bäume | [Schule und Park](school-v411.md) |
| Brunnenplatz und Liesenstraße | Gericht mit Doppelportal und Giebeln, altes Domkreuz mit Kugel und Ketten | [Orte und Fotos](wedding-v411.md) |
| Museumsinsel | Säulenhalle des Alten Museums, Treppenhalle des Neuen Museums von außen, Freitreppe der Alten Nationalgalerie, Pergamon-Pavillons und Bode-Museum mit Kuppeln | [Fassaden](museums-v411.md) und [Bauteile](museums-v411.json) |
| Waisenstraße | Gaststätte Zur letzten Instanz und zwei Mauerreste mit Feldsteinen und Ziegelausbesserungen | [Standorte](walls-v411.md) |
| Berliner Mauer | Zehn zusätzliche Abschnitte mit insgesamt 558,11 m sowie verfeinerte Betonfelder und offene Bewehrung an der bereits modellierten Mauer beim Gropius Bau | [Verläufe und Auswahl](walls-v411.json) |
| Personendenkmäler | 167 eigene neue Ansichten, 35 vorhandene Büsten und Stelen sowie drei Nahansichten zu Brecht, Goethe und Lessing | [Auswahl und Quellen](people-v411.md) und [Standortliste](../scripts/people-v411.csv) |

Bei den fünf Museen geht es um die Architektur von außen. Am Bode-Museum schieben sich bei flachem Blickwinkel zwei Kapitelle vor einen Teil des Schriftzugs. Die Ansicht des Pergamonaltars bleibt über die bisherige Geste erreichbar.

## 205 Werke im Stadtgebiet

Die Zahl bezieht sich auf unterschiedliche Werke an verschiedenen Kartenpunkten. In ihr stecken 86 zusätzlich modellierte Denkmäler, 80 differenzierte Nachfolger früherer Standardmarkierungen, Moltke am Großen Stern, 20 Büsten und 15 Stelen sowie die drei nachfolgend beschriebenen Dichterdenkmäler. Der Sitzende von Waldemar Grzimek am Platz der Märzrevolution und die Fassung im Weinbergspark liegen an unterschiedlichen Orten. Die Fassung im Weinbergspark ist in der Zahl nicht enthalten. Die Auswahl ist kein vollständiges Berliner Denkmalverzeichnis.

* **Bertolt Brecht am Berliner Ensemble.** Die leere Seite der Bank bleibt offen. Die Farben von Guss, abgeriebenen Schuhspitzen und dunklen Stelen folgen der [Aufnahme und Beschreibung bei Bildhauerei in Berlin](https://bildhauerei-in-berlin.de/bildwerk/bertolt-brecht-denkmal-5412/). Die Bank steht auf einer sechs Meter großen steinernen Drehscheibe. Die Schuhe schneiden jetzt nicht mehr in den Belag. Die Fugen am Rand sind angedeutet. Gedicht und Zitate werden nicht kopiert.
* **Goethe im Tiergarten.** [Fritz Schapers Goethe](https://bildhauerei-in-berlin.de/bildwerk/goethedenkmal-5168/) fasst den Umhang auf der Seite der Schriftrolle. Über der Stütze fällt der Stoff bis zum Fuß herab. Mantel, Schulterkragen, Stirn, Haare und drei Gruppen am runden Sockel haben zusätzliche Konturen. Die niedrige Hecke folgt dem bestehenden Gitter.
* **Lessing im Tiergarten.** Bei [Otto Lessings Standbild](https://bildhauerei-in-berlin.de/bildwerk/lessingdenkmal-4997/) greifen die Finger in das Buch. Die neuen Konturen akzentuieren die Mantelfalten, den Halsbesatz und den geflügelten Genius mit seiner Flammenschale. Der [bestehende Granitsockel](music-lessing-refinement.md) mit den seitlichen Becken bleibt erhalten.

Die drei Nahansichten ergänzen die bisherigen Kameras der 93 Stationen. Die bestehenden Anker, Drehungen und Quellen stehen im [Verzeichnis für den Tiergarten](../src/app/src/TiergartenLiteraryMemorials.ts) und im [Modell des Berliner Ensembles](../src/app/src/BerlinerEnsembleMemorials.ts). Die Figuren sind stilisiert. Wo Maße oder Bildbelege fehlen, sind Höhen, Blickrichtungen und kleine Profile angenähert. Die Modelle enthalten keine kopierten Fotografien. Die beiden Geometrievarianten verwenden dieselben Orte. Die Blockansicht vereinfacht Rundungen in Stufen.

## Darstellung und Prüfung

Die neue Geometrie ist räumlich aufgeteilt. Die meisten Standorte laden ihre eigenen Details erst in der Nähe. Bei einem direkten Einstieg können einzelne Gebäude und Figuren vor der übrigen Innenstadt erscheinen. Sobald das zugehörige vollständige Modell im Bild ist, verschwindet die vorgezogene Fassung. Scheitert die Übergabe, kann die frühe Fassung wieder sichtbar werden. Für bereits geladene Museen entfällt das Einlesen dieser zusätzlichen Hülle.

Der Viewer berechnet die hellen und dunklen Flächen der Figuren beim Aufbau aus den vorhandenen Flächennormalen. Die Farben stehen im vorhandenen Farbpuffer. Es entstehen keine neuen Bildtexturen oder laufenden Lichtberechnungen für diese Schattierung.

Die [Kameratests](../src/app/tests/destination-detail-v411.test.ts) prüfen Adressen, Zielpunkte, Abbruch, Speicherfreigabe und Sichtfelder in Hoch- und Querformat. [Die Übergabetests](../src/app/tests/literary-v411.test.ts) prüfen auch den Rückweg nach einer abgebrochenen Veröffentlichung der Stadtgeometrie. Die [Quellprüfung](../src/app/tests/source-history-v411.test.ts) vergleicht geänderte Dateien mit dem veröffentlichten Git-Stand 1.0.290.

Kartendaten © [OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright), ODbL 1.0, über [Geofabrik](https://download.geofabrik.de/europe/germany/berlin.html). Gebäudemodelle und Landesgrenze stammen aus dem Geoportal Berlin. Die verlinkten Ortsblätter enthalten Datenstände, Lizenzangaben und die jeweils verwendeten Bildreferenzen.
