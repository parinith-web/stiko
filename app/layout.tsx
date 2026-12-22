import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
};

const figtree = localFont({
  src: "./_fonts/Figtree.ttf",
  variable: "--font-ui",
  weight: "300 900",
  display: "swap",
});

const fraunces = localFont({
  src: "./_fonts/Fraunces.ttf",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});

const patrickHand = localFont({
  src: "./_fonts/PatrickHand-Regular.ttf",
  variable: "--font-hand",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: [
    "hand-drawn svg stickers",
    "svg stickers",
    "free svg stickers",
    "react svg stickers",
    "vue svg stickers",
    "svelte svg stickers",
    "bulk svg sticker pack",
    "stiko illustration skill",
    "doodle svg icons",
    "scribble svg",
    "die-cut stickers",
    "stiko-stickers",
    "web stickers",
  ],
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
  creator: siteConfig.author.name,
  publisher: siteConfig.name,
  category: "Design & Developer Tools",
  robots: {
    googleBot: {
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    site: "@AdiKodez",
    creator: "@AdiKodez",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "bg-background font-sans",
        figtree.variable,
        fraunces.variable,
        patrickHand.variable,
      )}
    >
      <body className="antialiased">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
