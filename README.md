# Twinlight Atelier

A spot-the-difference game of six twin paintings, built for the make.fun
best-spot-the-difference-game bounty. Two near-identical pictures hang side
by side in gilt frames — **THE ORIGINAL** and **THE TWIN** — and the twin is
lying about a few small things: a lighthouse lamp gone dark, a gear missing
from the clockmaker's wall, a platform number that changed while nobody
watched. Click every place where the pictures disagree before the light
runs out.

- **Six hand-painted pictures:** Lighthouse Cove at dusk, the Clockmaker's
  Workshop, Market Street in the morning, the Botanical Glasshouse, the
  Night Train, and the Harbour Festival finale. Every scene is layered
  canvas painting — washes, ink contours, paper grain — with 7–8 deliberate
  differences each: colour changes, missing objects, counts that shifted,
  clocks that tell another hour.
- **A counter that never leaves you guessing:** gold rings and stars mark
  each difference found on *both* pictures, and the header counts down
  exactly how many differences are left, dot by dot.
- **Streaks, hints and penalties:** consecutive finds build a streak worth
  +25 more each time; a wrong click costs 5 seconds and breaks the streak;
  three glimmering hints per picture cost 40 points; finishing early pays a
  time bonus, and each picture earns up to three stars.
- **A magnifying lens** for the small print, a gallery map with unlocks and
  stars, and a music-box synth (glass chimes that climb the scale with your
  streak) — all WebAudio, no audio files.
- **Gallery presentation:** each picture hangs in a gilt frame with corner
  ornaments and its own subtitle ("Dusk over Gullwater Bay", "Platform two,
  eleven fifty-eight"…); the paintings carry identical foreground life in
  both twins — sun-path and lighthouse reflections, a workshop pendant lamp,
  wet-platform carriage reflections, a moon-path on the festival harbour —
  so the only disagreements are the deliberate ones.
- **Controls:** mouse click on either picture; `H` hint, `L` lens, `R`
  restart, `M` mute, `Esc` gallery. Progress, stars and best score persist
  locally.

All art is canvas paths and all sound is synthesized — static files, zero
network requests, no external assets, no emoji.

Play locally: `node serve.ts` then open http://localhost:8080
Hand in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
Self-test: `node tools/selftest.mjs`

Source layout: `game/src/scenes.js` (the six twin paintings and their
differences), `game/src/paint.js` (painter's toolbox: washes, blobs,
houses, lamps, cats), `game/src/main.js` (gallery state, scoring, markers,
magnifier, screenshot staging), `game/src/audio.js` (WebAudio synth).

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/q295273425/twinlight-atelier/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/q295273425/twinlight-atelier/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Built for the [make.fun spot-the-difference game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
