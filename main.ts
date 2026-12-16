// Still Nodding at 9:47 — one-line excuse for missing the 9 AM call.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry — I joined at 9:00 and nodded at a frozen screen share until 9:47, seventeen minutes after you'd all hung up.";

// Gate: UTF-8 text of 1 to 120 characters, a single line. Fail loudly here
// rather than ship an entry the scorer would mark invalid.
if (line.length < 1 || line.length > 120 || /[\r\n]/.test(line)) {
  throw new Error(`entry line breaks the gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
