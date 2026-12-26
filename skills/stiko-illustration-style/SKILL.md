---
name: stiko-illustration-style
description: Draw new stickers in the Stiko die-cut style, check them at 16 px and add them to the catalog, using the sticker forge in this repository. Use when asked to create or add a Stiko sticker, illustration, icon or emoji-style drawing, or to verify a sticker at small sizes or in one color.
---

# Stiko sticker forge

Stiko stickers share one look, taken from Trazo: uneven hand-cut edges, flat tone bands, darker colored rims, a white die-cut border and a hard navy drop shadow. **You do not draw the texture, rims, border or shadows.** You describe the shapes and colors in a JSON spec and the forge applies the style, so every new sticker matches the catalog.

Run everything from the repository root. Node 20+ is required. Run `npm install` once.

## Workflow

1. **Write a spec** (JSON). See `references/spec-format.md` and `examples/`.
2. **Forge it:** `npm run sticker:forge -- path/to/spec.json --out tools/out`
   Produces `tools/out/<id>.svg` (preview) and `tools/out/<id>.entry.json` (catalog entry) and prints warnings.
3. **Review it:** `npm run sticker:review -- tools/out/<id>.svg` and look at `tools/out/review.png`.
   It shows the sticker at 96, 48, 32 and 16 px on light and dark, plus 16 px magnified.
   Fix the spec and repeat until the checklist below passes.
4. **Add it:** `npm run sticker:add -- tools/out/<id>.entry.json`, then `npm run pkg:build`, `npx tsc --noEmit` and `npm run build`.
   The landing page, search, ZIP downloads, React/Vue/Svelte components and `llms.txt` pick it up automatically.

Adding a sticker only appends to the catalog. Never edit or regenerate existing stickers.

## Drawing rules

- Canvas is 256 x 256. Center the subject and fill roughly 70 to 90 percent of it. The forge rescales to fit, but tiny drawings stay tiny.
- Use 4 to 9 pieces, listed back to front: a large base shape, a second tone for shade, a highlight, then details (eyes, mouth, small accents). The largest piece becomes the sticker's main color.
- Flat colors only. No gradients, filters, blur, text or hairlines. Detail lines should be at least 5 units wide; eyes and noses at least 6 units.
- Use a dark color (about `#3d2a22`) for eyes, mouths and small marks. Dark pieces are drawn without a shadow.
- Shapes should feel hand-cut: slightly asymmetric, rounded, never a perfect ruler line. The forge smooths corners, so you can use simple polygons.
- Draw original artwork. Do not trace or imitate existing characters, logos or brand marks.
- Pick the closest category. Valid categories are: `animals`, `sea`, `nature`, `cats`, `dogs`, `fruits-veg`, `food`, `school`, `daily-life`, `music`, `games`, `sports`, `tech`, `characters`, `winter`, `love-symbols`.
- Give the sticker a kebab-case `id`, a human `name` and 3 to 8 lowercase `tags` that someone might search for.

## Review checklist

- At 16 px the silhouette is still recognizable on the light and the dark background.
- At 48 px the main details (eyes, mouth, labels) are visible.
- No warnings from the forge about size, piece count or missing dark details.
- The sticker is clearly different from existing ones in the same category.
- One-color test: `toSvgString(def, { color: "#3b82f6" })` and `{ color: "#6b7280" }` (grey) must stay readable. Recoloring keeps each layer's light/dark relationship, so make neighboring pieces differ in lightness, not only in hue.

## Reference

- `references/spec-format.md`: every shape type, options and error messages.
- `examples/smiling-sun.spec.json`: a face with rays, cheeks and curved details.
- `examples/lucky-ring.spec.json`: a shape with a hole, a custom path, a heart and a leaf.
