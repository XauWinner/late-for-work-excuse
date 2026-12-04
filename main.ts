// One Line Only: The Late-for-Work Excuse Contest
// Writes one excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm late because a pigeon moved into my car, laid 2 eggs on the steering wheel, and now I pay it rent.";

// Gate: UTF-8 text of 1 to 120 characters, not only white space.
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes < 1 || bytes > 120) {
  throw new Error(`LINE must be 1-120 bytes, got ${bytes}`);
}
// The gate counts characters, so check code points too (bytes alone would
// let 60 two-byte chars pass at 120 bytes but 60 chars, and would reject
// a 120-char line with multi-byte characters at over 120 bytes).
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`LINE must be 1-120 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
// One sentence: strip one trailing terminator, reject any remaining.
const core = LINE.replace(/[.!?]$/, "");
if (/[.!?]/.test(core)) {
  throw new Error("LINE must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
