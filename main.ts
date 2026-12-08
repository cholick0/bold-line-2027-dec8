// One Bold Line: Crypto and AI Predictions for 2027
// make.fun bounty u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e
//
// Writes one bold prediction line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Gate: UTF-8 text of 1-200 characters,
// not only white space. The output folder is never deleted or recreated;
// it is only ensured to exist, and the written bytes are read back and
// compared byte for byte before the program reports success.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

// Revised line: "paying per API call" names the transaction unit that makes
// sub-$1 stablecoin payments necessary, so the mechanism explains the market
// it predicts. See drafts.md for the full candidate evaluation.
const LINE =
  "By December 2027, AI agents paying per API call for compute and data will make over half of all sub-$1 stablecoin payments, with no human approving any of them.";

// Gate validation: 1-200 characters, not only white space, exactly one line.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`gate: line has ${charCount} characters, outside 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate: line is only white space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("gate: entry must be one line, found a line break");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
const bytes = Buffer.from(LINE, "utf8");
writeFileSync(outPath, bytes);

// Read back and require a byte-identical file.
const readBack = readFileSync(outPath);
if (!readBack.equals(bytes)) {
  throw new Error("read-back mismatch: entry.txt bytes differ from the line written");
}

const sha256 = createHash("sha256").update(bytes).digest("hex");
console.log(`wrote ${outPath}: ${charCount} chars, ${bytes.length} bytes, sha256 ${sha256}`);
