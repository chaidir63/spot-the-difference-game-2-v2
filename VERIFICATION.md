# Verification — Atlas of Small Things

Verified in headless desktop Chrome on 16 December 2026. The real static game was opened directly with a local file URL. All screenshots are browser captures.

## Data and difficulty

- 18 scenes × 8 changes = **144 differences**.
- All six types occur in every scene: missing 18, added 18, recolored 36, moved 18, resized 18, pattern/count 36 across the atlas.
- **288** unique center-hit checks passed, covering both panels of all 144 changes.
- **36** panel sets have non-overlapping hit areas; all coordinates and hit circles are inside the 600 × 570 illustration. **0 validation errors**.
- All **18** scenes were solved through the same pure hit resolver used by the game.
- Target diameters: **43 → 38 → 33 → 29px**. Hue shifts: **19 → 15 → 12 → 9°**. Move shifts: **7 → 6 → 5 → 4px**. Decoy counts: **7 → 10 → 13 → 17**, validated for every scene.
- Pixel comparison found all **144 visible changes**, with at least **28 changed pixels** per record.

## Actual browser playtest

- Cover loads with **3 found**, **5 LEFT**, **6 check rings** (three per picture), **01:12**, and a **3 streak**.
- A real pointer click on a known unfound detail changed the found count **3 → 4**.
- A wrong pointer click changed misses **0 → 1** and time **72 → 67 seconds**, with a red X and −5 toast.
- H produced **2 hint rings** and consumed one hint; repeated presses exhausted the **3-hint budget** without going negative.
- Completing a scene opened its result; N started the next scene. Modal keyboard focus stayed on its two actions.
- Zen displayed ∞. Daily selection and return to the hunt displayed the correct date-seeded scene and matching actual canvas pixels.
- The normal live Timed clock advanced by at least one second in 1.1 seconds. Expiry opened a result, and retry restored 90 seconds.
- **18 chapter nodes**, **4 mode controls**, **0 external requests**, **0 browser errors**.
- Fit checks passed at **1280 × 720**, **1920 × 1080**, and **900 × 700**.
- Picture height is **570 / 720 = 79.17%** of the reference frame. The scene fills both panels.
- A canvas PNG captured from the same seed before and after reload was byte-identical.

## Output and offline checks

- Offline scan covered **10 game files**: **0 http/https references**.
- `main.ts` ran twice with two separate `MAKEFUN_OUTPUT_DIR` destinations. All **15 output files** (10 game files, 4 images, and dossier) were byte-identical, verified with SHA-256.
- Final dossier SHA-256: `e27627e3559917c35d6b6e7e733ab7099c6e9682f72c95660d819d5e2e33b276`.
- The kit `main.ts` and `vendor/makefun-game.ts` are unchanged byte-for-byte copies. Repository MIT LICENSE was preserved.

## Screenshots

All four images were visually inspected. They are real 1280 × 720 Chrome renders, with no retouching. The first alphabetically is the mid-game cover.

| Screenshot | Actual dimensions | Bytes |
| --- | --- | ---: |
| `01-glasshouse-cover.jpg` | 1280 × 720 | 173,662 |
| `02-chapter-atlas.jpg` | 1280 × 720 | 162,111 |
| `03-expert-ice-fair.jpg` | 1280 × 720 | 150,418 |
| `04-october-complete.jpg` | 1280 × 720 | 60,685 |

Maximum allowed: 262,144 bytes each. The map displays all 18 scenes, chapter difficulty, stars, and the four modes. The Expert screenshot displays the urgent 27-second clock. The final screenshot displays completion and a three-star award.

## Revision passes

The original source was written, tested, then improved in multiple passes. The first browser pass exposed pattern changes as small as 7–8 pixels. The next pass redistributed the marks, added physical display ledges, guaranteed chapter decoy counts, and enriched the ice fair with skaters, gifts, frost motifs, and sculptures. The final pass reset canvas state before every paint, corrected Daily resume painting, trapped result focus, and fit illustration sign text. The full browser check and two-build comparison passed on the final files.

## Reproduce

```sh
node scripts/validate.cjs
node scripts/browser-check.cjs
node scripts/check-build.cjs
```
