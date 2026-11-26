// SPDX-License-Identifier: MIT
// The Moon Finally Answers Back — make.fun program/v1 entry.
// Writes one line, in the Moon's voice, to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The line itself. Written here, in-session, as the entry's only content.
const LINE =
  "You howl, you wish, you promise you'll change. Four billion years of this — and not one of you has wished for something original yet.";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
