// Restart Required to Update: The Honest One-Line Popup
// Entry program: writes the single popup line to /output/entry.txt.
// No input is read and no network is used, so every run produces
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "Restart required. Your 40 unsaved tabs will be replaced by one tab: this update's changelog.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function verifyWritten(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error(
      `read-back mismatch: wrote ${expected.length} characters, ` +
        `read back ${written.length}`,
    );
  }
}

function main(): void {
  checkLine(ENTRY_LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
  verifyWritten(OUTPUT_PATH, ENTRY_LINE);
  console.log(`wrote ${ENTRY_LINE.length} characters to ${OUTPUT_PATH}`);
}

main();
