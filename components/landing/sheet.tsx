"use client";

import { useT } from "@/lib/i18n";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Sticker } from "stiko";
import { type StickerCategory, type StickerDef } from "stiko/core";
import { stikoCatalogMeta } from "stiko/meta";

import { StickerPanel } from "@/components/landing/sticker-panel";
import { downloadStickerPackZip } from "@/lib/sticker-export";
import { getLoadedSticker, loadCategories, useStickerLoaderVersion } from "@/lib/sticker-loader";

const SECTIONS: { id: StickerCategory; title: string; blurb: string }[] = [
  { id: "animals", title: "Animals", blurb: "Round, friendly faces for every mood." },
  { id: "cats", title: "Cats", blurb: "Cats with every feeling." },
  { id: "dogs", title: "Dogs", blurb: "Good dogs, with and without sunglasses." },
  { id: "sea", title: "Sea life", blurb: "Crabs, jellyfish and one very smug turtle." },
  { id: "nature", title: "Nature", blurb: "Blooms, clouds, a moon and a cactus." },
  { id: "fruits-veg", title: "Fruits & veg", blurb: "Fresh, juicy and eat-your-greens ready." },
  { id: "food", title: "Food", blurb: "Snacks for landing pages that need appetite." },
  { id: "school", title: "School", blurb: "Pencils, paperclips and back-to-class energy." },
  { id: "daily-life", title: "Daily life", blurb: "The small objects that fill a day." },
  { id: "music", title: "Music", blurb: "Headphones on, volume up." },
  { id: "games", title: "Games", blurb: "Pixels, coins and a controller." },
  { id: "sports", title: "Sports", blurb: "Balls, bats and a ping-pong paddle." },
  { id: "tech", title: "Tech", blurb: "Gadgets for the gadget-curious." },
  { id: "characters", title: "Characters", blurb: "Ghosts, robots and aliens with attitude." },
  { id: "winter", title: "Winter", blurb: "Snowmen, mittens and hot cocoa." },
  { id: "love-symbols", title: "Hearts & symbols", blurb: "Stars, hearts, checkmarks and a rainbow." },
];

function matchesQuery(m: { id: string; name: string; tags: readonly string[] }, query: string): boolean {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const haystack = `${m.name} ${m.id} ${m.tags.join(" ")}`.toLowerCase();
  return tokens.every((token) => haystack.includes(token));
}

const TINTS: { label: string; value: string | null; swatch: string }[] = [
  { label: "Original colors", value: null, swatch: "conic-gradient(#ff5a45,#ffd84a,#6fcf6a,#4aa3df,#9a6cc9,#ff5a45)" },
  { label: "Grey", value: "#6b7280", swatch: "#6b7280" },
  { label: "Red", value: "#e63946", swatch: "#e63946" },
  { label: "Orange", value: "#f77f00", swatch: "#f77f00" },
  { label: "Yellow", value: "#f2b705", swatch: "#f2b705" },
  { label: "Green", value: "#2a9d5c", swatch: "#2a9d5c" },
  { label: "Blue", value: "#2f6bff", swatch: "#2f6bff" },
  { label: "Purple", value: "#8a4fff", swatch: "#8a4fff" },
  { label: "Pink", value: "#ec4899", swatch: "#ec4899" },
];

function CategorySection({
  id, title, blurb, tint, query, onOpen, onDownload,
}: {
  id: StickerCategory; title: string; blurb: string; tint: string | null; query: string;
  onOpen: (def: StickerDef) => void; onDownload: (id: StickerCategory) => void;
}) {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const metas = useMemo(
    () => stikoCatalogMeta
      .filter((m) => m.category === id && matchesQuery(m, query))
      .sort((a, b) => Number(b.tags.includes("emotion")) - Number(a.tags.includes("emotion"))),
    [id, query],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { void loadCategories([id]); io.disconnect(); }
    }, { rootMargin: "900px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [id]);

  if (metas.length === 0) return <section ref={ref} id={`cat-${id}`} aria-hidden />;

  return (
    <section ref={ref} id={`cat-${id}`} className="scroll-mt-6 pt-14 first:pt-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t(title)}</h3>
          <p className="mt-1 text-[#1b2040]/65">{t(blurb)}</p>
        </div>
        <button
          type="button"
          onClick={() => onDownload(id)}
          className="rounded-full border-2 border-[#1b2040] bg-white px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-[#ffd84a]"
        >
          {t("Download {n} as ZIP", { n: metas.length })}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {metas.map((m) => {
          const def = getLoadedSticker(m.id);
          return (
            <div key={m.id} className="landing-tile group relative">
              <button
                type="button"
                disabled={!def}
                onClick={() => def && onOpen(def)}
                aria-label={t("Open {n}", { n: m.name })}
                className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[1.9rem] border-2 border-transparent bg-[#f3efe4] outline-none transition-colors hover:border-[#1b2040] focus-visible:border-[#1b2040]"
              >
                <span aria-hidden className="pointer-events-none absolute inset-2 rounded-[1.4rem] border-2 border-dashed border-[#1b2040]/10" />
                <span className="landing-tile-art flex w-full items-center justify-center">
                  {def ? (
                    <Sticker def={def} size="100%" color={tint ?? undefined} className="h-auto w-[78%]" />
                  ) : (
                    <span className="block size-20 animate-pulse rounded-full opacity-50" style={{ background: m.mixColor }} />
                  )}
                </span>
                <span className="absolute inset-x-0 bottom-2.5 text-center text-[13px] font-semibold opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                  {m.name}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function StickerSheet() {
  const t = useT();
  const [tint, setTint] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");
  const toastTimer = useRef<number | undefined>(undefined);
  useStickerLoaderVersion();
  const stickersRef = useRef<HTMLDivElement>(null);
  const jumpTo = (block: "start" | "end") => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stickersRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block });
  };
  const matchCount = useMemo(() => stikoCatalogMeta.filter((m) => matchesQuery(m, query)).length, [query]);

  useEffect(() => {
    if (query.trim()) void loadCategories(SECTIONS.map((s) => s.id));
  }, [query]);

  const show = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 1800);
  }, []);

  const [selected, setSelected] = useState<StickerDef | null>(null);

  const download = useCallback(async (scope: StickerCategory | "all") => {
    if (busy) return;
    setBusy(true);
    try {
      const cats = scope === "all" ? SECTIONS.map((s) => s.id) : [scope];
      await loadCategories(cats);
      const stickers = stikoCatalogMeta
        .filter((m) => (scope === "all" || m.category === scope) && matchesQuery(m, query))
        .map((m) => getLoadedSticker(m.id))
        .filter((d): d is StickerDef => Boolean(d));
      await downloadStickerPackZip({ stickers, format: "svg", color: tint ?? undefined, paletteId: tint ? "custom" : "mix", scope });
      show(t("Your pack is downloading"));
    } catch {
      show(t("Could not build the pack"));
    } finally {
      setBusy(false);
    }
  }, [busy, tint, query, show, t]);

  return (
    <section id="sheet" className="mx-auto max-w-[92rem] px-4 pb-10 pt-8 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-start lg:gap-10 xl:grid-cols-[21rem_minmax(0,1fr)]">
        {/* Left: controls (pinned on desktop) */}
        <aside className="lg:sticky lg:top-6 lg:flex lg:h-[calc(100dvh/var(--ui-zoom)-3rem)] lg:flex-col lg:overflow-y-auto lg:px-1.5 [scrollbar-width:thin]">
          {/* my-auto centers the panel on tall screens and still lets short ones scroll from the top */}
          <div className="lg:my-auto">
          <p className="inline-block -rotate-2 rounded-full border-2 border-[#1b2040] bg-[#ffd84a] px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0_#1b2040]">
            {t("The sheet")}
          </p>
          <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.98] tracking-tight xl:text-6xl">
            {t("Peel one")} <span className="landing-highlight italic">{t("off.")}</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#1b2040]/70">
            {t("Click any sticker to copy or download it. Pick a color to re-ink the whole sheet first.")}
          </p>

          <label className="landing-shadow mt-7 flex items-center gap-2 rounded-full border-2 border-[#1b2040] bg-white px-4 py-2.5">
            <span aria-hidden className="text-[#1b2040]/50">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("Search: cat, coffee, rocket…")}
              aria-label={t("Search stickers")}
              className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#1b2040]/45"
            />
          </label>

          <h3 className="mt-7 text-xs font-bold uppercase tracking-widest text-[#1b2040]/55">{t("Color")}</h3>
          <div role="radiogroup" aria-label={t("Tint color")} className="mt-2.5 flex flex-wrap gap-2">
            {TINTS.map((tint_) => (
              <button
                key={tint_.label}
                type="button"
                role="radio"
                aria-checked={tint === tint_.value}
                aria-label={t(tint_.label)}
                title={t(tint_.label)}
                onClick={() => setTint(tint_.value)}
                className={`size-9 shrink-0 rounded-full border-2 transition-transform hover:scale-110 ${tint === tint_.value ? "scale-110 border-[#1b2040] ring-2 ring-[#ffd84a] ring-offset-2 ring-offset-[#fffaf1]" : "border-white"}`}
                style={{ background: tint_.swatch }}
              />
            ))}
          </div>

          <h3 className="mt-7 text-xs font-bold uppercase tracking-widest text-[#1b2040]/55">{t("Categories")}</h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#cat-${s.id}`} className="rounded-full border-2 border-[#1b2040]/80 bg-white px-3 py-1 text-[13px] font-semibold transition-colors hover:bg-[#ffd84a]">
                {t(s.title)}
              </a>
            ))}
          </div>

          {/* stays pinned to the bottom of the sidebar on short desktop screens */}
          <div className="lg:sticky lg:bottom-0 lg:bg-[#fffaf1] lg:pb-2">
          <button
            type="button"
            onClick={() => download("all")}
            disabled={busy}
            className="landing-btn mt-8 w-full rounded-2xl border-2 border-[#1b2040] bg-[#ff5a45] px-5 py-3.5 text-base font-semibold text-white shadow-[4px_4px_0_#1b2040] disabled:opacity-60"
          >
            {busy ? t("Packing…") : query.trim() ? t("Download {n} (ZIP)", { n: matchCount }) : t("Download all {n} (ZIP)", { n: "200+" })}
          </button>
          <div className="mt-4 grid grid-cols-2 gap-3 pr-1">
            {([["start", "↑", "Move up"], ["end", "↓", "Move down"]] as const).map(([block, arrow, label]) => (
              <button
                key={block}
                type="button"
                onClick={() => jumpTo(block)}
                className="landing-btn rounded-2xl border-2 border-[#1b2040] bg-white px-3 py-2.5 text-sm font-semibold shadow-[3px_3px_0_#1b2040]"
              >
                <span aria-hidden>{arrow}</span> {t(label)}
              </button>
            ))}
          </div>
          </div>
          </div>
        </aside>

        {/* Right: the highlighted sticker panel */}
        <div ref={stickersRef} className="relative scroll-my-6 rounded-[2.5rem] border-2 border-[#1b2040] bg-white p-5 shadow-[8px_10px_0_#1b2040] sm:p-8 lg:p-10">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-48 rounded-t-[2.4rem] bg-gradient-to-b from-[#fff1b8] to-transparent" />
          <div className="relative -mt-14">
            {SECTIONS.map((s) => (
              <CategorySection key={s.id} {...s} tint={tint} query={query} onOpen={setSelected} onDownload={download} />
            ))}
            {matchCount === 0 ? (
              <p className="mt-24 pb-10 text-center text-lg text-[#1b2040]/65">{t("No stickers match “{q}”. Try “cat”, “food” or “heart”.", { q: query })}</p>
            ) : null}
          </div>
        </div>
      </div>

      {selected ? (
        <StickerPanel
          def={selected}
          related={stikoCatalogMeta
            .filter((m) => m.category === selected.category && m.id !== selected.id)
            .map((m) => getLoadedSticker(m.id))
            .filter((d): d is StickerDef => Boolean(d))
            .slice(0, 5)}
          tints={TINTS}
          initialColor={tint}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
          notify={show}
        />
      ) : null}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center transition-all duration-200 ${toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
      >
        <span className="landing-shadow rounded-full border-2 border-[#1b2040] bg-[#ffd84a] px-5 py-2.5 text-sm font-semibold">{toast ?? ""}</span>
      </div>
    </section>
  );
}
