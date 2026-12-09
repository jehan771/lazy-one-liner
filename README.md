# Lazy One-Liner

[![The Funniest Lazy One-Liner](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/jehan771/lazy-one-liner/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/jehan771/lazy-one-liner/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

Entry for [The Funniest Lazy One-Liner](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7) on make.fun.

## What it does

`main.ts` picks the best lazy one-liner from a locally scored shortlist of 54
candidates (five iterations of pairwise-proxy evaluation against the judge
brief: reads as a joke about being lazy, twist/payoff, freshness, tight
wording, likably-lazy voice) and writes exactly that one line — no trailing
newline — to `/output/entry.txt`.

The winning line (61 characters):

> I wrote this joke lying down and I still haven't finished it.

## How it was chosen

Local pairwise evaluation (proxy of the house judge brief, not a server
score), 54 candidates across 5 iterations, 1,431 games in the final round:

| Iteration | Best line | Result |
|---|---|---|
| v1 (14 candidates) | Standing desk | 13-0, mean game 0.608 |
| iter 2 (26) | "I wrote this joke lying down, and I'm still not finished with it." | 25-0, 0.628 — improved |
| iter 3 (36) | "I wrote this joke lying down, and I still haven't finished it." | 35-0 — improved head-to-head (bytes) |
| iter 4 (46) | same line still #1 | no improvement (1) |
| iter 5 (54) | "I wrote this joke lying down and I still haven't finished it." | ties on all five criteria, wins on bytes (house tie-break); no substantive improvement (2) — stop |

The meta line won because it performs the laziness it jokes about: the joke
itself is unfinished, which is fresh against a field of bed/couch/alarm
clichés, while staying short, plain-spoken, and likably lazy.

## Run

```sh
npx tsx main.ts   # or: node --experimental-strip-types main.ts
cat /output/entry.txt
```

Deterministic: the output is a fixed string; repeated runs produce identical
bytes.
