# Sticker spec format

```json
{
  "id": "pebble",
  "name": "Pebble",
  "category": "nature",
  "tags": ["stone"],
  "pieces": [
    { "shape": { "ellipse": [128, 140, 90, 66, -8] }, "fill": "#8a7c96", "role": "body" },
    { "shape": { "ellipse": [128, 140, 90, 66, -8] }, "clip": { "rect": [0, 160, 256, 96] }, "fill": "#6f6380", "role": "shade" },
    { "shape": { "ellipse": [96, 116, 20, 9, -25] }, "fill": "#d9ccd8", "role": "detail" }
  ]
}
```

| Field | Notes |
| --- | --- |
| `id`, `name`, `category` | Required. `id` is kebab-case. |
| `tags` | Lowercase search words. |
| `rotate` | Tilts the whole drawing, in degrees around the center. |
| `wobble` | Freehand bend strength. Default `1`; use `0.6` for geometric objects, up to `1.3` for soft creatures. |
| `pieces` | Required. Drawn in order, back to front. |

Categories: `animals`, `sea`, `nature`, `cats`, `dogs`, `fruits-veg`, `food`, `school`, `daily-life`, `music`, `games`, `sports`, `tech`, `characters`, `winter`, `love-symbols`.

## Pieces

| Field | Notes |
| --- | --- |
| `shape` | One shape object, or an array that is merged. |
| `fill` | `#rrggbb`. |
| `role` | `body` gets the darker rim, and large bodies get highlight blobs. `shade` and `detail` are painted flat. |
| `clip` | Keeps only the part inside this shape. Use it for shade and stripes. |
| `hole` | Cuts this shape out, for rings and handles. |
| `depth` | `{ "offset": [14, 8], "fill": "#456596" }` adds a visible side behind the piece. |

## Shapes (y grows downward)

| Key | Value |
| --- | --- |
| `circle` | `[cx, cy, r]` |
| `ellipse` | `[cx, cy, rx, ry, rotationDeg]` |
| `rect` | `[x, y, width, height, cornerRadius]` |
| `polygon` | `[[x, y], ...]` |
| `path` | SVG path using `M L H V C Q Z` |
| `heart` | `[cx, cy, size]` |
| `star` | `[cx, cy, outer, inner, points, rotationDeg]` |
| `leaf` | `[x0, y0, x1, y1, width]` |
| `line` | `{ "points": [[x, y], ...], "width": 6 }` |
| `curve` | `{ "from": [x, y], "via": [x, y], "to": [x, y], "width": 6 }` |

## Palette

| Hue | Base | Shade | Light |
| --- | --- | --- | --- |
| Blue | `#5b83bd` | `#456596` | `#9fd4e4` |
| Teal | `#4a9d93` | `#397d77` | `#a9d6c6` |
| Coral red | `#e4606b` | `#bc4154` | `#f6a7a6` |
| Orange | `#ee8a4c` | `#c96a35` | `#f8b98a` |
| Yellow | `#f8cb4c` | `#e59a32` | `#ffe37a` |
| Plum | `#85468c` | `#5f3266` | `#d9ccd8` |
| Olive | `#8c9a4a` | `#6d7a35` | `#d5e8b0` |
| Brown | `#8a5530` | `#6b3f22` | `#c98f5c` |
| Cream | `#fdf0d2` | `#e6d2a8` | `#fdf6e6` |

Dark marks: `#3d2a22`.

## What the builder does

It bends edges, adds the rim and highlights, fits the art to the canvas, then adds the 6 unit white border and the navy shadow. Output is fill-only paths, so recoloring and PNG export keep working.
