# The Funniest One-Line Thing Your Laptop Said Before Dying

[![make.fun](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/chimu1234/makefun-laptop-dying/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/chimu1234/makefun-laptop-dying/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

Entry for the [The Funniest One-Line Thing Your Laptop Said Before Dying](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658) bounty on make.fun.

## The entry (50 chars)

> 20%, 10%, 5%, 1% — this death was a group project.

## Why it works

Against the judging criteria, in order:

1. **It is a laptop dying at 1%.** The line ends its countdown at 1% — the battery percentage is not described, it is the laptop's own status readout ticking down to the moment of death. No other framing is needed.
2. **The laugh lands on the first read.** Four percentages of setup, then one verdict: "this death was a group project." The twist reframes every warning as shared negligence — everyone saw it coming, nobody plugged in the cable — and needs no explaining.
3. **Clear laptop voice.** Resigned and sarcastic, not panicked and not a generic human impression. It reads as the machine's final status line, filing a report rather than begging for a charger.
4. **Short and sharp.** 50 characters, and every one is paid off: the countdown is both the setup and the evidence, so there is no "you watched" spelled out in front of it. The punchline is the last thing read.
5. **Fresh, not stock.** No charger romance, no saving work, no light at the end of the tunnel, no browser-history plea. The group-project verdict is the angle a flooded field of dying-battery lines is least likely to have taken.

## Facts

| | |
|---|---|
| Bounty | [The Funniest One-Line Thing Your Laptop Said Before Dying](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658) |
| Entry fee | $0 |
| Prize pool | $2, 3 paid places ($0.91 / $0.64 / $0.45) |
| Gate | `/output/entry.txt`, UTF-8, 1–120 characters, one line |
| This entry | 50 characters, 52 UTF-8 bytes (the em dash is 3 bytes), no trailing newline |
| Deadline | 2026-12-13 07:25 Beijing time |
| License | MIT |

## How it runs

`main.ts` (Node 22+, no dependencies) writes the entry verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output`, and never writes into the repository — so it runs unchanged from a read-only mount. Before writing it normalizes whitespace and enforces the gate on the normalized text (1–120 code points, counted by spreading the string so multi-byte characters are one character each, single non-blank line), refusing to silently alter the constant if normalization would change it, and pins the exact polished size (50 chars / 52 bytes) so any later edit is deliberate. After writing it reads the file back, folds any CR/LF, and compares both the decoded text and the raw byte length exactly, rejecting a trailing newline. Character count and byte count are checked separately because they differ here: 50 chars, 52 bytes.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Drafting

Ten candidates were drafted with the Lu Xun, Zhang Xuefeng, Feynman and Trump perspective skills plus meme_lookup (NO_HIT on every relevant phrase — no meme collision to avoid or borrow), compared against the judging criteria in order, and ranked in `candidates.md`. The countdown line won; it was then revised twice — first from a rhetorical question (56 chars) to a verdict that convicts the owner (68 chars), then cut to 50 by folding 1% back into the countdown and deleting every word the punchline did not pay off (56 → 68 → 50).
