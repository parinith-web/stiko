"use client";

import { siteConfig } from "@/config/site";
import { LANGS, setLang, useLang, useT } from "@/lib/i18n";

export function SiteHeader() {
  const t = useT();
  const lang = useLang();
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-6">
      <a href="https://parrpul.me" target="_blank" rel="noreferrer" className="landing-btn flex items-center gap-2 justify-self-start rounded-full border-2 border-[#1b2040] bg-white px-4 py-1.5 shadow-[3px_3px_0_#1b2040]">
        <span className="font-[family-name:var(--font-hand)] text-lg leading-none text-[#1b2040]/65">{t("by")}</span>
        <span className="font-display text-lg font-semibold leading-none"><span className="text-[#ff5a45]">P</span>arinith</span>
      </a>
      <div role="group" aria-label="Language" className="order-last mx-auto flex gap-1 rounded-full border-2 border-[#1b2040] bg-white p-1 shadow-[3px_3px_0_#1b2040] sm:order-none">
        {LANGS.map(([id, label]) => (
          <button key={id} type="button" lang={id} aria-pressed={lang === id} onClick={() => setLang(id)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${lang === id ? "bg-[#1b2040] text-white" : "hover:bg-[#ffd84a]"}`}>
            {label}
          </button>
        ))}
      </div>
      <a href={siteConfig.github} target="_blank" rel="noreferrer" className="landing-btn group relative flex items-center gap-2 justify-self-end rounded-2xl border-2 border-[#1b2040] bg-[#1b2040] px-4 py-2 text-sm font-semibold text-white shadow-[3px_3px_0_#ff5a45]">
        <span aria-hidden className="absolute -top-3 left-1/2 text-xl leading-none text-[#ffd84a] transition-transform [-webkit-text-stroke:1px_#1b2040] group-hover:-translate-y-1 group-hover:rotate-[72deg]">★</span>
        <span className="sr-only sm:not-sr-only">{t("Star on GitHub")}</span>
        <svg aria-hidden viewBox="0 0 16 16" className="size-5 fill-current"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.72 1.23 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>
      </a>
    </header>
  );
}
