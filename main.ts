import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one line, 1-200 characters, no trailing newline.
const line =
  "'Dock of the Bay,' eleven years in my headphones. " +
  "Otis had no words for the ending, so he whistled it. " +
  "Dad's losing his words now. " +
  "I hand him an earbud and he comes in on time.";

const length = [...line].length;
if (length < 1 || length > 200 || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one line of 1-200 characters, got ${length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
