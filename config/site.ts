import { STICKER_COUNT } from "stiko/meta";

export type PackageManager = "npm" | "pnpm" | "yarn" | "bun";

export const PACKAGE_MANAGERS: readonly PackageManager[] = [
  "npm",
  "pnpm",
  "yarn",
  "bun",
] as const;

const npmPackage = "stiko-stickers";

export const installCommands: Record<PackageManager, string> = {
  npm: `npm i ${npmPackage}`,
  pnpm: `pnpm add ${npmPackage}`,
  yarn: `yarn add ${npmPackage}`,
  bun: `bun add ${npmPackage}`,
};

export const siteConfig = {
  name: "Stiko",
  markStroke:
    "M6 22 L11 11 L16 21 L21 9 L26 19",
  url: "https://stiko.example.com",
  repo: "parinith-web/stiko",
  github: "https://github.com/parinith-web/stiko",
  npmPackage,
  npm: `https://www.npmjs.com/package/${npmPackage}`,
  title: "Stiko · Free die-cut SVG stickers for React, Vue, Svelte & web",
  description:
    `Download ${STICKER_COUNT} free die-cut stickers with white borders and hard shadows. Recolor them in your browser or use them as React, Vue, and Svelte components.`,
  hero: {
    headline: "Paper, thread and ink stickers for the web.",
    description:
      `${STICKER_COUNT} die-cut stickers with white borders and hard shadows. Recolor live, download SVG/PNG packs, or install from npm.`,
  },
  author: {
    name: "The Stiko team",
    url: "https://github.com/parinith-web/stiko",
    github: "https://github.com/parinith-web",
    x: "https://github.com/parinith-web/stiko",
  },
} as const;

const illustrationSkillName = "stiko-illustration-style";

export const illustrationSkill = {
  name: illustrationSkillName,
  title: "Stiko illustration style",
  command: `npx skills add ${siteConfig.repo} --skill ${illustrationSkillName}`,
  source: `${siteConfig.github}/tree/main/skills/${illustrationSkillName}`,
  prompt: `Use $${illustrationSkillName} to draw a sleepy fox and check it at 16 px.`,
} as const;
