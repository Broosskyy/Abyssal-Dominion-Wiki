#!/usr/bin/env python3
"""Abyssal Dominion LOCAL development server. Not a production MMO backend.
Two separate realms: global:8765 and test:8766, bound to 127.0.0.1.
Needs: pip install "websockets>=14,<18"
Set ABYSSAL_DEV_SECRET (>=24 characters) before using.
"""
import argparse
import asyncio
import base64
import collections
import hashlib
import hmac
import json
import math
import os
import secrets
import time
from dataclasses import dataclass, field
from websockets.asyncio.server import serve

PORTS = {"global": 8765, "test": 8766}
WIDTH, HEIGHT = 2000, 1200
CHANNELS = {"global", "map", "guild", "party", "whisper", "admin"}
SECRET = os.getenv("ABYSSAL_DEV_SECRET", "")
REALMS = {r: {} for r in PORTS}
HISTORY = {r: collections.deque(maxlen=60) for r in PORTS}

def encode(raw):
    return base64.urlsafe_b64encode(raw).decode("ascii").rstrip("=")

def decode(val):
    return base64.urlsafe_b64decode(val + "=" * (-len(val) % 4))

def sign(payload):
    raw = json.dumps(payload, separators=(",", ":"), sort_keys=True).encode()
    return encode(raw) + "." + encode(hmac.new(SECRET.encode(), raw, hashlib.sha256).digest())

def verify(token, realm):
    try:
        body, sig = token.split(".", 1)
        raw = decode(body)
        expected = hmac.new(SECRET.encode(), raw, hashlib.sha256).digest()
        if not hmac.compare_digest(decode(sig), expected):
            return None
        data = json.loads(raw)
        if data["realm"] != realm or not 0 < data["exp"] - time.time() < 3601:
            return None
        if not isinstance(data.get("name"), str) or not 1 <= len(data["name"]) <= 24:
            return None
        if data.get("role") not in {"player", "admin"}:
            return None
        return data
    except (ValueError, KeyError, TypeError, json.JSONDecodeError):
        return None

@dataclass
class Player:
    socket: object
    name: str
    role: str
    uid: str
    guild: str = ""
    party: str = ""
    x: float = 1000
    y: float = 600
    tx: float = 1000
    ty: float = 600
    last_messages: collections.deque = field(default_factory=lambda: collections.deque(maxlen=8))

    def state(self):
        return {"id": self.uid, "name": self.name, "x": int(self.x),
                "y": int(self.y), "role": self.role}

def event(kind, **kwargs):
    return json.dumps({"type": kind, **kwargs}, ensure_ascii=False, separators=(",", ":"))

async def send(ws, kind, **kwargs):
    await ws.send(event(kind, **kwargs))

async def broadcast(realm, kind, recipients=None, **kwargs):
    pool = list(recipients) if recipients is not None else list(REALMS[realm])
    if pool:
        await asyncio.gather(*(ws.send(event(kind, **kwargs)) for ws in pool),
                             return_exceptions=True)

async def handle(ws, realm):
    players = REALMS[realm]
    player = None
    try:
        first = json.loads(await asyncio.wait_for(ws.recv(), timeout=8))
        if first.get("type") != "auth":
            await ws.close(1008, "auth required"); return
        claim = verify(str(first.get("token", "")), realm)
        if not claim:
            await ws.close(1008, "invalid or expired realm token"); return
        if any(p.name.casefold() == claim["name"].casefold() for p in players.values()):
            await ws.close(1008, "name already online"); return
        uid = secrets.token_hex(8)
        player = Player(ws, claim["name"], claim["role"], uid,
                        str(claim.get("guild") or "")[:24],
                        str(claim.get("party") or "")[:24])
        players[ws] = player
        await send(ws, "welcome", id=uid, realm=realm, name=player.name,
                   role=player.role, message="Lokaler Test: keine persistenten Spielstände")
        await send(ws, "history", messages=list(HISTORY[realm]))
        await broadcast(realm, "join", name=player.name, online=len(players))
        async for raw in ws:
            if not isinstance(raw, str) or len(raw) > 2500:
                await send(ws, "error", reason="message too large"); continue
            try:
                data = json.loads(raw)
            except (ValueError, TypeError):
                await send(ws, "error", reason="invalid JSON"); continue
            kind = data.get("type")
            if kind == "move_intent":
                try:
                    x, y = float(data.get("x")), float(data.get("y"))
                    if not math.isfinite(x) or not math.isfinite(y):
                        raise ValueError()
                    player.tx = max(0, min(WIDTH, x))
                    player.ty = max(0, min(HEIGHT, y))
                except (ValueError, TypeError):
                    await send(ws, "error", reason="invalid coordinates")
            elif kind == "chat":
                body = data.get("body", "")
                ch = data.get("channel", "global")
                if not isinstance(body, str) or not 1 <= len(body.strip()) <= 350 or ch not in CHANNELS:
                    await send(ws, "error", reason="invalid chat"); continue
                now = time.monotonic()
                player.last_messages.append(now)
                if len(player.last_messages) >= 5 and now - player.last_messages[-5] < 10:
                    await send(ws, "error", reason="chat rate limit"); continue
                if ch == "admin" and player.role != "admin":
                    await send(ws, "error", reason="admin permission required"); continue
                if ch == "guild" and not player.guild or ch == "party" and not player.party:
                    await send(ws, "error", reason="not in this group"); continue
                if ch == "whisper":
                    target = str(data.get("target", "")).casefold()
                    dest = [s for s, p in players.items() if p.name.casefold() == target]
                    recipients = set(dest + [ws])
                    if not dest:
                        await send(ws, "error", reason="player not online"); continue
                elif ch == "guild":
                    recipients = {s for s, p in players.items() if p.guild == player.guild}
                elif ch == "party":
                    recipients = {s for s, p in players.items() if p.party == player.party}
                elif ch == "admin":
                    recipients = {s for s, p in players.items() if p.role == "admin"}
                else:
                    recipients = set(players)
                payload = {"channel": ch, "sender": player.name,
                           "body": body.strip(), "at": int(time.time())}
                if ch in {"global", "map"}:
                    HISTORY[realm].append(payload)
                await broadcast(realm, "chat", recipients=recipients, **payload)
            elif kind == "test_event":
                if realm != "test" or player.role != "admin":
                    await send(ws, "error", reason="test-admin only"); continue
                await broadcast(realm, "test_event",
                                event=str(data.get("event", "spawn"))[:40],
                                npc=str(data.get("npc", "Test-NPC"))[:40])
            else:
                await send(ws, "error", reason="unknown command")
    except Exception as e:
        print("closed", realm, type(e).__name__)
    finally:
        if player and players.get(ws) is player:
            players.pop(ws, None)
            await broadcast(realm, "leave", online=len(players))

async def tick(realm):
    while True:
        for p in list(REALMS[realm].values()):
            dx, dy = p.tx - p.x, p.ty - p.y
            distance = math.hypot(dx, dy)
            if distance > 0.1:
                delta = min(distance, 8)
                p.x += dx / distance * delta
                p.y += dy / distance * delta
        await broadcast(realm, "state",
                        players=[p.state() for p in REALMS[realm].values()])
        await asyncio.sleep(.1)

async def main():
    async def global_handler(ws): await handle(ws, "global")
    async def test_handler(ws): await handle(ws, "test")
    async with serve(global_handler, "127.0.0.1", 8765, max_size=4096),                serve(test_handler, "127.0.0.1", 8766, max_size=4096):
        print("LOCAL ONLY: Global ws://127.0.0.1:8765; Test ws://127.0.0.1:8766")
        await asyncio.gather(tick("global"), tick("test"))

if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("command", choices=["serve", "mint"])
    p.add_argument("--realm", choices=tuple(PORTS), default="test")
    p.add_argument("--name", default="CaptainTest")
    p.add_argument("--role", choices=["player", "admin"], default="player")
    p.add_argument("--guild", default="")
    p.add_argument("--party", default="")
    args = p.parse_args()
    if len(SECRET) < 24:
        p.error("ABYSSAL_DEV_SECRET must be >=24 chars; set it in environment")
    if args.command == "mint":
        if not 1 <= len(args.name) <= 24:
            p.error("name must have 1–24 characters")
        print(sign({"realm": args.realm, "name": args.name, "role": args.role,
                    "guild": args.guild, "party": args.party,
                    "exp": int(time.time()) + 900}))
    else:
        asyncio.run(main())
