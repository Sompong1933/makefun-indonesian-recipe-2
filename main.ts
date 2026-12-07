// Soto Lamongan recipe entry: copies entry.txt into the make.fun output
// directory and verifies the copy byte-for-byte, so the judge reads exactly
// the recipe as written. Node 22, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sourceDir = dirname(fileURLToPath(import.meta.url));
const recipe = readFileSync(join(sourceDir, "entry.txt"), "utf8");

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${recipe.length}`);
}
if (recipe.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");

const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== recipe) {
  throw new Error("read-back mismatch: output differs from entry.txt");
}

console.log(`wrote ${recipe.length} characters to ${outPath} (read-back verified)`);
