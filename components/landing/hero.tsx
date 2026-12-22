"use client";

import { useT } from "@/lib/i18n";
import { StaticSticker } from "@/components/landing/static-sticker";
import { STICKER_COUNT } from "stiko/meta";

const FLOATERS: { id: string; size: number; rotate: number; pos: string; delay: string; hide?: string }[] = [
  { id: "panda-face", size: 118, rotate: -10, pos: "left-[3%] top-[14%]", delay: "0s" },
  { id: "glazed-donut", size: 104, rotate: 9, pos: "left-[11%] top-[58%]", delay: "-2s" },
  { id: "rocket", size: 96, rotate: -8, pos: "left-[1%] top-[78%]", delay: "-4s", hide: "hidden lg:block" },
  { id: "sleepy-fox", size: 128, rotate: 8, pos: "right-[3%] top-[12%]", delay: "-1s" },
  { id: "cat-love", size: 112, rotate: -7, pos: "right-[2%] top-[54%]", delay: "-3s" },
  { id: "coffee-mug", size: 98, rotate: 10, pos: "right-[13%] top-[78%]", delay: "-5s", hide: "hidden lg:block" },
  { id: "rainbow", size: 120, rotate: 5, pos: "left-[24%] top-[11%]", delay: "-2.5s", hide: "hidden xl:block" },
  { id: "party-popper", size: 92, rotate: -12, pos: "right-[24%] top-[12%]", delay: "-4.5s", hide: "hidden xl:block" },
];

export function Hero() {
  const t = useT();
  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-40 sm:pt-40 lg:pb-32">
      {/* hand-cut paper blobs behind the headline */}
      <svg aria-hidden viewBox="0 0 800 600" className="pointer-events-none absolute left-1/2 top-4 -z-0 w-[1000px] max-w-none -translate-x-1/2 opacity-95 sm:top-0">
        <path d="M120 360C70 250 150 110 300 80C420 55 520 40 620 110C730 190 760 330 690 430C620 530 470 560 340 540C230 525 160 450 120 360Z" fill="#ffe27a" />
        <path d="M150 380C110 290 180 170 310 140C420 115 510 105 590 160C680 225 700 330 640 405C575 485 450 510 340 495C250 482 185 440 150 380Z" fill="#fff1b8" />
      </svg>

      {FLOATERS.map((f) => (
        <div key={f.id} className={`pointer-events-none absolute ${f.pos} ${f.hide ?? "hidden sm:block"}`}>
          <div className="landing-float" style={{ animationDelay: f.delay }}>
            <StaticSticker id={f.id} size={f.size} rotate={f.rotate} />
          </div>
        </div>
      ))}

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Stiko" width={241} height={90} className="mx-auto mb-6" />
        <p className="mx-auto mb-6 inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-[#1b2040] bg-white px-4 py-1.5 text-sm font-semibold shadow-[3px_3px_0_#1b2040]">
          <span className="size-2.5 rounded-full bg-[#ff5a45]" /> {t("{n} stickers · free · 100% vector", { n: STICKER_COUNT })}
        </p>
        <h1 className="font-display text-[clamp(2.9rem,9vw,6.4rem)] font-semibold leading-[0.96] tracking-tight">
          {t("Stickers you can")} <span className="landing-highlight italic">{t("peel")}</span> {t("straight into your product.")}
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-[#1b2040]/75 sm:text-xl">
          {t("A growing sheet of die-cut illustrations with white borders, hard shadows and a lot of personality. Copy the SVG, tint it to your brand, and ship.")}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="#sheet" className="landing-btn landing-shadow rounded-2xl border-2 border-[#1b2040] bg-[#1b2040] px-7 py-4 text-base font-semibold text-white">
            {t("Browse the sheet")}
          </a>
          <a href="#scenes" className="landing-btn landing-shadow rounded-2xl border-2 border-[#1b2040] bg-white px-7 py-4 text-base font-semibold">
            {t("See them in the wild ↓")}
          </a>
        </div>
        <p className="mt-8 inline-block rounded-xl border-2 border-dashed border-[#1b2040]/40 bg-white/70 px-4 py-2 font-mono text-sm">
          npm i stiko-stickers
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:hidden" aria-hidden>
          {["panda-face", "glazed-donut", "cat-love", "rocket", "coffee-mug", "sleepy-fox"].map((id, i) => (
            <StaticSticker key={id} id={id} size={72} rotate={i % 2 ? 8 : -8} />
          ))}
        </div>
      </div>
    </section>
  );
}
