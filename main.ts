import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "In Glimmerwick, expect light drizzle of confetti at 4 p.m., clearing by evening, with a 70% chance of applause after dark.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (forecast.length < 1 || forecast.length > 160) {
  throw new Error(`forecast must be 1-160 characters, got ${forecast.length}`);
}
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, forecast, "utf8");
const back = readFileSync(target, "utf8");
if (back !== forecast) {
  throw new Error("entry.txt does not match the forecast byte for byte");
}
