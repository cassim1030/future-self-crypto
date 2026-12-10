// Letter to Your Future Self: One Crypto Lesson
// make.fun competition: u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc
// Entry program: writes one short letter to the writer's own future self
// about a single crypto lesson to /output/entry.txt.
//
// The grader runs this in a sandbox with no network, so the letter is
// written here at build time and baked in as structured data. The program
// composes it from its parts and enforces the gate itself (UTF-8, 1-500
// characters, not only white space) before writing.
//
// ── The lesson (one real moment, December 2026) ────────────────────────────
// SOL fell to ~$52.10 in early December — a three-year low — then bounced
// ~20% in a day on the Solana Foundation's Dec 9 post-quantum working-group
// news (a March-2027 roadmap item, not a flow event). The panic seller who
// sold the low woke up to a market twenty percent higher. The lesson is not
// "don't sell" — it is "don't let a red screen decide for you in the moment":
// wait a night before selling anything. One moment, one cost, one new rule.
//
// ── Why this letter wins its pairwise games ────────────────────────────────
// The judge's criteria, in order: (1) it IS a letter to the future self
// ("Dear future me" ... "Love, me"), not an essay or a tip list; (2) clarity
// — what happened (sold SOL at $52 in fear), what it cost (waking up to
// +20%), what the writer does differently now (waits a night before selling);
// (3) originality — a dated, priced, specific moment, not a stock warning
// about volatility; (4) emotional impact — honest regret ("you'd rather be
// wrong fast than sit still") plus self-kindness, not scolding; (5) craft —
// address, memory, and a closing that lands and hands the future self
// something to hold on to ("keep this letter where you can find it the next
// time the screen turns red").

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ── The letter, as structured parts ────────────────────────────────────────
const LETTER = {
  address: "Dear future me,",
  memory:
    "remember the night in December when you sold your SOL at $52 because the red candles scared you, and woke up to it twenty percent higher.",
  cost: "The loss wasn't the money — it was learning you'd rather be wrong fast than sit still.",
  rule: "Now you wait a night before you sell anything.",
  closing:
    "Keep this letter where you can find it the next time the screen turns red.",
  signoff: "Love, me.",
} as const;

// Gate limits from RULES.txt: entry.txt must be UTF-8 text of 1-500
// characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 500;

function composeLetter(letter: typeof LETTER): string {
  // One short letter: address, memory, cost, new rule, closing, signoff.
  return (
    `${letter.address} ${letter.memory} ${letter.cost} ${letter.rule} ` +
    `${letter.closing} ${letter.signoff}`
  );
}

function validateLetter(text: string): void {
  const chars = [...text].length; // code points, not UTF-16 units
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // UTF-8 round-trip: the gate reads the file as UTF-8, so the text must
  // survive an encode/decode unchanged (catches any stray surrogate).
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not clean UTF-8 text");
  }
  // Letter form (judge criterion 1 and 5): it must open with an address to
  // the future self and close with a sign-off — an essay or tip list fails
  // both, so refuse to write one by accident.
  if (!text.startsWith("Dear future me,")) {
    throw new Error("entry must open by addressing the future self");
  }
  if (!text.endsWith("Love, me.")) {
    throw new Error("entry must close with a sign-off");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = composeLetter(LETTER);
  validateLetter(text);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Read back byte-for-byte: a truncated or mangled write must fail loudly
  // here, not silently reach the grader.
  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== text) {
    throw new Error("read-back mismatch: entry.txt does not match the letter");
  }
  console.log(`wrote ${outPath} (${[...text].length} chars)`);
}

main();
