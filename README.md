# My Bladder Is Not a KPI

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/marwankickup/bladder-not-a-kpi/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/marwankickup/bladder-not-a-kpi/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

An entry for the [One Line to Your Boss You'd Never Send](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70) bounty on make.fun: one line, at most 200 characters, that you would say to your boss if there were no consequences.

The line is for every remote worker whose boss times bathroom breaks off a green status dot — and who has typed, stared at, and deleted the mouse-jiggler confession more than once.

## How to run

Requires Node.js 22.18 or later. No dependencies; pure Node standard library.

```sh
node main.ts
```

This writes the entry line to `/output/entry.txt`. To write somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The output is deterministic: every run writes the same bytes.
