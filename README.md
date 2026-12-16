# 18 Scenes x 8 Differences: Atlas of Small Things Spot-the-Difference, 6 Change Types, 4 Modes, 3 Hints

![Competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![Rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chaidir63/spot-the-difference-game-2-v2/rank.svg)
![Reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chaidir63/spot-the-difference-game-2-v2/reward.svg)

[Competition on make.fun](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

An original illustrated atlas of little worlds, from a lantern market to a Victorian glasshouse. Compare two large pictures and discover eight subtle changes in each. All code and canvas artwork were written fresh for this entry. The game runs completely offline, including directly opening `game/index.html` in desktop Chrome.

## How to play

Click a changed detail in either picture. A successful find marks both pictures with a check ring. Find all eight to collect stars and move to the next scene. A wrong tap breaks your streak and costs five seconds in clocked modes. Tapping an already found detail costs nothing.

Use **H** or the Hint button to pulse a circle around an unfound change on both pictures. Each scene has three hints. **N** advances after completion; **Escape** opens or leaves the chapter map. The picture area also supports keyboard precision: focus it with Tab, move the cursor with arrows (Shift for 2px steps), press Enter to mark, or Space to switch pictures. Sound and motion have separate controls. System reduced-motion preferences are respected.

- **Campaign:** 18 scenes, 180 seconds each, persistent stars. All places are open for exploration. Three stars reward no more than two misses and at most one hint; extra misses or hints each cost one star, down to one.
- **Timed:** 90 seconds per scene. The clock becomes urgent below 30 seconds.
- **Zen:** no timer or time penalties.
- **Daily:** a scene selected deterministically from the UTC calendar date, with 150 seconds. Every scene button in Daily opens today's scene.

The four chapters reduce nominal detail size from 43px to 29px, hue distance from 19° to 9°, and move distance from 7px to 4px, while increasing decoy families from 7 to 17. Hit radii remain generous at 23px to 20px. Changes include missing, added, close hue, small shift, slight resize, and pattern/count.

## Run and build

Node 24 or another Node version with native TypeScript stripping can run the unmodified kit infrastructure:

```sh
node serve.ts
MAKEFUN_OUTPUT_DIR=/tmp/atlas-output node main.ts
```

The server prints its local address. `main.ts` copies `game/` and `screenshots/` and writes `dossier.json` through the unchanged vendored `buildDossier`. The browser game itself requires no build step, packages, fonts, images, or network. MIT LICENSE is preserved from repository initialization.

## Source outline

| File | Responsibility |
| --- | --- |
| `game/scene-catalog.js` | 18 compositions, chapter metrics, seeded decoy placement, 144 difference records |
| `game/difference-engine.js` | Pure hit solver, unfound selection, bounds and overlap validation |
| `game/illustration-tools.js` | Original ink drawing vocabulary and object patterns |
| `game/scene-painter.js` | Distinct scene compositions and deterministic two-panel painting |
| `game/game-state.js` | Finds, misses, hints, clock, modes, daily seed, saved stars |
| `game/hud.js` | HUD, rings, particles, feedback, chapter map, completion |
| `game/audio.js` | Mutable WebAudio oscillator sounds |
| `game/input.js` | Pointer and keyboard input, scaling, screenshot states |
| `game/styles.css`, `game/index.html` | Accessible static interface and responsive fit policy |
| `scripts/validate.cjs` | All-scene data and solver checks |
| `scripts/browser-check.cjs` | Real Chrome gameplay, pixel visibility, screenshots, resize and clock checks |
| `scripts/check-build.cjs` | Offline scan and byte-for-byte output reproducibility |

## Verification and screenshots

```sh
npm ci
npx playwright install chromium  # if a Chrome installation is unavailable
node scripts/validate.cjs
node scripts/browser-check.cjs
node scripts/check-build.cjs
```

`CHROME_PATH` can select a local Chrome executable. On the provided build machine, the browser check uses the installed Chrome with its immutable system domain policy. Tests open the actual game as local files. The script writes four real 1280×720 JPEG renders into `screenshots/`. No screenshot is composited or retouched.

The first image is the glasshouse mid-hunt: three found, five remaining. The others show all 18 chapter nodes and four modes, the Expert ice fair with 27 seconds left, and a completed autumn fair. Deterministic `?shot=cover`, `?shot=map`, `?shot=expert`, and `?shot=complete` parameters freeze the displayed clocks for reproducible capture; normal play uses a live clock.

See `VERIFICATION.md` for measured results.
