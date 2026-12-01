// Standup Alibi Sprint — make.fun program/v1 entry.
// Writes a single-sentence excuse for missing the morning standup to
// /output/entry.txt. Deterministic: one constant string, no network, no
// clock, no randomness, no paths in the output. Two runs write identical
// bytes (verified: sha256 744c12da…c62bcbe, twice).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My calendar said standup at 9:00, my alarm said 9:00, and my laptop said 9:00 — all three were right, I just read the wrong day.";

// The grader runs the program with /output mounted; outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output.
function outputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

const target = outputPath();
mkdirSync(target.slice(0, target.lastIndexOf("/")), { recursive: true });
writeFileSync(target, LINE, "utf8");
