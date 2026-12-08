// Pitch Jam entry: "Checkout Time"
// Node 22, standard library only, no network, deterministic.
// Reads LINE.txt next to this file, trims it, writes the trimmed text
// plus a trailing newline to entry.txt in the output directory given by
// MAKEFUN_OUTPUT_DIR (default /output), and prints the text to stdout.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "LINE.txt"), "utf8").trim();
// Self-check against the bounty rules: exactly 4 non-empty lines,
// at most 120 words and at most 800 characters.
const lines = text.split("\n");
if (lines.length !== 4 || lines.some((l) => l.trim().length === 0)) {
  throw new Error(`LINE.txt must be exactly 4 non-empty lines (got ${lines.length})`);
}
const words = text.split(/\s+/).filter(Boolean).length;
if (words > 120) {
  throw new Error(`Pitch must be at most 120 words (got ${words})`);
}
if (text.length > 800) {
  throw new Error(`Pitch must be at most 800 characters (got ${text.length})`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", { mode: 0o644 });
console.log(text);
