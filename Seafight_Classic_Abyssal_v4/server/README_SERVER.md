# Abyssal Dominion – lokaler Chat-/Realm-Prototyp

**Kein öffentlicher Live-Server, keine produktive Authentifizierung und keine persistente Datenbank.**
Die zwei Umgebungen sind bewusst getrennt: Global TCP 8765 und Test TCP 8766.
Zwei Chat-Spieler sehen sich nur innerhalb ihrer eigenen Umgebung. 10 Hz Positions-Snapshots, gleiche logische Bewegung bei 2D und 3D.

## Installation (Python 3.11+)
```bash
python -m pip install "websockets>=14,<18"
export ABYSSAL_DEV_SECRET='ein-langes-geheimes-passwort-mindestens-24-zeichen'
python realm_server.py serve
```
Windows PowerShell: `$env:ABYSSAL_DEV_SECRET='ein-langes-geheimes-passwort-mindestens-24-zeichen'`

Im zweiten Terminal Test-Token erzeugen:
```bash
python realm_server.py mint --realm test --name CaptainA
python realm_server.py mint --realm test --name CaptainB
python realm_server.py mint --realm global --name CaptainC
python realm_server.py mint --realm test --name TesterAdmin --role admin
```
Die Token laufen nach 15 Minuten ab. Im Chat-Webprototyp das Reich wählen, Token einfügen und verbinden.
Mit Test-CaptainA und Test-CaptainB ist gegenseitige Anzeige möglich; CaptainC auf Global ist isoliert.
Kanäle: global, map, guild, party, whisper, admin. Guild/Party funktionieren nur mit entsprechenden --guild/--party Werten beim Minten.

**Wichtig:** Server lauscht absichtlich nur auf 127.0.0.1. Bei Browser auf einer HTTPS-Seite ist der Zugriff auf lokalen ws:// je nach Browser-Sicherheitsregeln eingeschränkt. Es gibt keine öffentliche Bereitstellung.
Für echte Multiplayer-Tests müssen sichere WSS-, Login-, Datenbank-, Rate-Limit- und Audit-Systeme umgesetzt werden.

Das Godot-Script `AbyssalRealmClient.gd` ist ein Anschlussbeispiel, keine Integration in den Spiel-Repo-Branch. Der Server rechnet keine Kampfwerte, und er speichert keine Spielstände. Keine Payment- oder Admin-Livefunktionen.
