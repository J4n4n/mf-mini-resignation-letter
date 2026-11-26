// Mini #3 — The Funniest One-Line Resignation Letter
// Takes the one-line entry out of the bot directory, stages a copy in the
// output directory, then validates its length and echoes it back.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Where the bot drops its entry, and where the finished copy should land.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 140;

const ENTRY_NAME = "entry.txt";

function entryPaths() {
  return {
    source: join(BOT_DIR, ENTRY_NAME),
    dest: join(OUT_DIR, ENTRY_NAME),
  };
}

function stageEntry(): string {
  const { source, dest } = entryPaths();
  mkdirSync(OUT_DIR, { recursive: true });
  copyFileSync(source, dest);
  return dest;
}

// The letter ends with a single line feed that marks the end of the file,
// not part of the letter itself — drop just that one if it is there.
function stripOneTrailingNewline(content: string): string {
  return content.endsWith("\n") ? content.slice(0, -1) : content;
}

function readStagedEntry(filePath: string): string {
  const raw = readFileSync(filePath, "utf8");
  return stripOneTrailingNewline(raw);
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function validateEntry(letter: string): void {
  if (letter.length === 0) {
    fail("Error: entry.txt is empty.");
  }
  if (letter.length > MAX_CHARS) {
    fail(`Error: entry is ${letter.length} characters, over the ${MAX_CHARS} character limit.`);
  }
}

function report(letter: string): void {
  console.log(`Character count: ${letter.length}`);
  console.log(letter);
}

const stagedPath = stageEntry();
const letter = readStagedEntry(stagedPath);
validateEntry(letter);
report(letter);
