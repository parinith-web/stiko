#!/usr/bin/env node
// Usage: node tools/register-sticker.mjs <entry.json>
// Adds a forged sticker to the catalog (category file, index, svg registry, metadata, catalog.json).
// Run `npm run pkg:build` afterwards. Existing stickers are never modified.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { CATEGORIES } from "./lib/forge.mjs";

const file = process.argv[2];
if (!file) { console.error("Usage: node tools/register-sticker.mjs <entry.json>"); process.exit(1); }
const entry = JSON.parse(readFileSync(resolve(file), "utf8"));
if (!CATEGORIES.includes(entry.category)) { console.error(`Unknown category "${entry.category}".`); process.exit(1); }

const root = resolve(import.meta.dirname, "..");
const src = (p) => resolve(root, "packages/stiko/src", p);
const camel = (s) => s.split("-").map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join("");
const pascal = (s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
const defName = camel(entry.id) + "Def", arrName = camel(entry.category) + "Stickers", compName = pascal(entry.id);

const metaPath = src("catalog-meta.ts");
let meta = readFileSync(metaPath, "utf8");
const metaRe = /(export const stikoCatalogMeta: readonly StickerMeta\[\] = )(\[.*?\]);\n/s;
const list = JSON.parse(meta.match(metaRe)[2]);
if (list.some((m) => m.id === entry.id)) { console.error(`A sticker with id "${entry.id}" already exists. Pick another id.`); process.exit(1); }

// 1. category file
const catPath = src(`catalog/${entry.category}.ts`);
let cat = readFileSync(catPath, "utf8");
const def = { id: entry.id, componentName: compName, name: entry.name, category: entry.category, mixColor: entry.mixColor, tags: entry.tags, viewBox: entry.viewBox, d: entry.d, layers: entry.layers };
const arrRe = new RegExp(`(export const ${arrName}: readonly StickerDef\\[\\] = \\[)([^\\]]*)(\\];)\\s*$`);
if (!arrRe.test(cat)) { console.error(`Could not find ${arrName} in ${catPath}.`); process.exit(1); }
cat = cat.replace(arrRe, (_, a, items, c) => `export const ${defName}: StickerDef = ${JSON.stringify(def)};\n\n${a}${items}, ${defName}${c}\n`);
writeFileSync(catPath, cat);

// 2. component export + import in index.ts
let index = readFileSync(src("index.ts"), "utf8");
const impRe = new RegExp(`(import \\{)([^}]*)(\\} from "\\./catalog/${entry.category}";)`);
index = index.replace(impRe, (_, a, names, c) => `${a}${names.trimEnd()}, ${defName} ${c}`);
index = index.trimEnd() + `\nexport const ${compName} = /*#__PURE__*/ createStickerComponent(${defName});\n`;
writeFileSync(src("index.ts"), index);

// 3. svg registry re-export
let svg = readFileSync(src("svg.ts"), "utf8");
const expRe = new RegExp(`(export \\{)([^}]*)(\\} from "\\./catalog/${entry.category}";)`);
svg = svg.replace(expRe, (_, a, names, c) => `${a}${names.trimEnd()}, ${defName} ${c}`);
writeFileSync(src("svg.ts"), svg);

// 4. metadata + counts
list.push({ id: entry.id, componentName: compName, name: entry.name, category: entry.category, mixColor: entry.mixColor, tags: entry.tags, viewBox: entry.viewBox });
meta = meta.replace(metaRe, (_, a) => `${a}${JSON.stringify(list)};\n`);
meta = meta.replace(/(STICKER_CATEGORY_COUNTS: Readonly<Record<StickerCategory, number>> = )(\{.*?\});\n/s, (_, a, o) => {
  const counts = JSON.parse(o); counts[entry.category] = (counts[entry.category] ?? 0) + 1; return `${a}${JSON.stringify(counts)};\n`;
});
writeFileSync(metaPath, meta);

// 5. catalog.json
const jsonPath = resolve(root, "packages/stiko/catalog.json");
const all = JSON.parse(readFileSync(jsonPath, "utf8"));
all.push({ ...def });
writeFileSync(jsonPath, JSON.stringify(all));

console.log(`Registered "${entry.name}" (${entry.id}) in ${entry.category}. Now run: npm run pkg:build`);
