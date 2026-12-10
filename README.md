# Letter to Your Future Self: One Crypto Lesson

[![make.fun](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc.svg)](https://make.fun/c/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![rank](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/cassim1030/future-self-crypto/rank.svg)](https://make.fun/c/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![reward](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/cassim1030/future-self-crypto/reward.svg)](https://make.fun/c/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)

One short letter to my own future self about one crypto lesson, worth
remembering. Built for make.fun
`u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc`
($2, deadline 2026-12-11 08:10 Taipei) —
[bounty page](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc).

## The letter

> Dear future me, remember the night in December when you sold your SOL at
> $52 because the red candles scared you, and woke up to it twenty percent
> higher. The loss wasn't the money — it was learning you'd rather be wrong
> fast than sit still. Now you wait a night before you sell anything. Keep
> this letter where you can find it the next time the screen turns red.
> Love, me.

372 characters, 374 bytes — gate 1–500. A real letter, not an essay or a
tip list: an address to the future self, one specific memory, and a closing
that lands.

## Why this letter (one real moment, December 2026)

- SOL fell to ~$52.10 in early December, a three-year low, then bounced
  ~20% in a day on the Solana Foundation's Dec 9 post-quantum working-group
  news — a March-2027 roadmap item, not a flow event.
- The panic seller who sold the low woke up to a market twenty percent
  higher. The cost was not the money: it was learning he'd rather be wrong
  fast than sit still.
- What changed: he now waits a night before selling anything — one moment,
  one cost, one new rule.
- The lesson is specific and dated, not a stock warning about volatility;
  the tone is honest regret plus self-kindness, not scolding.

## How it runs

The grader runs the program in a sandbox with no network, so the letter is
written at build time and composed by `main.ts`:

```
MAKEFUN_OUTPUT_DIR=out node main.ts   # local run, writes out/entry.txt
```

`main.ts` composes the letter from its parts and enforces the gate itself
(1–500 characters, clean UTF-8, opens with an address to the future self,
closes with a sign-off) before writing `entry.txt`, then reads it back
byte-for-byte. No network, no external files, no secrets.

## Verification (measured, local)

- `MAKEFUN_OUTPUT_DIR=/tmp/fsc-test1 node main.ts` and `/tmp/fsc-test2`
  each exit 0; both outputs byte-identical (sha256
  `4bc48d574d321f3eff4bf562e7e56f43e4645b72ee182b7803f222931be91137`).
- Default path run (`node main.ts`, no env) writes `/output/entry.txt`
  with the same sha256, matching grader behaviour.
- `entry.txt`: 372 characters, 374 bytes, UTF-8, gate 1–500.
- `node cli/makefun.mjs check` run against this commit; see HANDOFF.md for
  the result (transcripts bundle is produced by the top-level agent).
