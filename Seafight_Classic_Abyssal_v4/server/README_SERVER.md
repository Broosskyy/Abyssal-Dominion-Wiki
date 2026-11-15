# Abyssal Dominion Chat und Realm-Architektur

Genau **zwei** Umgebungen: Global (8765) und Test (8766). Isolierte Spielerdaten und Chatverläufe. Kanäle: global, map, guild, party, whisper, admin. Rechte und Moderation gehören auf den Server. Bewegung muss serverseitig identisch sein, unabhängig von 2D/3D-Darstellung.

**Nur Konzept-/UI-Stand in GitHub.** Die ausführbare originale Python-Serverdatei und der Godot-Adapter befinden sich im separat erzeugten V4-ZIP und wurden hier noch nicht übertragen. Kein laufender Internet-Testserver. Für Produktion braucht es Account-Auth, TLS/WSS, autoritative Validierung und Hosting.
