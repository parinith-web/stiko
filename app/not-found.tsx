import type { Metadata } from "next";
import Link from "next/link";

import { StaticSticker } from "@/components/landing/static-sticker";

export const metadata: Metadata = {
  title: "404 · Stiko",
  description: "This page drifted off the sticker sheet.",
};

export default function NotFound() {
  return (
    <main className="landing flex min-h-[calc(100dvh/var(--ui-zoom))] flex-col items-center justify-center gap-6 px-6 text-center">
      <StaticSticker id="cat-confused" size={160} rotate={-6} />
      <h1 className="font-display text-5xl font-semibold tracking-tight">This page drifted off the sheet.</h1>
      <Link href="/" className="landing-btn landing-shadow rounded-2xl border-2 border-[#1b2040] bg-[#ffd84a] px-7 py-4 font-semibold">
        Back to the stickers
      </Link>
    </main>
  );
}
