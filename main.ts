// The GPS Has No Idea Where You Are — make.fun entry program.
// Writes exactly one joke line, spoken by a GPS unit to a lost driver,
// to entry.txt inside the grader-provided output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed gate accepts UTF-8 text of 1 to 200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Revision HR2: a live navigation instruction up front, the counted
// cause in four words — four missed turns — and the verdict those
// turns produce: the driver is roadworks now. The final beat is a
// direct instruction to the driver-as-obstacle: while everyone else
// is routed around them, they are calmly told not to move. The
// cheerful confidence is performed by directing the lost driver
// into the consequence, and "continue straight" turns funnier on a
// second reading — the unit is still issuing instructions to a
// driver it has just declared a permanent obstacle.
const ENTRY_TEXT =
  "In 300 feet, continue straight. Four missed turns make you roadworks now: while everyone else is routed around you, please do not move.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function countCharacters(text: string): number {
  // Spread counts Unicode code points, matching the gate's character
  // count for any multi-byte characters.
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
  // The grader reads the file as a different user; pin the mode
  // explicitly instead of trusting the process umask.
  chmodSync(target, 0o644);
}

main();
