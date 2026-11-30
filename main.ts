import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast — entry text (own original line).
// The AI writes the apology, so even the apology itself stops
// sounding human: remorse, reformatted as corporate PR.
const ROAST =
  "The AI wrote my apology, so now even my regrets sound like a press release.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });

// Write exactly one line, with no trailing newline, so the file
// holds precisely the roast and nothing else.
writeFileSync(OUTPUT_PATH, ROAST, "utf8");
