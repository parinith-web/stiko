// Renders a sticker spec into Stiko's die-cut sticker style.
// Style recipe (do not change per sticker, the whole catalog shares it):
//   punchy flat colors, a soft shadow under every overlapping piece, a 6 unit white die-cut border,
//   and a hard navy shadow offset 4 right / 5 down. Output is fill-only layers on a 256 x 256 canvas.
import * as g from "./geometry.mjs";

export const STYLE = Object.freeze({
  canvas: 256,
  border: 6,
  shadowOffset: [4, 5],
  shadowColor: "#1b2040",
  pieceShadowOffset: [1.6, 2.4],
  pieceShadowColor: "rgba(42,16,48,0.24)",
  margin: 5,
  punch: 1.25,
});

export const CATEGORIES = [
  "animals", "sea", "nature", "cats", "dogs", "fruits-veg", "food", "school",
  "daily-life", "music", "games", "sports", "tech", "characters", "winter", "love-symbols",
];

const hexToRgb = (hex) => {
  let h = String(hex).trim().replace(/^#/, "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(h)) throw new Error(`Invalid color "${hex}". Use #rgb or #rrggbb.`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const rgbToHex = (c) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const luminance = ([r, gr, b]) => (0.299 * r + 0.587 * gr + 0.114 * b) / 255;

function punchy([r, gr, b]) {
  const R = r / 255, G = gr / 255, B = b / 255, max = Math.max(R, G, B), min = Math.min(R, G, B), d = max - min;
  const v = max, s = max === 0 ? 0 : d / max;
  let h = 0;
  if (d) h = max === R ? ((G - B) / d) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  h = (h * 60 + 360) % 360;
  const s2 = s > 0.12 ? Math.min(1, s * STYLE.punch) : s, v2 = Math.min(1, v * 1.02);
  const c = v2 * s2, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v2 - c;
  const [r1, g1, b1] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r1 + m) * 255, (g1 + m) * 255, (b1 + m) * 255];
}

export function shapeToGeom(shape) {
  const [kind] = Object.keys(shape), v = shape[kind];
  switch (kind) {
    case "ellipse": return g.ellipse(...v);
    case "circle": return g.ellipse(v[0], v[1], v[2], v[2]);
    case "rect": return g.roundedRect(...v);
    case "polygon": return g.fromRing(v);
    case "path": return g.pathToGeom(v);
    case "heart": return g.heart(...v);
    case "star": return g.star(...v);
    case "line": return g.strokeGeom(v.points, v.width ?? 5);
    case "curve": return g.quadStroke(v.from, v.via, v.to, v.width ?? 5);
    case "leaf": {
      const [x0, y0, x1, y1, w] = v, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
      const nx = (-dy / L) * w, ny = (dx / L) * w;
      const up = g.flattenPath(`M${x0} ${y0} Q${mx + nx} ${my + ny} ${x1} ${y1}`)[0];
      const down = g.flattenPath(`M${x1} ${y1} Q${mx - nx} ${my - ny} ${x0} ${y0}`)[0];
      return g.fromRing([...up, ...down.slice(1)]);
    }
    default: throw new Error(`Unknown shape "${kind}". Use ellipse, circle, rect, polygon, path, heart, star, line, curve or leaf.`);
  }
}

export function forgeSticker(spec) {
  const problems = [], warnings = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(spec.id ?? "")) problems.push('"id" must be kebab-case, e.g. "happy-sun".');
  if (!spec.name) problems.push('"name" is required.');
  if (!CATEGORIES.includes(spec.category)) problems.push(`"category" must be one of: ${CATEGORIES.join(", ")}.`);
  if (!Array.isArray(spec.pieces) || spec.pieces.length === 0) problems.push('"pieces" needs at least one piece.');
  if (problems.length) throw new Error(problems.join("\n"));

  const opts = { smooth: true, punchy: true, ...(spec.options ?? {}) };
  const pieces = spec.pieces.map((p, i) => {
    let geom = shapeToGeom(p.shape);
    if (p.hole) geom = g.difference(geom, shapeToGeom(p.hole));
    if (!geom.length) throw new Error(`Piece ${i + 1} produced an empty shape. Check its coordinates.`);
    const rgb = hexToRgb(p.fill);
    const dark = luminance(rgb) < 0.3;
    if (opts.smooth) geom = g.smooth(geom, dark ? { tolerance: 0.3, iterations: 1 } : { tolerance: 0.5, iterations: 2 });
    return { geom, rgb, dark, area: g.area(geom) };
  });

  const silhouette = opts.smooth ? g.smooth(g.union(...pieces.map((p) => p.geom)), { tolerance: 0.6, iterations: 2 }) : g.union(...pieces.map((p) => p.geom));
  const border = g.offset(silhouette, STYLE.border);
  const [bx0, by0, bx1, by1] = g.bounds(border);
  const [sx, sy] = STYLE.shadowOffset, w = bx1 + sx - bx0, h = by1 + sy - by0;
  const s = Math.min((STYLE.canvas - 2 * STYLE.margin) / w, (STYLE.canvas - 2 * STYLE.margin) / h, 1);
  const tx = STYLE.canvas / 2 - ((bx0 + bx1 + sx) / 2) * s, ty = STYLE.canvas / 2 - ((by0 + by1 + sy) / 2) * s;
  const fit = (geom) => g.scaleAbout(geom, s, tx, ty);

  const S = fit(silhouette), B = fit(border);
  const base = pieces.reduce((a, b) => (b.area > a.area ? b : a));
  const color = (p) => rgbToHex(p.dark ? p.rgb.map((v) => v * 0.85) : opts.punchy ? punchy(p.rgb) : p.rgb);
  const layers = [];
  const push = (geom, fill) => { const d = g.toPathD(geom); if (d) layers.push({ d, fill }); };

  push(g.translate(B, sx * s, sy * s), STYLE.shadowColor);
  push(B, "#ffffff");
  push(S, color(base));
  for (const p of pieces) {
    const geom = fit(p.geom);
    if (p !== base && !p.dark) {
      const sh = g.intersection(g.translate(geom, STYLE.pieceShadowOffset[0] * s, STYLE.pieceShadowOffset[1] * s), S);
      if (sh.length) push(sh, STYLE.pieceShadowColor);
    }
    push(geom, color(p));
  }

  if (pieces.length < 3) warnings.push("Only " + pieces.length + " piece(s): add a shade, a highlight and a face or detail so it matches the catalog.");
  if (g.area(S) < 256 * 256 * 0.12) warnings.push("The sticker is small on the canvas. Draw it larger so it reads at 16 px.");
  const darkCount = pieces.filter((p) => p.dark).length;
  if (darkCount === 0) warnings.push("No dark detail piece (eyes, nose, outline marks). Most stickers have at least one.");

  const mixColor = color(base);
  const entry = {
    id: spec.id, name: spec.name, category: spec.category, mixColor,
    tags: [...new Set([...(spec.tags ?? []), spec.category])],
    viewBox: "0 0 256 256", d: g.toPathD(g.smooth(S, { tolerance: 0.2, iterations: 0 })), layers,
  };
  const body = layers.map((l) => `<path d="${l.d}" fill="${l.fill}" fill-rule="evenodd"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" role="img" aria-label="${spec.name}"><title>${spec.name}</title>${body}</svg>`;
  return { entry, svg, warnings, stats: { pieces: pieces.length, layers: layers.length, bytes: svg.length } };
}
