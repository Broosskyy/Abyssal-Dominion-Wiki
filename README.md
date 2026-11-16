# Seafight Classic & Battle of Sea – Referenzwiki

Diese Wiki ist **in erster Linie ein dokumentiertes Referenzarchiv zu den originalen Spielen** und kein eigenständiges Abyssal-Dominion-Artbook.

**[▶ Referenzwiki (GitHub Pages)](https://broosskyy.github.io/Abyssal-Dominion-Wiki/)**

## Schwerpunkt
- **Seafight Classic (2006–2014):** Munition, Kanonen, Harpunen, Preise, Kampfwerte, Schiffsdesigns, NPCs, Monster, Inseln, Gildentürme, Talente, Kastelle, Decks, Kessel, Events und historische Spielmechanik.
- **Battle of Sea:** Gameplay, Menüs, Schiffsdesigns, Kanonen, Projektilflug, Spezialmunition, Treffer- und Einschlageffekte, Änderungen und Update-Historie.
- **Originalbilder und Videos:** Extern verlinkte Aufnahmen mit Herkunft, Datierung und Quellenstatus – kein erfundener Ersatz für originale Spielgrafiken.

## Kataloge
- [01 · Munition, Kanonen, Harpunen, Gegenstände](Seafight_Classic_Abyssal_v4/01_items.html)
- [02 · HP, Voodoo, Mannschaft, Talente, Kastelle, Decks](Seafight_Classic_Abyssal_v4/02_systeme.html)
- [03 · NPCs, Monster, Inseln und Türme](Seafight_Classic_Abyssal_v4/03_welt.html)
- [04 · Weitere Spielinhalte und Events](Seafight_Classic_Abyssal_v4/04_inhalte.html)

## Eigene Entwicklungsentwürfe
Das frühere [Abyssal-Entwicklungsarchiv V4](Seafight_Classic_Abyssal_v4/index.html) bleibt erhalten, ist aber strikt **getrennt vom historischen Referenzmaterial**. Eigene Spielgrafiken dürfen nicht als Originalscreenshots oder Originalanimationen ausgegeben werden.

## Quellenstatus
Die historischen Screenshots bleiben den jeweiligen Rechteinhabern zugeordnet und werden über ihre Ursprungsseiten eingebunden oder verlinkt. Nicht mehr verfügbare Fremdbilder werden als fehlend gekennzeichnet. Daten aus nachträglich bearbeiteten FAQs werden nicht ohne Zeitbeleg auf 2006–2014 zurückdatiert.

Nicht offizielles Fan-/Recherchearchiv, keine Zugehörigkeit zu Bigpoint/Seafight oder Battle of Sea.

## Eigenständige Entwicklungstools
- [Munitions- & Effekt-Editor](tools/munition-editor/): 37 Munitionen, 83 Fassungen, 20 Referenzblätter, Salven mit 1/3/6/9/12 Geschossen. Effektarten, Einzelschichten und Stärken konfigurierbar; variantenspezifische Speicherung im Browser. Eigene VFX-Entwürfe, keine historischen Originalanimationen.

- [Editor-Werkstatt](tools/): Loot-/Sammelevent-Editor (11 Vorlagen), Item-Editor (12 Vorlagen), 2D-Schiffsdesign-Editor (9 vorhandene Grafiken), eigene Bildimporte, Farbzonen, Undo/Redo, Browser-Speicherung und JSON-/PNG-/8-Frame-Spritebogen-Export. Der Munitionseditor bietet zusätzlich eine Zeitleiste und vier Phasen-Sprungmarken.

## Export ins Godot-Spiel
Beide Editor-Bereiche bieten jetzt **Spielpakete als ZIP** mit transparenten PNG-Atlanten, Godot-Szene, SpriteFrames, Manifest und editierbarer Quelle. [Importablauf und Grenzen](tools/SPIELASSET_IMPORT.md). Die visuelle Ressource ist damit importierbar; die Zuordnung zu einem konkreten Spielinhalt bleibt ein Integrationsschritt.

## Einheiten und Welt
Die Asset-Werkstatt enthält jetzt acht Bereiche: Loot, Items, Schiffe, NPCs, Monster, normale Inseln, Gildeninseln und Türme. Neue Pakete können `content.json` mit klar gekennzeichneten Entwurfswerten, getrennten Grafik-IDs, deaktivierter Treffer-/Küstengeometrie und Gildeninsel-Bauplätzen enthalten. [Client-/Server-Konzept](tools/CLIENT_SERVER_PLAN.md).
