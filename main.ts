// Wallet Horoscopes for Next Week — make.fun entry.
// Writes next week's horoscope for a crypto wallet, one line, to /output/entry.txt.
// Gate: UTF-8, 1 to 140 characters, not only white space. Brief: one line, at most 20 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Wallet, next week: you finally sell Tuesday; it triples Wednesday. Lucky color: green, on everyone else's screen.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function checkGate(text: string): void {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (text.trim().length === 0) throw new Error("horoscope is only white space");
  if (chars > MAX_CHARS) throw new Error(`horoscope is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (words > MAX_WORDS) throw new Error(`horoscope is ${words} words; brief allows ${MAX_WORDS}`);
  if (/[\r\n]/.test(text)) throw new Error("horoscope must be one line");
}

checkGate(HOROSCOPE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HOROSCOPE, "utf8");
console.log(`wrote ${[...HOROSCOPE].length} chars, ${HOROSCOPE.trim().split(/\s+/).length} words`);
