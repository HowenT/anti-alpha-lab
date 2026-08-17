# Anti-Alpha Lab

> Can the internet's worst traders become a quant factor?

[![Anti-Alpha Lab social poster](public/og.png)](https://anti-alpha-lab.tonghowen.chatgpt.site)

**[Open the live experiment](https://anti-alpha-lab.tonghowen.chatgpt.site)** · Paper only · Public data · No alpha claim yet

Anti-Alpha Lab is an open-source, live paper-trading research project built
from public prediction-market transactions. It looks for wallets with
historically negative, reliability-adjusted returns and tests whether their
public trades can form a delayed contrarian signal after costs.

The deliberately provocative front page is paired with a conservative research
contract:

- public data only;
- anonymous wallet identifiers;
- no attempt to discover real-world identities;
- no real-money trading;
- delayed execution and explicit costs;
- rolling out-of-sample evaluation before any alpha claim;
- failed hypotheses remain published.

## Current status

Version 0.1 is a public wallet watchlist. It ranks a small recent sample using
up to 50 of each wallet's most recent resolved positions and applies
sample-size shrinkage. This is descriptive and in-sample; it is not yet
evidence of a tradable factor.

## Method

For each wallet, the current preview estimates:

1. an approximate observed realised ROI proxy across public closed positions;
2. a reliability weight of n / (n + 20);
3. reliability-shrunk ROI;
4. anti-score = -shrunk ROI.

The next research release will classify wallets in a historical training
window, wait for new trades, and evaluate delayed contrarian paper positions in
an untouched future window.

## Data

The project uses Polymarket's documented public Data API. Checked-in snapshots
contain only anonymous research IDs and aggregate statistics.

## Development

    pnpm install
    pnpm snapshot
    pnpm dev

Build:

    pnpm build

## Research warning

This is an experiment, not financial advice. Public wallet activity can be an
incomplete view of a trader's total exposure, and historical negative
performance can be noise rather than persistent skill in reverse.
