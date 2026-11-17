# Welt- und Effektwerkstatt

Die Werkstatt unter `tools/asset-werkstatt/` kombiniert Assets, Entwurfswerte und visuelle Zustände. Vier eigene Gildeninseln und fünf Turmstufen liegen in `assets/guild-kit-v2/`. Alle zehn Plätze lassen sich einzeln besetzen oder leeren; Export mit oder ohne eingebrannte Türme.

## Effekte und Zustände

24 Effekttypen: Licht, Puls, Rauch, Feuer, Glut, Fahrwasser, Brandung, Ringe, Nebel, Schnee, Regen, Glühwürmchen, Kanonenblitz, Reparaturlicht, Schadenszahl, Heilzahl, Schild, Explosion, Wassereinschlag, Trümmer, Sinken, Frost, Gift und Blitzbogen. Bis zwölf Ebenen pro Entwurf, unabhängig platzierbar, kopierbar und deaktivierbar. Farbe, Größe, Stärke, Dichte, Richtung, Geschwindigkeit, Vorschautext und Vorder-/Hintergrund sind konfigurierbar.

Ereignisse: normal, beschädigt, kritisch beschädigt, Angriff, Reparatur, Zerstörung, Heilung, Schild, Item. Die HP-Vorschau kann automatisch zwischen normalen, beschädigten, kritischen und zerstörten Zuständen umschalten. Schwellen sind konfigurierbar und werden exportiert. Ohne passenden Effekt bleibt der Zustand optisch unverändert.

## Speichern und Export

Browserentwürfe, Undo/Redo und JSON erhalten Ebenen, Turmstufen und Schwellen. Alte Entwürfe bleiben importierbar. Godot-Pakete enthalten:

- originale Editorquelle und Contentdefinition mit VFX-Konfiguration;
- zusammengesetzte Zustandsanimationen und zusätzliche transparente `vfx_*`-Bögen;
- Pivot, FPS, Schleifen-/Einmalstatus und Texturprüfsummen;
- `asset.tscn`, `frames.tres` und Runtime mit `set_health(current, maximum)` und `show_event(event)`.

Im Spiel werden entweder zusammengesetzte Zustände oder eigene VFX-Overlays verwendet; beides gleichzeitig würde Effekte verdoppeln. Schadens-/Heilzahlen im Spritebogen sind vorgerenderte Vorschautexte. Dynamische Kampfergebnisse muss der Client aus Serverereignissen als Text darstellen. Die VFX-Konfiguration bleibt dafür als bearbeitbare Vorlage erhalten.

Kein automatischer Upload zum Spielserver. HP, Schaden, Kosten, Besitz, Loot und Belohnungen sind Entwurfsdaten; die spätere serverautoritative Integration ist separat erforderlich. Kollisionen sind bewusst deaktiviert und müssen im Spiel geprüft werden. Schiffe bleiben 2D-Einzelansichten; der Editor erfindet keine Fahrtrichtungen oder 3D-Modelle.

## Prüfung

`node tests/world-workshop.cjs` (benötigt `@napi-rs/canvas`) prüft alle Effekte, zehn Plätze auf jeder Insel, offene Einfahrt, HP-Zustände, verschachtelte Speicherung/Undo und Godot-Pakete. Temporäre Ergebnisse: `/tmp/abyssal-workshop-qa` oder `WORKSHOP_TEST_OUTPUT`.

## Schnellstart und Varianten

Acht fertige Effektsets, acht direkte Zustandstests und ein automatischer visueller Kampfablauf sparen wiederholte Konfiguration. Eigene Effektsets können browserlokal gespeichert und separat als JSON importiert/exportiert werden. Grafik und Gameplay-Werte bleiben bei der Übernahme erhalten.

Der Zufallsgenerator variiert abgestimmte Farben, Effektsets und die zehn Turmstufen. Farben, Effekte und Türme sind separat sperrbar. Seed plus Sperren ergibt dasselbe Ergebnis; neue Seeds liefern neue Varianten. Änderungen sind mit einem Undo rückgängig zu machen. Er erzeugt keine neue Geometrie und verändert keine Gameplay-Werte.

Referenz für hilfreiche maritime Zustände: offizielle Seafight-FAQ zu Action Items und Options Overview (Rauch, Reparatur, Schilde, Sinken). Eigene Ausführung ohne Originalassets oder übernommene Live-Werte.
https://board-en.seafight.com/threads/action-items.1824/
https://board-en.seafight.com/threads/options-overview.1858/
