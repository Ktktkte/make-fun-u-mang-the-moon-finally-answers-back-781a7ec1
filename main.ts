// SPDX-License-Identifier: MIT
// The Moon Finally Answers Back — make.fun program/v1 entry.
// Writes one line, in the Moon's voice, to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The line itself. Rewritten in this fix-up session: tighter, sharper,
// and it leads with the four-billion-year wait instead of burying it.
const LINE =
  "Four billion years of howling, wishing, and promises to change — and not one of you has ever wished for something original.";

// Validate the line before touching the filesystem: one non-blank line,
// 1–140 characters, exactly as the competition requires.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140 || /^\s*$/.test(line)) {
    throw new Error(
      `entry line must be 1-140 non-blank characters, got ${line.length}`,
    );
  }
}

// Anchor: resolve everything relative to this script file, never process.cwd().
// The script directory itself is never written to; output goes only to
// $MAKEFUN_OUTPUT_DIR (or /output when the variable is unset).
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function writeEntry(line: string): void {
  validateLine(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

writeEntry(LINE);
