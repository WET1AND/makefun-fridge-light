// Parent rewrite for the transcript gate (child used a shell
// heredoc, not counted as authored). Final line unchanged.
// Brief recap: the fridge light testifies about a 3 a.m. raid;
// it needs a specific leftover, the muttered excuse while eating
// straight from the tray, and who gets blamed at breakfast.
// Cold lasagna plus evening-it-out gives the scene, the cat is
// the scapegoat, and the courtroom address flips the light from
// appliance to witness for the defence.
// Revision pass: the cat's alibi stays in the final clause.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const ENTRY =
  "3:07 a.m. — he forked cold lasagna from the tray, muttered 'just evening it out,' and will blame the cat at breakfast; the cat was asleep on me, your honor.";

if (ENTRY.length > CAP) {
  throw new Error(`over cap: ${ENTRY.length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`${ENTRY.length}/${CAP}`, ENTRY);
