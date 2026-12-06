// main.ts — writes the Soto Lamongan recipe to /output/entry.txt.
// Entry for make.fun bounty "One Perfect Dish: The Indonesian Recipe Bounty".
// Gate: /output/entry.txt must be 1-1000 UTF-8 characters, not only white space.
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
if (!/^SOTO LAMONGAN/.test(text)) {
  throw new Error("entry.txt must start with the dish name");
}
const steps = text.match(/^ *[123]\. /gm) ?? [];
if (steps.length < 3) {
  throw new Error(`entry.txt must have numbered steps, found ${steps.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
const bytes = Buffer.byteLength(text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters, ${bytes} bytes).`);
console.log(text);
