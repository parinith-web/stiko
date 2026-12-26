// Small geometry helpers for the sticker forge. All coordinates live on a 256 x 256 canvas.
import polygonClipping from "polygon-clipping";
import ClipperLib from "clipper-lib";

export const union = (...g) => (g.length ? polygonClipping.union(...g) : []);
export const intersection = (a, b) => polygonClipping.intersection(a, b);
export const difference = (a, b) => polygonClipping.difference(a, b);

const closeRing = (r) => {
  const first = r[0], last = r[r.length - 1];
  return first[0] === last[0] && first[1] === last[1] ? r : [...r, first];
};
export const fromRing = (ring) => polygonClipping.union([[closeRing(ring)]]);

export function ellipse(cx, cy, rx, ry, rot = 0, n = 72) {
  const a = (rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), pts = [];
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n, x = rx * Math.cos(t), y = ry * Math.sin(t);
    pts.push([cx + x * c - y * s, cy + x * s + y * c]);
  }
  return fromRing(pts);
}

export function roundedRect(x, y, w, h, r = 0, n = 10) {
  r = Math.min(r, w / 2, h / 2);
  if (r <= 0) return fromRing([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
  const pts = [], corner = (cx, cy, a0) => {
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((Math.PI / 2) * i) / n;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
  };
  corner(x + w - r, y + r, -Math.PI / 2);
  corner(x + w - r, y + h - r, 0);
  corner(x + r, y + h - r, Math.PI / 2);
  corner(x + r, y + r, Math.PI);
  return fromRing(pts);
}

export function heart(cx, cy, size) {
  const pts = [];
  for (let i = 0; i < 72; i++) {
    const t = (2 * Math.PI * i) / 72;
    const x = 16 * Math.sin(t) ** 3;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    pts.push([cx + (x * size) / 32, cy + (y * size) / 32]);
  }
  return fromRing(pts);
}

export function star(cx, cy, outer, inner, points = 5, rot = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const a = ((rot + (i * 180) / points) * Math.PI) / 180, r = i % 2 ? inner : outer;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return fromRing(pts);
}

const quad = (p0, p1, p2, n = 16) => {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    out.push([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]);
  }
  return out;
};
const cubic = (p0, p1, p2, p3, n = 20) => {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    out.push([
      u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0],
      u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1],
    ]);
  }
  return out;
};

/** Flattens an SVG path (M L H V C Q Z, absolute or relative) into polylines. */
export function flattenPath(d) {
  const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? [];
  const subpaths = []; let cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = "", i = 0;
  const num = () => parseFloat(tokens[i++]);
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    const ox = rel ? x : 0, oy = rel ? y : 0;
    if (C === "M") { x = ox + num(); y = oy + num(); sx = x; sy = y; cur = [[x, y]]; subpaths.push(cur); cmd = rel ? "l" : "L"; }
    else if (C === "L") { x = ox + num(); y = oy + num(); cur.push([x, y]); }
    else if (C === "H") { x = ox + num(); cur.push([x, y]); }
    else if (C === "V") { y = oy + num(); cur.push([x, y]); }
    else if (C === "Q") { const c1 = [ox + num(), oy + num()], e = [ox + num(), oy + num()]; cur.push(...quad([x, y], c1, e).slice(1)); x = e[0]; y = e[1]; }
    else if (C === "C") { const c1 = [ox + num(), oy + num()], c2 = [ox + num(), oy + num()], e = [ox + num(), oy + num()]; cur.push(...cubic([x, y], c1, c2, e).slice(1)); x = e[0]; y = e[1]; }
    else if (C === "Z") { x = sx; y = sy; cmd = ""; }
    else throw new Error(`Unsupported path command "${cmd}". Use M L H V C Q Z.`);
  }
  return subpaths.filter((s) => s.length >= 2);
}

export const pathToGeom = (d) => union(...flattenPath(d).filter((s) => s.length >= 3).map(fromRing));

// ---- Clipper helpers (offsetting) ----
const SCALE = 1000;
const toClip = (ring) => ring.slice(0, -1).map(([x, y]) => ({ X: Math.round(x * SCALE), Y: Math.round(y * SCALE) }));
const fromClip = (path) => path.map((p) => [p.X / SCALE, p.Y / SCALE]);

function solutionToGeom(solution) {
  const outers = [], holes = [];
  for (const path of solution) {
    const ring = fromClip(path);
    if (ring.length < 3) continue;
    (ClipperLib.Clipper.Orientation(path) ? outers : holes).push(fromRing(ring));
  }
  let g = union(...outers);
  if (holes.length) g = difference(g, union(...holes));
  return g;
}

/** Grows (delta > 0) or shrinks (delta < 0) a geometry with round joins. */
export function offset(geom, delta) {
  const paths = [];
  for (const poly of geom) {
    poly.forEach((ring, idx) => {
      const p = toClip(ring), wantOuter = idx === 0;
      if (ClipperLib.Clipper.Orientation(p) !== wantOuter) p.reverse();
      paths.push(p);
    });
  }
  const co = new ClipperLib.ClipperOffset(2, 0.25 * SCALE);
  co.AddPaths(paths, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etClosedPolygon);
  const solution = new ClipperLib.Paths();
  co.Execute(solution, delta * SCALE);
  return solutionToGeom(solution);
}

/** A thick line with round caps, for eyes, whiskers, smiles and other details. */
export function strokeGeom(points, width) {
  const co = new ClipperLib.ClipperOffset(2, 0.25 * SCALE);
  co.AddPath(points.map(([x, y]) => ({ X: Math.round(x * SCALE), Y: Math.round(y * SCALE) })), ClipperLib.JoinType.jtRound, ClipperLib.EndType.etOpenRound);
  const solution = new ClipperLib.Paths();
  co.Execute(solution, (width / 2) * SCALE);
  return solutionToGeom(solution);
}

export const quadStroke = (p0, p1, p2, width) => strokeGeom(quad(p0, p1, p2, 18), width);

// ---- transforms, smoothing, measuring ----
export const mapPoints = (geom, fn) => geom.map((poly) => poly.map((ring) => ring.map(fn)));
export const translate = (geom, dx, dy) => mapPoints(geom, ([x, y]) => [x + dx, y + dy]);
export const scaleAbout = (geom, s, tx, ty) => mapPoints(geom, ([x, y]) => [x * s + tx, y * s + ty]);

export function area(geom) {
  let total = 0;
  for (const poly of geom) poly.forEach((ring, idx) => {
    let a = 0;
    for (let i = 0; i < ring.length - 1; i++) a += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
    total += (idx === 0 ? 1 : -1) * Math.abs(a / 2);
  });
  return total;
}

export function bounds(geom) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const poly of geom) for (const ring of poly) for (const [x, y] of ring) {
    x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
  }
  return [x0, y0, x1, y1];
}

function simplifyRing(pts, tol) {
  if (pts.length < 5) return pts;
  const keep = new Array(pts.length).fill(false); keep[0] = keep[pts.length - 1] = true;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(); let maxD = 0, idx = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len;
      if (d > maxD) { maxD = d; idx = i; }
    }
    if (maxD > tol && idx > 0) { keep[idx] = true; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

function chaikin(pts, iterations) {
  let p = pts.slice(0, -1);
  for (let k = 0; k < iterations; k++) {
    const next = [];
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      next.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]], [0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]);
    }
    p = next;
  }
  return [...p, p[0]];
}

/** Rounds corners and trims points so edges look hand-cut rather than machine-perfect. */
export function smooth(geom, { tolerance = 0.5, iterations = 2 } = {}) {
  const out = [];
  for (const poly of geom) {
    const rings = poly.map((ring) => {
      const s = simplifyRing(ring, tolerance);
      if (s.length < 4) return ring;
      return simplifyRing(chaikin(s, iterations), 0.22);
    });
    out.push(rings);
  }
  try { return union(out); } catch { return geom; }
}

// ---- compact SVG path output (relative lines, 1 decimal) ----
const fmt = (v) => {
  let s = (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, "");
  if (s === "-0" || s === "") s = "0";
  if (s.startsWith("0.")) return s.slice(1);
  if (s.startsWith("-0.")) return "-" + s.slice(2);
  return s;
};

export function toPathD(geom) {
  const parts = [];
  for (const poly of geom) for (const ring of poly) {
    const pts = ring.slice(0, -1).map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
    const q = [pts[0]];
    for (const p of pts.slice(1)) if (p[0] !== q[q.length - 1][0] || p[1] !== q[q.length - 1][1]) q.push(p);
    if (q.length < 3) continue;
    let body = "";
    for (let i = 1; i < q.length; i++) {
      for (const v of [q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]]) {
        const t = fmt(Math.round(v * 10) / 10);
        body += body === "" || t.startsWith("-") ? t : " " + t;
      }
    }
    parts.push(`M${fmt(q[0][0])} ${fmt(q[0][1])}l${body}z`);
  }
  return parts.join("");
}
