# Editierbare Inhaltswerte

Alle Angaben sind Entwürfe, werden im Browser gespeichert und beim Godot-ZIP unter `content.json` exportiert. Der laufende Client und Server übernehmen sie noch nicht automatisch.

| Bereich | Werte |
|---|---|
| Kampf | HP, Schild, Rüstung in Prozent, Schaden, Trefferchance in Prozent, Reichweite in Spielpixeln, Nachladezeit in Sekunden, Schadensart, Geschwindigkeit |
| NPCs / Monster | Passiv, Patrouille, Bewachen, Verfolgen oder Boss; Aggro- und Verfolgungsradius in Spielpixeln |
| Spawn | Anzahl und Wiederkehr in Sekunden; 0 deaktiviert die automatische Wiederkehr |
| Belohnungen | Feste Gold-, Perlen- und XP-Belohnungen sowie separate Beutetabellen-ID |
| Items | Stapelgröße, Abklingzeit in Sekunden, Goldpreis |
| Bauwerke | Ausbaukosten in Gold und Reparaturdauer in Sekunden |

Normal-, Elite- und Boss-Wertevorlagen ersetzen nur die angegebenen Kampf- und Belohnungswerte. Es sind Ausgangswerte, keine fertig ausbalancierten Spielklassen. Verhalten und Aggressivität bleiben einzeln einstellbar. Ein Verfolgungsradius kleiner als der Aggro-Radius ist möglich und muss beim Spiel-Balancing bewusst geprüft werden.

Grafiken: Acht neue ausgearbeitete Raster-Assets, jeweils eines pro Bereich. Elf zusätzliche Farb-/Wertevarianten verwenden vorhandene Grundformen. Insgesamt 74 auswählbare Vorlagen einschließlich der früheren einfachen Entwürfe. Die Schaltfläche **Neue Asset-Grafik laden** lädt auch bei alten Browserentwürfen die neue Grafik und lässt bestehende Spielwerte erhalten. Rückgängig stellt den vorherigen Zustand wieder her.

Die neue Gildeninsel hat zehn feste Bauplätze. Die einfache polygonale Küste und Slotpositionen sind als Entwurf auf diese Grafik abgestimmt. Andere Gildeninsel-Entwürfe behalten 6–12 variable Plätze. Die Kollisionsobjekte sind im Godot-Paket weiterhin standardmäßig deaktiviert. Aktivierung, Verhalten, Belohnungen und Eroberung benötigen die jeweilige Spiel-/Serverlogik.
