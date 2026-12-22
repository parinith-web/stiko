import type { StickerMeta } from "stiko/core";
import { STICKER_COUNT, stikoCatalogMeta } from "stiko/meta";

import { siteConfig } from "@/config/site";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

const AUTHOR_SCHEMA = {
  "@type": "Person",
  name: siteConfig.author.name,
  url: siteConfig.author.url,
  sameAs: [siteConfig.author.github, siteConfig.author.x],
} as const;

export function HomeJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        author: AUTHOR_SCHEMA,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteConfig.url}/#software`,
        name: `${siteConfig.name} (${siteConfig.npmPackage})`,
        url: siteConfig.url,
        applicationCategory: "DeveloperApplication",
        applicationSubCategory: "SVG Sticker & Icon Library",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description: siteConfig.description,
        softwareRequirements: "React, Vue, Svelte, or any web browser",
        downloadUrl: siteConfig.npm,
        codeRepository: siteConfig.github,
        license: `${siteConfig.github}/blob/main/LICENSE`,
        author: AUTHOR_SCHEMA,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          `${STICKER_COUNT} hand-drawn hand-made SVG stickers`,
          "Tree-shakeable React, Vue, and Svelte components",
          "Standalone SVG strings, PNG export, and bulk ZIP packs",
          "Live single-color ink and pastel recoloring",
          "Agent illustration skill for generating custom stickers",
          "MIT open-source license",
        ],
      },
    ],
  };

  return <JsonLdScript data={schema} />;
}
