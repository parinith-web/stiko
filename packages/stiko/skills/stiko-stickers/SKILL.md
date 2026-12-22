---
name: stiko-stickers
description: Guide for the stiko-stickers npm package, which provides die-cut sticker SVGs as React, Vue, and Svelte components and standalone SVG strings. Use when adding, importing, recoloring, rotating, looking up, or exporting Stiko stickers in code, or when the user mentions stiko-stickers or Stiko stickers.
---

# stiko-stickers

`stiko-stickers` ships die-cut stickers (white border, hard shadow, flat colors) as vector paths. Each sticker is available as a React, Vue, or Svelte component and as an SVG string.

Stickers are decorative. They have no click or form behavior, so wrap one in a link or button when it needs an action. The package only renders its bundled stickers. To draw new ones, use the sticker forge in the Stiko repository (see the `stiko-illustration-style` skill).

## Install and imports

- Install with `npm install stiko-stickers`. pnpm, yarn, and bun also work.
- The package ships ES modules only (`"type": "module"`). Use `import`, not `require`.
- The root entry `stiko-stickers` exports the React components and everything from the `svg` entry. It imports React at runtime, so `react` 18 or newer must be installed.
- Use `stiko-stickers/vue` for Vue 3 and Nuxt components. Only Vue is required by this entry.
- Use `stiko-stickers/svelte` for Svelte 5 and SvelteKit components. Only Svelte is required by this entry; Svelte 4 apps should use SVG strings.
- The `stiko-stickers/svg` entry has no React dependency. Use it in Node, Astro, Svelte, Vue, or plain HTML.

## React components

```tsx
import { Dolphin, CatHappy, Rainbow } from "stiko-stickers";

<Dolphin size={64} />
<CatHappy size={56} color="#ef4444" rotate={-8} />
<Rainbow size={48} title="Rainbow" />
```

Each component name is the sticker id in PascalCase, so `cat-happy` becomes `CatHappy`. Props:

- `size`: number or CSS length string. Default `48`. Sets the SVG `width` and `height`.
- `color`: default `"mix"`, which keeps the original colors. Any other color, such as `"#ef4444"` or `"currentColor"`, re-tints the whole sticker in that color: the main body takes the color and every other layer keeps its light/dark relationship, so inner detail survives. Use `"currentColor"` to follow the surrounding text color.
- `rotate`: degrees around the sticker center. Default `0`.
- `title`: adds `<title>` and `role="img"`. Without a title, the SVG is `aria-hidden="true"`.
- Other SVG props, such as `className` and `style`, pass through to the `<svg>` element.

For a custom `StickerDef`, use `<Sticker def={def} />` or `createStickerComponent(def)`.

## Svelte components

```svelte
<script lang="ts">
  import { Dolphin, CatHappy } from "stiko-stickers/svelte";
</script>

<Dolphin size={64} />
<CatHappy size={56} color="#ef4444" rotate={-8} title="Happy cat" />
```

Svelte components use the same `size`, `color`, `rotate`, and `title` props as React. Standard SVG attributes and event handlers pass through; use `class` rather than `className`. Props update reactively, and the entry supports SSR and hydration. `SvelteStickerProps` is exported as a type.

## Standalone SVG strings

```ts
import { findSticker, toSvgString } from "stiko-stickers/svg";

const cat = findSticker("cat-happy");
if (!cat) throw new Error("Unknown sticker id: cat-happy");
const svg = toSvgString(cat, { size: 48, color: "#6b7280", title: "Happy cat" });
```

- `toSvgString(def, options)` returns a complete `<svg>` string. Options: `size` (a number of pixels, default `64`), `color`, `rotate`, and `title`.
- `findSticker(id)` returns the `StickerDef` or `undefined`. Check for `undefined` before use.
- Import a sticker directly when its name is known, for example `toSvgString(dolphinDef, { size: 64, rotate: -6 })`.
- In standalone strings, a `color` starting with `var(` falls back to `#6b7280`. The output is meant to render the same in canvas and in downloaded files.
- The default `size` is `64` here but `48` for React components.

## Catalog

- `stikoCatalog` is a readonly array of all `StickerDef` objects. The root and `svg` entries export it; use the `svg` entry for catalog lookups outside React.
- A `StickerDef` has `id`, `componentName`, `name`, `category`, `mixColor`, `tags`, `viewBox`, `d`, and optional `layers`.
- Search by `tags` or `name`, for example `stikoCatalog.filter((sticker) => sticker.tags.includes("cat"))`.
- Ids by category:
  - `animals` (15): `sleepy-fox`, `snail`, `butterfly`, `bear-face`, `panda-face`, `koala-face`, `mouse-face`, `tiger-face`, `lion-face`, `rabbit-face`, `pig-face`, `frog-face`, `chick-face`, `owl-face`, `penguin-face`
  - `sea` (16): `baby-squid`, `conch-shell`, `flapjack-octopus`, `seahorse`, `shrimp`, `starfish`, `sea-turtle`, `red-octopus`, `blue-minnow`, `red-crab`, `pearl-clam`, `pink-jellyfish`, `dolphin`, `scallop-shell`, `striped-fish`, `sea-bubble`
  - `nature` (10): `flower-red`, `puffy-cloud`, `flower-yellow`, `sun-burst`, `earth`, `mushroom`, `potted-cactus`, `monstera-leaf`, `crescent-moon`, `ocean-waves`
  - `cats` (24): `heart-cat`, `daisy-cat`, `hugging-cats`, `flower-cat`, `bowtie-cat`, `stacked-cats`, `cheering-cat`, `heart-hug`, `banana-cat`, `banana-cat-sunglasses`, `flame-cat`, `popcorn-cat`, `dumpling-cat`, `juice-box-cat`, `cat-happy`, `cat-sad`, `cat-angry`, `cat-surprised`, `cat-sleepy`, `cat-love`, `cat-cool`, `cat-crying`, `cat-laugh`, `cat-confused`
  - `dogs` (12): `dog-happy`, `dog-sad`, `dog-angry`, `dog-surprised`, `dog-sleepy`, `dog-love`, `dog-cool`, `dog-crying`, `dog-laugh`, `dog-confused`, `dog-wink`, `dog-shy`
  - `fruits-veg` (21): `strawberry`, `apple`, `pear`, `orange`, `lemon`, `banana`, `cherries`, `grapes`, `watermelon`, `pineapple`, `peach`, `carrot`, `tomato`, `eggplant`, `pumpkin`, `broccoli`, `corn`, `bell-pepper`, `avocado`, `radish`, `onion`
  - `food` (11): `pizza`, `burger`, `french-fries`, `sandwich`, `pastry`, `iced-coffee`, `glazed-donut`, `ramen-bowl`, `onigiri`, `fried-egg`, `soft-serve-cone`
  - `school` (13): `yellow-pencil`, `blue-crayon`, `crayon-box`, `highlighter`, `spiral-notebook`, `book-stack`, `open-book`, `school-backpack`, `school-eraser`, `wooden-ruler`, `craft-scissors`, `pencil-sharpener`, `tiny-paperclip`
  - `daily-life` (10): `coffee-mug`, `umbrella`, `house-key`, `wall-clock`, `eyeglasses`, `toothbrush`, `gift-box`, `balloon`, `candle`, `envelope`
  - `music` (6): `headphones`, `cassette`, `vinyl-record`, `electric-guitar`, `microphone`, `music-notes`
  - `games` (9): `game-coin`, `game-coin-stack`, `game-mint-gem`, `game-xp-badge`, `game-reward-chest`, `game-coral-key`, `chess-knight`, `ludo-die`, `gamepad`
  - `sports` (6): `badminton`, `cricket-bat`, `cricket-ball`, `football`, `cricket-stumps`, `table-tennis`
  - `tech` (11): `crt-monitor`, `mechanical-keyboard`, `wired-mouse`, `floppy-disk`, `instant-camera`, `rocket`, `smartphone`, `laptop`, `light-bulb`, `battery`, `wifi-signal`
  - `characters` (7): `pink-dino`, `pink-croc-gold-star`, `friendly-ghost`, `tiny-robot`, `green-alien`, `fuzzy-monster`, `space-explorer`
  - `winter` (8): `snowman`, `snowflake`, `knitted-mitten`, `hot-cocoa`, `ice-skate`, `winter-robin`, `bobble-hat`, `wooden-sled`
  - `love-symbols` (21): `heart-burst`, `solid-star`, `sparkle-four`, `double-hearts`, `party-popper`, `crown`, `star-outline`, `trophy`, `speech-bubble`, `map-pin`, `lightning-bolt`, `checkmark`, `question-mark`, `exclamation-mark`, `paper-plane`, `six-star`, `sparkle-cross`, `heart-big`, `rainbow`, `lollipop`, `magic-wand`

## Licensing note

The package is MIT licensed. All stickers are generic illustrations; none depict third-party characters, logos or brands.
