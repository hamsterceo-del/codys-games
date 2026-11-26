# Telegram Game Bot – Sandbox

Falling-Sand-Sandbox im Stil von Sandboxels, als Telegram-Game.

- `docs/index.html` – das Spiel (eine Datei, ohne Abhängigkeiten, gehostet über GitHub Pages aus `/docs`)
- `bot.js` – Bot ohne Dependencies: `/play`, Play-Button, Inline-Modus

## Elemente
Sand, Wasser, Feuer, Holz, Wand, Stein, Lava, Öl, Pflanze, Säure, Eis, Schießpulver, Rauch, Dampf, Radierer.

Reaktionen: Feuer verbrennt Holz/Öl/Pflanzen und lässt Pulver explodieren, Wasser löscht Feuer (→ Dampf),
Lava + Wasser → Stein + Dampf, Eis friert Wasser ein und schmilzt bei Hitze, Pflanzen wachsen in Wasser,
Säure zersetzt fast alles, Dampf kondensiert teilweise wieder zu Wasser.

## Setup
1. @BotFather: Bot anlegen, `/newgame` → Short Name merken, `/setinline` für Teilen in anderen Chats
2. `.env.example` → `.env` kopieren, ausfüllen
3. `node bot.js`
