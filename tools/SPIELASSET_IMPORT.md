# Editor → Spielasset

In beiden Editoren gibt es **„Spielpaket als ZIP herunterladen“**. Die Pakete sind für Godot 4 und den aktiven Projektordner `Abyssal-Dominion-Beta/rebuild/m3052/` vorbereitet.

1. Entwurf gestalten und mit einem Namen speichern.
2. Eindeutige Asset-ID, Framebreite im Spiel und gegebenenfalls Ankerpunkt wählen.
3. Spielpaket herunterladen.
4. ZIP in `rebuild/m3052/` entpacken. Der ZIP-Ordner `assets/editor_exports/<asset-id>/` muss unter der Godot-Projektwurzel landen.
5. Godot den PNG-Import abschließen lassen. Anschließend `asset.tscn` öffnen oder als `PackedScene` instanziieren.
6. Das Asset im Spielcode der gewünschten Waffe, dem Item, dem Loot oder dem Event zuordnen. Vorhandene Spielinhalte werden durch den Export nicht automatisch ersetzt.

## Paketinhalt

| Datei | Zweck |
| --- | --- |
| `icon.png` | Transparente Inventar-/Auswahlgrafik |
| `idle.png` | Loot-, Item- oder Schiffs-Spritebogen |
| `projectile*.png`, `trail*.png`, `muzzle.png`, `impact.png`, `aftermath.png` | Getrennte transparente Munitionsphasen; keine Vorschau-Schiffe und kein Meer |
| `frames.tres` | Godot-SpriteFrames mit den tatsächlichen Framegrößen, FPS und Wiederholungen |
| `asset.tscn` und `asset.gd` | Ladbare Godot-2D-Szene; Phasen über `play_phase()` auswählen |
| `manifest.json` | Asset-ID, Typ, Pfade, Größen, Ankerpunkte, Animationsdauer, aktivierte Phasen und SHA-256-Prüfsummen |
| `editor.json` | Im zugehörigen Wiki-Editor wieder öffnen und weiterbearbeiten |

Die ZIPs sind eigenständig; beim Laden in Godot wird keine Verbindung zur Wiki benötigt. Die Bildimporte werden zusammen mit der fertigen Grafik und dem bearbeitbaren Quellstand exportiert. Gewählte Seltenheitsrahmen, Schatten und Effekte gehören zum Asset. Der Schachbrett-/Meer-Vorschauhintergrund gehört nicht dazu.

## Verwendung in Godot

```gdscript
var asset_scene := load("res://assets/editor_exports/meine-truhe/asset.tscn") as PackedScene
var loot_visual := asset_scene.instantiate()
add_child(loot_visual)
loot_visual.position = Vector2(120, 80)
```

Bei einer Munitionsszene nach deren `_ready()`:

```gdscript
ammo_visual.play_phase(&"projectile")
# Beim Einschlag:
ammo_visual.play_phase(&"impact")
```

Geschoss und Schweif können als zwei Instanzen gleichzeitig dargestellt werden. Die Manifestdaten unter `display.projectile_variants` ordnen bei mehrfarbigen Leuchtkugeln und Geschenken die zusammengehörigen Geschoss- und Schweiffassungen zu. Flugbahn, Trefferlogik, Salvenzahl und Schaden steuert weiterhin das Spiel.

## Grenzen

- Noch kein Live-Upload, Server-Assetregister oder automatisches Einfügen in Loot-Tabellen, Inventar oder Waffenauswahl.
- Schiffspakete enthalten die bearbeitete **einzelne 2D-Ansicht**. Für fahrbare Schiffe im Classic-Modus benötigt das aktive Spiel weitere Richtungsansichten. Der Export erfindet diese Ansichten nicht und erzeugt kein 3D-Modell.
- Spielwerte, Preise und Eventbelohnungen sind keine visuellen Asset-Einstellungen und werden durch diese Pakete nicht verändert.

## Validierung

Geprüft wurden sechs erzeugte Beispielpakete: Loot, Item, Schiff, mehrfarbige Leuchtmunition, Geschenke und Zuckerstangen. ZIP-CRC, SHA-256, PNG-Transparenz und Abmessungen wurden geprüft. Die sechs Szenen und 26 Animationen wurden in Godot 4.6.3 importiert und instanziiert; Framezahlen, FPS, Phasenaktivierung, Icon-Laden und Ankerpunkte wurden kontrolliert. Das ist ein Ressourcentest, kein vollständiger Test im aktuellen APK-Spielablauf.

## Einheiten und Weltobjekte
NPC-, Monster-, Insel-, Gildeninsel- und Turmpakete verwenden denselben Importweg. `content.json` enthält zugehörige Entwurfsdaten; `asset.gd.get_content_definition()` stellt sie zur Verfügung. Treffer- und Kollisionsknoten sind zunächst deaktiviert, damit ein Bildimport keine Spiellogik unbeabsichtigt einschaltet. Inselkonturen und Turmplätze werden mit dem gewählten Anker und der Grafiktransformierung exportiert. Für bewegliche NPC-Schiffe fehlen bei den vorhandenen Einzelbildern weitere Richtungsansichten.
