// The GPS Has No Idea Where You Are — make.fun entry program.
// Writes exactly one joke line, spoken by a GPS unit to a lost driver,
// to entry.txt inside the grader-provided output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed gate accepts UTF-8 text of 1 to 200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// One calm, helpful navigation announcement. The unit cannot route
// the lost driver anywhere, so it reclassifies the driver as a map
// feature — roadworks — and reroutes everyone else around them. The
// laugh is the machine-logic inversion: you are not off the map, you
// are the obstacle on it. Chosen by GLM duels: beat the ditch/hedge
// line 2-0 (margins 3+2) and the bakery line in head-to-head leg 1.
const ENTRY_TEXT =
  "Good news: I have added you to the map as roadworks, so everyone else is now being routed around you.";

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
  // The grader reads the file as a different user; pin the mode
  // explicitly instead of trusting the process umask.
  chmodSync(target, 0o644);
}

main();
