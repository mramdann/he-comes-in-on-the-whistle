import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one line, 1-200 characters, no trailing newline.
const line =
  "'Dock of the Bay,' ten years in my headphones. " +
  "Otis had no words for the end, so he whistled it. " +
  "Dad's losing his words. " +
  "I hand him an earbud, he still comes in on the whistle, and we play it again.";

const length = [...line].length;
if (length < 1 || length > 200 || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one line of 1-200 characters, got ${length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");

// Read it back: a short or mangled write should fail the run, not reach the judge.
if (readFileSync(outputFile, "utf8") !== line) {
  throw new Error(`${outputFile} does not hold the line that was written`);
}
