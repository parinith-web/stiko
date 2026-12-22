"use client";

import { useT } from "@/lib/i18n";
import type { ReactNode } from "react";

import { StaticSticker } from "@/components/landing/static-sticker";

function Phone({ children, tilt = 0, className = "" }: { children: ReactNode; tilt?: number; className?: string }) {
  return (
    <div className={`relative h-[430px] w-[210px] shrink-0 overflow-hidden rounded-[2.2rem] border-[3px] border-[#1b2040] bg-white shadow-[6px_8px_0_#1b2040] ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="mx-auto mt-2 h-1.5 w-14 rounded-full bg-[#1b2040]/15" />
      {children}
    </div>
  );
}

function Panel({ bg, kicker, title, children }: { bg: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <article className="overflow-hidden rounded-[2.5rem] border-2 border-[#1b2040] p-5 sm:p-10" style={{ background: bg }}>
      <header className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h3>
        <span className="rounded-full border-2 border-[#1b2040] bg-white/70 px-3 py-0.5 text-xs font-bold uppercase tracking-wider">{kicker}</span>
      </header>
      {children}
    </article>
  );
}

const MOODS = [["cat-happy", "Great"], ["cat-sleepy", "Sleepy"], ["cat-love", "Loved"]] as const;
const PETS = [["dog-happy", "Mon"], ["dog-wink", "Tue"], ["dog-shy", "Wed"], ["dog-happy", "Thu"]] as const;
const BOX = [["apple", "Apples", "$4"], ["carrot", "Carrots", "$3"], ["avocado", "Avocado", "$2"], ["strawberry", "Berries", "$5"]] as const;

export function Scenes() {
  const t = useT();
  return (
    <section id="scenes" className="mx-auto max-w-6xl px-5 py-24">
      <div className="text-center">
        <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{t("Seen in the wild")}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-[#1b2040]/70">
          {t("Every sticker has a die-cut edge, so it sits on any background without a fuss. Here are three places they already feel at home.")}
        </p>
      </div>
      <div className="mt-12 grid gap-8">
        <Panel bg="#ffd9c2" kicker={t("Mobile app")} title={t("Mood check-in")}>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Phone tilt={-3}>
              <div className="px-5 pt-6 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#1b2040]/50">{t("Today")}</p>
                <p className="mt-1 font-display text-xl font-semibold leading-tight">{t("How is your cat feeling?")}</p>
                <StaticSticker id="cat-happy" size={140} className="mx-auto mt-5" rotate={-4} />
                <div className="mt-5 flex justify-center gap-2">
                  {MOODS.map(([id, label]) => (
                    <span key={label} className="flex w-[58px] flex-col items-center rounded-2xl bg-[#fff1b8] py-1.5 text-[10px] font-bold"><StaticSticker id={id} size={38} />{t(label)}</span>
                  ))}
                </div>
                <span className="mt-5 block rounded-full bg-[#1b2040] py-2.5 text-sm font-semibold text-white">{t("Save mood")}</span>
              </div>
            </Phone>
            <Phone tilt={2} className="sm:mt-8">
              <div className="px-5 pt-6">
                <p className="font-display text-xl font-semibold">{t("Pup tracker")}</p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {PETS.map(([id, d], i) => (
                    <span key={i} className="flex flex-col items-center rounded-2xl bg-[#bfe8d0] py-2 text-[11px] font-bold"><StaticSticker id={id} size={64} />{t(d)}</span>
                  ))}
                </div>
                <span className="mt-4 block rounded-2xl border-2 border-dashed border-[#1b2040]/40 py-3 text-center text-xs font-semibold">{t("+ Log a walk")}</span>
              </div>
            </Phone>
            <Phone tilt={-2} className="hidden md:block">
              <div className="px-5 pt-6 text-center">
                <StaticSticker id="party-popper" size={120} className="mx-auto" rotate={6} />
                <p className="mt-3 font-display text-2xl font-semibold leading-tight">{t("7-day streak!")}</p>
                <p className="mt-2 text-xs text-[#1b2040]/60">{t("You and your cat are on a roll.")}</p>
                <span className="mt-6 block rounded-full bg-[#ff5a45] py-2.5 text-sm font-semibold text-white">{t("Share it")}</span>
              </div>
            </Phone>
          </div>
        </Panel>

        <Panel bg="#bfe8d0" kicker={t("Website")} title={t("Corner café")}>
          <div className="overflow-hidden rounded-2xl border-2 border-[#1b2040] bg-[#fffaf1] shadow-[6px_8px_0_#1b2040]">
            <div className="flex items-center gap-2 border-b-2 border-[#1b2040] bg-white px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-[#ff5a45]" /><span className="size-2.5 rounded-full bg-[#ffd84a]" /><span className="size-2.5 rounded-full bg-[#6fcf6a]" />
              <span className="ml-3 hidden rounded-full bg-[#f3efe4] px-4 py-0.5 text-xs text-[#1b2040]/60 sm:block">sunnyside.cafe</span>
            </div>
            <div className="grid items-center gap-4 p-6 sm:grid-cols-2 sm:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#ff5a45]">{t("Open since 7am")}</p>
                <h4 className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">{t("Fresh. Warm.")} <span className="italic">{t("Yours.")}</span></h4>
                <p className="mt-3 max-w-sm text-[#1b2040]/70">{t("Small-batch coffee, a donut or three, and a candle on every table.")}</p>
                <div className="mt-5 flex gap-3">
                  <span className="rounded-xl bg-[#1b2040] px-5 py-2.5 text-sm font-semibold text-white">{t("Order ahead")}</span>
                  <span className="rounded-xl border-2 border-[#1b2040] px-5 py-2.5 text-sm font-semibold">{t("See the menu")}</span>
                </div>
              </div>
              <div className="relative mx-auto h-60 w-full max-w-sm">
                <StaticSticker id="coffee-mug" size={190} className="absolute left-4 top-0" rotate={-5} />
                <StaticSticker id="glazed-donut" size={130} className="absolute bottom-0 right-2" rotate={10} />
                <StaticSticker id="candle" size={110} className="absolute right-12 top-0" rotate={6} />
              </div>
            </div>
          </div>
        </Panel>

        <Panel bg="#e4d6f7" kicker={t("Shop UI")} title={t("Little Garden Box")}>
          <div className="mx-auto max-w-3xl rounded-[2rem] border-2 border-[#1b2040] bg-white p-5 shadow-[6px_8px_0_#1b2040] sm:p-7">
            <div className="flex items-center justify-between">
              <p className="font-display text-2xl font-semibold">{t("This week's box")}</p>
              <span className="rounded-full bg-[#ffd84a] px-3 py-1 text-xs font-bold">{t("Free delivery")}</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {BOX.map(([id, name, price]) => (
                <div key={id} className="flex flex-col items-center rounded-2xl bg-[#f3efe4] p-3">
                  <StaticSticker id={id} size={92} />
                  <p className="mt-1 text-sm font-semibold">{t(name)}</p>
                  <div className="mt-2 flex w-full items-center justify-between">
                    <span className="text-sm font-bold">{price}</span>
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#1b2040] text-lg leading-none text-white">+</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </section>
  );
}
