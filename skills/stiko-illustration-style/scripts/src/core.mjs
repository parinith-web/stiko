// The Stiko painted die-cut style: chunky freehand shapes, a darker rim of the same hue
// (heavier bottom right), blob highlights, white border and hard navy shadow.
import * as g from "./geometry.mjs";

export const CATEGORIES = ["animals", "sea", "nature", "cats", "dogs", "fruits-veg", "food", "school",
  "daily-life", "music", "games", "sports", "tech", "characters", "winter", "love-symbols"];
const INK = "#1b2040", BORDER = 6, SHADOW = [4, 5];
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (c) => "#" + c.map((v) => Math.min(255, Math.round(v)).toString(16).padStart(2, "0")).join("");
const rim = (hex) => toHex(channels(hex).map((v, i) => v * [0.78, 0.72, 0.72][i]));
const tint = (hex) => toHex(channels(hex).map((v) => v * 0.65 + 255 * 0.35));
const isDark = (hex) => { const [r, gr, b] = channels(hex); return (0.299 * r + 0.587 * gr + 0.114 * b) / 255 < 0.3; };

function shapeGeom(shape) {
  if (Array.isArray(shape)) return g.union(...shape.map(shapeGeom));
  const [kind] = Object.keys(shape ?? {}), v = shape?.[kind];
  switch (kind) {
    case "ellipse": return g.ellipse(...v);
    case "circle": return g.ellipse(v[0], v[1], v[2], v[2]);
    case "rect": return g.roundedRect(...v);
    case "polygon": return g.fromRing(v);
    case "path": return g.pathToGeom(v);
    case "heart": return g.heart(...v);
    case "star": return g.star(...v);
    case "line": return g.strokeGeom(v.points, v.width ?? 6);
    case "curve": return g.quadStroke(v.from, v.via, v.to, v.width ?? 6);
    case "leaf": {
      const [x0, y0, x1, y1, w] = v, L = Math.hypot(x1 - x0, y1 - y0) || 1;
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, nx = (-(y1 - y0) / L) * w, ny = ((x1 - x0) / L) * w;
      return g.pathToGeom(`M${x0} ${y0} Q${mx + nx} ${my + ny} ${x1} ${y1} Q${mx - nx} ${my - ny} ${x0} ${y0}Z`);
    }
    default: throw new Error(`Unknown shape "${kind}". Use ellipse, circle, rect, polygon, path, heart, star, line, curve or leaf.`);
  }
}

const dense = (ring) => {
  const out = [];
  for (let i = 0; i < ring.length - 1; i++) {
    const [ax, ay] = ring[i], [bx, by] = ring[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 3));
    for (let k = 0; k < n; k++) out.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
  }
  return [...out, out[0]];
};
// Soft freehand bend: long curves plus a little lumpiness, never jagged.
const bend = (geom, amp = 1, ph = 0) => geom.map((poly) => poly.map((r) => dense(r).map(([x, y]) => [
  x + amp * (2.1 * Math.sin(y / 27 + 1 + ph) + 0.9 * Math.sin((x + y) / 12 + ph)),
  y + amp * (2.1 * Math.sin(x / 31 + 2 + ph) + 0.9 * Math.sin((x - y) / 13 + ph)),
])));
const rotate = (geom, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return g.mapPoints(geom, ([x, y]) => [128 + (x - 128) * c - (y - 128) * s, 128 + (x - 128) * s + (y - 128) * c]);
};

export function buildSticker(spec) {
  const problems = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(spec.id ?? "")) problems.push('"id" must be kebab-case.');
  if (!spec.name) problems.push('"name" is required.');
  if (!CATEGORIES.includes(spec.category)) problems.push(`"category" must be one of: ${CATEGORIES.join(", ")}.`);
  if (!Array.isArray(spec.pieces) || !spec.pieces.length) problems.push('"pieces" needs at least one piece.');
  if (problems.length) throw new Error(problems.join("\n"));

  const list = [];
  spec.pieces.forEach((p, i) => {
    if (!/^#[0-9a-f]{6}$/i.test(p.fill ?? "")) throw new Error(`Piece ${i + 1}: "fill" must be #rrggbb.`);
    let geom = shapeGeom(p.shape);
    if (p.hole) geom = g.difference(geom, shapeGeom(p.hole));
    if (p.clip) geom = g.intersection(geom, shapeGeom(p.clip));
    if (spec.rotate) geom = rotate(geom, spec.rotate);
    if (!geom.length) throw new Error(`Piece ${i + 1} produced an empty shape.`);
    const role = p.role ?? (!isDark(p.fill) && g.area(geom) > 1500 ? "body" : "detail");
    if (!["body", "shade", "detail"].includes(role)) throw new Error(`Piece ${i + 1}: "role" must be body, shade or detail.`);
    geom = bend(geom, spec.wobble ?? 1);
    if (p.depth) list.push({ geom: g.union(geom, g.translate(geom, p.depth.offset[0], p.depth.offset[1])), fill: p.depth.fill, role: "body" });
    list.push({ geom, fill: p.fill.toLowerCase(), role });
  });

  const all = g.union(...list.map((p) => p.geom));
  const [x0, y0, x1, y1] = g.bounds(all);
  const s = Math.min(240 / (x1 - x0 + 2 * BORDER + SHADOW[0]), 240 / (y1 - y0 + 2 * BORDER + SHADOW[1]));
  const fit = (geom) => g.scaleAbout(geom, s, 128 - ((x0 + x1) / 2) * s - SHADOW[0] / 2, 128 - ((y0 + y1) / 2) * s - SHADOW[1] / 2);
  const silhouette = fit(all), border = g.offset(silhouette, BORDER);
  const art = [];
  const add = (geom, fill) => { if (geom.length) art.push({ d: g.toPathD(geom), fill }); };
  let main = null;
  for (const { geom: raw, fill, role } of list) {
    const geom = fit(raw), area = g.area(geom);
    if (role !== "body") { add(geom, fill); continue; }
    if (!main || area > main.area) main = { fill, area };
    const w = Math.max(2, Math.min(5, Math.sqrt(area) / 24));
    add(geom, rim(fill));
    add(g.intersection(geom, g.translate(bend(g.offset(geom, -w * 0.8), 0.35, 2), -w * 0.5, -w * 0.7)), fill);
    if (area > 5000) {
      const [a, b, c, d] = g.bounds(geom);
      for (const [u, v, rx, ry] of [[0.18, 0.2, 7, 4], [0.29, 0.14, 3, 2.5], [0.74, 0.77, 5, 3]])
        add(g.intersection(g.offset(geom, -w * 2), bend(g.ellipse(a + u * (c - a), b + v * (d - b), rx, ry, -35), 0.6, u * 9)), tint(fill));
    }
  }

  const layers = [{ d: g.toPathD(g.translate(border, ...SHADOW)), fill: INK }, { d: g.toPathD(border), fill: "#ffffff" }, ...art];
  const entry = {
    id: spec.id, name: spec.name, category: spec.category, mixColor: main?.fill ?? list[0].fill,
    tags: [...new Set([...(spec.tags ?? []), spec.category])], viewBox: "0 0 256 256", d: g.toPathD(silhouette), layers,
  };
  const body = layers.map((l) => `<path d="${l.d}" fill="${l.fill}" fill-rule="evenodd"/>`).join("");
  const label = String(spec.name).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" role="img" aria-label="${label}"><title>${label}</title>${body}</svg>`;
  const warnings = [];
  if (!main) warnings.push('No "body" piece: nothing gets the darker rim.');
  if (spec.pieces.length < 3) warnings.push("Fewer than 3 pieces: add a shade or a detail.");
  return { entry, svg, warnings, stats: { pieces: spec.pieces.length, layers: layers.length, bytes: svg.length } };
}
