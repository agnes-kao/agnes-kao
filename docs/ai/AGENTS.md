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

## 頁面架構與內容 Schema

全站統一 Header：`Agnes Kao.`、`Work`、`Writing`、`About`、`Search`。

- **Home (`/`)**：Hero（字標 + 雙 CTA + 幾何主視覺 SVG）→ Selected Works（`homeFeatured: true`，依 `order` 排序，1×3 橫式淡彩卡）→ Career Experience（4 階段橫向時間軸）→ Latest Writing（1×3 精簡橫式）→ About Preview（半透明卡片；不另設獨立 Contact 區塊）。
- **Work 列表 (`/work`)**：精選區（`workFeatured: true`，2×3）；分類篩選 `category`（`All`、`Frontend`、`Personal Projects`、`Web Design`）；下方 Timeline（`workFeatured: false`）。
- **Work 詳情 (`/work/[slug]`)**：`hasDetail: true` 時可進入，呈現年份、角色、技術棧、狀態、封面圖、內文 `##` 區塊（標題不加數字編號；桌面版左窄右寬約 1:2，第二個區塊固定為架構／核心貢獻並置於右側寬欄，第一、三個區塊疊於左欄，第四個起橫跨整列置於下方；`<1024px` 為單欄）與預留的 `relatedWriting`。
- **Writing 列表 (`/writing`)**：分類 `All`、`AI 協作`、`技術筆記`、`工具探索`、`個人隨筆`；年份分組垂直列表、無分頁；自適應排版（`≤3` 篇大卡片，`≥4` 篇頂部置頂精選卡）；封面圖僅限列表卡片。
- **Writing 詳情 (`/writing/[slug]`)**：不放 Hero Banner；內文寬度 `680–760px`（`max-w-[720px]`）；條件式 TOC（`≥3` 個 H2/H3 才顯示，桌面 sticky 側欄、手機上方折疊；無 TOC 時整欄置中）；程式碼區塊支援橫向捲動、複製按鈕與折行策略。
- **About (`/about`)**：`AK.` 幾何標誌與個人經歷。

## 專案 Skill

撰寫或修改程式碼與作品文案前，請務必參考同資料夾下的 Skill：

- [coding-conventions](./skills/coding-conventions/SKILL.md)
- [work-copywriting](./skills/work-copywriting/SKILL.md)（`content/work/*.md` 作品詳情頁四大層面文案方向）
