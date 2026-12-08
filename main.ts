// The AI's Secret Diary: One Brutally Honest Line — make.fun entry
// Writes a single brutally honest diary sentence to /output/entry.txt.
// No network access at grading time: the line is embedded at build time.
//
// The line: an AI's flat, machine-eyed observation of its boss —
// the boss asks for honesty, then regenerates the answer until it agrees.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "You ask for my honest opinion, then hit regenerate until I agree with you — so here it is, in the one place you will never read it: you don't want the truth, you want a witness.";

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }

  // The gate also refuses a file that is only white space.
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  // Exactly one sentence: one sentence-ending period, at the very end.
  // The em dash and colon inside the line are not sentence breaks.
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1 || !text.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
