[English](README.md) | 简体中文 | [日本語](README.ja.md)

# Stiko

面向网页的模切风格贴纸。200 多个 SVG 贴纸，带白色描边、硬阴影和平涂色彩，分为 16 个类别：动物、海洋生物、自然、猫、狗、果蔬、食物、校园、日常生活、音乐、游戏、运动、科技、角色、冬季、爱心与符号。可实时改色、下载 SVG/PNG ZIP 包、复制 SVG，或作为组件使用。

**网站:** [stiko.parrpul.me](https://stiko.parrpul.me) · **npm:** [`stiko-stickers`](https://www.npmjs.com/package/stiko-stickers) · **LLMs:** [`llms.txt`](https://stiko.parrpul.me/llms.txt) / [`llms-full.txt`](https://stiko.parrpul.me/llms-full.txt) · GitHub: [parinith-web/stiko](https://github.com/parinith-web/stiko)

## 安装

```bash
npm i stiko-stickers
```

```tsx
import { Dolphin, CatHappy } from "stiko-stickers";

<Dolphin size={64} />
<CatHappy size={56} color="#ef4444" rotate={-8} />
```

Vue 3 和 Nuxt 使用 `stiko-stickers/vue`，Svelte 5 和 SvelteKit 使用 `stiko-stickers/svelte`，纯 SVG 字符串使用 `stiko-stickers/svg`。完整属性和示例见 [packages/stiko/README.md](packages/stiko/README.md)。

## 让智能体绘制

在你的项目中安装 [Stiko 插画技能](skills/stiko-illustration-style/SKILL.md)，即可绘制原创 SVG 贴纸，并检查小尺寸下的效果。

```bash
npx skills add parinith-web/stiko --skill stiko-illustration-style
```

让你的智能体使用 `$stiko-illustration-style`。例如，让它画一只打瞌睡的狐狸，并检查在 16 px 下是否清晰。

## 面向 LLM

供 AI 助手和智能体读取的纯文本文档：

- [`llms.txt`](https://stiko.parrpul.me/llms.txt): 项目简介
- [`llms-full.txt`](https://stiko.parrpul.me/llms-full.txt): 完整参考

## 仓库内容

| 路径 | 说明 |
| --- | --- |
| `app/`, `components/`, `config/`, `lib/` | 基于 Next.js 的 Stiko 网站 |
| `packages/stiko/` | `stiko-stickers` 包：贴纸目录、React、Vue 和 Svelte 组件、SVG 工具函数、构建脚本 |
| `skills/` | 供智能体使用的插画技能 |
| `tools/` | 用于生成、检查和添加贴纸的脚本 |

## 在本地运行网站

需要 Node.js 20.9 或更高版本以及 npm。

```bash
git clone https://github.com/parinith-web/stiko.git
cd stiko
npm install
npm run dev
```

打开 http://localhost:3000。

| 脚本 | 作用 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 先构建包，再构建网站 |
| `npm start` | 运行生产版本 |
| `npm run lint` | 运行 ESLint |
| `npm run pkg:build` | 仅构建包 |
| `npm run pkg:check:svelte` | 构建并检查所有 Svelte 导出 |

## 开发包

贴纸位于 `packages/stiko/src/catalog/`，每个类别一个文件。运行 `npm run pkg:build` 生成 `packages/stiko/dist`。发布方法：

```bash
cd packages/stiko
npm publish
```

## 技术栈

Next.js 16, React 19, Tailwind CSS 4, Motion, Radix UI, Vaul.

## 许可证

MIT. [LICENSE](LICENSE)

由 [Parinith](https://parrpul.me) 制作。
