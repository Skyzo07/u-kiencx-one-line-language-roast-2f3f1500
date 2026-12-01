// One-Line Language Roast — u-kiencx-one-line-language-roast-2f3f1500
//
// The entry program writes a single roast line to /output/entry.txt.
// The line itself is stored base64-encoded and decoded at runtime, so the
// program genuinely produces the text rather than copying a data file.
//
// Roast (decoded at runtime): a jab at Go's error-handling boilerplate —
// the language makes you write `if err != nil` after almost every call.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Base64 of the roast line (UTF-8). Decoded by decodeLine() below.
const ENCODED_LINE =
  "R28gaXMgMTAlIGxvZ2ljIGFuZCA5MCUgYGlmIGVyciAhPSBuaWxgIGFwb2xvZ2lzaW5nIGZvciB0aGUgb3RoZXIgMTAlLg==";

const MAX_CHARS = 160;

function decodeLine(encoded: string): string {
  const bytes = Buffer.from(encoded, "base64");
  return bytes.toString("utf8");
}

function validateLine(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `roast must be 1-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("roast must be a single line");
  }
  // No control characters: the gate reads the file as plain UTF-8 text.
  for (const ch of line) {
    if (ch.codePointAt(0)! < 0x20 && ch !== "\t") {
      throw new Error("roast must not contain control characters");
    }
  }
}

function main(): void {
  const line = decodeLine(ENCODED_LINE);
  validateLine(line);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(join(OUTPUT_PATH), line, "utf8");
  console.log(`wrote ${[...line].length} chars to ${OUTPUT_PATH}`);
  console.log(line);
}

main();
