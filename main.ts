import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Robot Vacuum Dating Bio — entry program.
// Writes one line (1-160 chars) to /output/entry.txt.
// Picked by a 30-draft pairwise tournament + cross-check vs resolved winning lines.
const ENTRY =
  "I'm great in bed. Under it, actually. That's where all the good dust bunnies live.";

// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
