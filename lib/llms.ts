import type { StickerCategory, StickerMeta } from "stiko/core";
import { STICKER_CATEGORY_COUNTS, STICKER_COUNT, stikoCatalogMeta } from "stiko/meta";

import { paletteOptions } from "@/config/palette";
import { illustrationSkill, installCommands, PACKAGE_MANAGERS, siteConfig } from "@/config/site";

const CATEGORIES: readonly [StickerCategory, string][] = [
  ["animals", "Animals"],
  ["sea", "Sea life"],
  ["nature", "Nature"],
  ["cats", "Cats"],
  ["dogs", "Dogs"],
  ["fruits-veg", "Fruits & veg"],
  ["food", "Food"],
  ["school", "School"],
  ["daily-life", "Daily life"],
  ["music", "Music"],
  ["games", "Games"],
  ["sports", "Sports"],
  ["tech", "Tech"],
  ["characters", "Characters"],
  ["winter", "Winter"],
  ["love-symbols", "Hearts & symbols"],
];

function groupByCategory(): Map<StickerCategory, StickerMeta[]> {
  const groups = new Map<StickerCategory, StickerMeta[]>(CATEGORIES.map(([c]) => [c, []]));
  for (const s of stikoCatalogMeta) {
    const list = groups.get(s.category);
    if (list) list.push(s);
    else groups.set(s.category, [s]);
  }
  return groups;
}

const installBlock = () => ["```bash", ...PACKAGE_MANAGERS.map((pm) => installCommands[pm]), "```"].join("\n");

export function buildLlmsTxt(): string {
  const pkg = siteConfig.npmPackage;
  const grouped = groupByCategory();
  const categoryLines = CATEGORIES.map(([cat, label]) => {
    const items = grouped.get(cat) ?? [];
    const samples = items.slice(0, 5).map((s) => `\`${s.componentName}\``).join(", ");
    return `- **${label}** (\`${cat}\`, ${STICKER_CATEGORY_COUNTS[cat] ?? items.length}): ${samples}${items.length > 5 ? ", ..." : ""}`;
  }).join("\n");

  return `# ${siteConfig.name}

> ${STICKER_COUNT} die-cut SVG stickers (white border, hard shadow, flat colors) baked into clean vector paths. MIT licensed, tree-shakeable components for React, Vue 3/Nuxt, Svelte 5/SvelteKit, and standalone SVG strings via \`${pkg}\` on npm, plus live recoloring, bulk SVG/PNG ZIP export, and an agent illustration skill.

- Site: ${siteConfig.url}
- npm: ${siteConfig.npm}
- GitHub: ${siteConfig.github}
- License: MIT (${siteConfig.author.name})

## Install

${installBlock()}

## Quick Start

All framework components accept \`size\` (number | string, default \`48\`), \`color\` (\`"mix"\` for native multi-color layers or any CSS/hex color for a single-color stamp), \`rotate\` (degrees, default \`0\`), \`title\` (accessible \`<title>\` + \`role="img"\`), and standard SVG attributes.

### React (\`stiko-stickers\`)

\`\`\`tsx
import { Dolphin, HeartCat } from "${pkg}";

<Dolphin size={64} />
<HeartCat size={56} color="#ef4444" rotate={-8} />
\`\`\`

### Vue 3 & Nuxt (\`stiko-stickers/vue\`)

\`\`\`vue
<script setup>
import { HeartCat } from "${pkg}/vue";
</script>
<template>
  <HeartCat :size="56" color="#ef4444" :rotate="-8" />
</template>
\`\`\`

### Svelte 5 & SvelteKit (\`stiko-stickers/svelte\`)

\`\`\`svelte
<script lang="ts">
  import { Dolphin, HeartCat } from "${pkg}/svelte";
</script>
<Dolphin size={64} />
<HeartCat size={56} color="#ef4444" rotate={-8} />
\`\`\`

### Standalone SVG (\`stiko-stickers/svg\`)

Works in Astro, Node, plain HTML, or Svelte 4 with zero framework dependencies:

\`\`\`ts
import { dolphinDef, findSticker, toSvgString } from "${pkg}/svg";

const svg = toSvgString(dolphinDef, { size: 64, rotate: -6, title: "Dolphin" });
const stamped = toSvgString(findSticker("crescent-moon")!, { size: 48, color: "#1f1e1b" });
\`\`\`

## Agent Skill

Need a sticker that is not in the catalog? Install the Stiko illustration skill so your AI coding agent can draw original stickers in the Stiko style with the repository's sticker forge (\`npm run sticker:forge\`), review them at small sizes (16 px+) and add them to the catalog:

\`\`\`bash
${illustrationSkill.command}
\`\`\`

- Example prompt: ${illustrationSkill.prompt}
- Skill source: ${illustrationSkill.source}

## Categories (${STICKER_COUNT} stickers across ${CATEGORIES.length} categories)

${categoryLines}

## Optional

- [Complete ${STICKER_COUNT}-sticker catalog and API reference](${siteConfig.url}/llms-full.txt): every exact component name, sticker ID, category, default color, tags, and URL in one plain-text file
- [Sitemap](${siteConfig.url}/sitemap.xml): the landing page
`;
}

export function buildLlmsFullTxt(): string {
  const pkg = siteConfig.npmPackage;
  const grouped = groupByCategory();
  const swatches = paletteOptions
    .map((o) =>
      o.kind === "mix"
        ? `- **${o.label}** (\`color="mix"\` / omit prop): Native multi-color hand-made artwork`
        : `- **${o.label}** (\`${o.hex}\`): Single-color stamp override`,
    )
    .join("\n");

  const tables = CATEGORIES.map(([cat, label]) => {
    const items = grouped.get(cat) ?? [];
    const rows = items.map(
      (s) => `| \`${s.componentName}\` | \`${s.id}\` | ${s.name} | \`${s.mixColor}\` | ${s.tags.join(", ")} |`,
    );
    return [`### ${label} (\`${cat}\` - ${items.length})`, "", "| Component | ID | Name | Default Color | Tags |", "| --- | --- | --- | --- | --- |", ...rows].join("\n");
  }).join("\n\n");

  return `# ${siteConfig.name} - Full Catalog & API Reference

> ${siteConfig.description}

- Site: ${siteConfig.url}
- Concise index: ${siteConfig.url}/llms.txt
- npm package: ${pkg} (${siteConfig.npm})
- Repository: ${siteConfig.github}
- License: MIT (${siteConfig.author.name})
- Total stickers: ${STICKER_COUNT}

## Installation

${installBlock()}

## Package Entry Points

- \`${pkg}\`: Tree-shakeable React 18/19 components (PascalCase exports, e.g. \`Dolphin\`, \`HeartCat\`)
- \`${pkg}/vue\`: Native Vue 3 and Nuxt components (same PascalCase exports)
- \`${pkg}/svelte\`: Native Svelte 5 and SvelteKit components with SSR & hydration support (same PascalCase exports + \`SvelteStickerProps\` type)
- \`${pkg}/svg\`: Framework-free SVG string helpers (\`toSvgString\`, \`findSticker\`, \`stikoCatalog\`, and per-sticker \`*Def\` exports like \`dolphinDef\`)
- \`${pkg}/meta\`: Lightweight metadata-only catalog (\`stikoCatalogMeta\`, \`STICKER_COUNT\`, \`STICKER_CATEGORY_COUNTS\`, \`findStickerMeta\`) without SVG path payloads

## Component Props (React, Vue, Svelte)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| \`size\` | \`number | string\` | \`48\` | Width and height of the \`<svg>\` element |
| \`color\` | \`string\` | \`"mix"\` | Omit or pass \`"mix"\` for multi-color layers; pass any hex/CSS color (the artwork is re-tinted in that hue) (e.g. \`"#ef4444"\` or \`"currentColor"\`) for a single-color stamp |
| \`rotate\` | \`number\` | \`0\` | Rotation angle in degrees around the sticker center |
| \`title\` | \`string\` | \`undefined\` | Renders \`<title>\` and \`role="img"\` for accessibility (decorative \`aria-hidden="true"\` when omitted) |
| \`...props\` | SVG attributes | - | Standard SVG attributes (\`className\` / \`class\`, \`style\`, event handlers, etc.) |

## Usage Examples

### React

\`\`\`tsx
import { Dolphin, HeartCat, CurlyArrow } from "${pkg}";

export function Example() {
  return (
    <>
      <Dolphin size={64} />
      <HeartCat size={56} color="#ef4444" rotate={-8} />
      <CurlyArrow size={48} color="currentColor" title="Curly arrow" />
    </>
  );
}
\`\`\`

### Vue 3 & Nuxt

\`\`\`vue
<script setup>
import { HeartCat } from "${pkg}/vue";
</script>

<template>
  <HeartCat :size="56" color="#ef4444" :rotate="-8" title="Heart cat" />
</template>
\`\`\`

### Svelte 5 & SvelteKit

\`\`\`svelte
<script lang="ts">
  import { Dolphin, HeartCat } from "${pkg}/svelte";
</script>

<Dolphin size={64} />
<HeartCat size={56} color="#ef4444" rotate={-8} title="Heart cat" />
\`\`\`

### Standalone SVG (Astro, Node, plain HTML)

\`\`\`ts
import { dolphinDef, findSticker, toSvgString } from "${pkg}/svg";

const svg = toSvgString(dolphinDef, { size: 64, rotate: -6, title: "Dolphin" });
const sticker = findSticker("crescent-moon");
if (sticker) {
  const stamped = toSvgString(sticker, { size: 48, color: "#1f1e1b" });
}
\`\`\`

## Built-in Recoloring Swatches

The Stiko web app supports live recoloring, individual SVG/PNG downloads, and bulk ZIP packs (all stickers, per category, or current search selection):

${swatches}

## Agent Illustration Skill

Install the Stiko illustration skill so an AI agent can generate new SVG stickers in the catalog style (spec JSON -> \`npm run sticker:forge\` -> \`npm run sticker:review\` -> \`npm run sticker:add\`) and visually review them at 16 px and larger sizes:

\`\`\`bash
${illustrationSkill.command}
\`\`\`

- Skill name: \`${illustrationSkill.name}\`
- Example prompt: ${illustrationSkill.prompt}
- Source: ${illustrationSkill.source}

## Complete Sticker Catalog (${STICKER_COUNT} stickers)

Every export below is valid in \`stiko-stickers\`, \`stiko-stickers/vue\`, and \`stiko-stickers/svelte\`. For \`stiko-stickers/svg\`, use \`findSticker("<id>")\` or import \`<camelCaseComponentName>Def\` (for example \`CatHappy\` -> \`catHappyDef\`).

${tables}
`;
}
