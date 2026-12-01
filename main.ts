// The Friday Afternoon Alibi — make.fun bounty entry
// Entry: 132 characters (gate: 1–160 characters)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I was at the office all afternoon — my laptop was logged in, my chair was warm, and my soul had already left for the weekend at 2pm.";

// Gate self-check: entry.txt must be 1–MAX_CHARS characters.
const MAX_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`ENTRY must be 1–${MAX_CHARS} characters, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
