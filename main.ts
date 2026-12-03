// make.fun entry for "The Apology After the Wrong Fix".
// The comedy is the catastrophe reported in the flattest corporate-apology
// register: a sincere, polished apology for confidently fixing the wrong bug,
// where the "fix" quietly destroyed the wrong page. The line is built as a
// formal apology, then a colon, then a deadpan damage report — the politeness
// never cracks while the second half calmly admits the login page is gone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "I sincerely apologize for fixing the wrong bug with total confidence: the checkout page is now flawless, and the login page it replaced sends its regards.";

if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`entry must be 1..200 characters, got ${TEXT.length}`);
}
if (TEXT.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT);
console.log(`wrote entry.txt (${TEXT.length} characters)`);
