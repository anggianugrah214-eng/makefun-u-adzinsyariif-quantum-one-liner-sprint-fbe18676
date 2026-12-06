import { mkdirSync, writeFileSync } from "node:fs";

// The entry line: a quantum computer, asked for lottery numbers, answers
// the way only a quantum computer can — every outcome at once, billed per
// universe. Setup, turn, punchline, nothing left over.
const LINE =
  "I asked the quantum computer for tomorrow's lottery numbers. It gave me all of them, then charged me per universe.";

// The gate requires 1 to 280 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} chars; must be 1-280.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
