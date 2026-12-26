---
name: stiko-illustration-style
description: Draw, refine and visually review Stiko-style die-cut sticker SVGs from a text subject or existing artwork. Use for single stickers, coordinated sets, icons or emoji-style drawings that should match the Stiko catalog, and for adding them to the Stiko repository. Skip photos and brand logos.
---

# Stiko illustration style

Draw chunky, freehand-looking stickers: soft uneven contours, muted warm flat color, a darker rim of the same hue that is heavier on the bottom right, a few blob highlights, a white die-cut border and a hard navy shadow. The builder paints all of that. You design the shapes.

Do not add black outlines, pen hatching, gradients, or glossy vector shading. Do not use jagged or noisy edges. Avoid a childish look: proportions should be believable and objects should be built the way the real thing is built.

## Prepare

- Open the reference boards for the subject family: [creatures](assets/reference/creatures.png), [objects](assets/reference/objects.png) and [everyday things](assets/reference/everyday-things.png). Confirm the images rendered before judging style, and report any you cannot load.
- For an existing UI, note the subjects, display sizes and backgrounds first.

## Draw

- Pick one recognizable silhouette and the one or two features that separate it from its closest lookalike.
- Work on a `256 x 256` canvas with 3 to 16 pieces, back to front. Give big parts `role: "body"`, shadow areas `role: "shade"` and small marks `role: "detail"`.
- Give boxy objects a visible side with `depth`, or a slight tilt with `rotate`.
- Use the muted palette in the [spec guide](references/spec-format.md), with one dominant hue per object and a warm near-black for eyes.
- Creatures can have simple eyes and blush. Leave objects faceless unless a character is asked for.
- Draw original artwork. Do not trace existing characters, logos or brand marks.
- Start from a [worked example](references/examples/) (`*.spec.json` with its `*.svg`), then write your spec and build it. The builder needs Node 18 or newer and no packages:

```text
node <skill-dir>/scripts/build_sticker.mjs <subject.spec.json> --out <dir>
```

It writes `<id>.svg` (the sticker) and `<id>.entry.json` (the catalog entry).

## Review and revise

Follow the [visual review workflow](references/visual-review.md) for every draft. Check the close-up, 48 px and 16 px on light and dark. Fix silhouette and defining features before color.

Deliver the SVGs and a preview, and name any issue you could not resolve.

## Add to the Stiko repository

Only when working inside the Stiko repository and the user wants the sticker in the catalog:

```text
npm run sticker:add -- <dir>/<id>.entry.json
npm run pkg:build && npx tsc --noEmit && npm run build
```

Adding appends to the catalog. Do not regenerate existing stickers.
