import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Printer Excuse Open — one excuse line for the moment the printer
// dies with a deadline on the line. The joke turns on spiteful competence:
// the printer proves it works, flawlessly, on page one — and only then,
// on page two, gives up. One sentence, one beat, spoken at the machine.
// No paper jam, no toner, no error code: nothing from the stock lines.
const LINE =
  "It printed page one perfectly, just to prove it could, then died on page two.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back what was written: a partial write or encoding slip would
// otherwise reach the gate silently and score 0.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) throw new Error("entry.txt does not match the line");
console.log(`wrote entry.txt (${[...LINE].length} characters)`);
