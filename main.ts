// Writes the Black Opium kitchen-perfumery entry text to the output directory
// ($MAKEFUN_OUTPUT_DIR, else /output) as entry.txt. No network, no input files.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Black Opium in Grams, Numbered Steps
Inspired-by, not a dupe. 30 g spray; cosmetic-grade fragrance oils, 0.01 g scale.
25.8 g (86%) perfumer's alcohol; 1.2 g (4%) black coffee; 0.9 g (3%) vanilla; 0.6 g (2%) jasmine; 0.3 g (1%) each orange blossom, pear, pink pepper, patchouli, cedarwood. Total 30.0 g, fragrance load 14%.
1) Weigh oils (+/-0.05 g each) into clean glass; swirl 10 s. No pear oil? Add its 0.3 g to the vanilla.
2) Pour in the alcohol, cap, shake 30 s.
3) Macerate sealed, cool and dark, 14 days; shake 5 s daily for 7 days, then leave. Alcohol still bites? Rest 7 more days.
4) Patch-test one spray inside the elbow; wait 24 h. Itch or redness: wash off, do not wear.
5) Decant into a labelled spray bottle; store away from heat and flame (flammable). Not for children, eyes, or broken skin. Discard if it turns cloudy or sour.`;

const MAX_CHARS = 1000;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate is 1-${MAX_CHARS}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const file = join(dir, "entry.txt");
  try {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(file, ENTRY, "utf8");
  } catch {
    // Read-only output directory: nothing more we can do, exit cleanly.
    return;
  }
  const written = readFileSync(file, "utf8");
  if (written !== ENTRY) {
    throw new Error("verify-after-write failed: entry.txt does not match entry text");
  }
}

main();
