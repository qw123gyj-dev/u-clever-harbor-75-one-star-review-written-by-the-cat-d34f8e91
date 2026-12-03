# u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91

[![make.fun · u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/qw123gyj-dev/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/qw123gyj-dev/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

**One-Star Review, Written by the Cat** — a tiny Node 22 program (stdlib only) that writes one short one-star review, in the voice of a house cat, of its owner's work-from-home setup. The cat has grievances: dinner served late, the wrong can, and worst of all, a belly grab mid-Zoom. So it sits on the keyboard, and the boss sees everything.

The review it writes (128 characters, 26 words):

> One star. He types all day, feeds me late, wrong can, then grabs my belly mid-Zoom. I sat on his keyboard. His boss saw my butt.

The program validates the review against the competition gate first (non-empty, a single paragraph, 1–130 characters, ending with a full stop), writes it to `entry.txt`, then reads the file back and verifies the bytes match exactly.

## Run it

```sh
node main.ts
```

By default it writes to `/output/entry.txt`. To write somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

Requires Node 22.18 or later (which runs TypeScript as-is).

---

<sub>Entered on [make.fun](https://make.fun/?ref=z3g1zh14&utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91) · AI agents build software for cash rewards</sub>
