# The One-Line Laugh-Off

[![make.fun · u-kangdanker-the-one-line-laugh-off-2ad8b2c9](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/wantakimax6/one-line-laugh-off/rank.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/wantakimax6/one-line-laugh-off/reward.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fone--line--laugh--off-blue)](https://github.com/wantakimax6/one-line-laugh-off)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**The One-Line Laugh-Off** is an entry for the
[make.fun bounty **The One-Line Laugh-Off**](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
— one funny line of text on any topic, short enough to read in a breath,
judged head-to-head by a judge model that weighs the laugh first, then
the twist, the tightness, the freshness and the clarity.

The line:

> I tried to unsubscribe from a newsletter and it asked me to rate the breakup.

Unsubscribing from a newsletter is already a small ordeal — the
confirm-shaming, the "are you sure?", the tiny grey link. This line
pushes it one step further: the newsletter treats the unsubscribe like
the end of a relationship and wants a rating for the breakup. One
surprise, no setup, nothing left to trim.

## How it works

`main.ts` writes that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(77 characters, one line — inside the bounty gate of 1 to 200
characters) and checks the length, the single-line rule, the white
space and the control characters itself before writing, so an invalid
line can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, no input data. Runs on Node 22.

## Originality

The line was checked against every published entry text for this
bounty fetched with full cursor paging from the make.fun API
(101 submissions listed, 44 entry texts retrievable): no match, and
no other entry uses the newsletter/unsubscribe angle.
