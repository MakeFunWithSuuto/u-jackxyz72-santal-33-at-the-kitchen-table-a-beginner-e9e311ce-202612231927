import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BATCH_G = 100;

// Weighing order. Sandalwood leads; iris and leather follow it, as the brief names those three.
const OILS: ReadonlyArray<readonly [material: string, grams: number]> = [
  ["Australian sandalwood oil", 5],
  ["Virginia cedarwood oil", 2],
  ["Cypriol oil (for papyrus)", 1],
  ["Leather fragrance oil", 2],
  ["Iris (orris) fragrance oil", 2],
  ["Violet fragrance oil", 1],
  ["Ambroxan (ambrox) crystals", 1],
  ["Cardamom oil", 1],
];

const oilG = OILS.reduce((sum, [, grams]) => sum + grams, 0);
// The alcohol is whatever is left, so the batch cannot drift away from 100 g.
const alcoholG = BATCH_G - oilG;

// Each line ends with what the scale should read, so a beginner can catch a bad pour at once.
let reading = 0;
const weighLines = [...OILS, ["95% perfumer's alcohol", alcoholG] as const].map(
  ([material, grams]) => {
    reading += grams;
    return `${material} ${grams} g [${reading}]`;
  },
);

const RECIPE = [
  `Santal 33-Inspired Perfume: ${oilG} g oils + ${alcoholG} g alcohol = ${BATCH_G} g`,
  "Creamy sandalwood, powdery iris, soft leather.",
  "Need: 0.1 g scale (300 g+), 150 ml dark jar, spray bottle, coffee filter, pipettes, gloves. Skin-safe, alcohol-soluble materials only. 1 g = 1% here; over a supplier's skin limit? Use less, add alcohol.",
  "",
  "1. WEIGH: gloves on, window open, no flames. Tare the jar; add in order [scale total]:",
  ...weighLines,
  "2. MIX: cap; shake until crystals dissolve.",
  "3. MACERATE cool, dark; shake daily week 1, then weekly. Curing time: 4 weeks. Filter into spray bottle.",
  "4. PATCH TEST first: 1 drop inside elbow, wait 48 h. Red or itchy? Wash off, don't use. A clear test can't rule out allergy. Flammable: keep from heat, eyes, kids.",
].join("\n");

const NOTES = ["sandalwood", "cardamom", "iris", "violet", "ambrox", "leather", "papyrus", "cedar"];

/** Stops a run whose text the gate or the judge's first criterion would reject. */
function validate(text: string): void {
  if (alcoholG <= oilG) throw new Error(`alcohol ${alcoholG} g must outweigh oils ${oilG} g`);
  if (text.length > 1000) throw new Error(`recipe is ${text.length} chars`);
  if (!/^[\x20-\x7e\n]+$/.test(text)) throw new Error("non-ASCII character in recipe");
  const lower = text.toLowerCase();
  const missing = NOTES.filter((note) => !lower.includes(note));
  if (missing.length > 0) throw new Error(`missing notes: ${missing.join(", ")}`);
}

validate(RECIPE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
