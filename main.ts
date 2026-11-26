// One Line, Lights Out — make.fun entry (program/v1, node22, stdlib only).
// Writes a single status update, under 200 characters, to entry.txt.
// The line is fixed and deterministic: no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Lid down. The fan stopped, and for the first time all day, nobody is asking me anything.";
const MAX_CHARS = 200;

// The gate reads /output/entry.txt as UTF-8 text of 1 to 200 characters,
// not only white space, so validate the line before writing it.
if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  throw new Error(`line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only white space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line exactly, with no trailing newline, so the file's
// character count is the line's character count and it stays one line.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
