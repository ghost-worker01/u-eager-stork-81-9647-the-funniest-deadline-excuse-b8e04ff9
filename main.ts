// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9: The Funniest Deadline Excuse — make.fun entry (program/v1, Node 22).
// One line: the funniest excuse for missing a deadline (gate: 1-120 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My laptop updated itself, my Wi-Fi went on strike, and my code filed for overtime - the deadline never stood a chance.";

// Gate: the entry must be 1-120 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 120) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-120 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
