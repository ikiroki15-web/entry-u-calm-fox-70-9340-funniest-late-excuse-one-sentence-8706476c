// Funniest Late Excuse: One Sentence, Judged
//
// Writes a single-sentence excuse for arriving late to a meeting to
// /output/entry.txt. The sentence is assembled deterministically from
// small fragments so the program always emits exactly the same text,
// and it is validated against the competition gate (1-199 UTF-8
// characters, not only whitespace) before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 199;

// The excuse, built from its beats so each beat reads on its own:
// an apology opener, the absurd cause, and the punchline payoff.
const beats = [
  "Sorry I'm late",
  "a flock of pigeons held a tribunal on my balcony",
  "and sentenced me to community service as their designated crumb guy",
];

function buildExcuse(parts: string[]): string {
  // Join the beats with an em dash after the opener and a comma-free
  // flow after it, then close with a single full stop.
  const [opener, cause, payoff] = parts;
  return `${opener} — ${cause} ${payoff}.`;
}

function isValid(text: string): boolean {
  if (text.length < 1 || text.length > MAX_CHARS) return false;
  if (text.trim().length === 0) return false;
  // Exactly one sentence: a single terminal full stop, no other
  // sentence-ending punctuation inside the line.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  return terminators === 1 && text.endsWith(".");
}

const excuse = buildExcuse(beats);

if (!isValid(excuse)) {
  console.error(`Invalid excuse (${excuse.length} chars): ${excuse}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, excuse, "utf8");
console.log(`Wrote ${excuse.length} chars to ${OUTPUT_FILE}`);
console.log(excuse);
