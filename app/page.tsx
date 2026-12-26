import type { Metadata } from "next";

import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Scenes } from "@/components/landing/scenes";
import { StickerSheet } from "@/components/landing/sheet";
import { SiteHeader } from "@/components/landing/site-header";
import { HomeJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: `${siteConfig.url}/` },
};

export default function LandingPage() {
  return (
    <div className="landing relative min-h-[calc(100dvh/var(--ui-zoom))]">
      <HomeJsonLd />
      <SiteHeader />
      <main>
        <Hero />
        <HowItWorks />
        <StickerSheet />
        <Scenes />
      </main>
      <FinalCta />
    </div>
  );
}
