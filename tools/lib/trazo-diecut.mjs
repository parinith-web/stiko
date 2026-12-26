// Turns flat coloured pieces into a finished Trazo-style die-cut sticker.
import polygonClipping from "polygon-clipping";
import * as g from "./geometry.mjs";
import { paint } from "./paint.mjs";

const BORDER = 6;
const SHADOW = [4, 5];
const MARGIN = 5;

const hash = (text) => [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const luminance = (hex) => {
  const [r, gr, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return (0.299 * r + 0.587 * gr + 0.114 * b) / 255;
};

// One shared low-frequency warp per sticker: edges lose their ruler/compass look
// while overlapping pieces (eyes, labels, stripes) stay aligned with each other.
function warp(seed) {
  const a = (seed % 628) / 100, b = ((seed >>> 8) % 628) / 100, c = ((seed >>> 16) % 628) / 100;
  return ([x, y]) => [
    x + 2.1 * Math.sin(y / 13 + a) + 1.1 * Math.sin((x + y) / 8 + b),
    y + 2.1 * Math.sin(x / 15 + b) + 1.1 * Math.sin((x - y) / 9 + c),
  ];
}

function densify(ring, step = 3) {
  const out = [];
  for (let i = 0; i < ring.length - 1; i++) {
    const [ax, ay] = ring[i], [bx, by] = ring[i + 1];
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let k = 0; k < n; k++) out.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
  }
  return out;
}

const evenOdd = (d) => {
  const rings = g.flattenPath(d).filter((r) => r.length >= 3).map((r) => [[...r, r[0]]]);
  return rings.length ? polygonClipping.xor(...rings) : [];
};

/** @param pieces back-to-front list of { geom, fill: "#rrggbb" } */
export function dieCut(id, pieces, { shadowColor = "#1b2040" } = {}) {
  const seed = hash(id);
  const bend = warp(seed);

  // Fit first, leaving room for the wobble, the white border and the hard shadow.
  const all = g.union(...pieces.map((p) => p.geom));
  const [x0, y0, x1, y1] = g.bounds(all);
  const pad = BORDER + 4;
  const w = x1 - x0 + 2 * pad + SHADOW[0], h = y1 - y0 + 2 * pad + SHADOW[1];
  const s = Math.min((256 - 2 * MARGIN) / w, (256 - 2 * MARGIN) / h, 1);
  const tx = 128 - ((x0 + x1 + SHADOW[0]) / 2) * s, ty = 128 - ((y0 + y1 + SHADOW[1]) / 2) * s;

  const items = pieces.map((p) => {
    const geom = g.scaleAbout(p.geom, s, tx, ty);
    const area = g.area(geom);
    const length = geom.flat().reduce((sum, ring) => sum + densify(ring, 1e9).reduce((t, [ax, ay], i) => t + Math.hypot(ring[i + 1][0] - ax, ring[i + 1][1] - ay), 0), 0);
    const width = (2 * area) / (length || 1); // average thickness
    const flat = area < 700 || width < 7 || (luminance(p.fill) < 0.3 && area < 4000);
    return {
      base: p.fill,
      accent: false, // the automatic accent patch reads as a bruise on faces
      flat,
      outline: Math.max(2.5, Math.min(6, width * 0.22)),
      contours: geom.flat().map((ring) => densify(ring).map(bend)),
    };
  });

  const { layers, silhouetteD } = paint(items, seed % 100000);
  const silhouette = evenOdd(silhouetteD);
  const border = g.offset(silhouette, BORDER);
  return {
    d: g.toPathD(silhouette),
    layers: [
      { d: g.toPathD(g.translate(border, ...SHADOW)), fill: shadowColor },
      { d: g.toPathD(border), fill: "#ffffff" },
      ...layers,
    ],
  };
}
