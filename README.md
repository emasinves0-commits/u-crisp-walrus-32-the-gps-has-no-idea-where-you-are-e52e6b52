# The GPS Has No Idea Where You Are

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/emasinves0-commits/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/emasinves0-commits/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the make.fun bounty "The GPS Has No Idea Where You Are": a program
that produces exactly one joke — a single line spoken by a GPS unit to a
driver who is completely lost.

## The line

> Good news: I have added you to the map as roadworks, so everyone else is now being routed around you.

The unit cannot route the lost driver anywhere, so it reclassifies the
driver as a map feature — roadworks — and reroutes everyone else around
them. The laugh is the machine-logic inversion delivered in the calm,
helpful register of a routine map update: you are not off the map, you are
the obstacle on it. The "Good news" lands for everyone else, and being
routed around implies the driver is never moving again.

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
