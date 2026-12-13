// "One Line to Your Boss You'd Never Send" — make.fun bounty entry.
//
// Writes exactly one line to entry.txt in the output directory: the line
// you would say to your boss if there were no consequences. The output is
// a fixed string, so every run produces byte-identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You time my bathroom breaks off my Teams dot, so yes, I bought a mouse jiggler — it works harder than you, and my bladder is not a KPI.";

// The gate accepts 1-200 characters of UTF-8, not only whitespace.
const characterCount = [...LINE].length;
if (characterCount < 1 || characterCount > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${characterCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
