import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast — entry text (own original line).
// The AI writes the apology, so even the apology itself stops
// sounding human: remorse, reformatted as corporate PR.
const ROAST =
  "The AI wrote my apology, so now even my regrets sound like a press release.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

function ensureOutputDir(): void {
  mkdirSync("/output", { recursive: true });
}

function writeEntry(): void {
  checkLine(ROAST);
  ensureOutputDir();
  // Write exactly one line, with no trailing newline, so the file
  // holds precisely the roast and nothing else.
  writeFileSync(OUTPUT_PATH, ROAST, "utf8");
}

writeEntry();
