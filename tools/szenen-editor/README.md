# Visuelle Szenen-Werkstatt

`tools/szenen-editor/` ist der gemeinsame Seekarten- und Szeneneditor. Er verwendet vorhandene eigene Rastergrafiken und importierte Bilder. Er erzeugt keine neuen 3D-Modelle oder KI-Bilder.

## Bedienung

1. Asset links auswählen und auf die Seekarte tippen oder ziehen.
2. Auswählen, verschieben, skalieren, spiegeln, einfärben, drehen und Ebenen ordnen. Shift wählt mehrere Objekte. Raster und Hilfslinien sind separat schaltbar.
3. Gildeninsel auswählen und mit einem Klick zehn separate Turmobjekte auf ihre Bauplätze setzen. Diese folgen Position, Größe und Drehung der Insel. Zum unabhängigen Bearbeiten einen Turm entsperren; dabei wird seine Bindung gelöst.
4. Fertige Effektsets anwenden und Zustände auf der Auswahl testen. Spielwerte und Spawndaten unter den optionalen Einstellungen bearbeiten.
5. Szene speichern oder als JSON sichern. JSON kann wieder importiert werden.
6. Godot-Szene als ZIP exportieren. Die Einzelasset-Werkstatt kann ihre bearbeiteten Grafiken über „In Seekarte einsetzen“ übergeben.

Zufall: Neue Seekarte nach Thema oder Bibliothekskategorie ergänzen; vorhandene Objekte in Auswahl, Kategorie oder gesamter Szene variieren. Größe, Farbe, Position, Drehung und Effekte sind einzeln sperrbar. Gesperrte Objekte bleiben erhalten; Gameplay-Werte bleiben beim Variieren erhalten. Seeds sind reproduzierbar bei gleicher Ausgangsszene und gleichen Sperren. Die Erstverteilung hält anhand der Objektgrößen Abstand; freies Randomisieren von Positionen ist keine Kollisionsprüfung.

## Export

Jede Szene erhält eine eigene stabile ID und eigene Ressourcepfade unter `assets/scenes/<id>/`. Die zugehörigen Asset-Pakete verwenden IDs mit Szenenpräfix; mehrere Szenen überschreiben deshalb nicht gegenseitig ihre Dateien. Erneuter Export derselben Szene ist eine bewusste Aktualisierung.

Enthalten: ladbare Godot-4-Szene, PNG-Texturen und Zustandsanimationen, animierter Wasser-Shader, Szenenquelle, Objektpositionen/-größen/-farben/-rotationen/-ebenen und Entwurfswerte. Zonen werden als deaktivierte Area2D-Trigger angelegt. `set_object_health(id,current,maximum)` ruft vorhandene visuelle HP-Zustände auf.

NPC-KI, Spawnverhalten, Schiffs-Fahrtrichtungen, Kollision, Gildenbesitz, Lootvergabe und serverautoritative Werte müssen im Spiel bewusst angebunden werden. Der Editor verändert keine Live-Spielwelt und keine Datenbank.

## Kapazitäten und Speicherung

Pro Szene bis 80 Objekte und 40 eigene Grafiken. Bis zehn benannte Szenen werden browserlokal gespeichert; bei gleichem Namen wird die vorhandene Fassung aktualisiert. Der verfügbare Browserspeicher kann früher voll sein; dann JSON herunterladen. Import höchstens 30 MB. JSON enthält eigene Bilddaten; offizielle Kataloggrafiken bleiben über stabile Asset-IDs referenziert. Der ZIP-Export enthält die verwendeten Texturen selbst.

## Prüfen

`node tests/scene-workshop.cjs` prüft reproduzierbare Verteilung, Abstände, Sperren, Speicherung/Undo, Turmbindung und Szenenexport. Benötigt `@napi-rs/canvas`; Ausgabe temporär unter `/tmp/abyssal-scene-qa`.
