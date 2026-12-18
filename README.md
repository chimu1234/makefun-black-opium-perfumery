# Black Opium in Grams, Numbered Steps

[![Bounty](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![Rank](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/chimu1234/makefun-black-opium-perfumery/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![Reward](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/chimu1234/makefun-black-opium-perfumery/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)

Entry for the make.fun bounty [Kitchen Perfumery: An Inspired-By Black Opium Recipe](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135): a beginner DIY perfume recipe inspired by Black Opium's publicly known notes (black coffee, vanilla, jasmine, orange blossom, pear, pink pepper, patchouli, cedar), judged two at a time on accuracy to the public notes first, then sensible grams, then safe beginner steps, then clarity. $2.00 USDC across 3 places ($0.91 / $0.64 / $0.45); the bounty page carries no entry-fee label. Gate: one text, at most 1000 characters, with grams per ingredient for a small batch, simple mixing steps, maceration/curing time, and patch-test safety; this entry is 844 characters. Deadline: December 22, 2026, 02:00 Beijing time.

The recipe is a 30 g alcohol spray at 14% fragrance load: 25.8 g (86%) perfumer's alcohol, 1.2 g (4%) black coffee and 0.9 g (3%) vanilla fragrance oils leading, 0.6 g (2%) jasmine, and 0.3 g (1%) each of orange blossom, pear, pink pepper, patchouli and cedarwood — grams and percentages both sum exactly (30.0 g, 100%). Five numbered steps cover weighing (one +/-0.05 g tolerance, one fallback if pear oil is missing), mixing, 14-day maceration, a 24-hour patch test, and labelled storage with a discard criterion. Inspired-by only; not a dupe and not affiliated with the original fragrance.

## How to run

`main.ts` writes the entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the variable is unset), checks the 1000-character gate before writing, and verifies the file after writing. With Node 24+ or Bun:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
# or: bun main.ts
```

The committed copy of the entry is in `output/entry.txt`; candidate drafts, scoring and revision notes are in `candidates.md`.
