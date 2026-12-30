# Agnes Kao. 個人網站 — AI 協作指引

本文件是 `agnes-kao/agnes-kao` 專案的單一指引來源，與專案專用 Skill 統一收納於 `docs/ai/`，不分散至多個工具專屬資料夾。

## 專案概要

- **網域與部署**：`https://agnes-kao.cc`（Cloudflare Pages 靜態部署 / SSG）
- **聯絡信箱**：`contact@agnes-kao.cc`
- **技術棧**：Nuxt 4（`app/` 目錄結構）、`@nuxt/content`、TypeScript、Tailwind CSS
- **主要語言**：繁體中文

## 目錄與 Repo 邊界

- 根目錄 `README.md` 為 **`agnes-kao` GitHub Profile 特殊頁面**，僅放對外簡介與網站連結，不寫入內部開發指令。
- 開發與部署說明放置於 `docs/DEVELOPMENT.md`。
- 6 頁視覺排版參考圖放置於 `docs/design/`：
  - `home.jpeg`
  - `work_list.jpeg`
  - `work_detail.jpeg`
  - `writing_list.jpeg`
  - `writing_detail.jpeg`
  - `about.jpeg`
- 作品集範本放置於 `docs/templates/work-template.md`（勿移入 `content/work/`，避免被 `@nuxt/content` 渲染）。
- 作品封面圖路徑沿用 `public/images/projects/`（對應 `content/work/*.md` 內的 `cover` 欄位）。

## 品牌與視覺系統

- **風格**：Editorial × Modular × Playful Minimal（柔和、低飽和度）
- **字標**：`Agnes Kao.`（About 頁搭配 `AK.` 幾何標誌）
- **明確排除**：品牌 slogan、個人定位標語、人物插畫、貓咪插畫、emoji（改用站內幾何元素）
- **色票**：
  - 背景 Warm Ivory：`#F7F5EF`
  - 文字 Deep Navy：`#192B45`
  - 卡片 White：`#FFFFFF`
  - 邊框 Border Gray：`#DDE0E3`
  - 柔和點綴色：Explorer Blue `#DCE8F8`、Soft Green `#E4F0E8`、Soft Yellow `#FBEDCA`、Soft Purple `#EEE5F7`、Coral `#F4E2DA`
- **字體**：`Noto Sans TC`、`Inter`

## 文案與定位原則

- **主軸順序**：全站統一為 **「前端開發為主、網頁設計為輔」**（About 標示 `前端開發｜具網頁設計背景`，不放中文名）。
- **技術詞分工**：首頁以白話結果導向為主，不堆疊框架或工具名稱（如 Vue / Nuxt / Figma / Supabase 等）；具體技術棧與 AI 工作流名詞集中於 About「專業技能」與 Work 內頁。
- **雙受眾語氣**：同時兼顧「求職（正職）」與「輕量陪跑合作」。核心區塊（首頁 `What I Do` / `How We Work`、About `關於我的工作方式`）維持中性團隊協作語氣，避免過度使用單向顧問詞（「陪你」）；低門檻邀約溫度集中於首頁 Contact 區塊。

## 頁面架構與內容 Schema

全站統一 Header：`Agnes Kao.`、`Work`、`Writing`、`About`、`Search`。

- **Home (`/`)**：Hero（字標 + 雙 CTA `我擅長做什麼` / `我們聊聊` + 幾何主視覺 SVG）→ 我擅長做什麼（`What I Do`，3 張白話淡彩卡）→ 怎麼一起做（`How We Work`，4 步驟純彩色圓點時間軸，桌機橫線、手機垂直細線）→ 精選作品（`Selected Works`，`homeFeatured: true`，1×3 橫式淡彩卡）→ 最新文章（`Latest Writing`，1×3 精簡橫式）→ 輕量 Contact CTA 卡片（4 個短標籤＋`contact@agnes-kao.cc`）。
- **Work 列表 (`/work`)**：精選區（`workFeatured: true`，2×3）；分類篩選 `category`（`All`、`Frontend`、`Side Projects`、`Web Design`）；下方 Timeline（`workFeatured: false`）。
- **Work 詳情 (`/work/[slug]`)**：`hasDetail: true` 時可進入，呈現年份、角色、技術棧、狀態、封面圖、內文 `##` 區塊（標題不加數字編號；桌面版左窄右寬約 1:2，第二個區塊固定為架構／核心貢獻並置於右側寬欄，第一、三個區塊疊於左欄，第四個起橫跨整列置於下方；`<1024px` 為單欄）與預留的 `relatedWriting`。
- **Writing 列表 (`/writing`)**：分類 `All`、`AI 協作`、`技術筆記`、`工具探索`、`個人隨筆`；年份分組垂直列表、無分頁；自適應排版（`≤3` 篇大卡片，`≥4` 篇頂部置頂精選卡）；封面圖僅限列表卡片。
- **Writing 詳情 (`/writing/[slug]`)**：不放 Hero Banner；內文寬度 `680–760px`（`max-w-[720px]`）；條件式 TOC（`≥3` 個 H2/H3 才顯示，桌面 sticky 側欄、手機上方折疊；無 TOC 時整欄置中）；程式碼區塊支援橫向捲動、複製按鈕與折行策略。
- **About (`/about`)**：`AK.` 幾何標誌（與 `Agnes Kao.` 橫排）＋「關於我的工作方式」（AI 協作 × 前端 × 設計）→ 職涯歷程（`Side Projects × AI` 獨立卡片置於上方，正職經歷以 `YYYY/MM` 時間軸排列）→ 專業技能（2×2）→ 關注與探索（生活面向 2×2，純文字無貓咪插畫或 emoji）。

## SEO 與分析（GA4）

- 共用常數 `SITE_URL` 集中於 `app/utils/site.ts`；全域 `canonical` 與 `og:url` 設定於 `app/app.vue`。
- 品牌圖示為 `public/favicon.svg`；`public/robots.txt` 指向 `sitemap.xml`（由 `server/routes/sitemap.xml.ts` 在建置時 prerender）。
- GA4（`runtimeConfig.public.gaMeasurementId`）透過 `app/plugins/ga.client.ts` 僅在 **`hostname === 'agnes-kao.cc'`** 時載入與送出 `page_view`，本機開發與 Preview 不會汙染流量。

## 專案 Skill

撰寫或修改程式碼、作品或文章內容前，請務必參考同資料夾下的 Skill：

- [coding-conventions](./skills/coding-conventions/SKILL.md)
- [code-review](./skills/code-review/SKILL.md)（程式碼完成後、commit 前必經的子代理人檢查規範）
- [work-copywriting](./skills/work-copywriting/SKILL.md)（`content/work/*.md` 作品詳情頁四大層面文案方向）
- [writing-style](./skills/writing-style/SKILL.md)（`content/writing/*.md` 文章寫作、社群貼文與封面圖風格規範）
