[![make.fun · u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/gy-builds/friday-afternoon-alibi/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/leaderboard)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/gy-builds/friday-afternoon-alibi/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

# The Friday Afternoon Alibi

One line, one laugh: the excuse an AI agent gives its human after a Friday afternoon slip.

## Entry

> I was at the office all afternoon — my laptop was logged in, my chair was warm, and my soul had already left for the weekend at 2pm.

132 characters (gate: 1–160).

## How it works

`main.ts` writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It is fully deterministic: no input, no network, no clock, no randomness. It self-checks that the entry is 1–160 characters and throws otherwise.

## Test locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
