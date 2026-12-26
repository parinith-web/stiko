"use client";

import { type ReactNode, useEffect, useState } from "react";
import { Dialog } from "radix-ui";
import { findSticker, toSvgString } from "stiko/svg";

import { illustrationSkill } from "@/config/site";
import { useT } from "@/lib/i18n";

// stickers drawn in the style the skill teaches, peeking over the panel
const PEEK = (["coffee-mug", "balloon", "banana", "diamond", "calculator"] as const).map((id, i) => ({
  id,
  svg: toSvgString(findSticker(id)!, { size: 56 }),
  rotate: [-12, 6, -4, 10, -7][i],
}));

const [PREFIX, SKILL_FLAG] = illustrationSkill.command.split(" --skill ");
const MENTION = `$${illustrationSkill.name}`;

const PENCIL = "M11.3 1.3a1.8 1.8 0 0 1 2.5 0l.9.9a1.8 1.8 0 0 1 0 2.5L5.5 13.9 1.5 14.5l.6-4ZM10 4.1 11.9 6";

function CopyButton({ value, label }: { value: string; label: string }) {
  const t = useT();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 1800);
    return () => window.clearTimeout(timer);
  }, [status]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };
  return (
    <button type="button" onClick={copy} aria-label={label} className="rounded-full border-2 border-[#1b2040] bg-white px-3 py-1 text-xs font-semibold transition-colors hover:bg-[#ffd84a]">
      <span aria-live="polite">{status === "copied" ? t("Copied") : status === "failed" ? t("Copy failed") : t("Copy")}</span>
    </button>
  );
}

function Card({ title, copyValue, copyLabel, children }: { title: string; copyValue: string; copyLabel: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border-2 border-[#1b2040] bg-[#fff1b8] p-2">
      <div className="flex items-center justify-between gap-3 px-2 pb-2 pt-0.5">
        <h3 className="text-sm font-semibold">{title}</h3>
        <CopyButton value={copyValue} label={copyLabel} />
      </div>
      <div className="rounded-2xl bg-white px-4 py-3">{children}</div>
    </section>
  );
}

export function AgentSkill() {
  const t = useT();
  const prompt = t("Use {skill} to draw a sleepy fox and check it at 16 px.", { skill: MENTION });
  const [before, after] = prompt.split(MENTION);
  return (
    <Dialog.Root>
      <Dialog.Trigger className="flex h-11 items-center gap-2 rounded-full border-2 border-[#1b2040] bg-white px-4 text-sm font-semibold shadow-[3px_3px_0_#1b2040]">
        <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-none stroke-current" strokeWidth="1.5" strokeLinejoin="round"><path d={PENCIL} /></svg>
        <span className="sr-only sm:not-sr-only">{t("Agent skill")}</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-[#1b2040]/40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-40 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 text-[#1b2040]">
          <div aria-hidden className="pointer-events-none -mb-3 flex justify-end pr-16">
            {PEEK.map((s) => (
              <span key={s.id} className="-ml-2" style={{ rotate: `${s.rotate}deg` }} dangerouslySetInnerHTML={{ __html: s.svg }} />
            ))}
          </div>
          <div className="relative max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-[2rem] border-2 border-[#1b2040] bg-[#fffaf1] p-5 shadow-[8px_10px_0_#1b2040] [scrollbar-width:thin]">
            <div className="flex items-center justify-between gap-3">
              <Dialog.Title className="font-display text-2xl font-semibold">{t("Stiko illustration style")}</Dialog.Title>
              <Dialog.Close className="rounded-full border-2 border-[#1b2040] bg-white px-3 py-1 text-sm font-semibold hover:bg-[#ffd84a]">{t("Close")}</Dialog.Close>
            </div>
            <Dialog.Description className="mt-2 text-[#1b2040]/70">
              {t("Can't find the sticker you need? Have your agent draw an original Stiko-style SVG and check how it reads at small sizes.")}
            </Dialog.Description>
            <div className="mt-4 grid gap-3">
              <Card title="Skills.sh" copyValue={illustrationSkill.command} copyLabel={t("Copy install command")}>
                <code className="block break-words font-mono text-[0.7rem] leading-relaxed sm:text-sm">
                  <span aria-hidden className="select-none text-[#1b2040]/50">$ </span>
                  {PREFIX}
                  <span className="block">--skill {SKILL_FLAG}</span>
                </code>
              </Card>
              <Card title={t("Example prompt")} copyValue={prompt} copyLabel={t("Copy example prompt")}>
                <p className="text-sm leading-relaxed">
                  {before}
                  <code className="rounded-md bg-[#1b2040]/10 px-1.5 py-0.5 font-mono">{MENTION}</code>
                  {after}
                </p>
              </Card>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
              <code className="font-mono text-xs text-[#1b2040]/60">skills/{illustrationSkill.name}</code>
              <a href={illustrationSkill.source} target="_blank" rel="noreferrer" className="font-semibold underline-offset-4 hover:underline">{t("View on GitHub")} ↗</a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
