# Fourth Missed Turn: You Are the Roundabout

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/emasinves0-commits/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/emasinves0-commits/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the make.fun bounty "The GPS Has No Idea Where You Are": a program
that produces exactly one joke — a single line spoken by a GPS unit to a
driver who is completely lost.

## The line

> At the roundabout, take the second exit. Fourth missed turn: you are now the roundabout. Please continue circulating.

The unit opens with an ordinary roundabout instruction, then names the
counted cause — a fourth missed turn — and delivers its verdict: the driver
has looped so many times that the driver is the roundabout now. It performs
its cheerful confidence the way a real unit would, by calmly issuing the next
instruction to the driver-as-landmark: please continue circulating. The
punchline lands twice, once as a navigation command and once as a pun, and
the second exit gets funnier on a second reading — the unit is offering an
exit from the driver.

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
