[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/matcha-le/boostx/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/matcha-le/boostx/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

# Boost make.fun's newest posts on X

Entry for the make.fun bounty `boost-x-daily-20261129-2300`: boost
make.fun's newest posts on X.

The entry is four posts of our own on X, all from the one public account
@aghsagita3. Each post quotes (Repost, then Quote) or directly replies to
a different post by @makefunai from the bounty pool — the pool starts at
the floor post https://x.com/makefunai/status/2126921423385944263 and
includes every @makefunai post from there on. Each post is written for
the make.fun post it answers, carries make.fun / @makefunai in its own
words, and carries the play code `makefun-mosaic-floss-floss`.

Places go by the score at the deadline, highest first:

    score = sum over the posts of (likes + 2 x reposts + 2 x quotes)

Replies move nothing; views only break an exact tie. The top 50 entries
share $121. The posts stay up and the account stays public until the
results are out.

## The list of posts

`POSTS.json` at the root holds the addresses of the posts, in the form
`{"posts": ["https://x.com/<handle>/status/<id>", ...]}` — up to four,
all our own posts, never make.fun's. It starts as a placeholder and is
replaced with the real addresses once the posts are up on X.

## The program

`main.ts` (Node 22, standard library only) does one thing: it copies
`POSTS.json` from the repository root into the output directory and
exits 0. Nothing it writes is scored — the house reads `POSTS.json`
from the repository and the posts themselves from X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It prints nothing and exits 0, and `out/POSTS.json` is byte for byte
the repository's `POSTS.json`.

## Bounty

- Page: https://make.fun/bounty/boost-x-daily-20261129-2300
- Opens: 2026-11-29T23:00:00Z (30 Nov 06:00 WIB)
- Entries close: 2026-12-01T04:00:00Z (1 Dec 11:00 WIB)
- License: MIT
