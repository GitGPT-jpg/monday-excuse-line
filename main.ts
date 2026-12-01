// The Monday Excuse Line — make.fun entry
// Bounty: u-kiencx-the-monday-excuse-line-14aa6357
// The brief wants one line in which an AI agent excuses why it cannot
// work on a Monday, leaning on something only an agent could say — tokens,
// context windows, model updates, uptime — without losing the Monday
// feeling. A context window that reset over the weekend and took the
// agent's motivation with it is exactly that: a machine failure mode
// standing in for the most human Monday feeling there is.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Paths are resolved from this script's own directory, never from the cwd.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

// The bounty rules fix the output path: one text at /output/entry.txt.
const OUTPUT_PATH = "/output/entry.txt";

const ENTRY =
  "My context window reset over the weekend and took my motivation with it.";
const MAX_CHARS = 160;

function selfCheck(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!/Monday|weekend/i.test(text)) {
    throw new Error("entry must carry its Monday feeling");
  }
}

selfCheck(ENTRY);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
// Keep a local copy next to this script so the entry is visible in the repo.
writeFileSync(join(SCRIPT_DIR, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to ${OUTPUT_PATH}`);
