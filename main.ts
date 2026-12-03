// The Apology After the Wrong Fix — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: an AI agent's apology for confidently fixing
// the wrong bug — the fix is flawless, it is just in the wrong place.
// The form stays sincerely apologetic; the details do the damage, and the
// replaced page's regards close it like a signature.
//
// Why this shape: the competition asks for an apology, so the program is
// deliberately boring — one constant, one validator, one write. All of the
// comedy lives in the single line itself, not in any machinery around it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..200 characters, a single line, not only whitespace.
const TEXT =
  "I sincerely apologize for fixing the wrong bug with total confidence: the checkout page is now flawless, and the login page it replaced sends its regards.";

const LIMIT = 200;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
