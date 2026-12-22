#!/usr/bin/env node
// Usage: node tools/forge-sticker.mjs <spec.json> [--out <dir>]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { forgeSticker } from "./lib/forge.mjs";

const args = process.argv.slice(2);
const specPath = args.find((a) => !a.startsWith("--"));
const outIdx = args.indexOf("--out");
const outDir = resolve(outIdx >= 0 ? args[outIdx + 1] : "tools/out");
if (!specPath) { console.error("Usage: node tools/forge-sticker.mjs <spec.json> [--out dir]"); process.exit(1); }

try {
  const spec = JSON.parse(readFileSync(specPath, "utf8"));
  const { entry, svg, warnings, stats } = forgeSticker(spec);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, `${entry.id}.svg`), svg);
  writeFileSync(join(outDir, `${entry.id}.entry.json`), JSON.stringify(entry));
  console.log(`Forged "${entry.name}" (${entry.category}): ${stats.pieces} pieces, ${stats.layers} layers, ${(stats.bytes / 1024).toFixed(1)} KB`);
  console.log(`  ${join(outDir, entry.id + ".svg")}\n  ${join(outDir, entry.id + ".entry.json")}`);
  for (const w of warnings) console.log(`  warning: ${w}`);
} catch (e) {
  console.error("Could not forge sticker:\n" + e.message);
  process.exit(1);
}
