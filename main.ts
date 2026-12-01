// Standup alibi: one line, one excuse — the excuse is the standup itself.
// The program prints nothing; it writes the line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ALIBI =
  "I missed standup on a 40-minute client call, explaining the feature they want already exists — it is called the standup I am missing.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`alibi fails the 1-180 character gate: ${chars} chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("alibi must not be only whitespace");
  }
  if (text.split(".").length !== 2 || !text.endsWith(".")) {
    throw new Error("alibi must be one single sentence ending in a full stop");
  }
}

function main(): void {
  checkGate(ALIBI);
  const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ALIBI, "utf8");
}

main();
