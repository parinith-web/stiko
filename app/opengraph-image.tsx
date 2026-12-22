import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";
import {
  sleepyFoxDef, pandaFaceDef, snailDef, dolphinDef, glazedDonutDef, strawberryDef, butterflyDef,
  crescentMoonDef, pottedCactusDef, yellowPencilDef, mushroomDef, rabbitFaceDef, penguinFaceDef, catHappyDef,
  type StickerDef,
} from "stiko";


export const alt = "Stiko · Hand-drawn sticker SVGs for React and web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "public/logo.svg"), "base64");

const ORBIT: readonly [StickerDef, number, number, number, number][] = [
  [sleepyFoxDef, -8, 1.0, 104, 5], [mushroomDef, 18, 1.03, 90, 8], [snailDef, 44, 0.97, 100, -6],
  [dolphinDef, 70, 1.02, 100, 6], [glazedDonutDef, 96, 0.99, 96, -5], [strawberryDef, 122, 1.03, 90, -9],
  [butterflyDef, 148, 0.98, 100, 6], [crescentMoonDef, 174, 1.02, 90, -8], [pottedCactusDef, 200, 0.97, 98, 7],
  [yellowPencilDef, 226, 1.03, 90, -5], [rabbitFaceDef, 252, 0.99, 96, 6], [penguinFaceDef, 278, 1.02, 96, -7],
  [pandaFaceDef, 304, 0.98, 96, 8], [catHappyDef, 330, 1.03, 96, -6],
];


export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#ffffff", position: "relative" }}>
        {ORBIT.map(([def, angle, radius, px, rotate]) => {
          const rad = (angle * Math.PI) / 180;
          const x = Math.round(size.width / 2 + Math.cos(rad) * 418 * radius - px / 2);
          const y = Math.round(size.height / 2 + Math.sin(rad) * 208 * radius - px / 2);
          const layers = def.layers ?? [{ d: def.d, fill: def.mixColor }];
          return (
            <div key={def.id} style={{ position: "absolute", left: x, top: y, width: px, height: px, display: "flex", transform: `rotate(${rotate}deg)` }}>
              <svg viewBox={def.viewBox} width={px} height={px} fill="none">
                {layers.map((l, i) => <path key={i} d={l.d} fill={l.fill} fillRule="evenodd" />)}
              </svg>
            </div>
          );
        })}
        <img src={`data:image/svg+xml;base64,${logo}`} width={518} height={192} />
      </div>
    ),
    { ...size },
  );
}
