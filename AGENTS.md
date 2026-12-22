<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Stiko working agreement

- **Stack**: Next.js app (`app/`, `components/landing/`) plus the sticker package in `packages/stiko` (resolved as `stiko/*` through `tsconfig.json`). The site is a single landing page with a searchable, click-to-copy sticker sheet.
- **Verify before handing back**: run `npx tsc --noEmit` and `npm run build`. Any visual or layout change must be checked in the running app with screenshots (desktop and phone width). Sticker additions must also be checked at 16 px and in one color (including grey).
- **Never modify existing stickers**: the catalog in `packages/stiko/src/catalog/` is append-only. Do not regenerate, re-smooth or rewrite existing entries.

## Creating new stickers

Use the sticker forge and follow `skills/stiko-illustration-style/SKILL.md`:

1. Write a spec JSON (see `skills/stiko-illustration-style/references/spec-format.md`).
2. `npm run sticker:forge -- spec.json --out tools/out`
3. `npm run sticker:review -- tools/out/<id>.svg` and inspect the PNG at 16 px, light and dark.
4. `npm run sticker:add -- tools/out/<id>.entry.json`, then `npm run pkg:build`, `npx tsc --noEmit`, `npm run build`.

Only original artwork. Do not trace or imitate existing characters, logos or brand marks.

## Package changes (`packages/stiko`)

The site reads the package source directly, so the website can run ahead of npm. When you change anything under `packages/stiko/` (catalog, entrypoints, `README.md`, `skills/`), bump the version in `packages/stiko/package.json` and publish (`cd packages/stiko && npm publish --access public`) before releasing the site. `npm run pkg:check:published` confirms npm's `latest` matches the local version.
