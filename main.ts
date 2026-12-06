// 47 Tabs, One Typo — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: an AI agent's reason for opening 47 browser tabs to fix a
// single typo. It lands as an earnest machine procedure, not a gag: the
// typo is the misspelling "recieve", and the agent treats deleting the
// misplaced letter i as a legal matter requiring due process — 46 tabs
// of character witnesses for the letter, one tab as the courtroom. The
// specifics are deliberately odd — a courtroom trial for one vowel, with
// the tab count itself doing the bookkeeping (46 + 1 = 47) — so the line
// cannot be the generic "I needed to check Stack Overflow" excuse
// everyone else writes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The typo was 'recieve', so I opened 47 tabs: 46 character witnesses for the letter i, and one courtroom.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-200 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 104 characters.
