import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const mark = await readFile(join(process.cwd(), "public/logo-mark.svg"), "base64");

export default function Icon() {
  return new ImageResponse(
    <img src={`data:image/svg+xml;base64,${mark}`} width={32} height={32} />,
    size,
  );
}
