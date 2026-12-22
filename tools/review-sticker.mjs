#!/usr/bin/env node
// Usage: node tools/review-sticker.mjs <file.svg | dir> [--out review.png]
// Renders each sticker at 96 / 48 / 32 / 16 px on light and dark, plus the 16 px version magnified 8x.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith("--"));
const outIdx = args.indexOf("--out");
const out = resolve(outIdx >= 0 ? args[outIdx + 1] : "tools/out/review.png");
if (!input) { console.error("Usage: node tools/review-sticker.mjs <file.svg | dir> [--out review.png]"); process.exit(1); }

const files = statSync(input).isDirectory()
  ? readdirSync(input).filter((f) => f.endsWith(".svg")).map((f) => join(input, f))
  : [input];
if (!files.length) { console.error("No .svg files found."); process.exit(1); }

const sizes = [96, 48, 32, 16], rowH = 140, pad = 16, half = 4 * 120 + 130 + 128 + pad * 2 > 0 ? 560 : 560;
const width = half * 2, height = rowH * files.length;
const render = async (svg, px) => sharp(svg, { density: Math.max(72, (96 * px) / 256 * 3) }).resize(px, px).png().toBuffer();

const composites = [];
for (let r = 0; r < files.length; r++) {
  const svg = readFileSync(files[r]);
  for (let side = 0; side < 2; side++) {
    let x = side * half + pad;
    for (const px of sizes) {
      composites.push({ input: await render(svg, px), left: x, top: r * rowH + Math.round((rowH - px) / 2) });
      x += px + 24;
    }
    const small = await render(svg, 16);
    const big = await sharp(small).resize(128, 128, { kernel: "nearest" }).png().toBuffer();
    composites.push({ input: big, left: side * half + half - 128 - pad, top: r * rowH + 6 });
  }
}
const bg = await sharp({ create: { width, height, channels: 3, background: "#fffaf1" } }).png().toBuffer();
const dark = await sharp({ create: { width: half, height, channels: 3, background: "#1c1d22" } }).png().toBuffer();
await sharp(bg).composite([{ input: dark, left: half, top: 0 }, ...composites]).png().toFile(out);
console.log(`Review sheet written to ${out}`);
console.log("Check: is the silhouette still recognizable at 16 px on both backgrounds? Are details readable at 48 px?");
