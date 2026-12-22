export type StickerCategory =
  | "animals" | "sea" | "nature" | "cats" | "dogs" | "fruits-veg" | "food" | "school"
  | "daily-life" | "music" | "games" | "sports" | "tech" | "characters" | "winter" | "love-symbols";


export interface StickerLayer {
  d: string;
  fill: string;
}

export interface StickerDef {
  id: string;
  componentName: string;
  name: string;
  category: StickerCategory;
  mixColor: string;
  tags: readonly string[];
  viewBox: string;
  d: string;
  layers?: readonly StickerLayer[];
}

export type StickerMeta = Omit<StickerDef, "d" | "layers">;

export interface ToSvgStringOptions {
  size?: number;
  /** Optional single-color override. Omit for the default multi-color artwork. */
  color?: string;
  /** Optional rotation angle in degrees around the sticker center. Defaults to `0`. */
  rotate?: number;
  title?: string;
}

function escapeXml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function normalizeRotation(rotate?: number): number {
  if (typeof rotate !== "number" || !Number.isFinite(rotate)) {
    return 0;
  }
  const normalized = rotate % 360;
  return Object.is(normalized, -0) ? 0 : normalized;
}

export function getViewBoxCenter(viewBox: string): [number, number] {
  const parts = viewBox.trim().split(/[\s,]+/).map(Number);
  if (parts.length === 4 && parts.every((n) => Number.isFinite(n))) {
    const [minX, minY, width, height] = parts;
    return [minX + width / 2, minY + height / 2];
  }
  return [128, 128];
}


interface Rgba { r: number; g: number; b: number; a: number }
function parseFill(input: string): Rgba | null {
  const s = input.trim().toLowerCase();
  let m = /^#([0-9a-f]{3})$/.exec(s);
  if (m) { const h = m[1]; return { r: parseInt(h[0] + h[0], 16), g: parseInt(h[1] + h[1], 16), b: parseInt(h[2] + h[2], 16), a: 1 }; }
  m = /^#([0-9a-f]{6})$/.exec(s);
  if (m) { const h = m[1]; return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: 1 }; }
  const f = /^rgba?\(([^)]+)\)$/.exec(s);
  if (f) { const p = f[1].split(",").map((x) => parseFloat(x)); if (p.length >= 3 && p.every((n) => Number.isFinite(n))) return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; }
  return null;
}
function toHsl({ r, g, b }: Rgba): [number, number, number] {
  const R = r / 255, G = g / 255, B = b / 255;
  const max = Math.max(R, G, B), min = Math.min(R, G, B), l = (max + min) / 2, d = max - min;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === R ? ((G - B) / d) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}
/** Recolors multi-tone artwork into one color: the sticker's main body takes the chosen color and every
 * other layer keeps its light/dark relationship around it, so inner detail and depth survive (even for black). */
export function resolveLayers(def: StickerDef, color?: string): readonly StickerLayer[] {
  const trimmed = color?.trim();
  const base: readonly StickerLayer[] =
    def.layers && def.layers.length > 0 ? def.layers : [{ d: def.d, fill: def.mixColor }];
  if (!trimmed || trimmed.toLowerCase() === "mix") return base;
  const mixRgb = parseFill(def.mixColor);
  const yBase = mixRgb ? (0.299 * mixRgb.r + 0.587 * mixRgb.g + 0.114 * mixRgb.b) / 255 : 0.55;
  const target = parseFill(trimmed);
  if (!target) {
    // CSS variables / currentColor cannot be read here, so let the browser tint with color-mix.
    return base.map((layer) => {
      const c = parseFill(layer.fill);
      if (!c || c.a < 1) return layer;
      const y = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
      const white = Math.round(Math.min(80, Math.max(0, (y - yBase) * 120)));
      return { d: layer.d, fill: white === 0 ? trimmed : `color-mix(in srgb, ${trimmed} ${100 - white}%, #fff)` };
    });
  }
  const [h, s, tl0] = toHsl(target);
  const tl = Math.max(tl0, 0.21);
  const gain = tl0 < 0.3 ? 1.35 : 0.95;
  return base.map((layer) => {
    const c = parseFill(layer.fill);
    if (!c) return layer;
    const y = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
    const light = Math.min(0.97, Math.max(0.04, tl + gain * (y - yBase)));
    const sat = s * (1 - 0.7 * Math.max(0, (y - 0.85) / 0.15));
    const hsl = `${h.toFixed(0)} ${(sat * 100).toFixed(0)}% ${(light * 100).toFixed(1)}%`;
    return { d: layer.d, fill: c.a < 1 ? `hsl(${hsl} / ${c.a})` : `hsl(${hsl})` };
  });
}

export function shouldUseLayers(def: StickerDef, color?: string): boolean {
  if (!def.layers || def.layers.length === 0) {
    return false;
  }
  const trimmedColor = color?.trim();
  return !trimmedColor || trimmedColor.toLowerCase() === "mix";
}

/**
 * Resolves a color string for standalone SVG/PNG output.
 * Never emits CSS variables so offscreen canvas and downloaded SVGs always render concrete ink.
 */
export function resolveConcreteColor(color?: string, fallback = "currentColor"): string {
  const trimmed = color?.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("var(")) {
    return fallback === "currentColor" ? "#1f1e1b" : fallback;
  }
  return trimmed;
}

export function toSvgString(def: StickerDef, options?: ToSvgStringOptions): string {
  const size = options?.size ?? 64;
  const rawColor = options?.color?.trim();
  const normalizedRotate = normalizeRotation(options?.rotate);
  const [cx, cy] = getViewBoxCenter(def.viewBox);
  const titleTag = options?.title ? `<title>${escapeXml(options.title)}</title>` : "";
  const ariaAttr = options?.title
    ? `role="img" aria-label="${escapeXml(options.title)}"`
    : `aria-hidden="true"`;
  const overflowAttr = normalizedRotate !== 0 ? ` overflow="visible"` : "";

  const rawContent = resolveLayers(def, rawColor)
    .map((layer) => `<path d="${layer.d}" fill="${escapeXml(layer.fill)}" fill-rule="evenodd"/>`)
    .join("");

  const content =
    normalizedRotate !== 0
      ? `<g transform="rotate(${normalizedRotate} ${cx} ${cy})">${rawContent}</g>`
      : rawContent;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${escapeXml(def.viewBox)}" width="${size}" height="${size}" fill="none"${overflowAttr} ${ariaAttr}>${titleTag}${content}</svg>`;
}
