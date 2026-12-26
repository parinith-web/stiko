"use client";

import { type MouseEvent, useState } from "react";
import { findSticker, toSvgString } from "stiko/svg";

import { AgentSkill } from "@/components/landing/agent-skill";
import { siteConfig } from "@/config/site";
import { LANGS, setLang, useLang, useT } from "@/lib/i18n";

const STAR = toSvgString(findSticker("solid-star")!, { color: "#f56b97", size: 48 });

export function SiteHeader() {
  const t = useT();
  const lang = useLang();
  // counts clicks, so each one restarts the star animation
  const [stars, setStars] = useState(0);
  const popStar = (e: MouseEvent) => {
    setStars((n) => n + 1);
    // Ctrl/Cmd/Shift clicks keep the browser's own behaviour
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    // open GitHub after the star has been seen
    window.setTimeout(() => {
      const tab = window.open(siteConfig.github, "_blank");
      if (tab) tab.opener = null;
      else window.location.assign(siteConfig.github);
    }, 600);
  };
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-6">
      <a href="https://parrpul.me" target="_blank" rel="noreferrer" className="flex h-11 items-center gap-2 rounded-full border-2 border-[#1b2040] bg-white px-4 text-sm font-semibold shadow-[3px_3px_0_#1b2040] transition-colors hover:bg-[#ffd84a] focus-visible:bg-[#ffd84a] active:bg-[#ffd84a] justify-self-start">
        <span aria-hidden className="size-2.5 rounded-full bg-[#ff5a45]" />
        {t("by")} Parinith
      </a>
      <div role="group" aria-label="Language" className="order-last mx-auto flex gap-1 rounded-full border-2 border-[#1b2040] bg-white p-1 shadow-[3px_3px_0_#1b2040] sm:order-none">
        {LANGS.map(([id, label]) => (
          <button key={id} type="button" lang={id} aria-pressed={lang === id} onClick={() => setLang(id)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${lang === id ? "bg-[#1b2040] text-white" : "hover:bg-[#ffd84a]"}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="flex gap-2 justify-self-end sm:gap-3">
        <AgentSkill />
        <a href={siteConfig.github} onClick={popStar} aria-label={t("Star on GitHub")} target="_blank" rel="noreferrer" className="relative flex h-11 items-center gap-2 rounded-full border-2 border-[#1b2040] bg-white px-4 text-sm font-semibold shadow-[3px_3px_0_#1b2040] transition-colors hover:bg-[#ffd84a] focus-visible:bg-[#ffd84a] active:bg-[#ffd84a]">
          <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-current"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.72 1.23 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>
          <span className="sr-only sm:not-sr-only">{t("Star")}</span>
          {stars > 0 && (
            <span key={stars} aria-hidden className="landing-star-pop pointer-events-none absolute left-1/2 top-full -ml-6 opacity-0" dangerouslySetInnerHTML={{ __html: STAR }} />
          )}
        </a>
      </div>
    </header>
  );
}
