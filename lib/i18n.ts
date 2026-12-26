"use client";

import { useCallback, useSyncExternalStore } from "react";

export const LANGS = [["en", "EN"], ["zh", "中文"], ["ja", "日本語"]] as const;
export type Lang = (typeof LANGS)[number][0];

// English text is the key: [Chinese, Japanese]. A missing key falls back to English.
const DICT: Record<string, readonly [string, string]> = {
  "Agent skill": ["智能体技能", "エージェントスキル"],
  "Stiko illustration style": ["Stiko 插画风格", "Stiko イラストスタイル"],
  "Can't find the sticker you need? Have your agent draw an original Stiko-style SVG and check how it reads at small sizes.": ["找不到想要的贴纸？让你的智能体画一个原创的 Stiko 风格 SVG，并检查小尺寸下的效果。", "欲しいステッカーがない？エージェントにStiko風のオリジナルSVGを描かせて、小さいサイズでの見え方も確認できます。"],
  "Example prompt": ["示例提示词", "プロンプト例"],
  "Use {skill} to draw a sleepy fox and check it at 16 px.": ["使用 {skill} 画一只困倦的狐狸，并检查 16 px 下的效果。", "{skill} を使って眠そうなキツネを描き、16 px で確認して。"],
  "Copy": ["复制", "コピー"],
  "Copied": ["已复制", "コピー済み"],
  "Copy failed": ["复制失败", "コピー失敗"],
  "Copy install command": ["复制安装命令", "インストールコマンドをコピー"],
  "Copy example prompt": ["复制示例提示词", "プロンプト例をコピー"],
  "View on GitHub": ["在 GitHub 上查看", "GitHub で見る"],
  "by": ["作者", "制作"],
  "Star": ["加星", "スター"],
  "Star on GitHub": ["在 GitHub 上加星", "GitHub でスター"],
  "{n} stickers · free · 100% vector": ["{n} 款贴纸 · 免费 · 100% 矢量", "ステッカー{n}種 · 無料 · 100%ベクター"],
  "Stickers you can": ["把贴纸", "はがして"],
  "peel": ["轻松揭下", "そのまま貼れる"],
  "straight into your product.": ["贴进你的产品。", "ステッカー。"],
  "Die-cut stickers with white borders and hard shadows. Copy the SVG, tint it and ship.": ["带白边和硬阴影的模切贴纸。复制 SVG，调好颜色即可上线。", "白フチと濃い影のダイカットステッカー。SVGをコピーして、色を変えて公開。"],
  "Browse the sheet": ["浏览贴纸", "一覧を見る"],
  "See them in the wild ↓": ["看看实际效果 ↓", "使用例を見る ↓"],
  "Three moves,": ["三步搞定，", "3ステップ、"],
  "zero": ["零", "手間は"],
  "friction": ["阻力", "ゼロ"],
  "Peel": ["揭下", "はがす"],
  "Tint": ["上色", "染める"],
  "Stick": ["贴上", "貼る"],
  "Click any sticker to copy its SVG straight to your clipboard, or grab the whole sheet as a ZIP with every source file inside.": ["点击任意贴纸即可复制 SVG，或下载包含全部源文件的 ZIP。", "ステッカーをクリックしてSVGをコピー。全ソース入りのZIPもダウンロードできます。"],
  "Pick one color and the entire sheet re-inks itself. Eyes, seeds and shadows keep their depth, even in black.": ["选一种颜色，整套贴纸随之换色。即使是黑色，眼睛、种子和阴影依然有层次。", "色を選ぶと全体が染まります。黒でも目や種、影の奥行きはそのままです。"],
  "Drop it into Figma, your website, a deck or an app. It is pure vector, MIT licensed, with no sign-up and no strings.": ["放进 Figma、网站、演示文稿或应用。纯矢量，MIT 许可，无需注册，毫无附加条件。", "Figma、サイト、資料、アプリに。純粋なベクターでMITライセンス、登録も不要です。"],
  "Seen in the wild": ["实际应用", "使用例"],
  "Every sticker has a die-cut edge, so it sits on any background without a fuss. Here are three places they already feel at home.": ["每款贴纸都有模切边缘，放在任何背景上都很自然。这里有三个应用场景。", "ダイカットの縁があるので、どんな背景にもなじみます。3つの例をご覧ください。"],
  "Mobile app": ["手机应用", "モバイルアプリ"],
  "Mood check-in": ["心情打卡", "きもち記録"],
  "Today": ["今天", "今日"],
  "How is your cat feeling?": ["你的猫咪心情如何？", "猫の調子はどう？"],
  "Great": ["很棒", "元気"],
  "Sleepy": ["犯困", "ねむい"],
  "Loved": ["被爱", "らぶ"],
  "Save mood": ["保存心情", "保存する"],
  "Pup tracker": ["狗狗记录", "わんこ記録"],
  "Mon": ["周一", "月"],
  "Tue": ["周二", "火"],
  "Wed": ["周三", "水"],
  "Thu": ["周四", "木"],
  "+ Log a walk": ["+ 记录遛弯", "+ 散歩を記録"],
  "7-day streak!": ["连续 7 天！", "7日連続！"],
  "You and your cat are on a roll.": ["你和猫咪状态正佳。", "猫と一緒に絶好調。"],
  "Share it": ["分享", "シェア"],
  "Website": ["网站", "ウェブサイト"],
  "Corner café": ["街角咖啡馆", "街角カフェ"],
  "Open since 7am": ["早 7 点营业", "朝7時オープン"],
  "Fresh. Warm.": ["新鲜，温暖，", "焼きたて、温かい、"],
  "Yours.": ["属于你。", "あなたの一杯。"],
  "Small-batch coffee, a donut or three, and a candle on every table.": ["小批量咖啡、几个甜甜圈，每桌一支蜡烛。", "少量焙煎のコーヒーとドーナツ、各テーブルにキャンドル。"],
  "Order ahead": ["提前点单", "事前注文"],
  "See the menu": ["查看菜单", "メニュー"],
  "Shop UI": ["商店界面", "ショップUI"],
  "Little Garden Box": ["小菜园礼盒", "小さな菜園ボックス"],
  "This week's box": ["本周礼盒", "今週のボックス"],
  "Free delivery": ["免费配送", "送料無料"],
  "Apples": ["苹果", "りんご"],
  "Carrots": ["胡萝卜", "にんじん"],
  "Avocado": ["牛油果", "アボカド"],
  "Berries": ["草莓", "いちご"],
  "Let's stick something": ["一起贴出点", "一緒に"],
  "good": ["好东西", "いいもの"],
  "together.": ["吧。", "を貼ろう。"],
  "Free to use in personal and commercial work. Add a sticker to your next idea.": ["个人和商业项目均可免费使用。给你的下一个创意贴张贴纸。", "個人・商用ともに無料。次のアイデアにステッカーを。"],
  "Browse stickers": ["浏览贴纸", "ステッカーを見る"],
  "MIT licensed.": ["MIT 许可。", "MITライセンス。"],
  "The sheet": ["贴纸集", "シート"],
  "Peel one": ["揭一张", "1枚"],
  "off.": ["下来。", "はがそう。"],
  "Click any sticker to copy or download it. Pick a color to re-ink the whole sheet first.": ["点击贴纸即可复制或下载。也可以先选颜色为整套换色。", "クリックでコピーやダウンロード。先に色を選んで全体を染めることもできます。"],
  "Search: cat, coffee, rocket…": ["搜索（英文）：cat、coffee…", "英語で検索：cat、coffee…"],
  "Search stickers": ["搜索贴纸", "ステッカーを検索"],
  "Color": ["颜色", "カラー"],
  "Tint color": ["色调", "色合い"],
  "Categories": ["分类", "カテゴリー"],
  "Packing…": ["打包中…", "準備中…"],
  "Download {n} (ZIP)": ["下载 {n} 个 (ZIP)", "{n}件をダウンロード (ZIP)"],
  "Download all {n} (ZIP)": ["下载全部 {n} 个 (ZIP)", "全{n}件をダウンロード (ZIP)"],
  "Move up": ["上移", "上へ移動"],
  "Move down": ["下移", "下へ移動"],
  "Download {n} as ZIP": ["打包下载 {n} 个", "{n}件をZIPで保存"],
  "No stickers match “{q}”. Try “cat”, “food” or “heart”.": ["没有匹配“{q}”的贴纸。试试 “cat”、“food” 或 “heart”。", "「{q}」は見つかりません。「cat」「food」「heart」をお試しください。"],
  "Open {n}": ["打开 {n}", "{n}を開く"],
  "Your pack is downloading": ["正在下载贴纸包", "パックをダウンロード中"],
  "Could not build the pack": ["无法打包", "パックを作成できませんでした"],
  "Animals": ["动物", "動物"],
  "Round, friendly faces for every mood.": ["圆润可爱，各种心情。", "どんな気分にも合う丸い顔。"],
  "Cats": ["猫", "ねこ"],
  "Cats with every feeling.": ["各种情绪的猫咪。", "いろんな気持ちの猫。"],
  "Dogs": ["狗", "いぬ"],
  "Good dogs, with and without sunglasses.": ["乖狗狗，戴不戴墨镜都行。", "サングラスありもなしも、いい子たち。"],
  "Sea life": ["海洋生物", "海の生き物"],
  "Crabs, jellyfish and one very smug turtle.": ["螃蟹、水母和一只得意的海龟。", "カニ、クラゲ、得意げなカメ。"],
  "Nature": ["自然", "自然"],
  "Blooms, clouds, a moon and a cactus.": ["花、云、月亮和仙人掌。", "花、雲、月、サボテン。"],
  "Fruits & veg": ["果蔬", "果物と野菜"],
  "Fresh, juicy and eat-your-greens ready.": ["新鲜多汁，记得吃菜。", "新鮮でみずみずしい野菜と果物。"],
  "Food": ["食物", "食べ物"],
  "Snacks for landing pages that need appetite.": ["让页面秀色可餐的小食。", "ページがおいしくなるおやつ。"],
  "School": ["校园", "学校"],
  "Pencils, paperclips and back-to-class energy.": ["铅笔、回形针和开学气息。", "鉛筆、クリップ、新学期気分。"],
  "Daily life": ["日常", "日用品"],
  "The small objects that fill a day.": ["填满一天的小物件。", "毎日を彩る小物。"],
  "Music": ["音乐", "音楽"],
  "Headphones on, volume up.": ["戴上耳机，调大音量。", "ヘッドホンで音量アップ。"],
  "Games": ["游戏", "ゲーム"],
  "Pixels, coins and a controller.": ["像素、金币和手柄。", "ドット、コイン、コントローラー。"],
  "Sports": ["运动", "スポーツ"],
  "Balls, bats and a ping-pong paddle.": ["球、球棒和乒乓球拍。", "ボール、バット、卓球ラケット。"],
  "Tech": ["科技", "テック"],
  "Gadgets for the gadget-curious.": ["给数码爱好者。", "ガジェット好きのために。"],
  "Characters": ["角色", "キャラクター"],
  "Ghosts, robots and aliens with attitude.": ["有个性的幽灵、机器人和外星人。", "個性派のおばけ、ロボット、宇宙人。"],
  "Winter": ["冬季", "冬"],
  "Snowmen, mittens and hot cocoa.": ["雪人、手套和热可可。", "雪だるま、ミトン、ココア。"],
  "Hearts & symbols": ["爱心与符号", "ハートと記号"],
  "Stars, hearts, checkmarks and a rainbow.": ["星星、爱心、对勾和彩虹。", "星、ハート、チェック、虹。"],
  "Original colors": ["原色", "元の色"],
  "Grey": ["灰色", "グレー"],
  "Red": ["红色", "赤"],
  "Orange": ["橙色", "オレンジ"],
  "Yellow": ["黄色", "黄"],
  "Green": ["绿色", "緑"],
  "Blue": ["蓝色", "青"],
  "Purple": ["紫色", "紫"],
  "Pink": ["粉色", "ピンク"],
  "Close": ["关闭", "閉じる"],
  "Light": ["浅色", "ライト"],
  "Dark": ["深色", "ダーク"],
  "Size": ["尺寸", "サイズ"],
  "Rotate": ["旋转", "回転"],
  "Reset rotation": ["重置旋转", "回転をリセット"],
  "Copy SVG": ["复制 SVG", "SVGをコピー"],
  "Copy PNG": ["复制 PNG", "PNGをコピー"],
  "Download SVG": ["下载 SVG", "SVGを保存"],
  "Download PNG": ["下载 PNG", "PNGを保存"],
  "Copy code": ["复制代码", "コードをコピー"],
  "Related": ["相关贴纸", "関連"],
  "Copied SVG": ["已复制 SVG", "SVGをコピーしました"],
  "Copied image": ["已复制图片", "画像をコピーしました"],
  "Copied code": ["已复制代码", "コードをコピーしました"],
  "Copy was blocked by the browser": ["浏览器阻止了复制", "ブラウザがコピーをブロックしました"],
  "This browser could not copy the image": ["此浏览器无法复制图片", "このブラウザでは画像をコピーできません"],
  "SVG download started": ["开始下载 SVG", "SVGのダウンロードを開始"],
  "Could not download the SVG": ["无法下载 SVG", "SVGを保存できませんでした"],
  "PNG download started": ["开始下载 PNG", "PNGのダウンロードを開始"],
  "Could not download the PNG": ["无法下载 PNG", "PNGを保存できませんでした"],
};

const listeners = new Set<() => void>();
let current: Lang | null = null;

function read(): Lang {
  if (current) return current;
  let saved: string | null = null;
  try { saved = localStorage.getItem("lang"); } catch {}
  current = LANGS.find(([id]) => id === saved)?.[0] ?? "en";
  document.documentElement.lang = current;
  return current;
}

export function setLang(lang: Lang) {
  current = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem("lang", lang); } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "en");
}

export function useT() {
  const lang = useLang();
  return useCallback((key: string, vars: Record<string, string | number> = {}) => {
    const text = lang === "en" ? key : (DICT[key]?.[lang === "zh" ? 0 : 1] ?? key);
    return text.replace(/\{(\w+)\}/g, (all, name) => String(vars[name] ?? all));
  }, [lang]);
}
