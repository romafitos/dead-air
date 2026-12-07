# DEAD AIR — every word you say on air, the town remembers

[![bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/romafitos/dead-air/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/romafitos/dead-air/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point-and-click night at WKND 88.1, a tiny radio station on Elm Street. At 2:40 AM the
signal dies. If the station is still silent at the 3:00 sign-off, the licence lapses and the
buyers get the frequency. Juno Vale, the night host, has twenty minutes, a ring of keys and an
empty mug.

**11 rooms · 5 neighbours who remember · 28 items · 31 story puzzles · 5 endings · a dawn finale on Pier 9**

- **Rooms:** Studio B, the hallway, Teo's record vault, the archive annex, the manager's office,
  the basement, the roof, Elm Street, the Owl Diner and the alley behind it.
- **Neighbours who remember:** Rudy the janitor remembers who brought him coffee and who told him
  about Teo's tape; Mags at the diner remembers whether you sat with her or rushed her, the photo
  you showed her and her song playing again; Mrs. Ines on line 2 remembers your promise; Dex,
  calling the payphone from Route 9, remembers his request and being told the licence is safe.
  They all call in after the broadcast.
- **Puzzles come from the story:** the dead transmitter, a blown fuse, a gull nesting on the feed,
  a roof key a retired engineer left with "M.", a tape that knows the safe combination, a cat
  that knows where the spare key sleeps, and a jukebox that has waited since 1979.
- **Four endings:** at 3:00 you choose what goes out on 88.1 — the song, the log, the truth,
  or the licence itself.

## How to play

| Input | Does |
| --- | --- |
| Left click | walk, use, talk, go through a door (the cursor says which) |
| Right click | look |
| Click an item, then a hotspot | use the item there |
| Click an item, then another item | combine them |
| Tab | show every hotspot's name |
| H / Hint | a nudge; press again for the plain answer |
| N | Juno's notebook: jobs left and who remembers what |
| S / L | save / load (also autosaves on every room change) |
| M | sound on/off |

## Layout

```
main.ts                 hand-in program: copies game/ + screenshots/, writes dossier.json
game/index.html         page shell, game/style.css
game/src/main.js        boot and frame loop
game/src/core/          state, action queue, walking, input, rooms, click routing
game/src/scenes/        one file per room: art, hotspots, puzzles
game/src/story/         conversations, hints, endings
game/src/ui/            dialogue, HUD, cursor, notebook, overlays
game/src/art/           palette, drawing helpers, characters, item icons
game/src/audio/radio.js WebAudio hiss and chimes, no audio files
game/src/shots.js       ?shot=1..4 states used for the screenshots
```

Everything is drawn with the canvas 2D API at run time — no images, no network, no build step.
Serve `game/` with any static server (or `node serve.ts`) and open `index.html`.

## License

MIT — see [LICENSE](LICENSE).
