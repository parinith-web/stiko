"use client";

import { useT } from "@/lib/i18n";
import { StaticSticker } from "@/components/landing/static-sticker";

const STEPS = [
  { n: "01", id: "floppy-disk", title: "Peel", color: "#ff5a45", text: "Click any sticker to copy its SVG straight to your clipboard, or grab the whole sheet as a ZIP with every source file inside." },
  { n: "02", id: "yellow-pencil", title: "Tint", color: "#2f6bff", text: "Pick one color and the entire sheet re-inks itself. Eyes, seeds and shadows keep their depth, even in black." },
  { n: "03", id: "rocket", title: "Stick", color: "#11a37f", text: "Drop it into Figma, your website, a deck or an app. It is pure vector, MIT licensed, with no sign-up and no strings." },
] as const;

export function HowItWorks() {
  const t = useT();
  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <h2 className="text-center font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {t("Three moves,")} <span className="italic">{t("zero")}</span> {t("friction")}
      </h2>
      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <article key={s.n} className="relative text-center">
            <div className="relative mx-auto flex size-44 items-center justify-center">
              <div className="absolute inset-3 rounded-[2.2rem] bg-[#fff1b8]" style={{ transform: `rotate(${i % 2 ? 5 : -5}deg)` }} />
              <StaticSticker id={s.id} size={132} rotate={i === 1 ? 8 : -6} className="relative" />
              <span className="absolute -left-1 top-1 rounded-full border-2 border-[#1b2040] bg-white px-2.5 py-0.5 font-mono text-xs font-bold">{s.n}</span>
            </div>
            <h3 className="mt-5 font-display text-3xl font-semibold" style={{ color: s.color }}>{t(s.title)}</h3>
            <p className="mx-auto mt-3 max-w-xs text-lg leading-relaxed text-[#1b2040]/70">{t(s.text)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
