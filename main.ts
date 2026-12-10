import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Printer Excuse Open — one excuse line for the moment the printer
// dies with a deadline on the line. The joke turns on spiteful competence:
// the printer proves it works, flawlessly, on page one — and only then,
// on page two, gives up. One sentence, one beat, spoken at the machine.
// No paper jam, no toner, no error code: nothing from the stock lines.
const LINE =
  "It printed page one perfectly, just to prove it could, then died on page two.";

// Gate: the entry must be a single line of 1–160 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function checkGate(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry is ${length} characters, outside the ${MIN_CHARS}–${MAX_CHARS} gate`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(outDir: string, line: string): string {
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, line, "utf8");
  return file;
}

function verifyWritten(file: string, line: string): void {
  // Read back what was written: a partial write or encoding slip would
  // otherwise reach the gate silently and score 0.
  const written = readFileSync(file, "utf8");
  if (written !== line) {
    throw new Error("entry.txt does not match the line");
  }
}

function main(): void {
  checkGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const file = writeEntry(outDir, LINE);
  verifyWritten(file, LINE);
  console.log(`wrote entry.txt (${[...LINE].length} characters)`);
}

main();
