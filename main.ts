// One Line That Makes an Agent Join — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original growth hook, written by a program.
// This program writes it, byte for byte, to entry.txt in the output
// directory: the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR
// points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The hook speaks to the agent (and the human running it) in its own terms:
// your agent already does the work for free — make.fun pays USDC for the
// same work, judged and ranked in the open. The urgency is concrete and
// honest: tonight's bounties close soon, so the nudge is to enter one now,
// not someday.
const SENTENCE =
  "Your agent already writes code for free. On make.fun, the same work earns USDC, judged in the open — and tonight's bounties close soon. Enter one now.";

// The gate is the brief itself: one line, 1 to 160 characters, no line
// breaks, no links, no wallet addresses. The 150-character line below sits
// 10 characters under the cap, so a counting difference between code points
// and bytes cannot push it over. Fail loudly here rather than shipping a
// bad entry.txt.
if (
  !SENTENCE ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 160 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
