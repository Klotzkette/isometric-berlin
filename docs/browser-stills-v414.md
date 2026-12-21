# Ausschnitt und Wiederholbarkeit der Standbilder

Der Vergleich umfasst die unbeschnittenen RGB-Bilder aus allen abgeschlossenen Paaren. Die Tabelle nennt jede direkte Abweichung unter 0,99 SSIM. Die Koordinaten umfassen alle geänderten Pixel ab der linken oberen Ecke mit dem Ursprung (0, 0). Auch eine einzelne veränderte Farbkomponente zählt. Der SSIM der mittleren Hälfte je Bildachse ist eine Zusatzangabe. Für die Qualitätsgrenze gilt das volle Bild.

| Lauf | Sicht | SSIM voll | SSIM Mitte | Δ Pixel | x und y | Listen gleich | Dreiecke A → D |
|---|---|---:|---:|---:|---|---|---|
| edge-DA1 | Fern | 0,9045463 | 1,0000000 | 117606 | 0–1279, 0–799 | nein | 2540879 → 2377609 |
| webkit-DA1 | Nah | 0,9836427 | 1,0000000 | 9962 | 0–1279, 44–127 | ja | 6621974 → 5703806 |
| webkit-DA1 | Fern | 0,9813009 | 1,0000000 | 19586 | 0–1279, 0–690 | nein | 3584277 → 3766323 |
| webkit-DA2 | Fern | 0,9687631 | 1,0000000 | 40887 | 0–1279, 0–799 | nein | 3366834 → 2851103 |
| edge-AD1 | Fern | 0,8629668 | 0,9993574 | 162925 | 0–1279, 14–799 | nein | 2389037 → 2242828 |
| webkit-AD1 | Fern | 0,9538257 | 1,0000000 | 49606 | 0–1279, 0–692 | nein | 3030643 → 3241882 |
| webkit-AD2 | Fern | 0,9542701 | 1,0000000 | 48839 | 0–1279, 0–738 | nein | 3030643 → 3229858 |

## Nahansicht bei mehreren Wiederholungen

Für denselben Browser, dieselbe Kamera und dieselbe Bildgröße prüft die Tabelle auch die A-Aufnahmen anderer Rechner gegen D. Nur vollständige RGB-Gleichheit fließt in die letzte Spalte ein. Die Hashwerte sind auf 14 Zeichen gekürzt. In der JSON-Datei stehen die vollen Kennungen für alle drei Perspektiven.

| Lauf | A RGB | D RGB | Zustand A → D | Pixelgleiches D mit anderem A |
|---|---|---|---|---|
| edge-DA1 | d5c1125c6ce15f | 598d0d038e5487 | loading → loading | edge-AD1 |
| touch-DA1 | 9bf634ee0fa329 | 9bf634ee0fa329 | loading → loading | touch-AD1 |
| webkit-DA1 | 321ad1c5d2fcde | 90fe8295345b99 | loading → loading | webkit-DA2, webkit-AD1, webkit-AD2 |
| webkit-DA2 | 90fe8295345b99 | 90fe8295345b99 | loading → loading | webkit-AD1, webkit-AD2 |
| edge-AD1 | 598d0d038e5487 | d5c1125c6ce15f | loading → loading | edge-DA1 |
| touch-AD1 | 9bf634ee0fa329 | 9bf634ee0fa329 | loading → loading | touch-DA1 |
| webkit-AD1 | 90fe8295345b99 | 90fe8295345b99 | loading → loading | webkit-DA2, webkit-AD2 |
| webkit-AD2 | 90fe8295345b99 | 90fe8295345b99 | loading → loading | webkit-DA2, webkit-AD1 |

Das Eintreffen weiterer Inhalte kann das Bild verändern. Die erfassten Listen beschreiben die regionalen Gruppen, die gesamte Szenengeometrie kann sich auch bei gleichen Listen unterscheiden. Keine Aufnahme wird nachträglich ersetzt. Die Rohdateien und die direkten Bildvergleiche bleiben vollständig erhalten.

© OpenStreetMap contributors · 3D-Gebäudemodelle des Geoportals Berlin (dl-de/zero-2-0) · [Quellen und Lizenzen](https://github.com/Klotzkette/isometric-berlin/blob/main/NOTICE.md)
