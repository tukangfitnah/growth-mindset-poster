// Output contract: /output/entry.txt receives exactly this one joke line, byte-for-byte, with no trailing newline appended.
// One line of office comedy for the One-Line Office Joke Laugh-Off: the
// office plants died, and HR's fix was a poster, not a watering can.
//
// The whole entry is this single line. The program's only job is to
// put it, exactly as written here, into /output/entry.txt — no input
// to read, no branch to take, no formatting beyond the line itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The office plants died, so HR replaced them with a poster that says 'growth mindset'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
