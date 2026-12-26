[English](README.md) | [简体中文](README.zh-CN.md) | 日本語

# Stiko

Web 向けのダイカット風ステッカーです。白いフチ、くっきりした影、フラットな色の SVG ステッカーが 200 点以上、16 カテゴリあります：動物、海の生き物、自然、猫、犬、果物と野菜、食べ物、学校、日常、音楽、ゲーム、スポーツ、テクノロジー、キャラクター、冬、ハートと記号。色の変更、SVG/PNG の ZIP ダウンロード、SVG のコピー、コンポーネントとしての利用ができます。

**サイト:** [stiko.parrpul.me](https://stiko.parrpul.me) · **npm:** [`stiko-stickers`](https://www.npmjs.com/package/stiko-stickers) · **LLMs:** [`llms.txt`](https://stiko.parrpul.me/llms.txt) / [`llms-full.txt`](https://stiko.parrpul.me/llms-full.txt) · GitHub: [parinith-web/stiko](https://github.com/parinith-web/stiko)

## インストール

```bash
npm i stiko-stickers
```

```tsx
import { Dolphin, CatHappy } from "stiko-stickers";

<Dolphin size={64} />
<CatHappy size={56} color="#ef4444" rotate={-8} />
```

Vue 3 と Nuxt には `stiko-stickers/vue`、Svelte 5 と SvelteKit には `stiko-stickers/svelte`、SVG 文字列には `stiko-stickers/svg` を使います。すべてのプロパティと例は [packages/stiko/README.md](packages/stiko/README.md) を参照してください。

## エージェントで描く

[Stiko イラストスキル](skills/stiko-illustration-style/SKILL.md) をプロジェクトに入れると、オリジナルの SVG ステッカーを描き、小さいサイズでの見え方を確認できます。

```bash
npx skills add parinith-web/stiko --skill stiko-illustration-style
```

エージェントに `$stiko-illustration-style` を使うよう依頼してください。例：眠そうなキツネを描き、16 px での見え方を確認する。

## LLM 向け

AI アシスタントやエージェント向けのテキスト版ドキュメント：

- [`llms.txt`](https://stiko.parrpul.me/llms.txt): プロジェクトの概要
- [`llms-full.txt`](https://stiko.parrpul.me/llms-full.txt): 完全なリファレンス

## リポジトリの構成

| パス | 内容 |
| --- | --- |
| `app/`, `components/`, `config/`, `lib/` | Next.js で作られた Stiko のサイト |
| `packages/stiko/` | `stiko-stickers` パッケージ：ステッカーカタログ、React・Vue・Svelte コンポーネント、SVG ヘルパー、ビルドスクリプト |
| `skills/` | エージェント向けイラストスキル |
| `tools/` | ステッカーの生成・確認・追加用スクリプト |

## ローカルでサイトを動かす

Node.js 20.9 以降と npm が必要です。

```bash
git clone https://github.com/parinith-web/stiko.git
cd stiko
npm install
npm run dev
```

http://localhost:3000 を開きます。

| スクリプト | 動作 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | パッケージ、サイトの順にビルド |
| `npm start` | 本番ビルドを配信 |
| `npm run lint` | ESLint を実行 |
| `npm run pkg:build` | パッケージのみをビルド |
| `npm run pkg:check:svelte` | すべての Svelte エクスポートをビルドして確認 |

## パッケージの開発

ステッカーは `packages/stiko/src/catalog/` にカテゴリごとに 1 ファイルで置かれています。`npm run pkg:build` で `packages/stiko/dist` を生成します。公開方法：

```bash
cd packages/stiko
npm publish
```

## 技術スタック

Next.js 16, React 19, Tailwind CSS 4, Motion, Radix UI, Vaul.

## ライセンス

MIT. [LICENSE](LICENSE)

作成：[Parinith](https://parrpul.me)
