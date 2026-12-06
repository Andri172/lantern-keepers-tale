# The Lantern Keeper's Tale

[![best point and click game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Andri172/lantern-keepers-tale/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Andri172/lantern-keepers-tale/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A short, original point-and-click adventure. You are the new keeper of a
cliff lighthouse, and the great lamp is dark with a storm coming in. Old
Maren, the keeper before you, is waiting by her cottage — talk to her, and
she will tell you what the lamp needs.

## How to play

- **Click** a hotspot to look at it, talk to someone, or pick something up.
  Hovering shows a glowing outline and a label.
- **Click an object in your pack** (the strip at the bottom) to hold it, then
  click a hotspot to use it there.
- **The puzzle:** the lamp needs oil first, then a spark. The oil can is on
  Maren's workbench; a flint stone hides in the old rowboat. Pour the oil
  into the lamp, strike the flint on it, and the light comes back.
- **Keyboard:** number keys 1–5 use the hotspots, Tab cycles them, Space or
  Esc closes dialogue, Enter restarts after you win.
- **Sounds:** small bleeps made in code with WebAudio; nothing is downloaded.

## Running it

Serve `game/` with any static server, for example from this folder:

```
node serve.ts
```

then open http://localhost:8080 — no build step, no network requests, all
art is drawn in code on a canvas.

## Files

- `game/index.html` — the page; loads the modules under `game/src/`
- `game/src/main.js` — game loop, wiring, screenshot states, win screen
- `game/src/scene.js` — the painted cliff: sky, sea, lighthouse, cottage, Maren
- `game/src/puzzles.js` — story state, the oil-then-spark puzzle, Maren's memory
- `game/src/dialogue.js` — the dialogue box and narration line
- `game/src/inventory.js` — the pack strip at the bottom
- `game/src/input.js` — mouse, keyboard and hotspot hit-testing
- `game/src/audio.js` — WebAudio bleeps, generated in code
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json`
- `screenshots/` — real renders of the game in a browser

Entry for the make.fun bounty **best-point-and-click-game-20261206-2000**.
