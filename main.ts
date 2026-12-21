import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 280;
const OUTPUT_FILENAME = "entry.txt";

// Cat's own voice, zero remorse: reframe the crime as a safety audit
// the human should be grateful for, with the cat as the only life
// that mattered in the room. Revised after a first run: added the
// middle beat of filing the report by sitting on the evidence, so the
// excuse escalates instead of ending on the first joke.
const LINE =
  "I didn't knock it over; I ran a surprise gravity audit, it failed, and I have filed my report by sitting on the evidence. Frankly, you should thank me before it fell on someone important — me.";

function resolveOutputDir(): string {
  return process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function validateLine(line: string): string {
  const trimmed = line.trim();
  if (!trimmed) throw new Error("Line must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("Line must be a single line");
  if (trimmed.length > MAX_LENGTH) {
    throw new Error(`Line exceeds ${MAX_LENGTH} characters: ${trimmed.length}`);
  }
  return trimmed;
}

function main(): void {
  const line = validateLine(LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILENAME), `${line}\n`, "utf8");
}

main();
