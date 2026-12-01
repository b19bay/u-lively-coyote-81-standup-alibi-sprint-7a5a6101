// Standup Alibi Sprint.
// Writes the one-sentence standup excuse to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed standup because I was on a call with the client, explaining that the feature they want already exists — it is called the standup I am missing.";

// Gate validation (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 180 characters, not only white space, and one single sentence.
// Fail loudly rather than ship an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-180 character gate: ${LINE.length} chars`);
}
if (LINE !== LINE.trim() || LINE.split(".").length !== 2) {
  throw new Error("entry line must be one single sentence with no trailing newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
