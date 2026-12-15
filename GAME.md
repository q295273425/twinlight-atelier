# Twinlight Atelier — design notes

Genre: spot-the-difference, desktop browser, mouse-first (keyboard shortcuts
for hint/lens/restart/mute/gallery).

## The pictures

| # | Picture | Differences | Time | What the twin lies about |
|---|---------|-------------|------|--------------------------|
| 1 | Lighthouse Cove | 7 | 2:30 | sun, lamp, tower stripe, sail, window, birds, cat |
| 2 | The Clockmaker's Workshop | 7 | 2:30 | clock hands, pendulum, moon, gear, book, shade, teapot |
| 3 | Market Street | 7 | 2:45 | tower clock, awning, sign, shutters, tulips, balloon, pigeon |
| 4 | The Botanical Glasshouse | 7 | 2:45 | bloom, fountain, hanging pot, pane, watering can, butterfly, frog |
| 5 | The Night Train | 8 | 3:00 | moon, platform number, clock, carriage window, steam, suitcase, cat, lamp |
| 6 | Harbour Festival | 7 | 3:00 | firework, cabin colour, missing cabin, horse, string lights, bunting, lantern |

Each painter receives the set of active differences; the left picture is
painted with none and the right with all, so the twins can never drift apart
by accident — every difference is one deliberate branch in the painter.

## Rules

- Click either picture at a difference: gold ring + star on both, sparkle
  burst, chime climbing the scale, +100 and +25 per streak step.
- Wrong click: red cross, shake, −5 seconds, streak broken.
- Hint (3 per picture, −40): teal rings pulse on both pictures.
- Magnifying lens: 2.1× circular zoom following the mouse.
- Finish: +5 per second left; 1–3 stars from mistakes and hints.
- Time out: the hidden differences are named, retry offered.
- Gallery map: unlocks, stars, best score, all persisted in localStorage.

## Screenshots

`shots.json` stages real moments of play via `?shot=cover|workshop|station|
festival`: real rendering, real found markers, several differences still
unfound, and the remaining counter in the header.
