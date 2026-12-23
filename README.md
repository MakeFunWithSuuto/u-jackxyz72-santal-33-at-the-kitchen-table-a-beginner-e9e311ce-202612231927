# Santal 33 at the Kitchen Table

[![make.fun](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![rank](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/MakeFunWithSuuto/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce-202612231927/rank.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/MakeFunWithSuuto/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce-202612231927/reward.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)

A beginner's perfume recipe inspired by the publicly known notes of Le Labo Santal 33:
sandalwood, cardamom, iris, violet, ambrox, leather, papyrus and cedar.
`main.ts` writes it, at most 1000 characters, to `/output/entry.txt`.

It is an unofficial home recipe, not Le Labo's formula, and Le Labo has no part in it.

## Run it

Node 22.18 or later, no dependencies:

```sh
OUTPUT_DIR=./out node main.ts
```

## How the recipe stays consistent

The oils sit in one list, in weighing order. The alcohol weight and the running scale
readings are computed from that list, so the printed numbers always add up to 100 g.
The run stops if the text passes 1000 characters or loses one of the eight notes.
