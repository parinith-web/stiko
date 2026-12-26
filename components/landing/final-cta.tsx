"use client";

import { findSticker, toSvgString } from "stiko/svg";

import { useT } from "@/lib/i18n";
import { StaticSticker } from "@/components/landing/static-sticker";
import { siteConfig } from "@/config/site";

const STAR = toSvgString(findSticker("solid-star")!, { color: "#ffd84a", size: 48 });

const PILE = [
  { id: "frog-face", pos: "left-[4%] top-[12%]", size: 100, rotate: -9 },
  { id: "owl-face", pos: "left-[16%] bottom-[10%]", size: 92, rotate: 8 },
  { id: "butterfly", pos: "right-[5%] top-[10%]", size: 104, rotate: 10 },
  { id: "mushroom", pos: "right-[15%] bottom-[8%]", size: 96, rotate: -8 },
  { id: "trophy", pos: "left-[40%] top-[4%]", size: 84, rotate: 5 },
] as const;

export function FinalCta() {
  const t = useT();
  return (
    <section className="px-4 pb-20 pt-10">
      <div className="landing-shadow relative mx-auto max-w-6xl overflow-hidden rounded-[2.8rem] border-2 border-[#1b2040] bg-[#1b2040] px-6 py-20 text-center text-white sm:py-28">
        {PILE.map((p) => (
          <div key={p.id} className={`pointer-events-none absolute hidden sm:block ${p.pos}`}>
            <div className="landing-float"><StaticSticker id={p.id} size={p.size} rotate={p.rotate} /></div>
          </div>
        ))}
        <h2 className="relative mx-auto max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          {t("Let's stick something")} <span className="italic text-[#ffd84a]">{t("good")}</span> {t("together.")}
        </h2>
        <p className="relative mx-auto mt-5 max-w-lg text-lg text-white/75">{t("Free to use in personal and commercial work. Add a sticker to your next idea.")}</p>
        <div className="relative mt-9 flex flex-wrap justify-center gap-4">
          <a href="#sheet" className="rounded-2xl border-2 border-white bg-[#ffd84a] px-7 py-4 font-semibold text-[#1b2040] shadow-[5px_6px_0_#ff5a45]">{t("Browse stickers")}</a>
          <span className="group relative isolate">
            <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 -ml-6 translate-y-3 scale-50 -rotate-45 opacity-0 transition-all duration-300 ease-[cubic-bezier(.2,1.4,.4,1)] group-hover:-translate-y-8 group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-100 group-has-focus-visible:-translate-y-8 group-has-focus-visible:scale-100 group-has-focus-visible:rotate-0 group-has-focus-visible:opacity-100 motion-reduce:transition-none" dangerouslySetInnerHTML={{ __html: STAR }} />
            <a href={`https://github.com/${siteConfig.repo}`} className="relative block bg-[#1b2040] rounded-2xl border-2 border-white px-7 py-4 font-semibold shadow-[5px_6px_0_#2f6bff] transition-colors hover:bg-[#ffd84a] hover:text-[#1b2040] focus-visible:bg-[#ffd84a] focus-visible:text-[#1b2040] active:bg-[#ffd84a] active:text-[#1b2040]">{t("Star on GitHub")}</a>
          </span>
        </div>
      </div>
      <footer className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-4 px-2 text-sm text-[#1b2040]/70">
        <p>Stiko · {t("MIT licensed.")}</p>
        <nav className="flex gap-5 font-medium">
          <a href={`https://github.com/${siteConfig.repo}`} className="hover:underline">GitHub</a>
        </nav>
      </footer>
    </section>
  );
}
