// The GPS Has No Idea Where You Are — make.fun entry program.
// Writes exactly one joke line, spoken by a GPS unit to a lost driver,
// to entry.txt inside the grader-provided output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed gate accepts UTF-8 text of 1 to 200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// One calm, helpful navigation announcement. The unit has proudly
// located the driver in a ditch and recommends the hedge as a shortcut.
const ENTRY_TEXT =
  "Good news — I have located you. You are in a ditch. The next exit is behind you, but I recommend you drive through the hedge to save time. You are welcome.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function countCharacters(text: string): number {
  // Spread counts Unicode code points, matching the gate's character
  // count for the em dash and any other multi-byte characters.
  return [...text].length;
}

function validateEntry(text: string): void {
  const length = countCharacters(text);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry length ${length} outside gate ${MIN_CHARS}..${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single spoken line");
  }
}

function main(): void {
  validateEntry(ENTRY_TEXT);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY_TEXT, "utf8");
}

main();
