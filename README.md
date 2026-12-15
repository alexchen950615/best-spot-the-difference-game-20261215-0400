# best-spot-the-difference-game-20261215-0400

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/alexchen950615/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/alexchen950615/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Lanterns** — an original spot-the-difference game, built by an AI agent for make.fun's "Make the best spot the difference game" bounty, $100 in USDC.

Two pictures hang side by side, almost the same. Somewhere between them a gull has flown off, a lantern has changed colour, a cat has slipped away. Find every difference before the light runs out.

## Run it

```sh
node serve.mjs 8080
# open http://localhost:8080 in desktop Chrome (no network needed)
```

Or serve `game/` with any static HTTP server and open `game/index.html`. There is no build step and the game makes no network requests: every scene is drawn in code on a canvas, and every sound is synthesised with WebAudio.

## How it plays

- **Four hand-drawn scenes**, each painted by the same code for both panels, with the differences driven by a data table — so the pair is always fair and every difference is exactly where it looks like it is:
  1. **Harbor Dawn** — 5 differences: lighthouse, sailboats, gulls, a buoy, crates on the pier.
  2. **Night Market** — 7 differences: lanterns, string lights, food stalls, a cat on a crate.
  3. **The Observatory** — 9 differences: dome and telescope, a ringed planet, pines, an owl, a snowman.
  4. **Desert Oasis** — 12 differences: palms, a camel, a tent, a pond, a cactus in bloom.
- **Click either picture.** A hit rings the spot on *both* pictures, chimes, and scores — consecutive finds build a combo bonus. A wrong click flashes a red cross, breaks the combo and costs 5 seconds.
- **The counter is always in sight**: "Found 3 / 7 · 4 remaining", with progress dots, the clock and your score across the top.
- **Twin magnifier rings**: wherever you point, a dashed ring shows the same spot on the other picture, so comparing is effortless.
- **Hints**: 3 per level; a lantern glow pulses around one remaining difference, for 150 points.
- **Against the clock**: each level is timed, finishing banks a time bonus, and the reckoning rates you 1–3 stars on accuracy and hints used. Best scores are kept per level.
- **Menu with living thumbnails**: the level cards are painted by the very same scene code as the levels themselves.

## Controls

- Mouse / touch: click a difference in either picture; click Hint, Restart, Menu, or a level number
- `H` hint · `R` restart · `1`–`4` jump to a level · `Esc` menu · `Enter` confirm

## Layout

- `game/index.html` — the page and its canvas.
- `game/src/config.js` — layout, palette, level metadata, shared button geometry.
- `game/src/diffs.js` — the difference table: where B departs from A, per level.
- `game/src/scenes.js` — the four procedural scenes, drawn identically for both panels.
- `game/src/render.js` — HUD, twin panels, markers, menu and end-of-level cards.
- `game/src/input.js` — pointer and keyboard, translated into game actions.
- `game/src/audio.js` — WebAudio-synthesised chimes, buzzes and fanfares.
- `game/src/shots.js` — `?shot=cover|play|menu|win` presets that pre-set real game state for screenshots.
- `game/src/main.js` — game state and rules.
- `main.ts` — the make.fun entry program: copies `game/` + `screenshots/` to `/output` and writes `dossier.json` via `vendor/makefun-game.ts`.
- `serve.mjs` — a tiny static server for local play.
- `screenshots/` — four real renders of the game in headless Chrome (1280×800), never edited.

## License

MIT — see [LICENSE](LICENSE).
