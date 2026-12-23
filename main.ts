import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-Line Cheeseburger Recipe: one line, at most 160 characters,
// judged tastiest and closest to a classic McDonald's cheeseburger.
//
// Candidates considered:
//  A. "Sear thin beef patty with salt & pepper, melt American cheese on
//      top, serve on toasted bun with ketchup, mustard, diced onions,
//      pickles; wrap briefly to meld." (158) — clear but flat: no
//      texture, no soft bun, vague wrap time.
//  B. "Toasted soft bun; thin beef patty griddled crisp-edged,
//      salt+pepper, American cheese melted on top, ketchup, mustard,
//      diced onion, pickles; wrap 1 min to meld." (159) — better
//      texture and timing, but reads as a list, not steps.
//  C. "Toast soft bun; griddle thin beef patty crisp, salt+pepper, melt
//      American cheese atop; ketchup, mustard, diced onion, tangy
//      pickles; wrap 1 min to steam-meld." (158) — active verbs and
//      the steam-meld finish, but "crisp" alone undersells the edge.
//
// Revision: keep C's step order (bun -> patty -> cheese -> condiments
// -> wrap), restore "crisp-edged", and spend the last characters on a
// concrete pickle count instead of an adjective. Every classic cue
// survives: soft toasted bun, thin salted patty, American cheese,
// ketchup, mustard, diced onion, pickles, wrapped to steam together.
const ENTRY =
  "Toast soft bun; griddle thin beef patty crisp-edged, salt+pepper, melt American cheese atop; ketchup, mustard, diced onion, 2 pickles; wrap 1 min to steam-meld.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry is ${chars} characters, must be 1-160`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be one line");
for (const word of ["bun", "patty", "cheese"]) {
  if (!ENTRY.toLowerCase().includes(word)) {
    throw new Error(`entry must name a ${word}`);
  }
}

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");
if (!readFileSync(outPath).equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${outPath} (${chars} characters)`);
