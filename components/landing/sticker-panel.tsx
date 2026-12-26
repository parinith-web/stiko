"use client";

import { useT } from "@/lib/i18n";
import { useState } from "react";
import { Dialog } from "radix-ui";
import { Sticker } from "stiko";
import { toSvgString, type StickerDef } from "stiko/core";

import { siteConfig } from "@/config/site";
import { downloadBlob, rasterizeStickerPng } from "@/lib/sticker-export";

const FRAMEWORKS = ["React", "Vue", "Svelte", "JS"] as const;
type Framework = (typeof FRAMEWORKS)[number];

const BTN = "rounded-full border-2 border-[#1b2040] bg-white px-3 py-1.5 text-sm font-semibold hover:bg-[#ffd84a]";

function usage(fw: Framework, def: StickerDef, size: number, rotate: number, color: string | null): string {
  const pkg = siteConfig.npmPackage;
  const name = def.componentName;
  if (fw === "JS") {
    const opts = [`size: ${size}`, rotate && `rotate: ${rotate}`, color && `color: "${color}"`].filter(Boolean).join(", ");
    return `import { findSticker, toSvgString } from "${pkg}/svg";\n\nconst svg = toSvgString(findSticker("${def.id}"), { ${opts} });`;
  }
  const v = fw === "Vue" ? ":" : "";
  const num = (key: string, n: number) => (fw === "Vue" ? `${v}${key}="${n}"` : `${key}={${n}}`);
  const props = [num("size", size), rotate ? num("rotate", rotate) : "", color ? `color="${color}"` : ""].filter(Boolean).join("\n  ");
  const sub = fw === "React" ? "" : `/${fw.toLowerCase()}`;
  const line = `import { ${name} } from "${pkg}${sub}";`;
  const tag = `<${name}\n  ${props}\n/>`;
  if (fw === "React") return `${line}\n\n${tag}`;
  if (fw === "Vue") return `<script setup>\n${line}\n</script>\n\n<template>\n${tag}\n</template>`;
  return `<script>\n  ${line}\n</script>\n\n${tag}`;
}

/** Widens the viewBox around its center so rotated corners are not cut off in exported files. */
function fitRotation(def: StickerDef, rotate: number): StickerDef {
  if (!rotate) return def;
  const [x, y, w, h] = def.viewBox.trim().split(/[\s,]+/).map(Number);
  const rad = (rotate * Math.PI) / 180;
  const k = Math.abs(Math.cos(rad)) + Math.abs(Math.sin(rad));
  return { ...def, viewBox: `${x - (w * (k - 1)) / 2} ${y - (h * (k - 1)) / 2} ${w * k} ${h * k}` };
}

export function StickerPanel({ def, related, tints, initialColor, onSelect, onClose, notify }: {
  def: StickerDef;
  related: readonly StickerDef[];
  tints: readonly { label: string; value: string | null; swatch: string }[];
  initialColor: string | null;
  onSelect: (def: StickerDef) => void;
  onClose: () => void;
  notify: (message: string) => void;
}) {
  const t = useT();
  const [size, setSize] = useState(256);
  const [rotate, setRotate] = useState(0);
  const [color, setColor] = useState(initialColor);
  const [dark, setDark] = useState(false);
  const [fw, setFw] = useState<Framework>("React");

  const code = usage(fw, def, size, rotate, color);
  const fitted = fitRotation(def, rotate);
  const svg = () => toSvgString(fitted, { size, rotate, color: color ?? undefined, title: def.name });
  const png = async () => {
    const blob = await rasterizeStickerPng(fitted, { exportSize: size, rotate, color: color ?? undefined });
    if (!blob) throw new Error("PNG export failed");
    return blob;
  };

  const run = async (action: () => unknown, done: string, failed: string) => {
    try {
      await action();
      notify(t(done));
    } catch {
      notify(t(failed));
    }
  };

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-[#1b2040]/40" />
        <Dialog.Content aria-describedby={undefined} className="fixed left-1/2 top-1/2 z-40 max-h-[calc(100dvh/var(--ui-zoom)-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[2rem] border-2 border-[#1b2040] bg-[#fffaf1] p-5 text-[#1b2040] shadow-[8px_10px_0_#1b2040] [scrollbar-width:thin] lg:left-[calc(50%+10.75rem)] xl:left-[calc(50%+11.75rem)]">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-display text-2xl font-semibold">{def.name}</Dialog.Title>
            <Dialog.Close className={BTN}>{t("Close")}</Dialog.Close>
          </div>

          <div className={`relative mt-4 flex h-56 items-center justify-center overflow-hidden rounded-3xl border-2 border-[#1b2040] ${dark ? "bg-[#1b2040]" : "bg-white"}`}>
            <Sticker def={def} size={Math.min(size, 150)} rotate={rotate} color={color ?? undefined} />
            <button type="button" onClick={() => setDark(!dark)} className={`${BTN} absolute right-3 top-3`}>{t(dark ? "Light" : "Dark")}</button>
          </div>

          <label className="mt-5 flex items-center gap-3 text-sm font-semibold">
            <span className="w-14">{t("Size")}</span>
            <input type="range" min={16} max={1024} step={16} value={size} onChange={(e) => setSize(Number(e.target.value))} className="flex-1 accent-[#1b2040]" />
            <span className="w-16 text-right">{size}px</span>
          </label>
          <label className="mt-3 flex items-center gap-3 text-sm font-semibold">
            <span className="w-14">{t("Rotate")}</span>
            <input type="range" min={-180} max={180} value={rotate} onChange={(e) => setRotate(Number(e.target.value))} className="flex-1 accent-[#1b2040]" />
            <button type="button" onClick={() => setRotate(0)} title={t("Reset rotation")} className="w-16 text-right">{rotate}°</button>
          </label>

          <div role="radiogroup" aria-label={t("Color")} className="mt-4 flex flex-wrap gap-2">
            {tints.map((c) => (
              <button key={c.label} type="button" role="radio" aria-checked={color === c.value} aria-label={t(c.label)} title={t(c.label)}
                onClick={() => setColor(c.value)} style={{ background: c.swatch }}
                className={`size-8 rounded-full border-2 ${color === c.value ? "border-[#1b2040] ring-2 ring-[#ffd84a]" : "border-white"}`} />
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <button type="button" className={BTN} onClick={() => run(() => navigator.clipboard.writeText(svg()), "Copied SVG", "Copy was blocked by the browser")}>{t("Copy SVG")}</button>
            {/* The promise goes straight into ClipboardItem: Safari rejects a write made after an await. */}
            <button type="button" className={BTN} onClick={() => run(() => navigator.clipboard.write([new ClipboardItem({ "image/png": png() })]), "Copied image", "This browser could not copy the image")}>{t("Copy PNG")}</button>
            <button type="button" className={BTN} onClick={() => run(() => downloadBlob(new Blob([svg()], { type: "image/svg+xml" }), `${def.id}.svg`), "SVG download started", "Could not download the SVG")}>{t("Download SVG")}</button>
            <button type="button" className={BTN} onClick={() => run(async () => downloadBlob(await png(), `${def.id}.png`), "PNG download started", "Could not download the PNG")}>{t("Download PNG")}</button>
          </div>

          <div className="mt-5 flex items-center gap-1.5">
            {FRAMEWORKS.map((f) => (
              <button key={f} type="button" aria-pressed={fw === f} onClick={() => setFw(f)} className={`${BTN} ${fw === f ? "!bg-[#ffd84a]" : ""}`}>{f}</button>
            ))}
            <button type="button" className={`${BTN} ml-auto`} onClick={() => run(() => navigator.clipboard.writeText(code), "Copied code", "Copy was blocked by the browser")}>{t("Copy code")}</button>
          </div>
          <pre className="mt-2 overflow-x-auto rounded-2xl border-2 border-[#1b2040] bg-white p-3 text-xs"><code>{code}</code></pre>

          <h3 className="mt-5 text-sm font-semibold">{t("Related")}</h3>
          <div className="mt-2 flex gap-2">
            {related.map((r) => (
              <button key={r.id} type="button" onClick={() => onSelect(r)} aria-label={r.name} title={r.name} className="rounded-xl p-1 hover:bg-[#ffd84a]">
                <Sticker def={r} size={48} />
              </button>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
