#!/usr/bin/env node
// One-off: repaint the flat forge stickers in the Trazo style. Only artwork changes;
// ids, names, tags, component names and mix colors stay the same.
// Usage: npm run pkg:build && node tools/repaint-catalog.mjs && npm run pkg:build
import { readFileSync, writeFileSync } from "node:fs";
import * as g from "./lib/geometry.mjs";
import polygonClipping from "polygon-clipping";
import { dieCut } from "./lib/trazo-diecut.mjs";
import { stikoCatalog } from "../packages/stiko/dist/index.js";

const PLAIN = readFileSync(new URL("./plain-stickers.txt", import.meta.url), "utf8").split(/\s+/).filter(Boolean);
const geomOf = (d) => polygonClipping.xor(...g.flattenPath(d).filter((r) => r.length >= 3).map((r) => [[...r, r[0]]]));
const camel = (s) => s.split("-").map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join("");
const src = (p) => new URL(`../packages/stiko/src/${p}`, import.meta.url);

const jsonUrl = new URL("../packages/stiko/catalog.json", import.meta.url);
const json = JSON.parse(readFileSync(jsonUrl, "utf8"));
let done = 0;

for (const id of PLAIN) {
  const sticker = stikoCatalog.find((s) => s.id === id);
  // Forge layout: shadow, border, silhouette in the main color, then the pieces (with soft shadows).
  const pieces = sticker.layers.slice(3)
    .filter((l) => l.fill.startsWith("#"))
    .map((l) => ({ geom: geomOf(l.d), fill: l.fill }))
    .filter((p) => p.geom.length);
  const art = dieCut(id, pieces);

  const file = src(`catalog/${sticker.category}.ts`);
  const name = `${camel(id)}Def`;
  let code = readFileSync(file, "utf8");
  const layersRe = new RegExp(`^const ${name}Sticker = .*;$`, "m");
  const defRe = new RegExp(`^(export const ${name}: StickerDef = )(.*);$`, "m");
  if (!defRe.test(code)) throw new Error(`No definition for ${id}`);
  if (layersRe.test(code)) {
    code = code.replace(layersRe, () => `const ${name}Sticker = ${JSON.stringify(art.layers)};`);
    code = code.replace(defRe, (_, a, body) => a + body.replace(/"d":"[^"]*"/, () => `"d":"${art.d}"`) + ";");
  } else {
    code = code.replace(defRe, (_, a, body) => a + JSON.stringify({ ...JSON.parse(body), d: art.d, layers: art.layers }) + ";");
  }
  writeFileSync(file, code);
  Object.assign(json.find((s) => s.id === id), { d: art.d, layers: art.layers });
  done++;
}
writeFileSync(jsonUrl, JSON.stringify(json));
console.log(`Repainted ${done} stickers.`);
