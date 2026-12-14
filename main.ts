// Iteration v2 (2026-12-14): v1 ranked 4465/8330 in round 2 —
// the long courtroom sentence read slowly. Winner samples keep
// saying short-and-strange beats long-and-complete, so v2 cuts
// the same scene to four short beats: time, crime, blame, alibi.
// The fridge light still testifies, the cat still gets blamed,
// and the cat was still asleep on the light. Nothing else is
// needed; the last sentence is the whole defence.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const ENTRY =
  "3:07 a.m. He ate the lasagna and blamed the cat. The cat was asleep on me. I saw everything.";

if (ENTRY.length > CAP) {
  throw new Error(`over cap: ${ENTRY.length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`${ENTRY.length}/${CAP}`, ENTRY);
