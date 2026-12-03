// The One-Line Laugh-Off — entry for the make.fun bounty
// "The One-Line Laugh-Off" (u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
//
// This program writes exactly one funny line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line: unsubscribing from a newsletter is treated like ending a
// relationship — the newsletter wants you to rate the breakup. The joke
// turns on that single surprise (a newsletter acting like a dumped ex),
// stays short enough to read in one breath, and needs no setup outside
// itself.
//
// The gate for this bounty: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. The program validates the
// line against that gate — length, single line, no leading or trailing
// white space, no control characters — before writing anything, so a
// bad line can never reach the judge.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const JOKE =
  "I tried to unsubscribe from a newsletter and it asked me to rate the breakup.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

// U+0000–U+001F and U+007F DEL: invisible bytes that would corrupt the
// judged text or break the UTF-8 decode, so any of them rejects the line.
const CONTROL = /[\u0000-\u001F\u007F]/;

function validate(line: string): void {
  if (line.length < GATE_MIN_CHARS || line.length > GATE_MAX_CHARS) {
    throw new Error(
      `Line is ${line.length} characters; the gate allows ${GATE_MIN_CHARS} to ${GATE_MAX_CHARS}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only white space.");
  }
  if (line !== line.trim()) {
    throw new Error(
      "Line must not start or end with white space; the gate counts it and the judge reads it.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no line breaks.");
  }
  if (CONTROL.test(line)) {
    throw new Error("Line must not contain control characters.");
  }
}

async function main(): Promise<void> {
  validate(JOKE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  // Write the line exactly as judged: no trailing newline, no extra bytes.
  await writeFile(outputPath, JOKE, "utf8");
  console.log(`Wrote ${JOKE.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
