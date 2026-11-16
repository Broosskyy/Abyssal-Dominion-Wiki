# Werkstatt → Client → Server

Die Werkstatt ist bisher ein lokaler Editor mit Browser-Speicher und Datei-Export. Sie ist noch nicht an einen Spielserver, eine Datenbank oder einen Upload-Endpunkt angeschlossen.

## Bereits vorbereitete Daten

- `manifest.json`: feste Grafik-Asset-ID, Typ, Texturen, Animationen, FPS, Ankerpunkte und Prüfsummen.
- `content.json`: getrennte Inhaltsdefinition mit Grafik-ID, Fraktion, Stufe, HP-/Schadens-/Geschwindigkeitsentwurf, Zielbarkeit, Aggro und Beutetabellen-ID.
- Inseln: Küstenpolygon statt einer pauschalen kreisförmigen Blockade. Gildeninseln behalten die offene Einfahrt.
- Gildeninseln: 6–12 Turmplätze, standardmäßig zehn, mit festen Slot-IDs und lokalen Positionen in Spielpixeln. „Türme in die Grafik einbacken“ lässt sich ausschalten, wenn das Spiel die Türme als separate ausbaubare Objekte darstellen soll. Bei eigenen Insel-Bildimporten wird zunächst ein anpassbarer Kreis als Entwurfs-Trefferfläche verwendet. Die Transformierung berücksichtigt Größe, Spiegelung, Drehung und den gewählten Ankerpunkt.
- Godot-Szenen enthalten vorbereitete, **deaktivierte** Treffer-/Kollisionsknoten. Das Spiel entscheidet beim Einbinden, ob es diese für Auswahl, Treffer oder Kollision aktiviert. Ein dargestellter Turm schießt dadurch noch nicht automatisch.
- `editor.json`: bearbeitbarer Entwurf, der wieder in die Wiki-Werkstatt importiert werden kann. Bisherige gespeicherte Loot-/Item-/Schiffsentwürfe bleiben kompatibel.

Alle Inhaltswerte haben `authoring_status: draft` und `server_validation_required: true`. Sie sind Vorschläge des Editors, keine Freigabe für den Live-Betrieb.

## Sinnvolle spätere Anbindung

1. **Admin-Upload:** Ein berechtigter Admin lädt ein Paket in einen Entwurfsbereich. Der Server prüft Dateitypen, IDs, Manifest, Texturgrößen und Datenwerte.
2. **Getrennte Speicherung:** PNG-/Animationsdateien liegen im Objektspeicher; Inhaltsdefinitionen und Zuordnungen stehen in der Datenbank. Grafikversionen lassen sich dadurch austauschen, ohne Gegnerwerte zu ändern.
3. **Freigabe:** Entwurf → Testserver → freigegebene Version. Der Server erzeugt einen versionierten Inhaltskatalog.
4. **Client:** Browser und App laden nur den freigegebenen Katalog und die passenden Grafiken. Ein Asset darf an mehreren NPC-/Item-/Eventdefinitionen hängen.
5. **Server:** HP, Schaden, Spawns, Beute, Turm-Upgrades und Inselbesitz werden serverseitig entschieden. Clients melden Aktionen, keine verbindlichen Belohnungen oder Werte.
6. **Veröffentlichung:** Der bestehende Update-/Buildweg kann Ressourcen aus dem freigegebenen Katalog übernehmen. Änderungen an Bildern und JSON können später getrennt von Änderungen am Spielcode verteilt werden.

Godot-Ressourcen aus dem ZIP sind für den bestehenden Projekt-/Buildweg gedacht. Ein zukünftiger Live-Asset-Upload sollte Daten und Bilder übernehmen und keinen beliebigen hochgeladenen GDScript-Code ausführen.

## Datenmodell als Ausgangspunkt

| Sammlung | Inhalt |
| --- | --- |
| `visual_assets` | Asset-ID, Revision, Dateien, Prüfsummen, Freigabestatus |
| `entity_definitions` | NPC-/Monster-/Turm-/Inseldefinition und referenzierte Asset-Version |
| `loot_tables` | Beutetabellen und serverseitige Belohnungsregeln |
| `spawn_groups` | Karte, Spawnzone, Anzahl, Zeitplan und referenzierte Inhaltsdefinition |
| `content_releases` | Freigegebener Katalog, Version und Rücksetzpunkt |

Eine API mit SQL-Datenbank und Objektspeicher kann dieses Modell umsetzen. Die Clients sollten dabei die Spiel-API verwenden und keine direkten Schreibrechte auf Kampfdaten oder Belohnungstabellen erhalten.

## Nächste sinnvolle Editoren

- Beutetabellen mit gewichteten Chancen und einer Belohnungsvorschau.
- Spawn-/Eventplanung auf der Seekarte mit Gebieten, Routen und Zeitfenstern.
- Getrennte Animationszustände für Idle, Angriff, Treffer und Tod sowie Richtungsansichten für bewegliche NPC-Schiffe.

Der jetzige Export startet noch keine KI, keine Eroberungslogik und keine Datenbankmigration. Diese Systeme werden beim Einbinden mit den freigegebenen Inhaltsdefinitionen verbunden.
