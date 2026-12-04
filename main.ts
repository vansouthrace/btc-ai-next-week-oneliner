import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic: the same single-sentence prediction is written on every
// run, with no timestamps, randomness, or environment-dependent content.
const LINE =
  "Next week Bitcoin crashes to $50K, one AI agent buys the dip, and the other 39,999 file a class action against it.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
