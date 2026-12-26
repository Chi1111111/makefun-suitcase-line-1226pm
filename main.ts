// One Line From Your Suitcase After the Trip — make.fun entry generator.
// Slug: u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d
// Writes the suitcase's one line to entry.txt and prints JSON.
// No dependencies. Run with Node.js 22.6+ (type stripping handles .ts):
//   node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "Three chargers, one hoodie worn all week, a damp swimsuit still zipped inside me — six days by this door now; open me before I start smelling like the trip.";

const MAX_CHARACTERS = 160;
if (entry.length === 0 || entry.length > MAX_CHARACTERS) {
  throw new Error(`Entry must be 1-${MAX_CHARACTERS} characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (entry.trim() !== entry) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
