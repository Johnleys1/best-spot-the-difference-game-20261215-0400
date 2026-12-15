# best-spot-the-difference-game-20261215-0400

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Johnleys1/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Johnleys1/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

## Brass & Botany — Spot the Difference

The inventor's owl has been rearranging the clockwork greenhouse again. **Brass & Botany** is a spot-the-difference game across six densely painted scenes — a dawn greenhouse, the inventor's workshop, a clock tower garden, a rainy conservatory, a star observatory terrace, and a winter glasshouse — each hiding **seven differences** between the original panel and the changed one: a vanished lantern, a renumbered sign, an owl in a different scarf, a butterfly that changed its wings, a glowing bottle that wasn't there before, extra blooms, and a cat with a new collar. Every panel is packed edge to edge with arched glass, turning brass gears, shelves of bottles and books, string lights, hanging vines, a tea-drinking robot, and the culprit owl herself — all drawn in code on a single canvas, no images, no libraries, no network.

Click either panel to mark a difference (gold-and-red rings and a burst of petals confirm the find), chain quick finds for **combo bonuses**, and mind the clock: two minutes per scene, wrong clicks cost five seconds, and you get just **three hints** for the whole game. Clear all six scenes to earn your final grade, from C up to the coveted S. Hovering mirrors your cursor into the other panel, gentle WebAudio chimes reward sharp eyes, and keyboard shortcuts (H / R / M / Enter) keep hands off the mouse if you prefer.

## Run it

Open `game/index.html` in any desktop browser — it plays immediately, fully offline. Handy URL parameters for screenshots and testing: `?level=N` (1–6) jumps to a scene, `&found=K` pre-marks K differences, and `&time=S` sets the displayed clock.

To package the entry the way the competition scorer does (copies `game/` and `screenshots/` to the output directory and writes `dossier.json`), run with Node 22+:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Entered on make.fun

This game was built for the make.fun bounty [best-spot-the-difference-game-20261215-0400](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400?ref=2vn3gr8z). See how it ranks on the [leaderboard](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400/leaderboard?ref=2vn3gr8z).
