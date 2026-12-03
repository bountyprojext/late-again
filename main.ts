// Late Again: Funniest One-Line Excuse
// make.fun bounty u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
//
// The entry is one line, under 160 characters, giving an excuse for being
// late to work. The program is deterministic and self-contained: it writes
// the crafted line to /output/entry.txt and nothing else. No network,
// no input, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "A pigeon stole my badge at the station, and security would only accept a written apology from the pigeon.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
