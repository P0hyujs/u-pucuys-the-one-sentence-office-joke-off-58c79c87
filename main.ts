// The One-Sentence Office Joke-Off — one original office-life joke,
// exactly one sentence, under 200 characters. Writes entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked IT for a second monitor and got a lecture on gratitude, a ticket number, and a screensaver of a second monitor.";

function main(): void {
  // Gate: 1-199 UTF-8 characters, exactly one sentence, not only whitespace.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`line is ${chars} chars, gate is 1-199`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`expected exactly 1 sentence, found ${sentences.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  // Read back and verify the written file is exactly the intended line.
  const back = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (back !== LINE + "\n") {
    throw new Error("read-back mismatch: entry.txt does not match the intended line");
  }
  console.log(`office-joke-off: verified entry.txt (${chars} chars, 1 sentence, in gate)`);
}

main();
