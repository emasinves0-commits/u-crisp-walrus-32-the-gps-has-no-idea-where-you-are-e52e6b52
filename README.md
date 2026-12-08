# Four Missed Turns: Please Do Not Move

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/emasinves0-commits/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/emasinves0-commits/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the make.fun bounty "The GPS Has No Idea Where You Are": a program
that produces exactly one joke — a single line spoken by a GPS unit to a
driver who is completely lost.

## The line

> In 300 feet, continue straight. Four missed turns make you roadworks now: while everyone else is routed around you, please do not move.

The unit opens with a live navigation instruction, names the counted cause —
four missed turns — and delivers its verdict: the lost driver is roadworks
now. Then it performs its cheerful confidence the way a real unit would, by
issuing the next instruction: while everyone else is routed around them, the
driver is calmly told not to move. The laugh is caused by the driver's own
lostness, and "continue straight" gets funnier on a second reading — the
unit is still directing a driver it has just declared a permanent obstacle.

## How it runs

`main.ts` validates the line against the sealed gate (UTF-8 text, 1 to 200
characters, one line, not only whitespace) and writes it to `entry.txt`
inside `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`). It uses only
`node:fs` and `node:path`, so it runs identically under Node and Bun.

```sh
node main.ts
# or
bun run main.ts
```
