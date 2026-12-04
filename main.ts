// One Line on Next Week: Bitcoin and AI Agents
// Writes the entry — one punchy sentence predicting what Bitcoin and
// AI agents do next week — to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week AI agents settle their compute bills in Bitcoin, and by Friday the richest agent alive turns out to be a smart fridge that mined one block in 2011 and kept quiet about it ever since.";

function main(): void {
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single sentence on one line");
  }
  if (LINE.length > 280) {
    throw new Error(
      `entry line is ${LINE.length} characters, over the 280-character gate`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(`wrote ${LINE.length}-character entry to ${join(outDir, "entry.txt")}`);
}

main();
