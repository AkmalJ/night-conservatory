# The Cat's Night Tour

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/AkmalJ/night-conservatory/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/AkmalJ/night-conservatory/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**12 places, 108 differences, one sleeping cat.**

A spot-the-difference tour through twelve places at night. Every place is
shown twice — the original, and a second picture that quietly lies. The
moon fills in, the butterfly leaves, the clock jumps an hour, a mushroom
sprouts by the rug. Find every lie before the lanterns dim.

## The tour

- **12 different themes on 3 journeys** — Harbour & Hearth (the Harbour,
  the Bakery, the Bookshop, the Observatory), Market Nights (the Spice
  Market, the Orchard, the Pottery, the Rainy Café) and Mountain Stars
  (the Alpine Hut, the Night Fair, the Desert Camp, Lighthouse Dawn).
  Every place has its own set pieces, wall pattern, floor, window view —
  sea, city, domes, mountains, snow, dunes, a ferris wheel — and layout:
  the window, shelf unit, big plant, cat and every hiding place move from
  place to place. The sleeping cat and the festival dressing are the
  thread that keeps it one game.
- **108 differences** in all, 6 to 12 per scene, drawn from 16 chunky
  hiding places: moon phase, butterfly, watering can, book, shelf pot,
  clock, extra star, cat's tail, monstera leaf, rug stripe, hanging pot,
  bird on the sill, mushroom, table flower, lantern, vase.
- **7 ways it lies** — colour change, something missing, something extra,
  shape change, direction flip, pattern change, time/position shift —
  catalogued in the field guide, each stamped CAUGHT once you have caught
  that kind of lie yourself.
- A sleeping cat in every place, each with its own resident — an owl,
  a hedgehog, a frog, a snail, a mouse, a bee, moths or a dawn bird — and
  the rest celebrating on the title, map and clear screens.
  The pictures are laid out on a tidy grid: symmetric bunting, shelves
  with even baselines, and breathing room around every silhouette, so
  the festivity never hides a lie. Every room is finished like a real
  place — crown molding, wainscot, textured set pieces (oven bricks,
  hull planks, kiln arches, tent seams), window light pooled on the
  floor and a living window centre: hanging stars, a crossing flock,
  far lights along the sill.

## How to play

- **Click** either picture where it disagrees with its twin. Found lies get
  a green ring and a check on **both** pictures; the big medallion counts
  how many are left, and the footer tells the story of what you found.
- **Arrows + Enter** — move the reticle and guess by keyboard.
- **H** — spend one of two hints per scene (a dashed gold ring pulses on a
  remaining lie). **Esc** — pause. **M** — mute (gain exactly 0).
- Scoring: a find pays 100 × your streak; a wrong click costs 25 and
  breaks the streak; leftover time pays a bonus. Scenes earn 1–3 stars,
  kept between visits, and the map remembers them.

## Run it

The game is one self-contained `game/index.html` — canvas-drawn art,
WebAudio pentatonic music after your first click, no images, no fonts, no
network. Open it in a desktop browser, or:

```
node serve.ts        # then http://localhost:8080
node main.ts         # writes the entry dossier to /output
                     # (or $MAKEFUN_OUTPUT_DIR outside the grader)
```

MIT licensed. Built for the make.fun spot-the-difference bounty.
