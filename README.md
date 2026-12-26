# Stiko

Free die-cut SVG stickers (white border, hard shadow, flat colors) with a scrolling landing page: a searchable, click-to-copy sticker sheet, a one-color tint bar and ZIP downloads. The same artwork ships as a React, Vue, Svelte and plain-SVG package.

**200+ stickers in 16 categories**: animals, sea life, nature, cats (with emotions), dogs (with emotions), fruits & veg, food, school, daily life, music, games, sports, tech, characters, winter, hearts & symbols.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # builds packages/stiko, then the site
```

## Make a new sticker
The repository includes a sticker forge, so people and AI agents can draw new stickers that match the catalog exactly. You describe shapes and colors in a JSON spec; the forge adds the freehand edges, darker rims, highlights, die-cut border and hard shadow.

```bash
npm run sticker:forge -- skills/stiko-illustration-style/references/examples/smiling-sun.spec.json --out tools/out
npm run sticker:review -- tools/out/smiling-sun.svg      # 96 / 48 / 32 / 16 px on light and dark
npm run sticker:add -- tools/out/smiling-sun.entry.json  # append to the catalog
npm run pkg:build
```

Adding a sticker only appends to the catalog; existing stickers are never rewritten. The full guide for agents is `skills/stiko-illustration-style/SKILL.md`, and the spec format is in `skills/stiko-illustration-style/references/spec-format.md`.

## Recoloring
Recoloring re-tints a sticker around its main body color and keeps every layer's light/dark relationship, so inner detail survives in one color, including grey and black.

## Package
`packages/stiko` contains the catalog and the React / Vue / Svelte components. See its README and `packages/stiko/skills/stiko-stickers/SKILL.md` for usage.

## Placeholders to replace
`config/site.ts` (domain `stiko.example.com`, repo `parinith-web/stiko`, author) and the monogram in `config/brand-mark.ts`.

## Fonts
Fraunces (display), Figtree (UI) and Patrick Hand (notes), all SIL OFL, bundled in `app/_fonts`.

## License
MIT. See `LICENSE`.
