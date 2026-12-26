# Sticker spec format

```json
{
  "id": "smiling-sun",
  "name": "Smiling sun",
  "category": "nature",
  "tags": ["sun", "summer", "weather"],
  "options": { "smooth": true, "punchy": true },
  "pieces": [
    { "shape": { "circle": [128, 128, 66] }, "fill": "#ffd23f" }
  ]
}
```

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | kebab-case, unique in the catalog. Becomes the React component name in PascalCase. |
| `name` | yes | Display name. |
| `category` | yes | One of the 16 categories listed in `SKILL.md`. |
| `tags` | no | Lowercase search words. The category is added automatically. |
| `options.smooth` | no | Default `true`. Rounds corners so edges look hand-cut. |
| `options.punchy` | no | Default `true`. Boosts color saturation to match the catalog. Set `false` to keep exact colors. |
| `pieces` | yes | Drawn in order, back to front. |

## Pieces

Each piece is `{ "shape": ..., "fill": "#rrggbb", "hole": optionalShape }`. `hole` is subtracted from `shape`, which makes rings and cut-outs.

## Shapes (canvas 256 x 256, y grows downward)

| Shape | Value | Example |
| --- | --- | --- |
| `circle` | `[cx, cy, r]` | `{ "circle": [128, 128, 60] }` |
| `ellipse` | `[cx, cy, rx, ry, rotationDegrees?]` | `{ "ellipse": [128, 150, 80, 50, -20] }` |
| `rect` | `[x, y, width, height, cornerRadius?]` | `{ "rect": [60, 90, 136, 100, 16] }` |
| `polygon` | `[[x, y], ...]` | `{ "polygon": [[40, 80], [90, 30], [120, 90]] }` |
| `path` | SVG path string using `M L H V C Q Z` (absolute or relative) | `{ "path": "M96 70 C96 40 140 40 128 80 Z" }` |
| `heart` | `[cx, cy, size]` | `{ "heart": [128, 128, 120] }` |
| `star` | `[cx, cy, outerRadius, innerRadius, points?, rotationDegrees?]` | `{ "star": [128, 128, 100, 70, 12] }` |
| `leaf` | `[x0, y0, x1, y1, width]` | `{ "leaf": [60, 70, 90, 30, 14] }` |
| `line` | `{ "points": [[x, y], ...], "width": 6 }` | a stroke with round ends, for whiskers and details |
| `curve` | `{ "from": [x, y], "via": [x, y], "to": [x, y], "width": 6 }` | a curved stroke, for smiles and eyes |

Closed shapes (`circle`, `ellipse`, `rect`, `polygon`, `path`, `heart`, `star`, `leaf`) become filled pieces. `line` and `curve` become filled outlines of the stroke.

## What the forge adds

- Smooths every piece, then paints it in the Trazo style: uneven edges, tone bands, highlights and a darker colored rim. Small, thin or dark details stay flat.
- Merges everything into one silhouette, grows a 6 unit white border around it and draws a hard navy shadow (`#1b2040`) offset 4 right and 5 down.
- Fits the result into the 256 x 256 canvas with a small margin.
- Outputs fill-only paths (no strokes, filters or gradients), which is what keeps recoloring, PNG export and the React/Vue/Svelte components working.

## Errors you may see

- `"id" must be kebab-case` / `"category" must be one of` / `"pieces" needs at least one piece`: fix the spec fields.
- `Invalid color`: use `#rgb` or `#rrggbb`.
- `Unknown shape`: use one of the shapes above.
- `Unsupported path command`: only `M L H V C Q Z` are supported. Convert arcs to curves.
- `Piece N produced an empty shape`: the coordinates are degenerate or fully removed by `hole`.
- `A sticker with id "..." already exists` (when adding): choose a different id.
