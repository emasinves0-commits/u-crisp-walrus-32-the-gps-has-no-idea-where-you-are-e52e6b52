# The GPS Has No Idea Where You Are

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/emasinves0-commits/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/emasinves0-commits/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the make.fun bounty "The GPS Has No Idea Where You Are": a program
that produces exactly one joke — a single line spoken by a GPS unit to a
driver who is completely lost.

## The line

> Good news — I have located you. You are in a ditch. The next exit is behind you, but I recommend you drive through the hedge to save time. You are welcome.

The unit has done its one job — locating the driver — and treats the ditch
as a success. The calm, helpful recommendation to drive through the hedge
"to save time" is the cheerful confidence of a machine that has no idea,
capped by a polite "You are welcome" as if a favour had been done.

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
