// One Sentence That Fixes Coding Agents
// (make.fun competition u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
//
// Picks the strongest system-prompt line from candidates.txt by scoring each
// candidate deterministically against the judge's published criteria, in the
// judge's own order of importance, and writes the winner to /output/entry.txt.
//
// Scoring weights follow the judge brief (most important first):
//   1. on-subject: a system-prompt instruction for coding agents that targets
//      a real failure mode (test-before-done, hallucinated API, unverified
//      claim, over-engineering)                       -> up to 40 points
//   2. pasteable precision: names the exact behaviour with a concrete
//      artefact the agent can act on unchanged         -> up to 30 points
//   3. closes a loop: demands a verification step AND states what to do
//      when verification is impossible                 -> up to 20 points
//   4. short and memorable: 120-180 characters is the sweet spot
//      for a line read once and acted on               -> up to 10 points
//
// No network, no randomness, no environment input: the same input always
// produces the same output.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = "/output/entry.txt";

// Concrete artefacts a pasteable instruction can name. A line that tells the
// agent to run, quote, read or report one of these needs no editing by the
// reader before it can go into a system prompt or CLAUDE.md.
const CONCRETE_ARTEFACTS = [
  "test command",
  "passing output",
  "real docs",
  "exact signature",
  "failing output",
  "failing test",
  "installed version",
];

// Imperative openers that read as an instruction, not as advice.
const IMPERATIVE_OPENERS = [
  "before",
  "never",
  "after",
  "if",
  "do not",
  "when",
];

// Failure modes the brief names. A candidate must name at least one.
const FAILURE_MODES = [
  "test",
  "claim",
  "api",
  "function",
  "feature",
  "library",
];

interface Scored {
  text: string;
  score: number;
  detail: string;
}

function scoreCandidate(text: string): Scored {
  const lower = text.toLowerCase();
  let score = 0;
  const parts: string[] = [];

  // 1. On-subject: names a real coding-agent failure mode. (max 40)
  const modesHit = FAILURE_MODES.filter((m) => lower.includes(m)).length;
  const onSubject = Math.min(40, 20 + 10 * modesHit);
  score += onSubject;
  parts.push(`subject=${onSubject}`);

  // 2. Pasteable precision: concrete artefacts + imperative instruction.
  //    (max 30: 15 for artefacts, 15 for an imperative opener)
  const artefactsHit = CONCRETE_ARTEFACTS.filter((a) => lower.includes(a));
  const artefactScore = Math.min(15, 8 * artefactsHit.length);
  const opener = IMPERATIVE_OPENERS.find((o) => lower.startsWith(o));
  const openerScore = opener ? 15 : 0;
  score += artefactScore + openerScore;
  parts.push(`pasteable=${artefactScore + openerScore}`);

  // 3. Closes a loop: demands a verification action AND covers the case
  //    where verification cannot happen (the "say so" fallback). A line
  //    that only demands the check scores half; one that also names the
  //    fallback scores full marks. "Say" counts as a verification action
  //    here because the brief names "stating what could not be confirmed"
  //    as a loop-closer in its own right. (max 20)
  const demandsCheck =
    lower.includes("run") ||
    lower.includes("quote") ||
    lower.includes("read") ||
    lower.includes("report") ||
    lower.includes("say");
  const namesFallback =
    lower.includes("say so") ||
    lower.includes("say exactly") ||
    lower.includes("never mark");
  const loopScore = demandsCheck && namesFallback ? 20 : demandsCheck ? 10 : 0;
  score += loopScore;
  parts.push(`loop=${loopScore}`);

  // 4. Short and memorable: full marks inside 120-180 chars, tapering off
  //    outside it. (max 10)
  const len = text.length;
  const brevityScore =
    len >= 120 && len <= 180 ? 10 : len >= 100 && len <= 200 ? 6 : 2;
  score += brevityScore;
  parts.push(`brevity=${brevityScore}`);

  return { text, score, detail: parts.join(" ") };
}

function main(): void {
  const raw = readFileSync(join(HERE, "candidates.txt"), "utf8");
  const candidates = raw
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (candidates.length === 0) {
    throw new Error("candidates.txt holds no candidate lines");
  }

  const scored = candidates.map(scoreCandidate);

  // Highest score wins. Ties break towards the shorter line (the judge
  // rewards brevity, and the leaderboard tie-break favours fewer bytes),
  // then towards the earlier line, so the result is fully deterministic.
  scored.sort(
    (a, b) =>
      b.score - a.score || a.text.length - b.text.length,
  );
  const winner = scored[0];

  if (winner.text.length < 1 || winner.text.length > 200) {
    throw new Error(
      `winner is ${winner.text.length} chars, outside the 1-200 gate`,
    );
  }
  // The gate also expects one sentence: exactly one sentence-ending
  // full stop, at the end, and no other sentence punctuation inside.
  const sentenceEnds = (winner.text.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1 || !winner.text.endsWith(".")) {
    throw new Error("winner is not a single sentence ending in a full stop");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, winner.text, "utf8");

  for (const entry of scored) {
    console.log(`${entry.score} [${entry.text.length}ch] ${entry.detail} :: ${entry.text}`);
  }
  console.log(`WINNER (${winner.text.length} chars): ${winner.text}`);
}

main();
