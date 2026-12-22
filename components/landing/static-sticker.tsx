import type { CSSProperties } from "react";
import { findSticker } from "stiko/svg";

interface StaticStickerProps {
  id: string;
  size?: number;
  rotate?: number;
  className?: string;
  style?: CSSProperties;
}

/** Server-rendered sticker: plain inline SVG, no client JS. */
export function StaticSticker({ id, size = 120, rotate = 0, className, style }: StaticStickerProps) {
  const def = findSticker(id);
  if (!def) return null;
  const layers = def.layers ?? [{ d: def.d, fill: def.mixColor }];
  return (
    <svg
      viewBox="0 0 256 256"
      width={size}
      height={size}
      className={className}
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined, ...style }}
      role="img"
      aria-label={def.name}
    >
      {layers.map((layer, i) => (
        <path key={i} d={layer.d} fill={layer.fill} fillRule="evenodd" />
      ))}
    </svg>
  );
}
