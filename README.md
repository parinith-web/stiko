English | [简体中文](README.zh-CN.md) | [日本語](README.ja.md)

# Stiko

Die-cut stickers for the web. 200+ SVG stickers with white borders, hard shadows and flat colors, in 16 categories: animals, sea life, nature, cats, dogs, fruits & veg, food, school, daily life, music, games, sports, tech, characters, winter, and hearts & symbols. Recolor them live, download SVG/PNG ZIP packs, copy the SVG, or use them as components.

**Site:** [stiko.parrpul.me](https://stiko.parrpul.me) · **npm:** [`stiko-stickers`](https://www.npmjs.com/package/stiko-stickers) · **LLMs:** [`llms.txt`](https://stiko.parrpul.me/llms.txt) / [`llms-full.txt`](https://stiko.parrpul.me/llms-full.txt) · GitHub: [parinith-web/stiko](https://github.com/parinith-web/stiko)

## Install

```bash
npm i stiko-stickers
```

```tsx
import { Dolphin, CatHappy } from "stiko-stickers";

<Dolphin size={64} />
<CatHappy size={56} color="#ef4444" rotate={-8} />
```

Use `stiko-stickers/vue` for Vue 3 and Nuxt, `stiko-stickers/svelte` for Svelte 5 and SvelteKit, or `stiko-stickers/svg` for plain SVG strings. Full props and examples are in [packages/stiko/README.md](packages/stiko/README.md).

## Draw with an agent

Install the [Stiko illustration skill](skills/stiko-illustration-style/SKILL.md) in your project to draw original SVG stickers and review them at small sizes.

```bash
npx skills add parinith-web/stiko --skill stiko-illustration-style
```

Ask your agent to use `$stiko-illustration-style`. For example, ask it to draw a sleepy fox and check how it reads at 16 px.

## For LLMs

Plain-text docs for AI assistants and agents:

- [`llms.txt`](https://stiko.parrpul.me/llms.txt): a short overview of the project
- [`llms-full.txt`](https://stiko.parrpul.me/llms-full.txt): the full reference

## What's in this repo

| Path | What it is |
| --- | --- |
| `app/`, `components/`, `config/`, `lib/` | The Stiko website, built with Next.js |
| `packages/stiko/` | The `stiko-stickers` package: sticker catalog, React, Vue and Svelte components, SVG helpers, build script |
| `skills/` | The illustration skill for agents |
| `tools/` | Scripts to forge, review and add stickers |

## Run the site locally

Requires Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/parinith-web/stiko.git
cd stiko
npm install
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the package, then the site |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run pkg:build` | Build only the package |
| `npm run pkg:check:svelte` | Build and check every Svelte export |

## Working on the package

Stickers live in `packages/stiko/src/catalog/`, one file per category. To build `packages/stiko/dist`, run `npm run pkg:build`. To publish:

```bash
cd packages/stiko
npm publish
```

## Stack

Next.js 16, React 19, Tailwind CSS 4, Motion, Radix UI, Vaul.

## License

MIT. [LICENSE](LICENSE)

Made by [Parinith](https://parrpul.me).
