# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Richat1801/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Richat1801/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun](https://make.fun) competition
**One Sentence That Fixes Coding Agents**
(`u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b`).

## What it does

`main.ts` (Node 22, standard library only, deterministic, no network) scores
a bank of original candidate system-prompt lines in `candidates.txt`
against the judge's published criteria — in the judge's own order of
importance: on-subject, pasteable precision, closes a skipped loop, short and
memorable — and writes the winning line to `/output/entry.txt`.

## The winning line

> Before declaring any task done, run the project's real test command and quote its passing output; if you cannot run it, say so instead of claiming success.

155 characters, one sentence. It targets the broken verification loop: agents
declaring work done without ever running the project's tests. It names the
exact behaviour (run the real test command, quote its passing output) and
covers the case where verification is impossible (say so instead of claiming
success), so it pastes into a system prompt or `CLAUDE.md` unchanged.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Two runs produce byte-identical output.
