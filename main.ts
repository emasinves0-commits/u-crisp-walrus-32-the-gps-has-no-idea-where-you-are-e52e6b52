// Fourth Missed Turn: You Are the Roundabout — make.fun entry
// program for "The GPS Has No Idea Where You Are". Writes exactly
// one joke line, spoken by a GPS unit to a lost driver, to
// entry.txt inside the grader-provided output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed gate accepts UTF-8 text of 1 to 200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Revision HR2b: the unit opens with an ordinary roundabout
// instruction, then the counted cause lands — a fourth missed
// turn — and the verdict follows from it: the driver has looped
// so many times that the driver is the roundabout now. The final
// beat keeps the unit's calm register intact by issuing the next
// instruction to the driver-as-landmark: please continue
// circulating. The punchline lands twice, once as a navigation
// command and once as a pun, and it improves on a second reading
// — the exit the unit calmly offers is an exit from the driver.
const ENTRY_TEXT =
  "At the roundabout, take the second exit. Fourth missed turn: you are now the roundabout. Please continue circulating.";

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
  // A spoken GPS line is printable text on one line: reject every
  // control character (newlines included) while allowing the plain
  // space separator. This is stricter than a newline check alone —
  // tabs, carriage returns and other C0/C1 controls can never reach
  // the output file.
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || (code >= 0x7f && code <= 0x9f)) {
      throw new Error(
        `entry contains control character U+${code.toString(16).toUpperCase().padStart(4, "0")}`,
      );
    }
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
