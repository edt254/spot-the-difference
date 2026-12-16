# Double Take — Spot-the-Difference Atelier

A spot-the-difference game with six hand-illustrated pictures, each painted
twice by the same code: once as the original, once as its twin with a few
quiet changes. Find them all.

## The pictures

Difficulty climbs one step per picture: more differences, and subtler
ones — from big colour swaps down to a missing crater and a candle flame.

1. **Sunrise Market** (Easy ★☆☆☆☆☆, 5 differences) — a market morning and one escaping balloon.
2. **Harbor at Dusk** (Gentle ★★☆☆☆☆, 6) — lighthouse, sailboat, gulls and a crate of crabs.
3. **The Cozy Bookshop** (Tricky ★★★☆☆☆, 7) — rain, a sleeping shop cat and a clock that lies.
4. **Coral Reef Post Office** (Hard ★★★★☆☆, 8) — a turtle delivering post, an octopus in a sailor hat.
5. **Observatory Hill** (Expert ★★★★★☆, 9) — a rocket, a ringed planet and an owl in a scarf.
6. **Mushroom Forest Tea Party** (Master ★★★★★★, 10) — cake, cherries and a fox who dresses for tea.

45 differences in all. Par time and tap generosity tighten as you go;
stars are kept per picture.

## How to play

- Click either picture where the two disagree. Found differences get a
  numbered ring on both panels; the counter shows how many still hide.
- **Hint** (or `H`) pulses golden rings around one unfound difference,
  three per picture, at a small score cost.
- Wrong taps cost 25 points and break your combo; finds ring higher as
  the combo climbs. Beat par time for a bonus.
- Keyboard lens: arrow keys move a magnifier mirrored on both panels,
  `Enter` marks the spot. `P` pauses, `R` restarts, `1`–`6` jump levels.
- Deep links work too: `?level=reef&found=3` opens mid-hunt.

## Running it

The game is static files with no build step and no network requests.
Serve the `game/` folder with any static server and open `index.html`:

```sh
python3 -m http.server 8080 --directory game
# then visit http://localhost:8080
```

Every scene is procedural canvas art (`game/src/scenes-*.js`) drawn with a
shared helper kit, so both panels animate in sync — waves, balloons,
bubbles and butterflies move identically, and only the differences differ.
Sound is synthesised with WebAudio; there are no audio or image assets.

## Layout

- `game/index.html`, `game/styles.css` — the atelier frame and HUD.
- `game/src/main.js` — game flow: hunt, mark, hint, score, celebrate.
- `game/src/levels.js` — the six pictures and where each difference hides.
- `game/src/scenes-*.js` — the illustrated scenes, two per file.
- `game/src/draw-helpers.js` — shared drawing primitives.
- `game/src/audio.js` — synthesised chimes.
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — real renders of the game in a browser.

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/edt254/spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/edt254/spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
