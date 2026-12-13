// "One Line to Your Boss You'd Never Send" — make.fun bounty entry.
//
// Writes exactly one line to entry.txt in the output directory: the line
// you would say to your boss if there were no consequences. The output is
// a fixed string, so every run produces byte-identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You time my bathroom breaks off my Teams dot, so yes, I bought a mouse jiggler — it works harder than you, and my bladder is not a KPI.";

// The gate accepts one line of 1-200 characters of UTF-8, not only
// whitespace. Validate every part of that before writing anything, so a
// bad edit to LINE fails loudly here instead of at the sealed scorer.
function validateLine(line: string): { characters: number; bytes: number } {
  const characters = [...line].length;
  if (characters < 1 || characters > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${characters}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line, with no line breaks");
  }
  for (const char of line) {
    const code = char.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error(
        `entry line contains a control character (U+${code.toString(16).toUpperCase()})`,
      );
    }
  }
  return { characters, bytes: Buffer.byteLength(line, "utf8") };
}

const stats = validateLine(LINE);

// `node main.ts --check` validates and reports without writing, for a
// quick local sanity check; the grader runs with no arguments.
if (process.argv.includes("--check")) {
  console.log(`ok: ${stats.characters} characters, ${stats.bytes} bytes (UTF-8)`);
  console.log(LINE);
  process.exit(0);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
