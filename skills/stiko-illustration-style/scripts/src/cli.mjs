// Usage: node build_sticker.mjs <spec.json> [<spec.json> ...] [--out <dir>]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { buildSticker } from "./core.mjs";

const args = process.argv.slice(2);
const at = args.indexOf("--out");
const out = resolve(at >= 0 ? args.splice(at, 2)[1] : "stiko-out");
if (!args.length) { console.error("Usage: node build_sticker.mjs <spec.json> [...] [--out dir]"); process.exit(1); }
mkdirSync(out, { recursive: true });
for (const file of args) {
  try {
    const { entry, svg, warnings } = buildSticker(JSON.parse(readFileSync(file, "utf8")));
    writeFileSync(join(out, `${entry.id}.svg`), svg);
    writeFileSync(join(out, `${entry.id}.entry.json`), JSON.stringify(entry));
    console.log(`Built ${join(out, entry.id + ".svg")}`);
    for (const w of warnings) console.log(`  warning: ${w}`);
  } catch (e) {
    console.error(`${file}: ${e.message}`);
    process.exitCode = 1;
  }
}
